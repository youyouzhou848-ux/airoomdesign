# Install undici for Google OAuth proxy support

Write-Host "==================================" -ForegroundColor Cyan
Write-Host " Installing undici for Google OAuth" -ForegroundColor Cyan
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""

# Step 1: Check if node_modules exists
if (Test-Path "node_modules") {
    Write-Host "[1/3] node_modules exists" -ForegroundColor Green
} else {
    Write-Host "[1/3] Creating node_modules..." -ForegroundColor Yellow
    New-Item -ItemType Directory -Path "node_modules" | Out-Null
}

# Step 2: Try to install undici using different methods
Write-Host "[2/3] Attempting to install undici..." -ForegroundColor Yellow
Write-Host ""

# Method 1: pnpm
Write-Host "Method 1: pnpm add undici --save-dev" -ForegroundColor Gray
pnpm add undici@6.20.1 --save-dev 2>&1 | Out-Null

if ($LASTEXITCODE -eq 0) {
    Write-Host "✓ Success with pnpm!" -ForegroundColor Green
} else {
    Write-Host "✗ pnpm failed, trying npm..." -ForegroundColor Yellow

    # Method 2: npm
    Write-Host "Method 2: npm install undici --save-dev" -ForegroundColor Gray
    npm install undici@6.20.1 --save-dev --legacy-peer-deps 2>&1 | Out-Null

    if ($LASTEXITCODE -eq 0) {
        Write-Host "✓ Success with npm!" -ForegroundColor Green
    } else {
        Write-Host "✗ npm also failed" -ForegroundColor Red
        Write-Host ""
        Write-Host "Manual installation required:" -ForegroundColor Red
        Write-Host "1. Delete node_modules folder" -ForegroundColor Yellow
        Write-Host "2. Run: pnpm install" -ForegroundColor Yellow
        Write-Host "3. Then: pnpm add undici --save-dev" -ForegroundColor Yellow
        exit 1
    }
}

Write-Host ""

# Step 3: Verify installation
Write-Host "[3/3] Verifying installation..." -ForegroundColor Yellow

if (Test-Path "node_modules\undici\package.json") {
    Write-Host "✓ undici installed successfully!" -ForegroundColor Green
    Write-Host ""
    Write-Host "Location: node_modules\undici\package.json" -ForegroundColor Gray
    Write-Host ""
    Write-Host "==================================" -ForegroundColor Cyan
    Write-Host " Installation Complete!" -ForegroundColor Green
    Write-Host "==================================" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "Next steps:" -ForegroundColor White
    Write-Host "1. Run: pnpm dev" -ForegroundColor Cyan
    Write-Host "2. Look for: '[Auth] ✅ Global proxy configured'" -ForegroundColor Cyan
    Write-Host "3. Test Google OAuth login" -ForegroundColor Cyan
    Write-Host ""
} else {
    Write-Host "✗ Installation failed - undici not found" -ForegroundColor Red
    Write-Host ""
    Write-Host "Please try manually:" -ForegroundColor Yellow
    Write-Host "1. Remove node_modules: rm -r node_modules" -ForegroundColor Gray
    Write-Host "2. Remove pnpm lock: rm pnpm-lock.yaml (if exists)" -ForegroundColor Gray
    Write-Host "3. Install: pnpm install" -ForegroundColor Gray
    Write-Host "4. Add undici: pnpm add undici --save-dev" -ForegroundColor Gray
    exit 1
}
