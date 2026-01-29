/**
 * MCP Helper Utilities
 * Common functions for MCP operations
 */

const fs = require('fs-extra');
const path = require('path');
const crypto = require('crypto');

class MCPHelpers {
  /**
   * Calculate file checksum
   */
  static calculateChecksum(filePath) {
    const fileBuffer = fs.readFileSync(filePath);
    const hashSum = crypto.createHash('sha256');
    hashSum.update(fileBuffer);
    return hashSum.digest('hex');
  }

  /**
   * Verify file integrity using checksum
   */
  static verifyFileIntegrity(filePath, expectedChecksum) {
    const actualChecksum = this.calculateChecksum(filePath);
    return actualChecksum === expectedChecksum;
  }

  /**
   * Get file size in MB
   */
  static getFileSizeInMB(filePath) {
    const stats = fs.statSync(filePath);
    return (stats.size / (1024 * 1024)).toFixed(2);
  }

  /**
   * Create test directory
   */
  static createTestDirectory(dirPath) {
    fs.ensureDirSync(dirPath);
    return dirPath;
  }

  /**
   * Clean up test directory
   */
  static cleanupTestDirectory(dirPath) {
    if (fs.existsSync(dirPath)) {
      fs.removeSync(dirPath);
    }
  }

  /**
   * Generate test archive path
   */
  static getTestArchivePath(archiveName) {
    return path.join(__dirname, '../fixtures', archiveName);
  }

  /**
   * Generate extraction destination
   */
  static getExtractionDestination(testName) {
    const timestamp = Date.now();
    return path.join('/tmp', `mcp-test-${testName}-${timestamp}`);
  }

  /**
   * Wait for file to exist
   */
  static async waitForFileExists(filePath, timeout = 5000) {
    const startTime = Date.now();
    while (Date.now() - startTime < timeout) {
      if (fs.existsSync(filePath)) {
        return true;
      }
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    return false;
  }

  /**
   * Read file content
   */
  static readFileContent(filePath) {
    return fs.readFileSync(filePath, 'utf-8');
  }

  /**
   * Write file content
   */
  static writeFileContent(filePath, content) {
    fs.ensureFileSync(filePath);
    fs.writeFileSync(filePath, content, 'utf-8');
  }

  /**
   * Get directory file count
   */
  static getDirectoryFileCount(dirPath) {
    if (!fs.existsSync(dirPath)) return 0;
    return fs.readdirSync(dirPath).length;
  }

  /**
   * Validate directory structure
   */
  static validateDirectoryStructure(dirPath, expectedStructure) {
    for (const item of expectedStructure) {
      const itemPath = path.join(dirPath, item);
      if (!fs.existsSync(itemPath)) {
        return false;
      }
    }
    return true;
  }
}

module.exports = MCPHelpers;
