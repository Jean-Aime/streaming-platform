@echo off
cls
echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║      CLOUDFLARE PAGES - FRONTEND DEPLOYMENT                ║
echo ╚════════════════════════════════════════════════════════════╝
echo.

REM Check if wrangler is installed
where wrangler >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo ⚠️  Wrangler not found! Installing...
    echo.
    call npm install -g wrangler
    echo.
)

echo 📦 Step 1: Installing dependencies...
echo.
cd frontend
call npm install
if %ERRORLEVEL% NEQ 0 (
    echo ❌ npm install failed!
    pause
    exit /b 1
)

echo.
echo 🔨 Step 2: Building frontend...
echo.
call npm run build
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Build failed!
    pause
    exit /b 1
)

echo.
echo 🚀 Step 3: Deploying to Cloudflare Pages...
echo.
call wrangler pages deploy dist/client --project-name=streaming-platform-reba

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ╔════════════════════════════════════════════════════════════╗
    echo ║                  ✅ DEPLOYMENT SUCCESS!                    ║
    echo ╚════════════════════════════════════════════════════════════╝
    echo.
    echo 🌐 Your site is live at:
    echo    https://streaming-platform-reba.pages.dev
    echo.
    echo 📊 View dashboard:
    echo    https://dash.cloudflare.com/65c12b8d31fe8a33511cca0c62f532d1/pages
    echo.
) else (
    echo.
    echo ❌ Deployment failed!
    echo.
    echo 💡 Try:
    echo    1. Run: wrangler login
    echo    2. Run this script again
    echo.
)

cd ..
echo.
pause
