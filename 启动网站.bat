@echo off
chcp 65001 >nul
title 首连电气 - Shoulian Electric

echo.
echo ⚡ 正在启动杭州首连电气网站...
echo.

cd /d "%~dp0"

:: Check if port 3000 is already in use
netstat -ano | findstr ":3000" | findstr "LISTENING" >nul
if %errorlevel% equ 0 (
    echo ✓ 服务器已在运行，直接打开浏览器...
    start http://localhost:3000
    goto :end
)

:: Start dev server
echo ⏳ 正在启动开发服务器...
start "首连电气-服务器" /MIN cmd /c "cd /d "%CD%" && npm run dev"

:: Wait for server to be ready
echo ⏳ 等待服务器就绪...
:wait
timeout /t 2 /nobreak >nul
curl -s http://localhost:3000 >nul 2>&1
if %errorlevel% neq 0 goto wait

echo ✓ 服务器就绪，打开网站...
start http://localhost:3000

:end
echo.
echo 首连电气网站已启动！
echo 浏览器访问: http://localhost:3000
echo.
echo 关闭此窗口不会停止服务器。
echo 要停止服务器，请关闭 "首连电气-服务器" 窗口或运行 停止服务器.bat
pause
