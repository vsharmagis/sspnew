# Deploy SAI Super Pack to Netlify - Windows PowerShell Script
# Run: .\deploy.ps1

Write-Host ""
Write-Host "Deployment - SAI Super Pack to Netlify" -ForegroundColor Green
Write-Host "======================================" -ForegroundColor Green
Write-Host ""

# Step 1: Verify git status
Write-Host "Step 1: Checking git status..." -ForegroundColor Cyan
if ((git rev-parse --git-dir 2>$null) -eq ".git") {
    Write-Host "[OK] Git repository found" -ForegroundColor Green
} else {
    Write-Host "[ERROR] Not a git repository" -ForegroundColor Red
    exit 1
}
Write-Host ""

# Step 2: Check for uncommitted changes
Write-Host "Step 2: Checking for uncommitted changes..." -ForegroundColor Cyan
$changes = git status --porcelain
if ($changes) {
    Write-Host "[WARN] Uncommitted changes found. Committing..." -ForegroundColor Yellow
    git add .
    $timestamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
    git commit -m "Deployment updates: $timestamp"
}
Write-Host "[OK] All changes committed" -ForegroundColor Green
Write-Host ""

# Step 3: Verify production build
Write-Host "Step 3: Verifying production build..." -ForegroundColor Cyan
if (-not (Test-Path "dist")) {
    Write-Host "[WARN] dist folder not found. Running build..." -ForegroundColor Yellow
    npm run build
}
Write-Host "[OK] Production build ready" -ForegroundColor Green
Write-Host ""

# Step 4: Display deployment info
Write-Host "Step 4: Deployment Information" -ForegroundColor Cyan
$remote = (git remote get-url origin 2>$null) -replace '\s+$',''
if ($remote) {
    Write-Host "Repository: $remote"
} else {
    Write-Host "Repository: No remote configured yet"
}
$branch = (git branch --show-current) -replace '\s+$',''
Write-Host "Current branch: $branch"
$commit = git log -1 --pretty=format:'%h - %s'
Write-Host "Latest commit: $commit"
$distSize = (Get-ChildItem -Path dist -Recurse -File | Measure-Object -Property Length -Sum).Sum / 1MB
Write-Host "Build size: $([Math]::Round($distSize, 2)) MB"
Write-Host ""

# Step 5: GitHub push instructions
Write-Host "Step 5: Push to GitHub" -ForegroundColor Yellow
Write-Host "Commands to run:"
Write-Host "  git remote add origin https://github.com/YOUR_USERNAME/sai-super-pack.git"
Write-Host "  git branch -M main"
Write-Host "  git push -u origin main"
Write-Host ""

# Step 6: Deployment instructions
Write-Host "Step 6: Deploy on Netlify" -ForegroundColor Yellow
Write-Host ""
Write-Host "Option A - Via Netlify UI (RECOMMENDED):" -ForegroundColor Cyan
Write-Host "  1. Go to https://netlify.com"
Write-Host "  2. Click 'New site from Git'"
Write-Host "  3. Select GitHub"
Write-Host "  4. Choose your sai-super-pack repository"
Write-Host "  5. Netlify auto-configures from netlify.toml"
Write-Host "  6. Click 'Deploy Site'"
Write-Host ""
Write-Host "Option B - Via Netlify CLI:" -ForegroundColor Cyan
Write-Host "  npm install -g netlify-cli"
Write-Host "  netlify login"
Write-Host "  netlify deploy --prod"
Write-Host ""

Write-Host "======================================" -ForegroundColor Green
Write-Host "Deployment preparation COMPLETE!" -ForegroundColor Green
Write-Host "======================================" -ForegroundColor Green
Write-Host ""
