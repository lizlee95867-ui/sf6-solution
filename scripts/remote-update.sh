#!/usr/bin/env bash
set -Eeuo pipefail

# ==============================================================================
# SF6 Solution - Remote Server Update Script
# Target server: 45.151.133.174 (/www/wwwroot/sf6soultion)
# Source repo:   https://github.com/lizlee95867-ui/sf6-solution.git
# ==============================================================================

export REMOTE_DIR="${REMOTE_DIR:-/www/wwwroot/sf6soultion}"
export REPO_URL="${REPO_URL:-https://github.com/lizlee95867-ui/sf6-solution.git}"
export BRANCH="${BRANCH:-main}"
export APP_PORT="${APP_PORT:-5789}"
NODE_MEMORY_MB="${NODE_MEMORY_MB:-4096}"

# Ensure common Node.js / nvm / Baota paths are available in non-login SSH shells
set +u
[ -f /etc/profile ] && source /etc/profile >/dev/null 2>&1 || true
[ -f "$HOME/.profile" ] && source "$HOME/.profile" >/dev/null 2>&1 || true
[ -f "$HOME/.bashrc" ] && source "$HOME/.bashrc" >/dev/null 2>&1 || true
if [ -s "$HOME/.nvm/nvm.sh" ]; then
  source "$HOME/.nvm/nvm.sh" >/dev/null 2>&1 || true
elif [ -s "/root/.nvm/nvm.sh" ]; then
  source "/root/.nvm/nvm.sh" >/dev/null 2>&1 || true
fi
set -u

# Prepend newest Baota Node.js bin dir if present and node/pm2 not found
if [ -d /www/server/nodejs ]; then
  for bt_node_bin in $(ls -d /www/server/nodejs/v*/bin 2>/dev/null | sort -Vr); do
    case ":$PATH:" in
      *":$bt_node_bin:"*) ;;
      *) export PATH="$bt_node_bin:$PATH" ;;
    esac
  done
fi
for extra_bin in /usr/local/bin "$HOME/.local/share/pnpm" "$HOME/.npm-global/bin"; do
  if [ -d "$extra_bin" ]; then
    case ":$PATH:" in
      *":$extra_bin:"*) ;;
      *) export PATH="$extra_bin:$PATH" ;;
    esac
  fi
done

echo "============================================================"
echo "  SF6 Solution Server Auto-Update"
echo "============================================================"
echo "  Host:   $(hostname) ($(hostname -I 2>/dev/null | awk '{print $1}'))"
echo "  Dir:    $REMOTE_DIR"
echo "  Repo:   $REPO_URL"
echo "  Branch: $BRANCH"
echo "============================================================"

if [ ! -d "$REMOTE_DIR" ]; then
  echo "[ERROR] Directory does not exist: $REMOTE_DIR" >&2
  exit 1
fi

command -v git >/dev/null 2>&1 || { echo "[ERROR] git is not installed on server." >&2; exit 1; }
command -v node >/dev/null 2>&1 || { echo "[ERROR] node is not installed or not in PATH: $PATH" >&2; exit 1; }

echo "[INFO] Node: $(node -v) ($(command -v node))"
if command -v pnpm >/dev/null 2>&1; then
  echo "[INFO] pnpm: $(pnpm -v) ($(command -v pnpm))"
elif command -v npm >/dev/null 2>&1; then
  echo "[INFO] npm:  $(npm -v) ($(command -v npm))"
fi
if command -v pm2 >/dev/null 2>&1; then
  echo "[INFO] pm2:  $(pm2 -v) ($(command -v pm2))"
fi

cd "$REMOTE_DIR"

# ------------------------------------------------------------------------------
# 1. Backup existing .env files so server secrets are never lost
# ------------------------------------------------------------------------------
ENV_BACKUP_DIR="/tmp/sf6-env-backup-$$"
mkdir -p "$ENV_BACKUP_DIR"
trap 'rm -rf "$ENV_BACKUP_DIR"' EXIT

for env_file in .env .env.local .env.production .env.production.local; do
  if [ -f "$REMOTE_DIR/$env_file" ]; then
    cp -a "$REMOTE_DIR/$env_file" "$ENV_BACKUP_DIR/$env_file"
    echo "[1/5] Backed up $env_file"
  fi
done

# ------------------------------------------------------------------------------
# 2. Switch Git remote to new repo (if needed) & pull latest code
# ------------------------------------------------------------------------------
echo "[2/5] Syncing Git repository..."
git config --global --add safe.directory "$REMOTE_DIR" >/dev/null 2>&1 || true

