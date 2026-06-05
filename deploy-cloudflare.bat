@echo off
REM ========================================
REM Cloudflare Deployment Commands
REM ========================================

echo.
echo ========================================
echo   CLOUDFLARE PAGES DEPLOYMENT GUIDE
echo ========================================
echo.

:menu
echo.
echo Choose deployment method:
echo.
echo [1] Build Frontend (Local Test)
echo [2] Deploy to Cloudflare Pages (Direct)
echo [3] Git Push (GitHub Integration)
echo [4] View Deployment Logs
echo [5] Exit
echo.
set /p choice="Enter choice (1-5): "

if "%choice%"=="1" goto build
if "%choice%"=="2" goto deploy
if "%choice%"=="3" goto gitpush
if "%choice%"=="4" goto logs
if "%choice%"=="5" goto end

:build
echo.
echo Building frontend...
cd frontend
call npm install
call npm run build
echo.
echo ✅ Build complete! Output in: frontend/dist/client
echo.
pause
goto menu

:deploy
echo.
echo Deploying to Cloudflare Pages...
echo.
cd frontend
call wrangler pages deploy dist/client --project-name=streaming-platform-reba
echo.
echo ✅ Deployment complete!
echo 🌐 Visit: https://streaming-platform-reba.pages.dev
echo.
pause
goto menu

:gitpush
echo.
echo Pushing to GitHub...
echo.
cd ..
git add .
set /p message="Commit message: "
git commit -m "%message%"
git push origin main
echo.
echo ✅ Pushed to GitHub!
echo Cloudflare Pages will auto-deploy if connected.
echo.
pause
goto menu

:logs
echo.
echo Opening Cloudflare Pages dashboard...
start https://dash.cloudflare.com/65c12b8d31fe8a33511cca0c62f532d1/pages
echo.
pause
goto menu

:end
echo.
echo Goodbye!
echo.
