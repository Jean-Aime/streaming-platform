@echo off
REM Streaming Platform - GitHub Push Script
REM Run this script to push code to GitHub

cd /d e:\xampp\htdocs\streaming-platform-new

echo.
echo ========================================
echo Streaming Platform - GitHub Push
echo ========================================
echo.

REM Step 1: Check git status
echo Step 1: Checking git status...
git status
echo.

REM Step 2: Add remote (replace with your repository URL)
echo Step 2: Adding GitHub remote...
REM IMPORTANT: Replace the URL below with your actual GitHub repository URL
REM Example: git remote add origin https://github.com/Jean-Aime/streaming-platform.git
git remote add origin https://github.com/Jean-Aime/streaming-platform.git
echo.

REM Step 3: Verify remote
echo Step 3: Verifying remote...
git remote -v
echo.

REM Step 4: Push to GitHub
echo Step 4: Pushing to GitHub...
echo NOTE: You may be prompted for GitHub credentials
echo Use your Personal Access Token as password
echo.
git push -u origin main

echo.
echo ========================================
echo Push Complete!
echo ========================================
echo.
echo Verify at: https://github.com/Jean-Aime/streaming-platform
echo.
pause
