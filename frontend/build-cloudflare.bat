@echo off
echo Building for Cloudflare Pages...

REM Clean previous build
if exist .cloudflare rmdir /s /q .cloudflare
if exist dist rmdir /s /q dist

REM Run vite build
call npm run build

REM Create Cloudflare Pages structure
mkdir .cloudflare
mkdir .cloudflare\_worker.js

REM Copy client assets (public files)
xcopy /E /I /Y dist\client .cloudflare

REM Copy server bundle
xcopy /E /I /Y dist\server .cloudflare\_worker.js

REM Copy the Pages Function
mkdir .cloudflare\functions
copy functions\[[path]].js .cloudflare\functions\

echo Build complete! Deploy with: wrangler pages deploy .cloudflare --project-name=streaming-platform-reba
