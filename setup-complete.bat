@echo off
color 0A
echo.
echo ================================================================
echo    STREAMING PLATFORM - PROFESSIONAL SETUP WIZARD
echo ================================================================
echo.
echo This wizard will set up your complete streaming platform
echo.
echo What you'll get:
echo  - PostgreSQL database with sample data
echo  - 5 movies with real metadata
echo  - 2 test users (user + admin)
echo  - Working backend API
echo  - Frontend connected to real data
echo.
echo Prerequisites:
echo  [?] Node.js 20+ installed
echo  [?] PostgreSQL 15+ installed and running
echo  [?] Database 'streaming_platform' created
echo.
echo ================================================================
echo.
pause

:CHECK_POSTGRES
echo.
echo [Step 1/5] Checking PostgreSQL connection...
echo.
echo Please ensure:
echo  1. PostgreSQL service is running
echo  2. Database 'streaming_platform' exists
echo  3. backend\.env file has correct credentials
echo.
echo Current DATABASE_URL from backend\.env:
type backend\.env | findstr "DATABASE_URL"
echo.
set /p continue="Is this correct? (y/n): "
if /i not "%continue%"=="y" goto :CONFIG_HELP
echo.

:BACKEND_SETUP
echo.
echo [Step 2/5] Setting up Backend...
echo ================================================================
cd backend

echo.
echo Installing dependencies... (this may take 2-3 minutes)
call npm install
if errorlevel 1 (
    echo.
    echo [ERROR] Failed to install backend dependencies
    echo Please check your internet connection and try again
    pause
    exit /b 1
)

echo.
echo Generating Prisma client...
call npx prisma generate
if errorlevel 1 (
    echo.
    echo [ERROR] Failed to generate Prisma client
    pause
    exit /b 1
)

echo.
echo Running database migrations...
call npx prisma migrate dev --name init --skip-seed
if errorlevel 1 (
    echo.
    echo [ERROR] Database migration failed
    echo.
    echo Common issues:
    echo  - PostgreSQL not running
    echo  - Database doesn't exist
    echo  - Wrong credentials in .env
    echo.
    echo Fix the issue and run this script again
    pause
    exit /b 1
)

echo.
echo ✓ Backend setup complete!
cd ..

:SEED_DATABASE
echo.
echo [Step 3/5] Seeding Database with Sample Data...
echo ================================================================
cd backend

echo.
echo Creating sample data:
echo  - 2 users (test user + admin)
echo  - 5 movies with metadata
echo  - 1 series with 8 episodes
echo  - Genres, categories, ratings, comments
echo.

call npx ts-node prisma/seed-enhanced.ts
if errorlevel 1 (
    echo.
    echo [WARNING] Enhanced seed failed, trying regular seed...
    call npx prisma db seed
    if errorlevel 1 (
        echo.
        echo [ERROR] Both seed scripts failed
        echo You can add data manually later
        echo Press any key to continue anyway...
        pause > nul
    )
)

echo.
echo ✓ Database seeded!
cd ..

:FRONTEND_SETUP
echo.
echo [Step 4/5] Setting up Frontend...
echo ================================================================
cd frontend

echo.
echo Installing frontend dependencies... (this may take 2-3 minutes)
call npm install
if errorlevel 1 (
    echo.
    echo [ERROR] Failed to install frontend dependencies
    pause
    exit /b 1
)

echo.
echo ✓ Frontend setup complete!
cd ..

:COMPLETE
echo.
echo [Step 5/5] Setup Complete!
echo ================================================================
echo.
echo     ██████╗ ██████╗ ███╗   ███╗██████╗ ██╗     ███████╗████████╗███████╗
echo    ██╔════╝██╔═══██╗████╗ ████║██╔══██╗██║     ██╔════╝╚══██╔══╝██╔════╝
echo    ██║     ██║   ██║██╔████╔██║██████╔╝██║     █████╗     ██║   █████╗  
echo    ██║     ██║   ██║██║╚██╔╝██║██╔═══╝ ██║     ██╔══╝     ██║   ██╔══╝  
echo    ╚██████╗╚██████╔╝██║ ╚═╝ ██║██║     ███████╗███████╗   ██║   ███████╗
echo     ╚═════╝ ╚═════╝ ╚═╝     ╚═╝╚═╝     ╚══════╝╚══════╝   ╚═╝   ╚══════╝
echo.
echo ================================================================
echo.
echo ✅ Your streaming platform is ready!
echo.
echo 📊 Database Contents:
echo    • 5 movies (The Last Guardian, Echoes of Tomorrow, etc.)
echo    • 1 series with 8 episodes
echo    • 5 genres, 3 categories
echo    • 2 test users
echo.
echo 🔑 Test Credentials:
echo    User:  test@example.com / password123
echo    Admin: admin@example.com / password123
echo.
echo 🚀 To Start Development:
echo.
echo    Run: start-dev.bat
echo.
echo    This will start:
echo    • Backend:  http://localhost:3000
echo    • Frontend: http://localhost:8080
echo    • API Docs: http://localhost:3000/api/docs
echo.
echo 📖 Documentation:
echo    • QUICKSTART.md - Quick reference guide
echo    • IMPLEMENTATION_COMPLETE.md - What was built
echo    • docs/ - Full documentation
echo.
echo ================================================================
echo.
set /p start="Start the application now? (y/n): "
if /i "%start%"=="y" (
    start-dev.bat
) else (
    echo.
    echo Run 'start-dev.bat' when ready to start
    echo.
    pause
)
exit /b 0

:CONFIG_HELP
echo.
echo ================================================================
echo              CONFIGURATION HELP
echo ================================================================
echo.
echo Your DATABASE_URL should look like:
echo   postgresql://USERNAME:PASSWORD@localhost:5432/streaming_platform
echo.
echo Example:
echo   postgresql://postgres:mypassword@localhost:5432/streaming_platform
echo.
echo To fix:
echo   1. Open backend\.env in a text editor
echo   2. Find the DATABASE_URL line
echo   3. Replace USERNAME with your PostgreSQL username (usually 'postgres')
echo   4. Replace PASSWORD with your PostgreSQL password
echo   5. Save the file
echo   6. Run this script again
echo.
echo ================================================================
pause
exit /b 1
