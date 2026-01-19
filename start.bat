@echo off
setlocal enabledelayedexpansion

echo ========================================
echo Starting Streamify Video Call Project
echo ========================================

REM Kill any existing Node processes
echo Cleaning up existing processes...
taskkill /F /IM node.exe 2>nul

REM Wait a moment for ports to free up
timeout /t 2 /nobreak

echo.
echo Starting Backend Server (Port 5001)...
cd /d "%~dp0backend"
start cmd /k npm run dev

REM Wait for backend to start
timeout /t 3 /nobreak

echo.
echo Starting Frontend Server (Port 5173)...
cd /d "%~dp0frontend"
start cmd /k npm run dev

echo.
echo ========================================
echo ✓ Both servers are starting...
echo Frontend: http://localhost:5173
echo Backend: http://localhost:5001
echo ========================================
echo.
pause
