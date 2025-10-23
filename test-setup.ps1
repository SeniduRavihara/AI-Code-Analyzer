# Quick Test Script for AI Code Analyzer
# Run this in PowerShell to verify your setup

Write-Host "🧪 AI Code Analyzer - Quick Test Script" -ForegroundColor Cyan
Write-Host "=======================================" -ForegroundColor Cyan
Write-Host ""

# Test 1: Check Docker
Write-Host "Test 1: Checking Docker..." -ForegroundColor Yellow
try {
    docker --version | Out-Null
    Write-Host "✅ Docker is installed" -ForegroundColor Green
} catch {
    Write-Host "❌ Docker is not installed or not in PATH" -ForegroundColor Red
    exit 1
}

# Test 2: Check if Docker is running
Write-Host "`nTest 2: Checking if Docker is running..." -ForegroundColor Yellow
try {
    docker ps | Out-Null
    Write-Host "✅ Docker is running" -ForegroundColor Green
} catch {
    Write-Host "❌ Docker is not running. Please start Docker Desktop" -ForegroundColor Red
    exit 1
}

# Test 3: Check for multi-lang-runner image
Write-Host "`nTest 3: Checking for multi-lang-runner image..." -ForegroundColor Yellow
$image = docker images multi-lang-runner:latest --format "{{.Repository}}:{{.Tag}}"
if ($image -eq "multi-lang-runner:latest") {
    Write-Host "✅ multi-lang-runner:latest image found" -ForegroundColor Green
} else {
    Write-Host "❌ multi-lang-runner:latest image not found" -ForegroundColor Red
    Write-Host "   Please build it with: cd Code-Execution-Engine\multi-lang-runner; docker build -t multi-lang-runner:latest ." -ForegroundColor Yellow
    exit 1
}

# Test 4: Test Python execution in Docker
Write-Host "`nTest 4: Testing Python execution..." -ForegroundColor Yellow
$pythonCode = "print('Python test successful!')"
$encoded = [Convert]::ToBase64String([System.Text.Encoding]::UTF8.GetBytes($pythonCode))
$output = docker run --rm -e CODE_TO_EXECUTE_B64=$encoded multi-lang-runner:latest python 2>&1
if ($output -match "Python test successful!") {
    Write-Host "✅ Python execution works" -ForegroundColor Green
} else {
    Write-Host "❌ Python execution failed" -ForegroundColor Red
    Write-Host "   Output: $output" -ForegroundColor Red
}

# Test 5: Test Java execution in Docker
Write-Host "`nTest 5: Testing Java execution..." -ForegroundColor Yellow
$javaCode = "public class Main { public static void main(String[] args) { System.out.println(`"Java test successful!`"); } }"
$encoded = [Convert]::ToBase64String([System.Text.Encoding]::UTF8.GetBytes($javaCode))
$output = docker run --rm -e CODE_TO_EXECUTE_B64=$encoded multi-lang-runner:latest java 2>&1
if ($output -match "Java test successful!") {
    Write-Host "✅ Java execution works" -ForegroundColor Green
} else {
    Write-Host "❌ Java execution failed" -ForegroundColor Red
    Write-Host "   Output: $output" -ForegroundColor Red
}

# Test 6: Check if backend dependencies are installed
Write-Host "`nTest 6: Checking backend setup..." -ForegroundColor Yellow
if (Test-Path "backend\node_modules") {
    Write-Host "✅ Backend dependencies installed" -ForegroundColor Green
} else {
    Write-Host "⚠️  Backend dependencies not installed" -ForegroundColor Yellow
    Write-Host "   Run: cd backend; npm install" -ForegroundColor Yellow
}

# Test 7: Check if frontend dependencies are installed
Write-Host "`nTest 7: Checking frontend setup..." -ForegroundColor Yellow
if (Test-Path "frontend\node_modules") {
    Write-Host "✅ Frontend dependencies installed" -ForegroundColor Green
} else {
    Write-Host "⚠️  Frontend dependencies not installed" -ForegroundColor Yellow
    Write-Host "   Run: cd frontend; npm install" -ForegroundColor Yellow
}

# Test 8: Check if backend is running
Write-Host "`nTest 8: Checking if backend is running..." -ForegroundColor Yellow
try {
    $response = Invoke-WebRequest -Uri "http://localhost:8000/health" -TimeoutSec 2 -ErrorAction Stop
    if ($response.StatusCode -eq 200) {
        Write-Host "✅ Backend is running on port 8000" -ForegroundColor Green
    }
} catch {
    Write-Host "⚠️  Backend is not running" -ForegroundColor Yellow
    Write-Host "   Start it with: cd backend; npm run dev" -ForegroundColor Yellow
}

# Test 9: Check if frontend is running
Write-Host "`nTest 9: Checking if frontend is running..." -ForegroundColor Yellow
try {
    $response = Invoke-WebRequest -Uri "http://localhost:3000" -TimeoutSec 2 -ErrorAction Stop
    if ($response.StatusCode -eq 200) {
        Write-Host "✅ Frontend is running on port 3000" -ForegroundColor Green
    }
} catch {
    Write-Host "⚠️  Frontend is not running" -ForegroundColor Yellow
    Write-Host "   Start it with: cd frontend; npm run dev" -ForegroundColor Yellow
}

# Summary
Write-Host "`n========================================" -ForegroundColor Cyan
Write-Host "Test Summary" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "✅ = Passed | ❌ = Failed | ⚠️ = Warning" -ForegroundColor Gray
Write-Host ""
Write-Host "Next Steps:" -ForegroundColor Yellow
Write-Host "1. If any tests failed, follow the suggestions above" -ForegroundColor White
Write-Host "2. Start backend: cd backend; npm run dev" -ForegroundColor White
Write-Host "3. Start frontend (new terminal): cd frontend; npm run dev" -ForegroundColor White
Write-Host "4. Open browser: http://localhost:3000" -ForegroundColor White
Write-Host ""
Write-Host "🚀 Ready to code!" -ForegroundColor Green
