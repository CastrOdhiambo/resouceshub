@echo off
setlocal enabledelayedexpansion
title Interactive Resource Portal - Setup

echo ==========================================
echo   Interactive Resource ^& File Portal
echo   1-Click Setup (Windows)
echo ==========================================
echo.

REM --- Check for Node.js ---
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js was not found on this computer.
    echo.
    echo Please install Node.js ^(LTS version^) for free from:
    echo   https://nodejs.org/
    echo.
    echo After installing, close this window and double-click setup.bat again.
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('node -v') do set NODE_VERSION=%%i
echo [OK] Node.js found: %NODE_VERSION%

REM --- Check for npm ---
where npm >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] npm was not found. It should come with Node.js.
    echo Please reinstall Node.js from https://nodejs.org/
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('npm -v') do set NPM_VERSION=%%i
echo [OK] npm found: %NPM_VERSION%
echo.

REM --- Install dependencies ---
echo Installing dependencies... this may take a minute.
call npm install
if %errorlevel% neq 0 (
    echo [ERROR] npm install failed. Please check the messages above.
    pause
    exit /b 1
)
echo [OK] Dependencies installed.
echo.

REM --- Build the project ---
echo Building the production app...
call npm run build
if %errorlevel% neq 0 (
    echo [ERROR] Build failed. Please check the messages above.
    pause
    exit /b 1
)
echo [OK] Build complete.
echo.

REM --- Launch the app in a separate window, then open the browser ---
echo Starting the server at http://localhost:3000 ...
start "Resource Portal Server" cmd /k "npm run start"

echo Waiting for the server to come online...
timeout /t 5 /nobreak >nul

start "" http://localhost:3000

echo.
echo ==========================================
echo   The app is running at http://localhost:3000
echo   Keep the "Resource Portal Server" window open.
echo   Close that window to stop the server.
echo ==========================================
pause
