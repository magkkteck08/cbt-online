@echo off
title School CBT Launcher
color 0A

echo ======================================================
echo      SCHOOL CBT SYSTEM - STARTING UP... 🚀
echo ======================================================
echo.

:: 1. Start Backend Server (Using 'node' for offline safety)
echo 1. Starting Database & Server...
start "CBT Backend" cmd /k "cd backend && node server.js"

:: 2. Wait 5 seconds
timeout /t 5 >nul

:: 3. Start Frontend Website
echo 2. Opening Teacher Dashboard...
start "CBT Frontend" cmd /k "cd frontend && npm start"

echo.
echo ======================================================
echo      ✅ SYSTEM IS LIVE!
echo ======================================================
echo.
echo TEACHER: Use this computer.
echo STUDENTS: Connect to the IP Address below:
echo.
ipconfig | findstr "IPv4"
echo.
echo ======================================================
pause