@echo off
chcp 65001 >nul
echo 正在停止服务器...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr ":3000" ^| findstr "LISTENING"') do (
    taskkill /PID %%a /F 2>nul
)
echo 服务器已停止
pause
