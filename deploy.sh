#!/bin/bash

# 🚀 Timesheet JIRA App Deployment Script
# This script automates the deployment process for the timesheet application

set -e  # Exit on any error

echo "🚀 Starting Timesheet JIRA App Deployment..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if Node.js is installed
check_node() {
    print_status "Checking Node.js installation..."
    if ! command -v node &> /dev/null; then
        print_error "Node.js is not installed. Please install Node.js v16 or higher."
        exit 1
    fi
    
    NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
    if [ "$NODE_VERSION" -lt 16 ]; then
        print_error "Node.js version 16 or higher is required. Current version: $(node -v)"
        exit 1
    fi
    
    print_success "Node.js $(node -v) is installed"
}

# Check if npm is installed
check_npm() {
    print_status "Checking npm installation..."
    if ! command -v npm &> /dev/null; then
        print_error "npm is not installed. Please install npm."
        exit 1
    fi
    
    print_success "npm $(npm -v) is installed"
}

# Check if Forge CLI is installed
check_forge() {
    print_status "Checking Forge CLI installation..."
    if ! command -v forge &> /dev/null; then
        print_warning "Forge CLI is not installed. Installing now..."
        npm install -g @forge/cli
    fi
    
    print_success "Forge CLI is installed"
}

# Install dependencies
install_dependencies() {
    print_status "Installing project dependencies..."
    npm install
    print_success "Dependencies installed successfully"
}

# Build the application
build_app() {
    print_status "Building the application..."
    npm run build
    
    if [ -d "build" ]; then
        print_success "Application built successfully"
    else
        print_error "Build failed. Check the build output above."
        exit 1
    fi
}

# Check environment configuration
check_env() {
    print_status "Checking environment configuration..."
    
    if [ ! -f ".env" ]; then
        print_warning ".env file not found. Creating from template..."
        cp env.example .env
        print_warning "Please update .env file with your configuration values"
    fi
    
    print_success "Environment configuration checked"
}

# Deploy to Forge
deploy_forge() {
    print_status "Deploying to Forge..."
    
    # Check if user is logged in
    if ! forge whoami &> /dev/null; then
        print_warning "Not logged in to Forge. Please run 'forge login' first."
        return 1
    fi
    
    # Deploy the application
    forge deploy
    
    if [ $? -eq 0 ]; then
        print_success "Application deployed to Forge successfully"
    else
        print_error "Deployment failed. Check the output above."
        return 1
    fi
}

# Install in JIRA
install_jira() {
    print_status "Installing app in JIRA..."
    
    forge install
    
    if [ $? -eq 0 ]; then
        print_success "App installed in JIRA successfully"
    else
        print_error "Installation failed. Check the output above."
        return 1
    fi
}

# Main deployment process
main() {
    echo "=========================================="
    echo "🚀 Timesheet JIRA App Deployment"
    echo "=========================================="
    
    # Pre-deployment checks
    check_node
    check_npm
    check_forge
    check_env
    
    # Build and deploy
    install_dependencies
    build_app
    
    # Ask user if they want to deploy to Forge
    echo ""
    read -p "Do you want to deploy to Forge? (y/n): " -n 1 -r
    echo ""
    
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        deploy_forge
        
        # Ask if user wants to install in JIRA
        echo ""
        read -p "Do you want to install the app in JIRA? (y/n): " -n 1 -r
        echo ""
        
        if [[ $REPLY =~ ^[Yy]$ ]]; then
            install_jira
        fi
    fi
    
    echo ""
    echo "=========================================="
    print_success "Deployment process completed!"
    echo "=========================================="
    echo ""
    echo "📋 Next Steps:"
    echo "1. Update your .env file with your JIRA configuration"
    echo "2. Test the application in your JIRA instance"
    echo "3. Check the logs if you encounter any issues: forge logs"
    echo "4. Refer to DEPLOYMENT_GUIDE.md for detailed instructions"
    echo ""
}

# Run the main function
main "$@"

