@echo off
REM VideoFly Dev Server with Proxy
REM Start this file to run VideoFly with Google OAuth support

setlocal enabledelayedexpansion

REM Proxy configuration
set PROXY_PORT=8890
set PROXY_URL=http://127.0.0.1:%PROXY_PORT%

REM Set environment variables
set HTTP_PROXY=%PROXY_URL%
set HTTPS_PROXY=%PROXY_URL%

echo.
echo ============================================
echo  VideoFly Dev Server with Proxy
echo ============================================
echo.
echo Proxy: %PROXY_URL%
echo.

REM Check if proxy is reachable
powershell -Command "$tcp = New-Object System.Net.Sockets.TcpClient; try { $tcp.Connect('127.0.0.1', %PROXY_PORT%); $tcp.Close(); Write-Host '✓ Proxy is reachable' -ForegroundColor Green } catch { Write-Host '✗ Proxy is NOT reachable' -ForegroundColor Red; exit 1 }"

if errorlevel 1 (
    echo.
    echo ERROR: Proxy is not reachable on port %PROXY_PORT%
    echo Please check:
    echo   1. Is Clash/Proxy running?
    echo   2. Is the HTTP proxy port set to %PROXY_PORT%?
    echo.
    pause
    exit /b 1
)

echo.
echo Starting Next.js dev server...
echo.
pnpm dev

pause
