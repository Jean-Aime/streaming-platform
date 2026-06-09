@echo off
echo ====================================
echo Streaming Platform - Database Setup
echo ====================================
echo.

cd backend

echo [1/3] Installing dependencies...
call npm install
if errorlevel 1 (
    echo ERROR: Failed to install dependencies
    pause
    exit /b 1
)

echo.
echo [2/3] Running Prisma migrations...
call npx prisma migrate dev --name init
if errorlevel 1 (
    echo ERROR: Failed to run migrations
    pause
    exit /b 1
)

echo.
echo [3/3] Seeding database with sample data...
call npx prisma db seed
if errorlevel 1 (
    echo WARNING: Seed failed, trying enhanced seed...
    call npx ts-node prisma/seed-enhanced.ts
)

echo.
echo ====================================
echo Database setup complete!
echo ====================================
echo.
echo Test Credentials:
echo User: test@example.com / password123
echo Admin: admin@example.com / password123
echo.
echo Press any key to exit...
pause > nul
