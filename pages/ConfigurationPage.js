/**
 * Configuration Page Object Model
 * Manages MCP configuration operations
 */

class ConfigurationPage {
  constructor(page) {
    this.page = page;
    this.baseURL = 'http://localhost:8000';
    
    // Selectors
    this.configForm = '[data-testid="config-form"]';
    this.serverNameInput = '[data-testid="server-name"]';
    this.serverHostInput = '[data-testid="server-host"]';
    this.serverPortInput = '[data-testid="server-port"]';
    this.saveButton = 'button:has-text("Save Configuration")';
    this.successMessage = '[data-testid="success-message"]';
    this.validationError = '[data-testid="validation-error"]';
  }

  /**
   * Navigate to configuration page
   */
  async navigateToConfig() {
    await this.page.goto(`${this.baseURL}/configuration`);
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Fill configuration form
   */
  async fillConfigForm(config) {
    if (config.serverName) {
      await this.page.fill(this.serverNameInput, config.serverName);
    }
    
    if (config.serverHost) {
      await this.page.fill(this.serverHostInput, config.serverHost);
    }
    
    if (config.serverPort) {
      await this.page.fill(this.serverPortInput, config.serverPort.toString());
    }
  }

  /**
   * Save configuration
   */
  async saveConfiguration() {
    await this.page.click(this.saveButton);
    
    // Wait for success message
    try {
      await this.page.waitForSelector(this.successMessage, { timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Get validation errors
   */
  async getValidationErrors() {
    try {
      const errors = await this.page.locator(this.validationError).allTextContents();
      return errors;
    } catch {
      return [];
    }
  }

  /**
   * Check if configuration is valid
   */
  async isConfigurationValid() {
    const errors = await this.getValidationErrors();
    return errors.length === 0;
  }

  /**
   * Load default configuration
   */
  async loadDefaultConfig() {
    const defaultButton = this.page.locator('button:has-text("Load Defaults")');
    await defaultButton.click();
    await this.page.waitForTimeout(500);
  }

  /**
   * Export configuration
   */
  async exportConfiguration() {
    const exportButton = this.page.locator('button:has-text("Export")');
    await exportButton.click();
    
    // Wait for download
    const downloadPromise = this.page.waitForEvent('download');
    await downloadPromise;
  }

  /**
   * Get current configuration values
   */
  async getCurrentConfig() {
    const serverName = await this.page.inputValue(this.serverNameInput);
    const serverHost = await this.page.inputValue(this.serverHostInput);
    const serverPort = await this.page.inputValue(this.serverPortInput);
    
    return {
      serverName,
      serverHost,
      serverPort: parseInt(serverPort)
    };
  }
}

module.exports = ConfigurationPage;