PREV_COMMIT="(none)"
if [ -d "$REMOTE_DIR/.git" ]; then
  PREV_COMMIT="$(git rev-parse --short HEAD 2>/dev/null || echo '(unknown)')"
  CURRENT_ORIGIN="$(git remote get-url origin 2>/dev/null || echo '')"
  if [ "$CURRENT_ORIGIN" != "$REPO_URL" ]; then
    echo "      Switching origin from '$CURRENT_ORIGIN' -> '$REPO_URL'"
    if [ -n "$CURRENT_ORIGIN" ] && ! git remote get-url old-origin >/dev/null 2>&1; then
      git remote add old-origin "$CURRENT_ORIGIN" || true
    fi
    if [ -n "$CURRENT_ORIGIN" ]; then
      git remote set-url origin "$REPO_URL"
    else
      git remote add origin "$REPO_URL"
    fi
  fi

  # Stash any tracked local modifications before resetting to origin/main
  if [ -n "$(git status --porcelain --untracked-files=no)" ]; then
    STASH_NAME="pre-deploy-backup-$(date +%Y%m%d-%H%M%S)"
    echo "      Stashing local tracked changes as: $STASH_NAME"
    git stash push -m "$STASH_NAME" || true
  fi
else
  echo "      Initializing Git repository in $REMOTE_DIR..."
  git init
  git remote add origin "$REPO_URL"
fi

git fetch --prune origin "$BRANCH"
git checkout -B "$BRANCH" "origin/$BRANCH"
git reset --hard "origin/$BRANCH"

NEW_COMMIT="$(git rev-parse --short HEAD)"
echo "      Updated commit: $PREV_COMMIT -> $NEW_COMMIT"
git log -n 1 --oneline

# Restore backed-up .env files if any were overwritten or missing
for env_file in .env .env.local .env.production .env.production.local; do
  if [ -f "$ENV_BACKUP_DIR/$env_file" ]; then
    cp -a "$ENV_BACKUP_DIR/$env_file" "$REMOTE_DIR/$env_file"
  fi
done

# ------------------------------------------------------------------------------
# 3. Install dependencies
# ------------------------------------------------------------------------------
echo "[3/5] Installing dependencies..."
if command -v pnpm >/dev/null 2>&1 && [ -f "$REMOTE_DIR/pnpm-lock.yaml" ]; then
  pnpm install --frozen-lockfile || pnpm install
elif [ -f "$REMOTE_DIR/package-lock.json" ]; then
  npm ci --no-audit --no-fund || npm install --no-audit --no-fund
else
  npm install --no-audit --no-fund
fi

# ------------------------------------------------------------------------------
# 4. Build Next.js production bundle
# ------------------------------------------------------------------------------
echo "[4/5] Building Next.js production app..."
export NODE_OPTIONS="--max-old-space-size=${NODE_MEMORY_MB}"
if command -v pnpm >/dev/null 2>&1; then
  pnpm run build
else
  npm run build
fi

# Prepare standalone assets too (in case PM2 / Baota runs .next-local/standalone/server.js)
STANDALONE_DIR="$REMOTE_DIR/.next-local/standalone"
if [ -f "$STANDALONE_DIR/server.js" ]; then
  echo "      Syncing static & public assets into standalone bundle..."
  mkdir -p "$STANDALONE_DIR/.next-local"
  rm -rf "$STANDALONE_DIR/.next-local/static" "$STANDALONE_DIR/public"
  cp -a "$REMOTE_DIR/.next-local/static" "$STANDALONE_DIR/.next-local/static"
  cp -a "$REMOTE_DIR/public" "$STANDALONE_DIR/public"
  for env_file in .env .env.local .env.production .env.production.local; do
    if [ -f "$REMOTE_DIR/$env_file" ]; then
      cp -a "$REMOTE_DIR/$env_file" "$STANDALONE_DIR/$env_file"
    fi
  done
fi

# ------------------------------------------------------------------------------
# 5. Restart running service (auto-detect PM2 / systemd / Baota Node)
# ------------------------------------------------------------------------------
echo "[5/5] Restarting application service..."
RESTARTED=0
DETECTED_PORT=""

# 5a. Check PM2 processes matching REMOTE_DIR or app name
if command -v pm2 >/dev/null 2>&1; then
  PM2_MATCHES="$(pm2 jlist 2>/dev/null | node -e '
    const fs = require("fs");
    const targetDir = (process.env.REMOTE_DIR || "").replace(/\/+$/, "");
    const raw = fs.readFileSync(0, "utf8");
    const start = raw.indexOf("[");
    const end = raw.lastIndexOf("]");
    let list = [];
    if (start !== -1 && end !== -1 && end >= start) {
      try { list = JSON.parse(raw.slice(start, end + 1)); } catch {}
    }
    const matched = list.filter((p) => {
      const env = p.pm2_env || {};
      const cwd = String(env.pm_cwd || "").replace(/\/+$/, "");
      const execPath = String(env.pm_exec_path || "");
      const name = String(p.name || "").toLowerCase();
      return (
        cwd === targetDir ||
        cwd.startsWith(targetDir + "/") ||
        execPath.startsWith(targetDir + "/") ||
        name === "sf6soultion" ||
        name === "sf6-solution" ||
        name === "sf6solution"
      );
    });
    for (const p of matched) {
      const env = p.pm2_env || {};
      const port = env.PORT || (env.env && env.env.PORT) || "";
      console.log(`${p.pm_id}|${p.name}|${port}`);
    }
  ' || true)"

  if [ -n "$PM2_MATCHES" ]; then
    while IFS='|' read -r pm_id pm_name pm_port; do
      [ -z "$pm_id" ] && continue
      echo "      Restarting PM2 app: $pm_name (id=$pm_id)"
      pm2 restart "$pm_id" --update-env
      RESTARTED=1
      if [ -n "$pm_port" ] && [ -z "$DETECTED_PORT" ]; then
        DETECTED_PORT="$pm_port"
      fi
    done <<< "$PM2_MATCHES"
    pm2 save >/dev/null 2>&1 || true
  fi
