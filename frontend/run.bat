@echo off
echo Starting Nova Frontend...
echo.

REM Check if node_modules exists
if not exist node_modules (
    echo node_modules not found. Running npm install...
    npm install
)

REM Check if .env.local exists
if not exist .env.local (
    echo WARNING: .env.local not found!
    echo Copying from .env.example...
    copy .env.example .env.local
)

REM Start the development server
echo Frontend starting on http://localhost:3000
echo Press Ctrl+C to stop
echo.
npm run dev
