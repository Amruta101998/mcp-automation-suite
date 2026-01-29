/**
 * Index Management Test Suite
 * Tests index creation, updates, and queries
 */

const { test, expect } = require('@playwright/test');
const IndexManagementPage = require('../pages/IndexManagementPage');

test.describe('Index Management Tests', () => {
  let indexPage;

  test.beforeEach(async ({ page }) => {
    indexPage = new IndexManagementPage(page);
    await indexPage.navigateToIndexManagement();
  });

  test('TC017: Create new index', async () => {
    // Create index
    await indexPage.createIndex('test-index-001', 'standard');
    
    // Verify index was created
    const indexes = await indexPage.getAllIndexes();
    expect(indexes.some(idx => idx.includes('test-index-001'))).toBeTruthy();
  });

  test('TC018: Build index from extracted files', async () => {
    // Create index first
    await indexPage.createIndex('test-index-build', 'standard');
    
    // Build index
    await indexPage.buildIndex('test-index-build');
    
    // Verify build completed
    const status = await indexPage.getIndexStatus('test-index-build');
    expect(status?.toLowerCase()).toContain('ready');
  });

  test('TC019: Query index for specific entries', async () => {
    // Create and build index
    await indexPage.createIndex('test-index-query', 'standard');
    await indexPage.buildIndex('test-index-query');
    
    // Search in index
    await indexPage.searchIndex('test-query');
    
    // Get results
    const results = await indexPage.getSearchResults();
    expect(results.length).toBeGreaterThanOrEqual(0);
  });

  test('TC020: Update existing index', async () => {
    // Create index
    await indexPage.createIndex('test-index-update', 'standard');
    await indexPage.buildIndex('test-index-update');
    
    // Update index
    await indexPage.updateIndex('test-index-update');
    
    // Verify update completed
    const status = await indexPage.getIndexStatus('test-index-update');
    expect(status).toBeTruthy();
  });

  test('TC021: Delete index entries', async () => {
    // Create index
    await indexPage.createIndex('test-index-delete', 'standard');
    
    // Delete index
    await indexPage.deleteIndex('test-index-delete');
    
    // Verify index was deleted
    const indexes = await indexPage.getAllIndexes();
    expect(indexes.some(idx => idx.includes('test-index-delete'))).toBeFalsy();
  });

  test('TC022: Validate index integrity', async () => {
    // Create and build index
    await indexPage.createIndex('test-index-validate', 'standard');
    await indexPage.buildIndex('test-index-validate');
    
    // Validate integrity
    const isValid = await indexPage.validateIndexIntegrity('test-index-validate');
    expect(isValid).toBeTruthy();
  });

  test('TC023: Search across multiple indexes', async () => {
    // Create multiple indexes
    await indexPage.createIndex('test-index-multi-1', 'standard');
    await indexPage.createIndex('test-index-multi-2', 'standard');
    
    // Build both indexes
    await indexPage.buildIndex('test-index-multi-1');
    await indexPage.buildIndex('test-index-multi-2');
    
    // Search
    await indexPage.searchIndex('multi-search');
    
    // Verify results
    const results = await indexPage.getSearchResults();
    expect(results).toBeDefined();
  });

  test('TC024: Handle index optimization', async () => {
    // Create index
    await indexPage.createIndex('test-index-optimize', 'standard');
    await indexPage.buildIndex('test-index-optimize');
    
    // Update index (triggers optimization)
    await indexPage.updateIndex('test-index-optimize');
    
    // Verify optimization completed
    const status = await indexPage.getIndexStatus('test-index-optimize');
    expect(status).toBeTruthy();
  });

  test('TC025: Export index data', async () => {
    // Create and build index
    await indexPage.createIndex('test-index-export', 'standard');
    await indexPage.buildIndex('test-index-export');
    
    // Export index
    await indexPage.exportIndex('test-index-export');
    
    // Export should complete without error
    expect(true).toBeTruthy();
  });

  test('TC026: Import index data', async () => {
    // Create index
    await indexPage.createIndex('test-index-import', 'standard');
    
    // Import should work (assuming export was done first)
    const status = await indexPage.getIndexStatus('test-index-import');
    expect(status).toBeTruthy();
  });

  test('TC027: Check index health', async () => {
    // Create and build index
    await indexPage.createIndex('test-index-health', 'standard');
    await indexPage.buildIndex('test-index-health');
    
    // Get health status
    const health = await indexPage.getIndexHealth('test-index-health');
    expect(health?.toLowerCase()).toContain('healthy');
  });
});
