# MCP Setup & Index Automation Suite

**Automated testing for Bito AI Architect's MCP (Model Context Protocol) setup, extraction, and indexing workflows.**

## 📋 Overview

This test automation suite validates the complete MCP infrastructure setup process for Bito AI Architect, including:
- MCP server configuration and initialization
- TAR archive extraction and validation
- Index building and optimization
- Error handling and recovery scenarios
- Performance monitoring

## 🎯 Key Features

✅ **End-to-End MCP Setup Automation** - Complete workflow from initialization to index running
✅ **TAR Extraction Validation** - Verifies archive integrity and correct file extraction
✅ **Index Management Testing** - Tests index creation, updates, and queries
✅ **Configuration Management** - Validates MCP configuration files and parameters
✅ **Error Recovery Testing** - Tests failure scenarios and recovery mechanisms
✅ **Performance Monitoring** - Validates setup time and resource usage
✅ **Multi-Environment Support** - Works across different OS and configurations
✅ **CI/CD Ready** - Integrated with GitHub Actions for automated testing

## 📁 Project Structure

```
mcp-automation-suite/
├── README.md
├── package.json
├── playwright.config.js
├── .gitignore
│
├── pages/
│   ├── MCPServerPage.js              # MCP server interactions
│   ├── ConfigurationPage.js          # Configuration management
│   ├── ExtractionPage.js             # TAR extraction operations
│   └── IndexManagementPage.js        # Index operations
│
├── tests/
│   ├── mcp-setup.spec.js             # MCP initialization tests
│   ├── tar-extraction.spec.js        # Archive extraction tests
│   ├── index-management.spec.js      # Index lifecycle tests
│   ├── error-handling.spec.js        # Error scenario tests
│   └── performance.spec.js           # Performance validation tests
│
├── utils/
│   ├── mcpHelpers.js                 # MCP-specific utilities
│   ├── fileHelpers.js                # File operations
│   ├── configHelpers.js              # Configuration utilities
│   └── performanceMonitor.js         # Performance tracking
│
├── test-data/
│   ├── mcp-configs.json              # MCP configuration samples
│   ├── test-archives.json            # Test archive metadata
│   └── expected-indexes.json         # Expected index structures
│
├── fixtures/
│   ├── sample-mcp-config.json        # Sample MCP configuration
│   └── sample-tar-archive/           # Sample test archives
│
└── .github/workflows/
    └── mcp-tests.yml                 # GitHub Actions CI/CD
```

## 🧪 Test Coverage

### **MCP Setup Tests (8 tests)**
- ✅ Initialize MCP server with default configuration
- ✅ Initialize MCP server with custom configuration
- ✅ Validate MCP server startup
- ✅ Validate MCP server health check
- ✅ Configure multiple MCP servers
- ✅ Validate server interconnectivity
- ✅ Test server shutdown and cleanup
- ✅ Validate configuration persistence

### **TAR Extraction Tests (8 tests)**
- ✅ Extract valid TAR archive
- ✅ Extract compressed TAR.GZ archive
- ✅ Validate extracted file structure
- ✅ Verify file permissions after extraction
- ✅ Handle corrupted TAR archive gracefully
- ✅ Handle missing archive file
- ✅ Extract to custom destination path
- ✅ Validate checksum of extracted files

### **Index Management Tests (10 tests)**
- ✅ Create new index
- ✅ Build index from extracted files
- ✅ Query index for specific entries
- ✅ Update existing index
- ✅ Delete index entries
- ✅ Validate index integrity
- ✅ Search across multiple indexes
- ✅ Handle index optimization
- ✅ Export index data
- ✅ Import index data

### **Error Handling Tests (6 tests)**
- ✅ Handle invalid MCP configuration
- ✅ Handle missing required files
- ✅ Handle permission denied errors
- ✅ Handle disk space issues
- ✅ Handle network timeouts
- ✅ Implement automatic retry logic

