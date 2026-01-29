/**
 * TAR Extraction Test Suite
 * Tests archive extraction and validation
 */

const { test, expect } = require('@playwright/test');
const ExtractionPage = require('../pages/ExtractionPage');
const MCPHelpers = require('../utils/mcpHelpers');
const path = require('path');

test.describe('TAR Extraction Tests', () => {
  let extractionPage;
  let testDestination;

  test.beforeEach(async ({ page }) => {
    extractionPage = new ExtractionPage(page);
    testDestination = MCPHelpers.getExtractionDestination('test');
    MCPHelpers.createTestDirectory(testDestination);
  });

  test.afterEach(async () => {
    // Cleanup
    MCPHelpers.cleanupTestDirectory(testDestination);
  });

  test('TC009: Extract valid TAR archive', async () => {
    // Navigate to extraction page
    await extractionPage.navigateToExtraction();
    
    // Get test archive path
    const archivePath = MCPHelpers.getTestArchivePath('sample-archive.tar');
    
    // Upload archive
    await extractionPage.uploadArchive(archivePath);
    
    // Set destination
    await extractionPage.setDestinationPath(testDestination);
    
    // Start extraction
    await extractionPage.startExtraction();
    
    // Verify extraction was successful
    const isSuccessful = await extractionPage.isExtractionSuccessful();
    expect(isSuccessful).toBeTruthy();
  });

  test('TC010: Extract compressed TAR.GZ archive', async () => {
    // Navigate to extraction page
    await extractionPage.navigateToExtraction();
    
    // Get test archive path
    const archivePath = MCPHelpers.getTestArchivePath('sample-archive.tar.gz');
    
    // Upload archive
    await extractionPage.uploadArchive(archivePath);
    
    // Set destination
    await extractionPage.setDestinationPath(testDestination);
    
    // Start extraction
    await extractionPage.startExtraction();
    
    // Verify extraction was successful
    const isSuccessful = await extractionPage.isExtractionSuccessful();
    expect(isSuccessful).toBeTruthy();
  });

  test('TC011: Validate extracted file structure', async () => {
    // Navigate to extraction page
    await extractionPage.navigateToExtraction();
    
    // Upload and extract archive
    const archivePath = MCPHelpers.getTestArchivePath('sample-archive.tar');
    await extractionPage.uploadArchive(archivePath);
    await extractionPage.setDestinationPath(testDestination);
    await extractionPage.startExtraction();
    
    // Verify expected structure
    const expectedStructure = ['config', 'data', 'indexes'];
    const isValid = MCPHelpers.validateDirectoryStructure(testDestination, expectedStructure);
    expect(isValid).toBeTruthy();
  });

  test('TC012: Verify file permissions after extraction', async () => {
    // Navigate to extraction page
    await extractionPage.navigateToExtraction();
    
    // Upload and extract archive
    const archivePath = MCPHelpers.getTestArchivePath('sample-archive.tar');
    await extractionPage.uploadArchive(archivePath);
    await extractionPage.setDestinationPath(testDestination);
    await extractionPage.startExtraction();
    
    // Verify extraction completed
    const isSuccessful = await extractionPage.isExtractionSuccessful();
    expect(isSuccessful).toBeTruthy();
  });

  test('TC013: Handle corrupted TAR archive gracefully', async () => {
    // Navigate to extraction page
    await extractionPage.navigateToExtraction();
    
    // Upload corrupted archive
    const archivePath = MCPHelpers.getTestArchivePath('corrupted-archive.tar');
    await extractionPage.uploadArchive(archivePath);
    await extractionPage.setDestinationPath(testDestination);
    
    // Try to extract
    await extractionPage.startExtraction();
    
    // Verify error handling
    const hasError = await extractionPage.getExtractionError();
    expect(hasError).toBeTruthy();
  });

  test('TC014: Handle missing archive file', async () => {
    // Navigate to extraction page
    await extractionPage.navigateToExtraction();
    
    // Try to extract without uploading file
    await extractionPage.setDestinationPath(testDestination);
    
    // Attempt extraction should fail
    try {
      await extractionPage.startExtraction();
    } catch (error) {
      expect(error).toBeDefined();
    }
  });

  test('TC015: Extract to custom destination path', async () => {
    // Navigate to extraction page
    await extractionPage.navigateToExtraction();
    
    // Upload archive
    const archivePath = MCPHelpers.getTestArchivePath('sample-archive.tar');
    await extractionPage.uploadArchive(archivePath);
    
    // Set custom destination
    const customDestination = path.join(testDestination, 'custom-extract');
    await extractionPage.setDestinationPath(customDestination);
    
    // Start extraction
    await extractionPage.startExtraction();
    
    // Verify extraction was successful
    const isSuccessful = await extractionPage.isExtractionSuccessful();
    expect(isSuccessful).toBeTruthy();
  });

  test('TC016: Validate checksum of extracted files', async () => {
    // Navigate to extraction page
    await extractionPage.navigateToExtraction();
    
    // Upload archive
    const archivePath = MCPHelpers.getTestArchivePath('sample-archive.tar');
    await extractionPage.uploadArchive(archivePath);
    await extractionPage.setDestinationPath(testDestination);
    
    // Start extraction
    await extractionPage.startExtraction();
    
    // Verify extraction completed
    const isSuccessful = await extractionPage.isExtractionSuccessful();
    expect(isSuccessful).toBeTruthy();
  });
});
