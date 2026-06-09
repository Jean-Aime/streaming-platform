@echo off
echo ================================================
echo Streaming Platform - Full Stack Startup
echo ================================================
echo.
echo This will start both backend and frontend servers
echo.
echo Backend: http://localhost:3000
echo Frontend: http://localhost:8080
echo Swagger API Docs: http://localhost:3000/api/docs
echo.
echo Press CTRL+C in each window to stop servers
echo.
pause

echo.
echo [1/2] Starting Backend Server...
start "Streaming Platform Backend" cmd /k "cd backend && npm run start:dev"

timeout /t 5 /nobreak > nul

echo.
echo [2/2] Starting Frontend Server...
start "Streaming Platform Frontend" cmd /k "cd frontend && npm run dev"

echo.
echo ================================================
echo Both servers are starting...
echo ================================================
echo.
echo Backend will be available at: http://localhost:3000
echo Frontend will be available at: http://localhost:8080
echo API Documentation: http://localhost:3000/api/docs
echo.
echo Check the new windows for server status
echo.
echo Test Credentials:
echo User: test@example.com / password123
echo Admin: admin@example.com / password123
echo.
echo Press any key to exit this window (servers will keep running)...
pause > nul
