# VideoFly Dev Server with Proxy
# This script sets up proxy for Google OAuth in China

$ErrorActionPreference = "Stop"

# Proxy configuration
$PROXY_PORT = "8890"
$PROXY_URL = "http://127.0.0.1:$PROXY_PORT"

# Set environment variables
$env:HTTP_PROXY = $PROXY_URL
$env:HTTPS_PROXY = $PROXY_URL

Write-Host "🚀 Starting VideoFly with Google OAuth proxy support..." -ForegroundColor Green
Write-Host "📡 Proxy: $PROXY_URL" -ForegroundColor Cyan
Write-Host ""

# Check if proxy is accessible
try {
    $tcp = New-Object System.Net.Sockets.TcpClient
    $tcp.Connect("127.0.0.1", $PROXY_PORT)
    $tcp.Close()
    Write-Host "✅ Proxy is reachable on port $PROXY_PORT" -ForegroundColor Green
    Write-Host ""
} catch {
    Write-Host "❌ ERROR: Proxy is not reachable on port $PROXY_PORT" -ForegroundColor Red
    Write-Host "   Please check:" -ForegroundColor Yellow
    Write-Host "   1. Is Clash/Proxy running?" -ForegroundColor Yellow
    Write-Host "   2. Is the HTTP proxy port set to $PROXY_PORT?" -ForegroundColor Yellow
    Write-Host ""
    exit 1
}

# Start Next.js dev server
Write-Host "✨ Starting Next.js dev server..." -ForegroundColor Green
Write-Host ""
pnpm dev
