param(
    [string]$ServerUser = "root",
    [string]$ServerHost = "45.151.133.174",
    [int]$ServerPort = 22,
    [string]$RemoteDir = "/www/wwwroot/sf6soultion",
    [string]$RepoUrl = "https://github.com/lizlee95867-ui/sf6-solution.git",
    [string]$Branch = "main",
    [int]$AppPort = 5789,
    [switch]$SkipGitPush
)

$ErrorActionPreference = "Stop"
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

$ProjectRoot = Split-Path -Parent $PSScriptRoot
$RemoteScriptPath = Join-Path $PSScriptRoot "remote-update.sh"

Write-Host ""
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host "  SF6 Solution - Windows One-Click Server Deploy" -ForegroundColor Cyan
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host "  Local Dir:   $ProjectRoot"
Write-Host "  GitHub Repo: $RepoUrl ($Branch)"
Write-Host "  Server:      ${ServerUser}@${ServerHost}:${ServerPort}"
Write-Host "  Remote Dir:  $RemoteDir"
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host ""

# 1. Verify required tools on Windows
if (-not (Get-Command ssh -ErrorAction SilentlyContinue)) {
    Write-Host "[ERROR] Windows OpenSSH client (ssh.exe) was not found." -ForegroundColor Red
    exit 1
}

if (-not (Test-Path -LiteralPath $RemoteScriptPath)) {
    Write-Host "[ERROR] Remote update script not found: $RemoteScriptPath" -ForegroundColor Red
    exit 1
}

# 2. Optional local Git sync to GitHub before updating server
if (-not $SkipGitPush -and (Get-Command git -ErrorAction SilentlyContinue)) {
    Push-Location $ProjectRoot
    try {
        $dirty = git status --porcelain
        if ($dirty) {
            Write-Host "[LOCAL] 检测到本地有未提交的修改:" -ForegroundColor Yellow
            $dirty | Select-Object -First 15 | ForEach-Object { Write-Host "        $_" -ForegroundColor DarkYellow }
            if (@($dirty).Count -gt 15) {
                Write-Host "        ... 共 $(@($dirty).Count) 项改动" -ForegroundColor DarkYellow
            }
            $answer = Read-Host "是否先提交并推送这些本地修改到 GitHub? (y/N，直接回车跳过并直接使用 GitHub 最新代码)"
            if ($answer -match '^[Yy]') {
                $commitMsg = Read-Host "请输入提交说明 (直接回车默认: chore: update site)"
                if ([string]::IsNullOrWhiteSpace($commitMsg)) {
                    $commitMsg = "chore: update site"
                }
                git add -A
                git commit -m $commitMsg
                if ($LASTEXITCODE -ne 0) { throw "git commit 失败" }
            }
        }

        # Check if local branch has unpushed commits
        $aheadCount = (git rev-list --count "origin/${Branch}..HEAD" 2>$null)
        if ($aheadCount -and [int]$aheadCount -gt 0) {
            Write-Host "[LOCAL] 检测到本地有 $aheadCount 个未推送提交，正在推送到 GitHub ($Branch)..." -ForegroundColor Cyan
            git push origin $Branch
            if ($LASTEXITCODE -ne 0) { throw "git push 失败，请检查网络或 GitHub 权限" }
            Write-Host "[LOCAL] GitHub 推送成功！" -ForegroundColor Green
            Write-Host ""
        } else {
            Write-Host "[LOCAL] 本地与 GitHub origin/$Branch 已同步。" -ForegroundColor Green
            Write-Host ""
        }
    } finally {
        Pop-Location
    }
}

# 3. Read remote-update.sh with Unix LF endings and Base64-encode it
#    Using ONE single SSH command so you only type the root password ONCE!
$rawScript = [System.IO.File]::ReadAllText($RemoteScriptPath, [System.Text.Encoding]::UTF8)
$unixScript = $rawScript -replace "`r`n", "`n" -replace "`r", "`n"
$base64Script = [Convert]::ToBase64String([System.Text.Encoding]::UTF8.GetBytes($unixScript))

$remoteCommandOneLine = "TMP_SCRIPT=/tmp/sf6-remote-update-`$`$.sh; trap 'rm -f /tmp/sf6-remote-update-`$`$.sh' EXIT; printf '%s' '$base64Script' | base64 -d > `$TMP_SCRIPT && chmod +x `$TMP_SCRIPT && REMOTE_DIR='$RemoteDir' REPO_URL='$RepoUrl' BRANCH='$Branch' APP_PORT='$AppPort' bash `$TMP_SCRIPT"

Write-Host "[SSH] 正在连接服务器 ${ServerUser}@${ServerHost} ..." -ForegroundColor Cyan
Write-Host "      >>> 请在下方提示处输入服务器 root 密码（输入时屏幕上不会显示字符，输完按回车即可）<<<" -ForegroundColor Yellow
Write-Host ""

& ssh -t -p $ServerPort `
    -o ServerAliveInterval=30 `
    -o ServerAliveCountMax=20 `
    -o StrictHostKeyChecking=accept-new `
    "${ServerUser}@${ServerHost}" `
    $remoteCommandOneLine

$sshExit = $LASTEXITCODE
Write-Host ""
if ($sshExit -eq 0) {
    Write-Host "[DONE] 服务器更新流程已成功完成！" -ForegroundColor Green
} else {
    Write-Host "[FAIL] 部署过程中出现错误（退出码: $sshExit），请查看上方日志。" -ForegroundColor Red
    exit $sshExit
}
