# 🚀 Deployment Guide - Timesheet JIRA App

This guide will walk you through deploying your timesheet application as a JIRA app using Forge.

## 📋 Prerequisites

### Required Tools
- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **Git** (for version control)
- **Atlassian Forge CLI** (for Forge deployment)

### Required Accounts
- **Atlassian Forge Account**: https://forge.atlassian.com
- **JIRA Cloud Instance**: Access to a JIRA Cloud instance
- **GitHub/GitLab Account**: For code repository (optional)

## 🔧 Step 1: Environment Setup

### Install Forge CLI
```bash
npm install -g @forge/cli
```

### Login to Forge
```bash
forge login
```

### Verify Installation
```bash
forge whoami
```

## 🏗️ Step 2: Project Configuration

### 1. Update Environment Variables
Edit the `.env` file with your specific values:

```bash
# For Forge deployment (leave empty for now)
REACT_APP_FORGE_APP_ID=

# For direct API integration (if needed)
REACT_APP_JIRA_URL=https://your-domain.atlassian.net
REACT_APP_JIRA_USERNAME=your-email@company.com
REACT_APP_JIRA_API_TOKEN=your-api-token

# Development settings
REACT_APP_USE_MOCK_DATA=false
REACT_APP_DEBUG_MODE=true
```

### 2. Build the Application
```bash
npm run build
```

### 3. Verify Build Output
Ensure the `build/` directory contains:
- `index.html`
- `static/` folder with CSS and JS files

## 🚀 Step 3: Forge Deployment

### 1. Register Your App
```bash
forge register
```
This will:
- Create a new Forge app
- Generate a unique app ID
- Update your `manifest.yml` file

### 2. Update App ID in Environment
Copy the generated app ID from the registration output and update:
- `manifest.yml` file
- `.env` file (REACT_APP_FORGE_APP_ID)

### 3. Deploy to Forge
```bash
forge deploy
```

### 4. Install in JIRA
```bash
forge install
```

## 🔍 Step 4: Verification

### 1. Check Deployment Status
```bash
forge status
```

### 2. View App Logs
```bash
forge logs
```

### 3. Test the Application
- Navigate to your JIRA instance
- Go to Apps → Manage apps
- Find your timesheet app
- Click on it to open

## 🛠️ Step 5: Troubleshooting

### Common Issues

#### 1. **Build Errors**
```bash
# Clean and rebuild
npm run build -- --clean
```

#### 2. **Deployment Failures**
```bash
# Check Forge status
forge status

# View detailed logs
forge logs --tail
```

#### 3. **Permission Errors**
- Verify all scopes in `manifest.yml`
- Check JIRA user permissions
- Ensure app is properly installed

#### 4. **API Connection Issues**
- Verify JIRA instance URL
- Check API token validity
- Test API endpoints manually

## 🔄 Step 6: Updates and Maintenance

### Deploy Updates
```bash
# Make your changes
# Build the application
npm run build

# Deploy updates
forge deploy
```

### Monitor Performance
```bash
# View app metrics
forge metrics

# Check error logs
forge logs --level=error
```

## 📊 Step 7: Production Checklist

### ✅ **Pre-Deployment**
- [ ] All environment variables configured
- [ ] Application builds successfully
- [ ] All tests pass
- [ ] Code reviewed and approved

### ✅ **Deployment**
- [ ] Forge CLI installed and logged in
- [ ] App registered with Forge
- [ ] Application deployed successfully
- [ ] App installed in JIRA instance

### ✅ **Post-Deployment**
- [ ] Application loads without errors
- [ ] User authentication works
- [ ] Projects and tasks load correctly
- [ ] Timesheet functionality works
- [ ] Worklog entries are created/updated

### ✅ **Monitoring**
- [ ] Error logging configured
- [ ] Performance monitoring active
- [ ] User feedback collection setup
- [ ] Backup procedures in place

## 🎯 Alternative: Direct API Integration

If you prefer not to use Forge, you can deploy the app directly:

### 1. **Build for Production**
```bash
npm run build
```

### 2. **Deploy to Web Server**
- Upload `build/` contents to your web server
- Configure CORS if needed
- Set up environment variables

### 3. **Configure JIRA API**
- Generate API token from Atlassian
- Update environment variables
- Test API connectivity

## 🔐 Security Considerations

### Forge Deployment
- ✅ Authentication handled by Forge
- ✅ Secure API communication
- ✅ Automatic token management

### Direct Deployment
- 🔒 Secure API token storage
- 🔒 HTTPS required
- 🔒 CORS configuration
- 🔒 Rate limiting implementation

## 📈 Performance Optimization

### Build Optimization
```bash
# Analyze bundle size
npm run build -- --analyze

# Optimize for production
npm run build -- --optimize
```

### Runtime Optimization
- Enable caching
- Implement lazy loading
- Optimize API calls
- Monitor performance metrics

## 🆘 Support and Resources

### Documentation
- [Forge Documentation](https://developer.atlassian.com/platform/forge/)
- [JIRA REST API](https://developer.atlassian.com/cloud/jira/platform/rest/v3/)
- [React Documentation](https://reactjs.org/docs/)

### Community Support
- [Atlassian Community](https://community.atlassian.com/)
- [Forge Developer Forum](https://community.developer.atlassian.com/)

### Troubleshooting Tools
```bash
# Forge CLI help
forge --help

# Check app status
forge status

# View app logs
forge logs

# Test API connectivity
curl -u username:token https://your-domain.atlassian.net/rest/api/3/myself
```

## 🎉 Success Indicators

### ✅ **Working Deployment**
- App loads in JIRA without errors
- User can log in and see their data
- Projects and tasks load correctly
- Timesheet entries save to JIRA
- No console errors or warnings

### ✅ **Performance Metrics**
- Initial load time < 3 seconds
- API response time < 1 second
- Smooth user interactions
- No timeout errors

### ✅ **User Experience**
- Intuitive interface
- Clear error messages
- Responsive design
- Consistent functionality

---

## 🚀 Ready to Deploy?

Your timesheet application is now ready for deployment! Follow the steps above to get it running in your JIRA instance.

**Need help?** Check the troubleshooting section or refer to the comprehensive documentation in `JIRA_API_INTEGRATION.md`.

