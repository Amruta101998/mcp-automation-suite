/**
 * MCP Setup Test Suite
 * Tests MCP server initialization and configuration
 */

const { test, expect } = require('@playwright/test');
const MCPServerPage = require('../pages/MCPServerPage');
const ConfigurationPage = require('../pages/ConfigurationPage');
const MCPHelpers = require('../utils/mcpHelpers');

test.describe('MCP Setup Tests', () => {
  let mcpServerPage;
  let configPage;

  test.beforeEach(async ({ page }) => {
    mcpServerPage = new MCPServerPage(page);
    configPage = new ConfigurationPage(page);
  });

  test('TC001: Initialize MCP server with default configuration', async ({ page }) => {
    // Navigate to dashboard
    await mcpServerPage.navigateToDashboard();
    
    // Verify page loaded
    await expect(page).toHaveTitle(/Dashboard/);
    
    // Start server with defaults
    await mcpServerPage.startServer();
    
    // Verify server is running
    const isRunning = await mcpServerPage.isServerRunning();
    expect(isRunning).toBeTruthy();
  });

  test('TC002: Initialize MCP server with custom configuration', async () => {
    // Navigate to configuration
    await configPage.navigateToConfig();
    
    // Fill custom configuration
    const customConfig = {
      serverName: 'test-mcp-server',
      serverHost: 'localhost',
      serverPort: 8001
    };
    
    await configPage.fillConfigForm(customConfig);
    
    // Save configuration
    const saved = await configPage.saveConfiguration();
    expect(saved).toBeTruthy();
    
    // Verify configuration was saved
    const currentConfig = await configPage.getCurrentConfig();
    expect(currentConfig.serverName).toBe(customConfig.serverName);
    expect(currentConfig.serverPort).toBe(customConfig.serverPort);
  });

  test('TC003: Validate MCP server startup', async () => {
    // Navigate to dashboard
    await mcpServerPage.navigateToDashboard();
    
    // Start server
    await mcpServerPage.startServer();
    
    // Verify server is running
    const isRunning = await mcpServerPage.isServerRunning();
    expect(isRunning).toBeTruthy();
    
    // Verify health check
    const health = await mcpServerPage.getServerHealth();
    expect(health).toBeTruthy();
  });

  test('TC004: Validate MCP server health check', async () => {
    // Navigate to dashboard
    await mcpServerPage.navigateToDashboard();
    
    // Get health status
    const health = await mcpServerPage.getServerHealth();
    
    // Verify health is good
    expect(health?.toLowerCase()).toContain('healthy');
  });

  test('TC005: Configure multiple MCP servers', async () => {
    // Navigate to configuration
    await configPage.navigateToConfig();
    
    // Create first server config
    const server1 = {
      serverName: 'mcp-server-1',
      serverHost: 'localhost',
      serverPort: 8001
    };
    
    await configPage.fillConfigForm(server1);
    await configPage.saveConfiguration();
    
    // Create second server config
    const server2 = {
      serverName: 'mcp-server-2',
      serverHost: 'localhost',
      serverPort: 8002
    };
    
    await configPage.fillConfigForm(server2);
    await configPage.saveConfiguration();
    
    // Verify both configurations exist
    const config = await configPage.getCurrentConfig();
    expect(config).toBeTruthy();
  });

  test('TC006: Validate server interconnectivity', async () => {
    // Navigate to dashboard
    await mcpServerPage.navigateToDashboard();
    
    // Verify connectivity
    const isConnected = await mcpServerPage.verifyConnectivity();
    expect(isConnected).toBeTruthy();
  });

  test('TC007: Test server shutdown and cleanup', async () => {
    // Navigate to dashboard
    await mcpServerPage.navigateToDashboard();
    
    // Start server
    await mcpServerPage.startServer();
    
    // Stop server
    await mcpServerPage.stopServer();
    
    // Verify server is stopped
    const isRunning = await mcpServerPage.isServerRunning();
    expect(isRunning).toBeFalsy();
  });

  test('TC008: Validate configuration persistence', async () => {
    // Navigate to configuration
    await configPage.navigateToConfig();
    
    // Load default config
    await configPage.loadDefaultConfig();
    
    // Save configuration
    const saved = await configPage.saveConfiguration();
    expect(saved).toBeTruthy();
    
    // Reload page and verify config persists
    await configPage.navigateToConfig();
    
    const config = await configPage.getCurrentConfig();
    expect(config).toBeTruthy();
  });
});
