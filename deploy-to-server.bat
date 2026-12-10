@echo off
chcp 65001 >nul
title SF6 Solution - 一键更新到服务器 (45.151.133.174)
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0scripts\deploy-server.ps1"
echo.
pause