fi

# 5b. Check systemd services referencing REMOTE_DIR or sf6soultion
if [ "$RESTARTED" -eq 0 ] && command -v systemctl >/dev/null 2>&1; then
  SYS_UNITS="$(grep -rl "$REMOTE_DIR" /etc/systemd/system/ 2>/dev/null | xargs -r -n1 basename || true)"
  if [ -z "$SYS_UNITS" ]; then
    SYS_UNITS="$(systemctl list-units --type=service --all --no-legend 2>/dev/null | awk '{print $1}' | grep -iE 'sf6[-_]?sou?ltion' || true)"
  fi
  if [ -n "$SYS_UNITS" ]; then
    for unit in $SYS_UNITS; do
      echo "      Restarting systemd service: $unit"
      systemctl restart "$unit"
      RESTARTED=1
    done
  fi
fi

# 5c. Check Baota Node.js project manager vhost scripts (/www/server/nodejs/vhost/scripts/)
if [ "$RESTARTED" -eq 0 ] && [ -d /www/server/nodejs/vhost/scripts ]; then
  BT_SCRIPT="$(grep -rl "$REMOTE_DIR" /www/server/nodejs/vhost/scripts/ 2>/dev/null | head -n 1 || true)"
  if [ -n "$BT_SCRIPT" ]; then
    echo "      Found Baota Node project script: $BT_SCRIPT"
    # Kill existing node process whose cwd is REMOTE_DIR and relaunch via Baota script
    for pid in $(pgrep -f "node|next" 2>/dev/null || true); do
      proc_cwd="$(readlink -f "/proc/$pid/cwd" 2>/dev/null || true)"
      if [ "$proc_cwd" = "$REMOTE_DIR" ] || [[ "$proc_cwd" == "$REMOTE_DIR/"* ]]; then
        echo "      Stopping old PID $pid ($proc_cwd)"
        kill "$pid" 2>/dev/null || true
      fi
    done
    sleep 2
    nohup bash "$BT_SCRIPT" >/tmp/sf6soultion-restart.log 2>&1 &
    RESTARTED=1
  fi
fi

# 5d. Fallback: if nothing matched, report clearly instead of blindly breaking ports
if [ "$RESTARTED" -eq 0 ]; then
  echo ""
  echo "[WARN] Code & build succeeded ($PREV_COMMIT -> $NEW_COMMIT), but no PM2/systemd/Baota service was auto-detected."
  echo "       Running Node processes for reference:"
  ps -ef | grep -E "node|next|pm2" | grep -v grep || true
  if command -v pm2 >/dev/null 2>&1; then
    echo "       PM2 list:"
    pm2 list || true
  fi
  echo "       Please restart your site once in Baota Panel (or PM2), and tell us the service name to bind it permanently."
  exit 0
fi

# ------------------------------------------------------------------------------
# 6. Health check
# ------------------------------------------------------------------------------
CHECK_PORT="${DETECTED_PORT:-$APP_PORT}"
if command -v curl >/dev/null 2>&1; then
  echo "      Running health check on http://127.0.0.1:${CHECK_PORT}/ ..."
  HEALTH_OK=0
  for attempt in $(seq 1 20); do
    if curl --fail --silent --max-time 3 "http://127.0.0.1:${CHECK_PORT}/" >/dev/null 2>&1; then
      HEALTH_OK=1
      break
    fi
    sleep 1
  done

  if [ "$HEALTH_OK" -eq 1 ]; then
    echo "[OK]  Health check passed on port ${CHECK_PORT}!"
  else
    echo "[WARN] No HTTP 200 response on 127.0.0.1:${CHECK_PORT} within 20s (your site may use a different port)."
    echo "       Currently listening Node ports:"
    ss -tlnp 2>/dev/null | grep -E "node|next" || true
  fi
fi

echo "============================================================"
echo "  DEPLOY COMPLETE: $PREV_COMMIT -> $NEW_COMMIT"
echo "============================================================"
