/**
 * Performance Monitor Utilities
 * Track and measure performance metrics
 */

class PerformanceMonitor {
  constructor() {
    this.metrics = {};
    this.startTimes = {};
  }

  /**
   * Start measuring an operation
   */
  startMeasure(operationName) {
    this.startTimes[operationName] = Date.now();
  }

  /**
   * End measuring an operation
   */
  endMeasure(operationName) {
    if (!this.startTimes[operationName]) {
      throw new Error(`Measurement for ${operationName} was not started`);
    }

    const duration = Date.now() - this.startTimes[operationName];
    
    if (!this.metrics[operationName]) {
      this.metrics[operationName] = [];
    }
    
    this.metrics[operationName].push(duration);
    delete this.startTimes[operationName];
    
    return duration;
  }

  /**
   * Get average time for an operation
   */
  getAverageTime(operationName) {
    if (!this.metrics[operationName] || this.metrics[operationName].length === 0) {
      return 0;
    }

    const times = this.metrics[operationName];
    const sum = times.reduce((a, b) => a + b, 0);
    return Math.round(sum / times.length);
  }

  /**
   * Get min time for an operation
   */
  getMinTime(operationName) {
    if (!this.metrics[operationName] || this.metrics[operationName].length === 0) {
      return 0;
    }
    return Math.min(...this.metrics[operationName]);
  }

  /**
   * Get max time for an operation
   */
  getMaxTime(operationName) {
    if (!this.metrics[operationName] || this.metrics[operationName].length === 0) {
      return 0;
    }
    return Math.max(...this.metrics[operationName]);
  }

  /**
   * Get all metrics
   */
  getAllMetrics() {
    const summary = {};
    
    for (const [operation, times] of Object.entries(this.metrics)) {
      summary[operation] = {
        count: times.length,
        average: this.getAverageTime(operation),
        min: this.getMinTime(operation),
        max: this.getMaxTime(operation),
        total: times.reduce((a, b) => a + b, 0)
      };
    }
    
    return summary;
  }

  /**
   * Check if operation meets performance threshold
   */
  meetsThreshold(operationName, thresholdMs) {
    const avgTime = this.getAverageTime(operationName);
    return avgTime <= thresholdMs;
  }

  /**
   * Get performance report
   */
  getPerformanceReport() {
    const metrics = this.getAllMetrics();
    let report = 'Performance Report\n';
    report += '==================\n\n';
    
    for (const [operation, data] of Object.entries(metrics)) {
      report += `${operation}:\n`;
      report += `  Count: ${data.count}\n`;
      report += `  Average: ${data.average}ms\n`;
      report += `  Min: ${data.min}ms\n`;
      report += `  Max: ${data.max}ms\n`;
      report += `  Total: ${data.total}ms\n\n`;
    }
    
    return report;
  }

  /**
   * Reset all metrics
   */
  reset() {
    this.metrics = {};
    this.startTimes = {};
  }
}

module.exports = PerformanceMonitor;
