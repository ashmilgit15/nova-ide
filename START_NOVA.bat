@echo off
title Nova IDE Launcher
color 0B
echo.
echo  ███╗   ██╗ ██████╗ ██╗   ██╗ █████╗ 
echo  ████╗  ██║██╔═══██╗██║   ██║██╔══██╗
echo  ██╔██╗ ██║██║   ██║██║   ██║███████║
echo  ██║╚██╗██║██║   ██║╚██╗ ██╔╝██╔══██║
echo  ██║ ╚████║╚██████╔╝ ╚████╔╝ ██║  ██║
echo  ╚═╝  ╚═══╝ ╚═════╝   ╚═══╝  ╚═╝  ╚═╝
echo.
echo  Your Friendly AI Coding Assistant 💬
echo  ====================================
echo.

REM Check prerequisites
echo [1/4] Checking prerequisites...
python --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Python not found! Please install Python 3.9+
    pause
    exit /b 1
)

node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js not found! Please install Node.js 18+
    pause
    exit /b 1
)

echo ✓ Prerequisites OK
echo.

REM Check backend setup
echo [2/4] Checking backend setup...
if not exist backend\venv (
    echo Creating Python virtual environment...
    cd backend
    python -m venv venv
    call venv\Scripts\activate
    pip install -r requirements.txt
    cd ..
)

if not exist backend\.env (
    echo WARNING: backend\.env not found!
    echo Please copy backend\.env.example to backend\.env
    echo and add your GROQ_API_KEY
    pause
    exit /b 1
)

echo ✓ Backend configured
echo.

REM Check frontend setup
echo [3/4] Checking frontend setup...
if not exist frontend\node_modules (
    echo Installing frontend dependencies...
    cd frontend
    call npm install
    cd ..
)

if not exist frontend\.env.local (
    echo Creating frontend\.env.local...
    copy frontend\.env.example frontend\.env.local
)

echo ✓ Frontend configured
echo.

REM Start both servers
echo [4/4] Starting Nova IDE...
echo.
echo Backend will start on: http://localhost:8000
echo Frontend will start on: http://localhost:3000
echo.
echo Opening two terminal windows...
echo Press Ctrl+C in each terminal to stop servers
echo.

REM Start backend in new window
start "Nova Backend" cmd /k "cd backend && venv\Scripts\activate && python main.py"

REM Wait 3 seconds for backend to start
timeout /t 3 /nobreak >nul

REM Start frontend in new window
start "Nova Frontend" cmd /k "cd frontend && npm run dev"

REM Wait 5 seconds then open browser
timeout /t 5 /nobreak >nul
start http://localhost:3000

echo.
echo ✓ Nova IDE is starting!
echo.
echo Check the terminal windows for server status.
echo Your browser will open automatically.
echo.
echo To stop Nova:
echo - Close the terminal windows
echo - Or press Ctrl+C in each terminal
echo.
pause
