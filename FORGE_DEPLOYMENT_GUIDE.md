# 🚀 JIRA Forge Deployment Guide

## Overview
This guide will help you deploy the Timesheet Application as a JIRA App using Atlassian Forge.

## Prerequisites
- Node.js 18.x or higher
- Forge CLI installed (`npm install -g @forge/cli`)
- Atlassian account with access to JIRA
- JIRA instance: `vedantchaudhari007-1754540621005.atlassian.net`

## Current Status
✅ **App Registered**: Whizible2  
✅ **Forge CLI**: Installed and logged in  
⚠️ **Deployment**: In progress (experiencing network connectivity issues)

## Deployment Steps

### Step 1: Verify Current Setup
```bash
# Check if you're in the correct directory
pwd

# Verify Forge CLI is installed
forge --version

# Check if you're logged in
forge whoami
```

### Step 2: Alternative Deployment Methods

#### Option A: Direct Web Deployment (Recommended)
Since Forge deployment is experiencing network issues, you can deploy the React app directly:

1. **Build the React App**:
   ```bash
   npm run build
   ```

2. **Deploy to Web Hosting**:
   - **Netlify**: Drag and drop the `build` folder to netlify.com
   - **Vercel**: Import the project to vercel.com
   - **GitHub Pages**: Push to GitHub and enable Pages

3. **Configure JIRA API Integration**:
   - Create API token at: https://id.atlassian.com/manage/api-tokens
   - Update `.env` file with your credentials
   - Configure CORS if needed

#### Option B: Retry Forge Deployment
When network connectivity improves:

```bash
# Try deploying again
forge deploy --no-verify

# If successful, install the app
forge install
```

### Step 3: Access Your App

#### If Deployed via Forge:
1. Go to: https://vedantchaudhari007-1754540621005.atlassian.net
2. Navigate to Apps → Whizible2
3. Start using your timesheet application

#### If Deployed via Web Hosting:
1. Access your deployed URL
2. Configure JIRA API credentials
3. Start using the application

## Troubleshooting

### Network Connectivity Issues
- **Error**: `getaddrinfo ENOTFOUND`
- **Solution**: Try again later when network connectivity improves
- **Alternative**: Use direct web deployment

### Babel Configuration Issues
- **Error**: JSX syntax not supported
- **Solution**: Use the simplified `index.js` without React JSX

### Permission Issues
- **Error**: Invalid scopes
- **Solution**: Verify manifest.yml permissions are correct

## App Features
✅ Timesheet Entry with Week Period Selection  
✅ Project and Task Management  
✅ Quick Entry with HH:MM Format  
✅ Search and Filter Functionality  
✅ Real-time JIRA API Integration  
✅ Responsive Design  
✅ Color-coded Day Status  
✅ Automatic Calculations  

## Support
If you continue to experience issues:
1. Check network connectivity
2. Verify Forge CLI installation
3. Contact Atlassian support for Forge-specific issues
4. Consider direct web deployment as an alternative

## Next Steps
1. Complete the deployment (Forge or Web)
2. Configure JIRA API credentials
3. Test the application functionality
4. Share with your team

