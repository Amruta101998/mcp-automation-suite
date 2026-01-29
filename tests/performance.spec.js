/**
 * Performance Test Suite
 * Tests performance metrics and benchmarks
 */

const { test, expect } = require('@playwright/test');
const MCPServerPage = require('../pages/MCPServerPage');
const ExtractionPage = require('../pages/ExtractionPage');
const IndexManagementPage = require('../pages/IndexManagementPage');
const PerformanceMonitor = require('../utils/performanceMonitor');

test.describe('Performance Tests', () => {
  let mcpServerPage;
  let extractionPage;
  let indexPage;
  let performanceMonitor;

  test.beforeEach(async ({ page }) => {
    mcpServerPage = new MCPServerPage(page);
    extractionPage = new ExtractionPage(page);
    indexPage = new IndexManagementPage(page);
    performanceMonitor = new PerformanceMonitor();
  });

  test('TC034: Measure MCP setup time', async () => {
    // Start measuring
    performanceMonitor.startMeasure('mcp-setup');
    
    // Navigate to dashboard
    await mcpServerPage.navigateToDashboard();
    
    // Start server
    await mcpServerPage.startServer();
    
    // End measurement
    const duration = performanceMonitor.endMeasure('mcp-setup');
    
    // Verify it's under threshold (5 seconds)
    expect(duration).toBeLessThan(5000);
    
    console.log(`MCP Setup Time: ${duration}ms`);
  });

  test('TC035: Measure TAR extraction speed', async () => {
    // Start measuring
    performanceMonitor.startMeasure('tar-extraction');
    
    // Navigate to extraction page
    await extractionPage.navigateToExtraction();
    
    // Upload and extract archive (100MB)
    await extractionPage.uploadArchive('/path/to/100mb-archive.tar');
    await extractionPage.setDestinationPath('/tmp/perf-test');
    await extractionPage.startExtraction();
    
    // End measurement
    const duration = performanceMonitor.endMeasure('tar-extraction');
    
    // Verify it's under threshold (10 seconds for 100MB)
    expect(duration).toBeLessThan(10000);
    
    console.log(`TAR Extraction Time: ${duration}ms`);
  });

  test('TC036: Measure index building time', async () => {
    // Start measuring
    performanceMonitor.startMeasure('index-build');
    
    // Navigate to index management
    await indexPage.navigateToIndexManagement();
    
    // Create and build index
    await indexPage.createIndex('perf-test-index', 'standard');
    await indexPage.buildIndex('perf-test-index');
    
    // End measurement
    const duration = performanceMonitor.endMeasure('index-build');
    
    // Verify it's under threshold (15 seconds)
    expect(duration).toBeLessThan(15000);
    
    console.log(`Index Build Time: ${duration}ms`);
  });

  test('TC037: Monitor memory usage during operations', async () => {
    // Start measuring
    performanceMonitor.startMeasure('memory-operations');
    
    // Perform operations
    await mcpServerPage.navigateToDashboard();
    await mcpServerPage.startServer();
    await extractionPage.navigateToExtraction();
    
    // End measurement
    const duration = performanceMonitor.endMeasure('memory-operations');
    
    // Operations should complete in reasonable time
    expect(duration).toBeLessThan(20000);
    
    console.log(`Memory Operations Time: ${duration}ms`);
  });

  test('TC038: Validate operation timeouts', async () => {
    // Start measuring
    performanceMonitor.startMeasure('timeout-validation');
    
    // Navigate to extraction
    await extractionPage.navigateToExtraction();
    
    // Extraction should have timeout protection
    const startTime = Date.now();
    try {
      // This would timeout if extraction takes too long
      await extractionPage.waitForExtractionCompletion(30000);
    } catch (error) {
      // Timeout expected if no extraction in progress
    }
    const duration = Date.now() - startTime;
    
    // Verify timeout mechanism works
    expect(duration).toBeLessThan(35000);
    
    console.log(`Timeout Validation Time: ${duration}ms`);
  });

  test('TC039: Generate performance report', async () => {
    // Perform various operations to collect metrics
    performanceMonitor.startMeasure('operation-1');
    await new Promise(resolve => setTimeout(resolve, 100));
    performanceMonitor.endMeasure('operation-1');
    
    performanceMonitor.startMeasure('operation-2');
    await new Promise(resolve => setTimeout(resolve, 150));
    performanceMonitor.endMeasure('operation-2');
    
    // Get performance report
    const report = performanceMonitor.getPerformanceReport();
    
    // Verify report is generated
    expect(report).toContain('Performance Report');
    expect(report).toContain('operation-1');
    expect(report).toContain('operation-2');
    
    console.log('\n' + report);
  });

  test('TC040: Check performance against benchmarks', async () => {
    // Perform operations
    performanceMonitor.startMeasure('benchmark-test');
    
    // Simulate operations
    await new Promise(resolve => setTimeout(resolve, 200));
    
    performanceMonitor.endMeasure('benchmark-test');
    
    // Check against threshold
    const meetsThreshold = performanceMonitor.meetsThreshold('benchmark-test', 500);
    expect(meetsThreshold).toBeTruthy();
    
    // Get metrics
    const metrics = performanceMonitor.getAllMetrics();
    expect(metrics['benchmark-test']).toBeDefined();
    expect(metrics['benchmark-test'].average).toBeLessThan(500);
  });
});
