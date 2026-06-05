@echo off
echo.
echo ========================================
echo   FRONTEND CLOUDFLARE DEPLOYMENT
echo ========================================
echo.

:menu
echo Choose an option:
echo.
echo [1] Build Frontend Locally
echo [2] Deploy to Cloudflare (Wrangler)
echo [3] Open Cloudflare Dashboard
echo [4] Exit
echo.
set /p choice="Enter choice (1-4): "

if "%choice%"=="1" goto build
if "%choice%"=="2" goto deploy
if "%choice%"=="3" goto dashboard
if "%choice%"=="4" goto end

:build
echo.
echo Building frontend...
echo.
cd frontend
call npm install
call npm run build
echo.
echo ✅ Build complete!
echo 📁 Output: frontend\dist\client
echo.
pause
goto menu

:deploy
echo.
echo Deploying to Cloudflare Pages...
echo.
cd frontend

REM Check if dist/client exists
if not exist "dist\client" (
    echo ❌ Build folder not found!
    echo Run option 1 first to build the project.
    pause
    goto menu
)

call wrangler pages deploy dist\client --project-name=streaming-platform-reba
echo.
echo ✅ Deployment complete!
echo 🌐 Visit: https://streaming-platform-reba.pages.dev
echo.
pause
goto menu

:dashboard
echo.
echo Opening Cloudflare Pages dashboard...
start https://dash.cloudflare.com/65c12b8d31fe8a33511cca0c62f532d1/pages
echo.
pause
goto menu

:end
echo.
echo Goodbye!
exit
