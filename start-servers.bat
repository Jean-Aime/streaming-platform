@echo off
title Streaming Platform — Starting Servers
color 0A

echo.
echo  ============================================
echo   STREAMING PLATFORM — DEV SERVERS
echo  ============================================
echo.

:: Kill anything already on port 3000 and 8080
echo  Clearing ports 3000 and 8080...
for /f "tokens=5" %%a in ('netstat -aon 2^>nul ^| findstr ":3000 "') do (
    taskkill /F /PID %%a >nul 2>&1
)
for /f "tokens=5" %%a in ('netstat -aon 2^>nul ^| findstr ":8080 "') do (
    taskkill /F /PID %%a >nul 2>&1
)
echo  Done.
echo.

:: Start Backend — new persistent window
echo  Starting Backend  (port 3000)...
start "BACKEND ^| NestJS :3000" /D "%~dp0backend" cmd /k "node dist\main.js"

:: Wait for backend to initialize
echo  Waiting for backend to start...
timeout /t 5 /nobreak >nul

:: Start Frontend — new persistent window
echo  Starting Frontend (port 8080)...
start "FRONTEND ^| Vite :8080" /D "%~dp0frontend" cmd /k "node_modules\.bin\vite.cmd dev --port 8080"

echo.
echo  ============================================
echo.
echo  Both servers are running in separate windows.
echo.
echo  Frontend:  http://localhost:8080
echo  Backend:   http://localhost:3000
echo  API Docs:  http://localhost:3000/api/docs
echo.
echo  CREDENTIALS:
echo    Admin : admin@streaming.local / Admin@123456
echo    User  : demo@streaming.local  / User@123456
echo.
echo  Closing this window will NOT stop the servers.
echo  Close the individual server windows to stop them.
echo  ============================================
echo.
pause
