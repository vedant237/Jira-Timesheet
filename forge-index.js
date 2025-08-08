// Forge-specific resolver function
export async function handler(event, context) {
  return {
    statusCode: 200,
    headers: {
      'Content-Type': 'text/html',
      'Access-Control-Allow-Origin': '*',
    },
    body: `
      <!DOCTYPE html>
      <html lang="en">
        <head>
          <meta charset="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <title>Timesheet App - JIRA Integration</title>
          <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body { 
              font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif; 
              background: #f4f5f7;
              color: #172b4d;
            }
            .container { 
              max-width: 1200px; 
              margin: 0 auto; 
              padding: 40px 20px; 
            }
            .header {
              text-align: center;
              margin-bottom: 40px;
            }
            .header h1 {
              color: #0052cc;
              font-size: 32px;
              margin-bottom: 10px;
            }
            .header p {
              color: #6b778c;
              font-size: 16px;
            }
            .app-container {
              background: white;
              border-radius: 8px;
              padding: 30px;
              box-shadow: 0 2px 8px rgba(0,0,0,0.1);
              margin-bottom: 30px;
            }
            .feature-list {
              list-style: none;
              margin: 20px 0;
            }
            .feature-list li {
              padding: 10px 0;
              border-bottom: 1px solid #f0f0f0;
              display: flex;
              align-items: center;
            }
            .feature-list li:before {
              content: "✓";
              color: #36b37e;
              font-weight: bold;
              margin-right: 10px;
            }
            .jira-info {
              background: #deebff;
              border: 1px solid #b3d4ff;
              border-radius: 4px;
              padding: 15px;
              margin: 20px 0;
            }
            .status {
              display: inline-block;
              background: #36b37e;
              color: white;
              padding: 8px 16px;
              border-radius: 4px;
              font-size: 14px;
              font-weight: 500;
            }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>📊 Timesheet Application</h1>
              <p>Integrated with your JIRA instance</p>
              <span class="status">Ready for Deployment</span>
            </div>
            
            <div class="app-container">
              <h2>🚀 Application Features</h2>
              <ul class="feature-list">
                <li>Timesheet Entry with Week Period Selection</li>
                <li>Project and Task Management</li>
                <li>Quick Entry with HH:MM Format</li>
                <li>Search and Filter Functionality</li>
                <li>Real-time JIRA API Integration</li>
                <li>Responsive Design for All Devices</li>
                <li>Color-coded Day Status (Working, Holiday, Leave, Weekly Off)</li>
                <li>Automatic Calculations and Validations</li>
              </ul>
            </div>
            
            <div class="jira-info">
              <h3>🔗 JIRA Integration Details</h3>
              <p><strong>Instance:</strong> vedantchaudhari007-1754540621005.atlassian.net</p>
              <p><strong>Status:</strong> Configured and Ready</p>
              <p><strong>API Access:</strong> Enabled for Projects, Issues, and Worklogs</p>
            </div>
            
            <div class="app-container">
              <h2>📋 Next Steps</h2>
              <p>Your timesheet application is ready to be deployed as a JIRA app. Once deployed, you'll be able to:</p>
              <ul class="feature-list">
                <li>Access the app directly from your JIRA instance</li>
                <li>Manage timesheets for all your projects</li>
                <li>Track work hours with real-time JIRA integration</li>
                <li>Generate reports and analytics</li>
              </ul>
            </div>
          </div>
        </body>
      </html>
    `
  };
}

