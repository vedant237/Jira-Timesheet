# 🕒 Timesheet JIRA App

A comprehensive timesheet management application built with React and integrated with JIRA APIs. This application allows users to log time against JIRA issues, manage projects, and track work hours efficiently.

## 🚀 Features

### ✅ **Core Functionality**
- **Timesheet Entry**: Log time against JIRA issues with HH:MM format
- **Project Management**: View and manage assigned projects
- **Task Tracking**: Track time against specific JIRA issues
- **Week View**: Calendar-based week selection and time tracking
- **Quick Entry**: Bulk time entry for multiple tasks
- **Search & Filter**: Search projects and tasks with real-time suggestions

### ✅ **JIRA Integration**
- **Real-time Data**: Fetches live data from JIRA APIs
- **User Authentication**: Secure authentication via Forge platform
- **Worklog Management**: Create, update, and delete worklog entries
- **Project Sync**: Automatic synchronization with JIRA projects
- **Issue Tracking**: Real-time issue status and assignment tracking

### ✅ **User Experience**
- **Responsive Design**: Works on desktop and mobile devices
- **Professional UI**: Clean, modern interface matching JIRA design
- **Loading States**: Professional loading and error handling
- **Auto-formatting**: Intelligent HH:MM input formatting
- **Validation**: Comprehensive input validation and error handling

## 📋 Prerequisites

### Required Software
- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **Git** (for version control)

### Required Accounts
- **Atlassian Forge Account**: https://forge.atlassian.com
- **JIRA Cloud Instance**: Access to a JIRA Cloud instance
- **JIRA API Token**: For direct API integration (optional)

## 🛠️ Installation

### 1. Clone the Repository
```bash
git clone <repository-url>
cd Timesheet
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment
```bash
# Copy environment template
copy env.example .env

# Edit .env file with your configuration
```

### 4. Start Development Server
```bash
npm start
```

The application will open at `http://localhost:3000`

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```bash
# For Forge deployment
REACT_APP_FORGE_APP_ID=your-forge-app-id

# For direct API integration
REACT_APP_JIRA_URL=https://your-domain.atlassian.net
REACT_APP_JIRA_USERNAME=your-email@company.com
REACT_APP_JIRA_API_TOKEN=your-api-token

# Development settings
REACT_APP_USE_MOCK_DATA=false
REACT_APP_DEBUG_MODE=true
```

### JIRA API Token Setup

1. Go to https://id.atlassian.com/manage-profile/security/api-tokens
2. Click "Create API token"
3. Give it a label (e.g., "Timesheet App")
4. Copy the token and add it to your `.env` file

## 🚀 Deployment

### Option 1: Forge Deployment (Recommended)

#### Quick Deployment
```bash
# Run the deployment script
./deploy.sh          # Linux/Mac
deploy.bat           # Windows
```

#### Manual Deployment
```bash
# Install Forge CLI
npm install -g @forge/cli

# Login to Forge
forge login

# Register your app
forge register

# Build the application
npm run build

# Deploy to Forge
forge deploy

# Install in JIRA
forge install
```

### Option 2: Direct Deployment

#### Build for Production
```bash
npm run build
```

#### Deploy to Web Server
1. Upload `build/` contents to your web server
2. Configure CORS if needed
3. Set up environment variables
4. Configure JIRA API access

## 📁 Project Structure

```
Timesheet/
├── src/
│   ├── components/
│   │   ├── TimesheetEntry.js      # Main timesheet component
│   │   ├── TimesheetCards.js      # Daily timesheet cards
│   │   ├── AppliedFilters.js      # Project/task filters
│   │   └── MyTimesheet.js         # Timesheet history
│   ├── hooks/
│   │   └── useJiraData.js         # JIRA data management hook
│   ├── utils/
│   │   └── jiraApi.js             # JIRA API service
│   └── App.js                     # Main application component
├── manifest.yml                   # Forge manifest file
├── package.json                   # Dependencies and scripts
├── env.example                    # Environment template
├── deploy.sh                      # Linux/Mac deployment script
├── deploy.bat                     # Windows deployment script
└── README.md                      # This file
```

## 🔌 API Integration

### JIRA API Endpoints Used

