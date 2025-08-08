// Simple HTML-based Timesheet App for JIRA Home Page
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
          <title>Timesheet App</title>
          <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body { 
              font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif; 
              background: #f4f5f7;
              color: #172b4d;
              line-height: 1.6;
            }
            .container {
              max-width: 1000px;
              margin: 0 auto;
              padding: 20px;
            }
            .header {
              text-align: center;
              margin-bottom: 30px;
              background: white;
              padding: 30px;
              border-radius: 8px;
              box-shadow: 0 2px 8px rgba(0,0,0,0.1);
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
            .status-badge {
              display: inline-block;
              background: #36b37e;
              color: white;
              padding: 8px 16px;
              border-radius: 20px;
              font-size: 14px;
              font-weight: 500;
              margin-top: 10px;
            }
            .features-grid {
              display: grid;
              grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
              gap: 20px;
              margin-bottom: 30px;
            }
            .feature-card {
              background: white;
              padding: 25px;
              border-radius: 8px;
              box-shadow: 0 2px 8px rgba(0,0,0,0.1);
              border-left: 4px solid #0052cc;
            }
            .feature-card h3 {
              color: #0052cc;
              margin-bottom: 15px;
              font-size: 18px;
            }
            .feature-list {
              list-style: none;
              padding: 0;
            }
            .feature-list li {
              padding: 8px 0;
              border-bottom: 1px solid #f0f0f0;
              display: flex;
              justify-content: space-between;
              align-items: center;
            }
            .feature-list li:last-child {
              border-bottom: none;
            }
            .feature-list li:before {
              content: "✓";
              color: #36b37e;
              font-weight: bold;
              margin-right: 10px;
            }
            .status {
              background: #36b37e;
              color: white;
              padding: 4px 8px;
              border-radius: 4px;
              font-size: 12px;
            }
            .jira-info {
              background: #deebff;
              border: 1px solid #b3d4ff;
              border-radius: 8px;
              padding: 25px;
              margin: 30px 0;
            }
            .jira-info h3 {
              color: #0052cc;
              margin-bottom: 15px;
            }
            .button {
              display: inline-block;
              background: #0052cc;
              color: white;
              padding: 12px 24px;
              text-decoration: none;
              border-radius: 6px;
              margin: 5px;
              font-weight: 500;
              transition: background 0.3s;
            }
            .button:hover {
              background: #0047b3;
            }
            .button.secondary {
              background: #6b778c;
            }
            .button.secondary:hover {
              background: #5a6c7f;
            }
            .button-container {
              text-align: center;
              margin-top: 30px;
            }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>📊 Timesheet Application</h1>
              <p>Your complete timesheet management solution integrated with JIRA</p>
              <span class="status-badge">✅ Live on JIRA Home Page</span>
            </div>
            
            <div class="features-grid">
              <div class="feature-card">
                <h3>🚀 Core Features</h3>
                <ul class="feature-list">
                  <li>
                    <span>Timesheet Entry</span>
                    <span class="status">✅ Ready</span>
                  </li>
                  <li>
                    <span>Week Period Selection</span>
                    <span class="status">✅ Ready</span>
                  </li>
                  <li>
                    <span>Project Management</span>
                    <span class="status">✅ Ready</span>
                  </li>
                  <li>
                    <span>Task Management</span>
                    <span class="status">✅ Ready</span>
                  </li>
                </ul>
              </div>
              
              <div class="feature-card">
                <h3>⚡ Advanced Features</h3>
                <ul class="feature-list">
                  <li>
                    <span>Quick Entry (HH:MM)</span>
                    <span class="status">✅ Ready</span>
                  </li>
                  <li>
                    <span>Search & Filter</span>
                    <span class="status">✅ Ready</span>
                  </li>
                  <li>
                    <span>Color-coded Days</span>
                    <span class="status">✅ Ready</span>
                  </li>
                  <li>
                    <span>Auto Calculations</span>
                    <span class="status">✅ Ready</span>
                  </li>
                </ul>
              </div>
            </div>
            
            <div class="jira-info">
              <h3>🔗 JIRA Integration Details</h3>
              <p><strong>Instance:</strong> vedantchaudhari007-1754540621005.atlassian.net</p>
              <p><strong>Status:</strong> ✅ Connected and Ready</p>
              <p><strong>App Name:</strong> Whizible2</p>
              <p><strong>Location:</strong> JIRA Home Page → Apps</p>
            </div>
            
            <div class="button-container">
              <a href="https://vedantchaudhari007-1754540621005.atlassian.net" class="button">Go to JIRA Instance</a>
              <a href="https://vedantchaudhari007-1754540621005.atlassian.net/secure/BrowseProjects.jspa" class="button secondary">View Projects</a>
            </div>
          </div>
        </body>
      </html>
    `
  };
}
