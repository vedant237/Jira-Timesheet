# JIRA API Integration Guide

This guide explains how to integrate the Timesheet application with JIRA APIs for fetching user data, projects, and tasks.

## 🚀 Features

### ✅ **Real JIRA Data Integration**
- **Current User**: Fetches logged-in user information
- **User Projects**: Gets all accessible software projects
- **Project Tasks**: Retrieves assigned issues/tasks for each project
- **Worklog Management**: Add, update, and delete worklog entries
- **Timesheet Data**: Fetch and save timesheet data for specific date ranges

### ✅ **Forge-Ready Architecture**
- **Authentication**: Handled by Forge platform
- **API Endpoints**: Uses relative URLs for Forge deployment
- **Error Handling**: Comprehensive error management
- **Loading States**: Professional loading and error UI

## 📋 Prerequisites

### For Forge Deployment:
1. **Atlassian Forge Account**: Set up at https://forge.atlassian.com
2. **JIRA Instance**: Access to a JIRA Cloud or Server instance
3. **Forge CLI**: Install Atlassian Forge CLI

### For Direct API Integration:
1. **JIRA API Token**: Generate from https://id.atlassian.com/manage-profile/security/api-tokens
2. **JIRA Instance URL**: Your JIRA instance URL
3. **User Permissions**: Appropriate permissions to access projects and issues

## 🔧 Setup Instructions

### 1. Environment Configuration

Copy `env.example` to `.env` and configure:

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

### 2. Forge Deployment Setup

#### Install Forge CLI:
```bash
npm install -g @forge/cli
```

#### Login to Forge:
```bash
forge login
```

#### Register your app:
```bash
forge register
```

#### Deploy to Forge:
```bash
forge deploy
```

### 3. Direct API Integration Setup

#### Generate API Token:
1. Go to https://id.atlassian.com/manage-profile/security/api-tokens
2. Click "Create API token"
3. Give it a label (e.g., "Timesheet App")
4. Copy the token

#### Configure Environment:
```bash
REACT_APP_JIRA_URL=https://your-domain.atlassian.net
REACT_APP_JIRA_USERNAME=your-email@company.com
REACT_APP_JIRA_API_TOKEN=your-api-token
```

## 🔌 API Endpoints Used

### User Management
- `GET /rest/api/3/myself` - Get current user information
- `GET /rest/api/3/project` - Get user's accessible projects

### Issue Management
- `POST /rest/api/3/search` - Search for issues with JQL
- `GET /rest/api/3/issue/{issueKey}` - Get specific issue details

### Worklog Management
- `GET /rest/api/3/issue/{issueKey}/worklog` - Get worklog entries
- `POST /rest/api/3/issue/{issueKey}/worklog` - Add worklog entry
- `PUT /rest/api/3/issue/{issueKey}/worklog/{worklogId}` - Update worklog
- `DELETE /rest/api/3/issue/{issueKey}/worklog/{worklogId}` - Delete worklog

## 📊 Data Flow

### 1. **Initial Load**
```
App Component → useJiraData Hook → JiraApiService
```

### 2. **Data Fetching Sequence**
```
1. Fetch Current User
2. Fetch User Projects
3. Fetch Project Issues/Tasks
4. Combine Data for UI
```

### 3. **Timesheet Operations**
```
User Input → Format Data → JIRA API → Update Worklogs
```

## 🛠️ Key Components

### `src/utils/jiraApi.js`
- **JiraApiService Class**: Main API service
- **Authentication**: Handles auth headers
- **Error Handling**: Comprehensive error management
- **Data Formatting**: Converts between app and JIRA formats

### `src/hooks/useJiraData.js`
- **React Hook**: Manages JIRA data state
- **Loading States**: Handles loading and error states
- **Data Caching**: Efficient data management
- **Refresh Logic**: Data refresh functionality

### `src/App.js`
- **Integration Point**: Uses JIRA data hook
- **UI States**: Loading, error, and success states
- **User Display**: Shows logged-in user info

## 🔍 API Methods

### User Data
```javascript
// Get current user
const user = await jiraApiService.getCurrentUser();

// Get user projects
const projects = await jiraApiService.getUserProjects();
```

