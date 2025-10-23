# AI Code Analyzer - Quick Start Guide
# This script provides helpful commands to start your application

Write-Host "🚀 AI Code Analyzer - Quick Start" -ForegroundColor Cyan
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "Choose an option:" -ForegroundColor Yellow
Write-Host "1. Build Docker Image" -ForegroundColor White
Write-Host "2. Test Docker Setup" -ForegroundColor White
Write-Host "3. Install Backend Dependencies" -ForegroundColor White
Write-Host "4. Install Frontend Dependencies" -ForegroundColor White
Write-Host "5. Start Backend Server" -ForegroundColor White
Write-Host "6. Start Frontend Server" -ForegroundColor White
Write-Host "7. Run Full System Test" -ForegroundColor White
Write-Host "8. Show Startup Commands (Copy & Paste)" -ForegroundColor White
Write-Host "Q. Quit" -ForegroundColor Gray
Write-Host ""

$choice = Read-Host "Enter your choice"

switch ($choice) {
    "1" {
        Write-Host "`nBuilding Docker Image..." -ForegroundColor Green
        Set-Location "Code-Execution-Engine\multi-lang-runner"
        docker build -t multi-lang-runner:latest .
        Set-Location "..\..\"
        Write-Host "`n✅ Docker image built successfully!" -ForegroundColor Green
        Write-Host "Press any key to exit..."
        $null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
    }
    "2" {
        Write-Host "`nTesting Docker setup..." -ForegroundColor Green
        $code = [Convert]::ToBase64String([System.Text.Encoding]::UTF8.GetBytes("print('Hello from Docker!')"))
        Write-Host "`nRunning Python test:" -ForegroundColor Yellow
        docker run --rm -e CODE_TO_EXECUTE_B64=$code multi-lang-runner:latest python
        Write-Host "`n✅ If you see 'Hello from Docker!' above, it works!" -ForegroundColor Green
        Write-Host "Press any key to exit..."
        $null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
    }
    "3" {
        Write-Host "`nInstalling backend dependencies..." -ForegroundColor Green
        Set-Location "backend"
        npm install
        Set-Location ".."
        Write-Host "`n✅ Backend dependencies installed!" -ForegroundColor Green
        Write-Host "Press any key to exit..."
        $null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
    }
    "4" {
        Write-Host "`nInstalling frontend dependencies..." -ForegroundColor Green
        Set-Location "frontend"
        npm install
        Set-Location ".."
        Write-Host "`n✅ Frontend dependencies installed!" -ForegroundColor Green
        Write-Host "Press any key to exit..."
        $null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
    }
    "5" {
        Write-Host "`nStarting backend server..." -ForegroundColor Green
        Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Yellow
        Set-Location "backend"
        npm run dev
    }
    "6" {
        Write-Host "`nStarting frontend server..." -ForegroundColor Green
        Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Yellow
        Set-Location "frontend"
        npm run dev
    }
    "7" {
        Write-Host "`nRunning full system test..." -ForegroundColor Green
        .\test-setup.ps1
        Write-Host "Press any key to exit..."
        $null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
    }
    "8" {
        Write-Host "`n📋 Copy and paste these commands in separate terminals:" -ForegroundColor Cyan
        Write-Host "`n--- Terminal 1 (Backend) ---" -ForegroundColor Yellow
        Write-Host "cd backend" -ForegroundColor White
        Write-Host "npm run dev" -ForegroundColor White
        
        Write-Host "`n--- Terminal 2 (Frontend) ---" -ForegroundColor Yellow
        Write-Host "cd frontend" -ForegroundColor White
        Write-Host "npm run dev" -ForegroundColor White
        
        Write-Host "`n--- Browser ---" -ForegroundColor Yellow
        Write-Host "http://localhost:3000" -ForegroundColor White
        
        Write-Host "`n💡 Tips:" -ForegroundColor Cyan
        Write-Host "• Make sure Docker Desktop is running" -ForegroundColor Gray
        Write-Host "• Backend runs on port 8000" -ForegroundColor Gray
        Write-Host "• Frontend runs on port 3000" -ForegroundColor Gray
        Write-Host "• Keep both terminals running" -ForegroundColor Gray
        
        Write-Host "`nPress any key to exit..."
        $null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
    }
    "Q" {
        Write-Host "`nGoodbye! 👋" -ForegroundColor Green
    }
    default {
        Write-Host "`n❌ Invalid choice" -ForegroundColor Red
    }
}
