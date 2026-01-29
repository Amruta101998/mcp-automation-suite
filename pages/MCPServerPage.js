/**
 * MCP Server Page Object Model
 * Handles all interactions with MCP servers
 */

class MCPServerPage {
  constructor(page) {
    this.page = page;
    this.baseURL = 'http://localhost:8000';
    
    // Selectors
    this.serverStatusIndicator = '[data-testid="server-status"]';
    this.serverHealthCheck = '[data-testid="health-check"]';
    this.serverLogs = '[data-testid="server-logs"]';
    this.errorMessage = '[data-testid="error-message"]';
  }

  /**
   * Navigate to MCP server dashboard
   */
  async navigateToDashboard() {
    await this.page.goto(`${this.baseURL}/dashboard`);
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Check if MCP server is running
   */
  async isServerRunning() {
    try {
      const status = await this.page.locator(this.serverStatusIndicator).textContent();
      return status?.toLowerCase().includes('running') || false;
    } catch (error) {
      console.log('Server status check failed:', error.message);
      return false;
    }
  }

  /**
   * Get server health status
   */
  async getServerHealth() {
    await this.page.waitForSelector(this.serverHealthCheck, { timeout: 5000 });
    const healthStatus = await this.page.locator(this.serverHealthCheck).textContent();
    return healthStatus;
  }

  /**
   * Start MCP server
   */
  async startServer() {
    const startButton = this.page.locator('button:has-text("Start Server")');
    await startButton.click();
    
    // Wait for server to start
    await this.page.waitForTimeout(2000);
    
    // Verify server is running
    const isRunning = await this.isServerRunning();
    if (!isRunning) {
      throw new Error('Failed to start MCP server');
    }
  }

  /**
   * Stop MCP server
   */
  async stopServer() {
    const stopButton = this.page.locator('button:has-text("Stop Server")');
    await stopButton.click();
    
    // Wait for server to stop
    await this.page.waitForTimeout(1000);
  }

  /**
   * Get server logs
   */
  async getServerLogs() {
    const logs = await this.page.locator(this.serverLogs).textContent();
    return logs || '';
  }

  /**
   * Check for errors in server
   */
  async hasErrors() {
    try {
      const errorElement = await this.page.locator(this.errorMessage);
      return await errorElement.isVisible();
    } catch {
      return false;
    }
  }

  /**
   * Get error message
   */
  async getErrorMessage() {
    const error = await this.page.locator(this.errorMessage).textContent();
    return error || '';
  }

  /**
   * Restart MCP server
   */
  async restartServer() {
    await this.stopServer();
    await this.page.waitForTimeout(1000);
    await this.startServer();
  }

  /**
   * Get server configuration
   */
  async getServerConfig() {
    const configButton = this.page.locator('button:has-text("View Config")');
    await configButton.click();
    
    const configPanel = this.page.locator('[data-testid="config-panel"]');
    await configPanel.waitFor({ state: 'visible' });
    
    const configText = await configPanel.textContent();
    return JSON.parse(configText || '{}');
  }

  /**
   * Verify server connectivity
   */
  async verifyConnectivity() {
    const response = await this.page.request.get(`${this.baseURL}/api/health`);
    return response.ok;
  }
}

module.exports = MCPServerPage;