### **Performance Tests (5 tests)**
- ✅ Measure MCP setup time
- ✅ Measure TAR extraction speed
- ✅ Measure index building time
- ✅ Monitor memory usage during operations
- ✅ Validate operation timeouts

**Total: 37 comprehensive test cases**

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn
- Playwright
- Access to MCP servers/configurations

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/mcp-automation-suite.git
cd mcp-automation-suite

# Install dependencies
npm install

# Install Playwright browsers
npx playwright install

# Set up environment variables
cp .env.example .env
# Edit .env with your MCP configurations
```

### Running Tests

```bash
# Run all tests
npm test

# Run specific test suite
npm run test:setup      # MCP setup tests
npm run test:extraction # TAR extraction tests
npm run test:index      # Index management tests
npm run test:errors     # Error handling tests
npm run test:performance # Performance tests

# Run with detailed reporting
npm run test:report

# Run in headed mode (see browser)
npm run test:headed

# Run in debug mode
npm run test:debug
```

## 📊 Test Reports

After running tests, view the HTML report:

```bash
npx playwright show-report
```

Reports include:
- Test execution timeline
- Pass/fail statistics
- Performance metrics
- Screenshots and videos of failures
- Detailed logs

## 🔧 Configuration

### MCP Configuration (mcp-configs.json)

```json
{
  "servers": [
    {
      "name": "primary-mcp",
      "type": "http",
      "host": "localhost",
      "port": 8000,
      "timeout": 30000
    }
  ],
  "extraction": {
    "destination": "/tmp/mcp-extracted",
    "validateChecksum": true
  },
  "indexing": {
    "strategy": "incremental",
    "updateInterval": 3600
  }
}
```

## 🔄 CI/CD Integration

This project includes GitHub Actions workflow for automated testing:

```yaml
# Runs on every push and PR
- Installs dependencies
- Runs all test suites
- Generates coverage reports
- Publishes test results
- Uploads artifacts
```

View workflow: `.github/workflows/mcp-tests.yml`

## 📈 Performance Benchmarks

Expected performance metrics (baseline):

| Operation | Expected Time | Status |
|-----------|---------------|--------|
| MCP Setup | < 5 seconds | ✅ |
| TAR Extraction (100MB) | < 10 seconds | ✅ |
| Index Build | < 15 seconds | ✅ |
| Index Query | < 500ms | ✅ |
| Full Workflow | < 35 seconds | ✅ |

## 🛠️ Technical Stack

- **Testing Framework:** Playwright
- **Language:** JavaScript (Node.js)
- **Test Runner:** Playwright Test
- **CI/CD:** GitHub Actions
- **Reporting:** Playwright HTML Reports
- **Version Control:** Git

## 📚 Best Practices Implemented

✅ **Page Object Model (POM)** - Encapsulated interactions
✅ **Data-Driven Testing** - Externalized test data
✅ **Explicit Waits** - Reliable element detection
✅ **Error Handling** - Comprehensive try-catch blocks
✅ **Logging** - Detailed execution logs
✅ **Retry Logic** - Automatic retry on transient failures
✅ **Performance Monitoring** - Built-in metrics collection
✅ **Modular Code** - Reusable utilities and helpers
✅ **Clean Code** - Well-documented and commented
✅ **Test Isolation** - Independent, non-flaky tests

## 🎓 Learning Outcomes

This project demonstrates:
- Advanced test automation concepts
- Infrastructure testing expertise
- MCP/Protocol understanding
- File system operations testing
- Performance monitoring
- CI/CD pipeline integration
- Error scenario handling
- Complex workflow automation

## 🤝 Contributing

Contributions welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Add tests for new functionality
4. Submit a pull request

## 📝 License

MIT License - See LICENSE file

## 👤 Author

Created for Bito AI Architect MCP automation testing.

---

**Questions or Issues?** Open an issue on GitHub or contact the maintainer.

**Last Updated:** January 2026