- **User Management**: `/rest/api/3/myself`
- **Project Management**: `/rest/api/3/project`
- **Issue Search**: `/rest/api/3/search`
- **Worklog Management**: `/rest/api/3/issue/{key}/worklog`

### Data Flow

1. **Authentication**: User authenticates via Forge or API token
2. **User Data**: Fetch current user information
3. **Projects**: Get user's accessible projects
4. **Issues**: Fetch assigned issues for each project
5. **Worklogs**: Manage time entries and worklogs

## 🎨 UI Components

### Timesheet Entry
- **Week Selection**: Calendar dropdown for week selection
- **Project Filters**: Left panel with project and task selection
- **Time Cards**: Daily cards with task-specific time inputs
- **Quick Entry**: Bulk time entry functionality
- **Search**: Real-time project and task search

### Applied Filters
- **Project List**: Hierarchical project and task display
- **Task Selection**: Checkbox-based task selection
- **Quick Entry**: HH:MM formatted time entry
- **Company Info**: Company branding and information

### Timesheet Cards
- **Daily Cards**: Monday to Friday time tracking cards
- **Task Inputs**: Individual task time input boxes
- **Color Coding**: Day type indicators (Working, Holiday, Leave, Weekly Off)
- **Validation**: Real-time input validation and formatting

## 🔐 Security

### Forge Deployment
- ✅ Authentication handled by Forge platform
- ✅ Secure API communication
- ✅ Automatic token management
- ✅ No API tokens required

### Direct Deployment
- 🔒 Secure API token storage
- 🔒 HTTPS required
- 🔒 CORS configuration
- 🔒 Rate limiting implementation

## 🧪 Testing

### Development Testing
```bash
# Start development server
npm start

# Run tests (if configured)
npm test

# Build for production
npm run build
```

### API Testing
```bash
# Test JIRA API connectivity
curl -u username:token https://your-domain.atlassian.net/rest/api/3/myself
```

## 🚨 Troubleshooting

### Common Issues

#### 1. **Build Errors**
```bash
# Clean and rebuild
npm run build -- --clean
```

#### 2. **API Connection Issues**
- Verify JIRA instance URL
- Check API token validity
- Ensure proper permissions

#### 3. **Forge Deployment Issues**
```bash
# Check Forge status
forge status

# View logs
forge logs
```

#### 4. **CORS Errors**
- Use Forge deployment (recommended)
- Configure CORS headers on server
- Use proxy configuration

## 📈 Performance

### Optimization Features
- **Code Splitting**: Lazy loading of components
- **Caching**: Efficient data caching and management
- **Bundle Optimization**: Optimized production builds
- **API Optimization**: Batch API calls and error handling

### Performance Metrics
- **Initial Load**: < 3 seconds
- **API Response**: < 1 second
- **Bundle Size**: Optimized for production
- **Memory Usage**: Efficient state management

## 🤝 Contributing

### Development Setup
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

### Code Standards
- Follow React best practices
- Use functional components with hooks
- Maintain consistent code formatting
- Add proper error handling
- Include comprehensive documentation

## 📚 Documentation

### Additional Resources
- [JIRA API Integration Guide](JIRA_API_INTEGRATION.md)
- [Deployment Guide](DEPLOYMENT_GUIDE.md)
- [Forge Documentation](https://developer.atlassian.com/platform/forge/)
- [JIRA REST API](https://developer.atlassian.com/cloud/jira/platform/rest/v3/)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

### Getting Help
- Check the troubleshooting section
- Review the documentation files
- Search existing issues
- Create a new issue with detailed information

### Community Resources
- [Atlassian Community](https://community.atlassian.com/)
- [Forge Developer Forum](https://community.developer.atlassian.com/)
- [React Documentation](https://reactjs.org/docs/)

---

## 🎉 Success!

Your timesheet application is now ready for deployment! 

**Quick Start:**
1. Configure your `.env` file
2. Run `npm start` for development
3. Use `deploy.bat` (Windows) or `./deploy.sh` (Linux/Mac) for deployment
4. Follow the [Deployment Guide](DEPLOYMENT_GUIDE.md) for detailed instructions

**Need help?** Check the documentation files or create an issue in the repository.
