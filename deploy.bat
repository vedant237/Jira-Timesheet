@echo off
setlocal enabledelayedexpansion

REM 🚀 Timesheet JIRA App Deployment Script for Windows
REM This script automates the deployment process for the timesheet application

echo 🚀 Starting Timesheet JIRA App Deployment...

REM Colors for output (Windows doesn't support ANSI colors in batch, but we can use echo)
set "INFO=[INFO]"
set "SUCCESS=[SUCCESS]"
set "WARNING=[WARNING]"
set "ERROR=[ERROR]"

echo ==========================================
echo 🚀 Timesheet JIRA App Deployment
echo ==========================================

REM Check if Node.js is installed
echo %INFO% Checking Node.js installation...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo %ERROR% Node.js is not installed. Please install Node.js v16 or higher.
    pause
    exit /b 1
)

for /f "tokens=2 delims=." %%i in ('node --version') do set NODE_VERSION=%%i
if %NODE_VERSION% LSS 16 (
    echo %ERROR% Node.js version 16 or higher is required.
    pause
    exit /b 1
)

echo %SUCCESS% Node.js is installed

REM Check if npm is installed
echo %INFO% Checking npm installation...
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo %ERROR% npm is not installed. Please install npm.
    pause
    exit /b 1
)

echo %SUCCESS% npm is installed

REM Check if Forge CLI is installed
echo %INFO% Checking Forge CLI installation...
forge --version >nul 2>&1
if %errorlevel% neq 0 (
    echo %WARNING% Forge CLI is not installed. Installing now...
    npm install -g @forge/cli
)

echo %SUCCESS% Forge CLI is installed

REM Check environment configuration
echo %INFO% Checking environment configuration...
if not exist ".env" (
    echo %WARNING% .env file not found. Creating from template...
    copy env.example .env
    echo %WARNING% Please update .env file with your configuration values
)

echo %SUCCESS% Environment configuration checked

REM Install dependencies
echo %INFO% Installing project dependencies...
npm install
if %errorlevel% neq 0 (
    echo %ERROR% Failed to install dependencies.
    pause
    exit /b 1
)

echo %SUCCESS% Dependencies installed successfully

REM Build the application
echo %INFO% Building the application...
npm run build
if %errorlevel% neq 0 (
    echo %ERROR% Build failed. Check the build output above.
    pause
    exit /b 1
)

if exist "build" (
    echo %SUCCESS% Application built successfully
) else (
    echo %ERROR% Build directory not found. Build may have failed.
    pause
    exit /b 1
)

REM Ask user if they want to deploy to Forge
echo.
set /p DEPLOY_FORGE="Do you want to deploy to Forge? (y/n): "
if /i "%DEPLOY_FORGE%"=="y" (
    echo %INFO% Deploying to Forge...
    
    REM Check if user is logged in
    forge whoami >nul 2>&1
    if %errorlevel% neq 0 (
        echo %WARNING% Not logged in to Forge. Please run 'forge login' first.
        goto :end
    )
    
    REM Deploy the application
    forge deploy
    if %errorlevel% neq 0 (
        echo %ERROR% Deployment failed. Check the output above.
        goto :end
    )
    
    echo %SUCCESS% Application deployed to Forge successfully
    
    REM Ask if user wants to install in JIRA
    echo.
    set /p INSTALL_JIRA="Do you want to install the app in JIRA? (y/n): "
    if /i "%INSTALL_JIRA%"=="y" (
        echo %INFO% Installing app in JIRA...
        forge install
        if %errorlevel% neq 0 (
            echo %ERROR% Installation failed. Check the output above.
            goto :end
        )
        echo %SUCCESS% App installed in JIRA successfully
    )
)

:end
echo.
echo ==========================================
echo %SUCCESS% Deployment process completed!
echo ==========================================
echo.
echo 📋 Next Steps:
echo 1. Update your .env file with your JIRA configuration
echo 2. Test the application in your JIRA instance
echo 3. Check the logs if you encounter any issues: forge logs
echo 4. Refer to DEPLOYMENT_GUIDE.md for detailed instructions
echo.
pause

