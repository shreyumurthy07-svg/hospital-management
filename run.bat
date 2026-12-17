@echo off
title MediConnect — Healthcare Application Launcher
color 0A

echo ============================================================
echo   MediConnect: AI-Powered Specialist Doctor Finder
echo ============================================================
echo.

cd /d "%~dp0"

echo [1/3] Checking Node.js installation...
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not found in PATH!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo [2/3] Installing Client dependencies (if needed)...
cd client
if not exist node_modules (
    echo Installing client npm packages...
    call npm install
)

echo [3/3] Installing Server dependencies (if needed)...
cd ..\server
if not exist node_modules (
    echo Installing server npm packages...
    call npm install
)

cd ..
echo.
echo ============================================================
echo   Starting Backend (Port 5000) and Frontend (Port 5173)...
echo ============================================================
echo.

start "MediConnect Server (Port 5000)" cmd /k "cd server && npm run dev"
timeout /t 3 /nobreak >nul
start "MediConnect Client (Port 5173)" cmd /k "cd client && npm run dev"

echo MediConnect is running!
echo Frontend: http://localhost:5173
echo Backend API: http://localhost:5000/api/health
echo.
echo Press any key to exit this launcher window...
pause >nul

