@echo off
chcp 65001 >nul
title 部署到 GitHub Pages

echo.
echo ╔══════════════════════════════════════════╗
echo ║   首连电气 - 部署到 GitHub Pages       ║
echo ╚══════════════════════════════════════════╝
echo.

cd /d "%~dp0"

:: Check git
git --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [错误] 未找到 Git，请先安装 Git
    pause
    exit /b 1
)

:: Build check
if not exist "out" (
    echo [信息] 正在构建静态网站...
    call npm run build
    if %errorlevel% neq 0 (
        echo [错误] 构建失败
        pause
        exit /b 1
    )
)

:: Ask for repo URL
echo.
echo 请先在 GitHub 上创建一个新仓库：
echo   1. 打开 https://github.com/new
echo   2. 仓库名输入: shoulian-electric
echo   3. 不要勾选任何初始化选项（README等都不选）
echo   4. 点击 Create repository
echo.
set /p REPO_URL="请输入你的仓库地址 (如 https://github.com/用户名/shoulian-electric.git): "

if "%REPO_URL%"=="" (
    echo [错误] 未输入仓库地址
    pause
    exit /b 1
)

:: Add remote and push
echo.
echo [信息] 正在推送代码到 GitHub...
git remote remove origin 2>nul
git remote add origin %REPO_URL%
git branch -M main

:: Commit any remaining changes
git add -A
git commit -m "Ready for GitHub Pages deployment" 2>nul

echo [信息] 推送中，可能需要输入 GitHub 用户名和密码...
git push -u origin main

if %errorlevel% neq 0 (
    echo.
    echo [提示] 推送失败，可能是认证问题。
    echo 请使用 GitHub Personal Access Token：
    echo   1. 打开 https://github.com/settings/tokens
    echo   2. 生成新 token（勾选 repo 权限）
    echo   3. 用户名填你的 GitHub 用户名
    echo   4. 密码填刚才生成的 token
    echo.
    pause
    exit /b 1
)

echo.
echo ╔══════════════════════════════════════════╗
echo ║  代码已推送成功！                      ║
echo ║                                        ║
echo ║  接下来启用 GitHub Pages：             ║
echo ║  1. 打开仓库 Settings - Pages          ║
echo ║  2. Source 选 "GitHub Actions"         ║
echo ║  3. 等待 Action 自动部署完成           ║
echo ║                                        ║
echo ║  部署完成后访问：                      ║
echo ║  https://用户名.github.io/shoulian-electric ║
echo ╚══════════════════════════════════════════╝
echo.
pause
