/**
 * TAR Extraction Page Object Model
 * Handles archive extraction operations
 */

class ExtractionPage {
  constructor(page) {
    this.page = page;
    this.baseURL = 'http://localhost:8000';
    
    // Selectors
    this.fileUploadInput = '[data-testid="file-upload"]';
    this.extractButton = 'button:has-text("Extract Archive")';
    this.destinationPathInput = '[data-testid="destination-path"]';
    this.progressBar = '[data-testid="progress-bar"]';
    this.extractionStatus = '[data-testid="extraction-status"]';
    this.errorAlert = '[data-testid="error-alert"]';
    this.successAlert = '[data-testid="success-alert"]';
  }

  /**
   * Navigate to extraction page
   */
  async navigateToExtraction() {
    await this.page.goto(`${this.baseURL}/extraction`);
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Upload TAR archive
   */
  async uploadArchive(filePath) {
    const fileInput = this.page.locator(this.fileUploadInput);
    await fileInput.setInputFiles(filePath);
    
    // Wait for file to be selected
    await this.page.waitForTimeout(500);
  }

  /**
   * Set extraction destination path
   */
  async setDestinationPath(path) {
    await this.page.fill(this.destinationPathInput, path);
  }

  /**
   * Start extraction
   */
  async startExtraction() {
    await this.page.click(this.extractButton);
    
    // Wait for extraction to complete
    await this.page.waitForSelector(this.progressBar, { state: 'hidden', timeout: 30000 });
  }

  /**
   * Get extraction status
   */
  async getExtractionStatus() {
    const status = await this.page.locator(this.extractionStatus).textContent();
    return status || '';
  }

  /**
   * Check if extraction was successful
   */
  async isExtractionSuccessful() {
    try {
      await this.page.waitForSelector(this.successAlert, { timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Get extraction error message
   */
  async getExtractionError() {
    try {
      const error = await this.page.locator(this.errorAlert).textContent();
      return error || '';
    } catch {
      return '';
    }
  }

  /**
   * Get extraction progress
   */
  async getExtractionProgress() {
    try {
      const progressElement = this.page.locator(this.progressBar);
      const ariaValue = await progressElement.getAttribute('aria-valuenow');
      return parseInt(ariaValue || '0');
    } catch {
      return 0;
    }
  }

  /**
   * Wait for extraction completion
   */
  async waitForExtractionCompletion(timeout = 30000) {
    await this.page.waitForSelector(this.progressBar, { state: 'hidden', timeout });
  }

  /**
   * Cancel extraction
   */
  async cancelExtraction() {
    const cancelButton = this.page.locator('button:has-text("Cancel")');
    if (await cancelButton.isVisible()) {
      await cancelButton.click();
    }
  }
}

module.exports = ExtractionPage;