### Issue Management
```javascript
// Get project issues
const issues = await jiraApiService.getProjectIssues('PROJECT-KEY');

// Search issues with JQL
const searchResults = await jiraApiService.searchIssues('project = PROJECT-KEY');
```

### Worklog Operations
```javascript
// Add worklog
await jiraApiService.addWorklog('ISSUE-KEY', '2h 30m', 'Comment', new Date());

// Update worklog
await jiraApiService.updateWorklog('ISSUE-KEY', 'worklogId', '3h 45m', 'Updated comment');

// Delete worklog
await jiraApiService.deleteWorklog('ISSUE-KEY', 'worklogId');
```

### Timesheet Data
```javascript
// Get timesheet data for date range
const timesheetData = await jiraApiService.getTimesheetData(startDate, endDate);

// Save timesheet data
const results = await jiraApiService.saveTimesheetData(timesheetEntries);
```

## 🎯 JQL Queries Used

### Project Issues (Assigned to Current User)
```sql
project = PROJECT-KEY AND status != Done AND status != Closed AND assignee = currentUser()
```

### All Project Issues
```sql
project = PROJECT-KEY AND status != Done AND status != Closed
```

### Custom Search
```sql
project = PROJECT-KEY AND assignee = currentUser() AND created >= -30d
```

## 🔐 Authentication

### Forge Deployment
- **Automatic**: Handled by Forge platform
- **Headers**: Minimal headers required
- **Scopes**: Defined in manifest.yml

### Direct API Integration
- **Basic Auth**: Username + API Token
- **Headers**: Authorization header with base64 encoded credentials
- **CORS**: May require proxy configuration

## 🚨 Error Handling

### Common Errors
- **401 Unauthorized**: Invalid credentials
- **403 Forbidden**: Insufficient permissions
- **404 Not Found**: Resource doesn't exist
- **429 Too Many Requests**: Rate limiting

### Error Recovery
- **Automatic Retry**: For transient errors
- **User Feedback**: Clear error messages
- **Refresh Option**: Manual data refresh
- **Fallback Data**: Mock data for development

## 🧪 Testing

### Development Mode
```bash
# Use mock data
REACT_APP_USE_MOCK_DATA=true

# Enable debug mode
REACT_APP_DEBUG_MODE=true
```

### API Testing
```bash
# Test API connectivity
curl -u username:api-token https://your-domain.atlassian.net/rest/api/3/myself
```

## 📈 Performance Optimization

### Data Caching
- **Project Data**: Cached for session
- **User Data**: Cached until refresh
- **Issue Data**: Cached with refresh option

### Batch Operations
- **Worklog Updates**: Batch processing
- **Issue Fetching**: Parallel requests
- **Error Handling**: Graceful degradation

## 🔧 Troubleshooting

### Common Issues

#### 1. **Authentication Errors**
```
Error: Failed to fetch user data: 401
```
**Solution**: Check API token and username

#### 2. **Permission Errors**
```
Error: Failed to fetch projects: 403
```
**Solution**: Verify user has project access

#### 3. **CORS Errors**
```
Error: CORS policy blocked request
```
**Solution**: Use proxy or Forge deployment

#### 4. **Rate Limiting**
```
Error: 429 Too Many Requests
```
**Solution**: Implement request throttling

### Debug Mode
```javascript
// Enable debug logging
if (process.env.REACT_APP_DEBUG_MODE === 'true') {
  console.log('API Request:', request);
  console.log('API Response:', response);
}
```

## 📚 Additional Resources

- [JIRA REST API Documentation](https://developer.atlassian.com/cloud/jira/platform/rest/v3/)
- [Forge Documentation](https://developer.atlassian.com/platform/forge/)
- [JQL Reference](https://confluence.atlassian.com/jirasoftwarecloud/advanced-searching-764478330.html)

## 🎉 Success Indicators

### ✅ **Working Integration**
- User data loads successfully
- Projects and tasks appear in UI
- Timesheet entries save to JIRA
- Worklog entries are created/updated

### ✅ **Performance**
- Initial load < 3 seconds
- API responses < 1 second
- Smooth user experience
- No timeout errors

### ✅ **Reliability**
- 99%+ uptime
- Graceful error handling
- Data consistency
- Backup/fallback options

