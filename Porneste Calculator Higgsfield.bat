@echo off
setlocal

cd /d "%~dp0"

where npm >nul 2>nul
if errorlevel 1 (
  echo Nu gasesc npm. Instaleaza Node.js de aici: https://nodejs.org/
  pause
  exit /b 1
)

if not exist "node_modules" (
  echo Instalez dependintele proiectului...
  call npm install
  if errorlevel 1 (
    echo Instalarea dependentelor a esuat.
    pause
    exit /b 1
  )
)

echo Pornesc Higgsfield Cost Calculator...
echo.
echo Daca browserul nu se deschide automat, intra aici:
echo http://127.0.0.1:5173/
echo.

start "" "http://127.0.0.1:5173/"
call npm run dev

pause
