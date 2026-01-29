/**
 * Index Management Page Object Model
 * Handles index creation, updates, and queries
 */

class IndexManagementPage {
  constructor(page) {
    this.page = page;
    this.baseURL = 'http://localhost:8000';
    
    // Selectors
    this.createIndexButton = 'button:has-text("Create Index")';
    this.indexNameInput = '[data-testid="index-name"]';
    this.indexTypeSelect = '[data-testid="index-type"]';
    this.buildIndexButton = 'button:has-text("Build Index")';
    this.indexList = '[data-testid="index-list"]';
    this.indexStatus = '[data-testid="index-status"]';
    this.searchInput = '[data-testid="search-input"]';
    this.searchResults = '[data-testid="search-results"]';
    this.indexHealth = '[data-testid="index-health"]';
  }

  /**
   * Navigate to index management page
   */
  async navigateToIndexManagement() {
    await this.page.goto(`${this.baseURL}/indexes`);
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Create new index
   */
  async createIndex(indexName, indexType = 'standard') {
    await this.page.click(this.createIndexButton);
    
    // Fill index details
    await this.page.fill(this.indexNameInput, indexName);
    await this.page.selectOption(this.indexTypeSelect, indexType);
    
    // Submit
    const submitButton = this.page.locator('button:has-text("Create")');
    await submitButton.click();
    
    // Wait for creation
    await this.page.waitForTimeout(1000);
  }

  /**
   * Build index from extracted files
   */
  async buildIndex(indexName) {
    // Find and click build button for specific index
    const indexRow = this.page.locator(`text=${indexName}`);
    const buildButton = indexRow.locator('..').locator(this.buildIndexButton);
    
    await buildButton.click();
    
    // Wait for build to complete
    await this.page.waitForSelector('[data-testid="build-complete"]', { timeout: 60000 });
  }

  /**
   * Get index status
   */
  async getIndexStatus(indexName) {
    const indexRow = this.page.locator(`text=${indexName}`);
    const status = await indexRow.locator(this.indexStatus).textContent();
    return status || '';
  }

  /**
   * Check index health
   */
  async getIndexHealth(indexName) {
    const indexRow = this.page.locator(`text=${indexName}`);
    const health = await indexRow.locator(this.indexHealth).textContent();
    return health || '';
  }

  /**
   * Search in index
   */
  async searchIndex(query) {
    await this.page.fill(this.searchInput, query);
    
    // Wait for search results
    await this.page.waitForSelector(this.searchResults, { timeout: 5000 });
  }

  /**
   * Get search results
   */
  async getSearchResults() {
    const results = await this.page.locator(this.searchResults).allTextContents();
    return results;
  }

  /**
   * Delete index
   */
  async deleteIndex(indexName) {
    const indexRow = this.page.locator(`text=${indexName}`);
    const deleteButton = indexRow.locator('..').locator('button:has-text("Delete")');
    
    await deleteButton.click();
    
    // Confirm deletion
    const confirmButton = this.page.locator('button:has-text("Confirm")');
    await confirmButton.click();
    
    // Wait for deletion
    await this.page.waitForTimeout(1000);
  }

  /**
   * Get all indexes
   */
  async getAllIndexes() {
    const indexes = await this.page.locator(this.indexList).allTextContents();
    return indexes;
  }

  /**
   * Update index
   */
  async updateIndex(indexName) {
    const indexRow = this.page.locator(`text=${indexName}`);
    const updateButton = indexRow.locator('..').locator('button:has-text("Update")');
    
    await updateButton.click();
    
    // Wait for update
    await this.page.waitForTimeout(2000);
  }

  /**
   * Export index data
   */
  async exportIndex(indexName) {
    const indexRow = this.page.locator(`text=${indexName}`);
    const exportButton = indexRow.locator('..').locator('button:has-text("Export")');
    
    await exportButton.click();
    
    // Wait for download
    const downloadPromise = this.page.waitForEvent('download');
    await downloadPromise;
  }

  /**
   * Validate index integrity
   */
  async validateIndexIntegrity(indexName) {
    const indexRow = this.page.locator(`text=${indexName}`);
    const validateButton = indexRow.locator('..').locator('button:has-text("Validate")');
    
    await validateButton.click();
    
    // Wait for validation
    await this.page.waitForSelector('[data-testid="validation-result"]', { timeout: 10000 });
    
    const result = await this.page.locator('[data-testid="validation-result"]').textContent();
    return result?.includes('valid') || false;
  }
}

module.exports = IndexManagementPage;
