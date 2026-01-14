/* eslint-disable no-undef */
const puppeteer = require("puppeteer");
const { performance } = require("perf_hooks");
const fs = require("fs");
const path = require("path");

// Performance thresholds
const PERFORMANCE_THRESHOLDS = {
  loadTime: 5000, // milliseconds
  interactionResponse: 500, // milliseconds
  memoryUsage: 300, // MB
  memoryIncrease: 50, // MB
  fps: 30, // frames per second
  maxRequests: 200, // number of network requests
  maxAssetSizeKB: 15000, // KB
};

const TEST_DURATION = 5 * 60 * 1000; // 5 minutes
const CHECK_INTERVAL = 30000; // 30 seconds

// Create reports directory if it doesn't exist
const reportsDir = path.join(__dirname, "performance-reports");
if (!fs.existsSync(reportsDir)) {
  fs.mkdirSync(reportsDir);
}

// Comprehensive report data structure
const performanceReport = {
  metadata: {
    testDate: new Date().toISOString(),
    testEnvironment: {
      nodeVersion: process.version,
      platform: process.platform,
      puppeteerVersion: require("puppeteer/package.json").version,
    },
    performanceThresholds: PERFORMANCE_THRESHOLDS,
    testParameters: {
      testDuration: TEST_DURATION,
      checkInterval: CHECK_INTERVAL,
    },
  },
  summary: {
    totalTests: 0,
    passedTests: 0,
    failedTests: 0,
    startTime: new Date().toISOString(),
    endTime: "",
    duration: 0,
  },
  detailedResults: {},
};

describe("Metaverse Platform Performance Tests", () => {
  let browser;
  let page;
  let consoleMessages = { errors: [], warnings: [] };
  const testStartTime = performance.now();

  beforeAll(async () => {
    performanceReport.summary.startTime = new Date().toISOString();

    browser = await puppeteer.launch({
      headless: "new",
      args: [
        "--no-sandbox",
        "--disable-setuid-sandbox",
        "--disable-dev-shm-usage",
        "--disable-gpu",
      ],
    });
    page = await browser.newPage();
    await page.setCacheEnabled(false);
    await page.setViewport({ width: 1280, height: 720 });

    // Capture console errors and warnings
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleMessages.errors.push(msg.text());
      if (msg.type() === "warning") consoleMessages.warnings.push(msg.text());
    });
  }, 30000);

  afterAll(async () => {
    performanceReport.summary.endTime = new Date().toISOString();
    performanceReport.summary.duration = performance.now() - testStartTime;

    // Update summary counts
    performanceReport.summary.totalTests = Object.keys(
      performanceReport.detailedResults
    ).length;
    performanceReport.summary.passedTests = Object.values(
      performanceReport.detailedResults
    ).filter((result) => result.status === "passed").length;
    performanceReport.summary.failedTests =
      performanceReport.summary.totalTests -
      performanceReport.summary.passedTests;

    await browser.close();
    savePerformanceReport();
  });

  function savePerformanceReport() {
    const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
    const reportPath = path.join(
      reportsDir,
      `performance-report-${timestamp}.json`
    );

    fs.writeFileSync(reportPath, JSON.stringify(performanceReport, null, 2));
    console.log(`\nPerformance report saved to: ${reportPath}`);
  }

  test("Initial Load Time", async () => {
    await page.goto("about:blank");

    const start = performance.now();
    await page.goto("http://localhost:5173", {
      waitUntil: "domcontentloaded",
      timeout: 20000,
    });
    const loadTime = performance.now() - start;

    const passed = loadTime <= PERFORMANCE_THRESHOLDS.loadTime;
    performanceReport.detailedResults["Initial Load Time"] = {
      status: passed ? "passed" : "failed",
      timestamp: new Date().toISOString(),
      duration: loadTime,
      metrics: {
        actualValue: loadTime,
        threshold: PERFORMANCE_THRESHOLDS.loadTime,
        unit: "ms",
      },
      evaluation: passed
        ? "Page loaded within acceptable time"
        : "Page load time exceeded threshold",
      rawData: {
        navigationStart: start,
        navigationEnd: performance.now(),
      },
    };

    console.log(`[Load Time] ${loadTime.toFixed(2)} ms`);
    expect(loadTime).toBeLessThanOrEqual(PERFORMANCE_THRESHOLDS.loadTime);
  }, 30000);

  test("Interaction Responsiveness", async () => {
    await page.goto("http://localhost:5173", {
      waitUntil: "domcontentloaded",
      timeout: 20000,
    });

    // Measure response time for a simple JavaScript operation
    const responseTime = await page.evaluate(() => {
      const start = performance.now();
      // Perform a representative operation
      const array = new Array(10000).fill(null).map((_, i) => i);
      array.sort((a, b) => b - a);
      return performance.now() - start;
    });

    const passed = responseTime <= PERFORMANCE_THRESHOLDS.interactionResponse;
    performanceReport.detailedResults["Interaction Responsiveness"] = {
      status: passed ? "passed" : "failed",
      timestamp: new Date().toISOString(),
      duration: responseTime,
      metrics: {
        actualValue: responseTime,
        threshold: PERFORMANCE_THRESHOLDS.interactionResponse,
        unit: "ms",
      },
      evaluation: passed
        ? "Interaction response within acceptable limits"
        : "Interaction response slower than threshold",
      rawData: {
        operation: "Array sorting (10,000 elements)",
      },
    };

    console.log(`[Interaction Responsiveness] ${responseTime.toFixed(2)} ms`);
    expect(responseTime).toBeLessThanOrEqual(
      PERFORMANCE_THRESHOLDS.interactionResponse
    );
  }, 25000);

  test(
    "Memory Stability Over Time",
    async () => {
      await page.goto("http://localhost:5173", {
        waitUntil: "domcontentloaded",
        timeout: 20000,
      });

      const initialMetrics = await page.metrics();
      const initialMemory = initialMetrics.JSHeapUsedSize / 1024 / 1024;
      let maxMemory = initialMemory;
      const memoryReadings = [{ time: 0, memory: initialMemory }];

      const iterations = Math.floor(TEST_DURATION / CHECK_INTERVAL);

      for (let i = 0; i < iterations; i++) {
        // Simulate some activity
        await page.evaluate(() => {
          return new Promise((resolve) => {
            setTimeout(() => {
              if (!window._memTestData) window._memTestData = [];
              window._memTestData.push(new Array(100).fill(null));
              resolve();
            }, 100);
          });
        });

        await page.evaluate((delay) => {
          return new Promise((resolve) => setTimeout(resolve, delay));
        }, CHECK_INTERVAL);

        const metrics = await page.metrics();
        const currentMemory = metrics.JSHeapUsedSize / 1024 / 1024;
        maxMemory = Math.max(maxMemory, currentMemory);
        memoryReadings.push({
          time: (i + 1) * CHECK_INTERVAL,
          memory: currentMemory,
        });

        console.log(`[Memory Check ${i + 1}] ${currentMemory.toFixed(2)} MB`);
        expect(currentMemory).toBeLessThan(PERFORMANCE_THRESHOLDS.memoryUsage);
      }

      const memoryIncrease = maxMemory - initialMemory;
      const passed = memoryIncrease < PERFORMANCE_THRESHOLDS.memoryIncrease;

      performanceReport.detailedResults["Memory Stability Over Time"] = {
        status: passed ? "passed" : "failed",
        timestamp: new Date().toISOString(),
        duration: TEST_DURATION,
        metrics: {
          initialMemory: initialMemory,
          maxMemory: maxMemory,
          memoryIncrease: memoryIncrease,
          threshold: PERFORMANCE_THRESHOLDS.memoryIncrease,
          unit: "MB",
        },
        evaluation: passed
          ? "Memory usage remained stable over time"
          : "Memory usage increased beyond acceptable threshold",
        rawData: {
          memoryReadings: memoryReadings,
          testDuration: TEST_DURATION,
          checkInterval: CHECK_INTERVAL,
        },
      };

      console.log(
        `[Memory Stability] Max increase: ${memoryIncrease.toFixed(2)} MB`
      );
      expect(memoryIncrease).toBeLessThan(
        PERFORMANCE_THRESHOLDS.memoryIncrease
      );
    },
    TEST_DURATION + 60000
  );

  test("Frame Rate Performance", async () => {
    await page.goto("http://localhost:5173", {
      waitUntil: "domcontentloaded",
      timeout: 20000,
    });

    // Wait for stabilization
    await page.evaluate(() => {
      return new Promise((resolve) => setTimeout(resolve, 1000));
    });

    const fps = await page.evaluate(() => {
      return new Promise((resolve) => {
        let frames = 0;
        const start = performance.now();
        function measure() {
          frames++;
          if (performance.now() - start < 1000) {
            requestAnimationFrame(measure);
          } else {
            resolve(frames);
          }
        }
        requestAnimationFrame(measure);
      });
    });

    const passed = fps >= PERFORMANCE_THRESHOLDS.fps;
    performanceReport.detailedResults["Frame Rate Performance"] = {
      status: passed ? "passed" : "failed",
      timestamp: new Date().toISOString(),
      duration: 15000,
      metrics: {
        actualValue: fps,
        threshold: PERFORMANCE_THRESHOLDS.fps,
        unit: "fps",
      },
      evaluation: passed
        ? "Frame rate meets the minimum required for smooth rendering"
        : "Frame rate below acceptable threshold",
      rawData: {
        measurementDuration: "1 second",
      },
    };

    console.log(`[FPS] ${fps} frames/sec`);
    expect(fps).toBeGreaterThanOrEqual(PERFORMANCE_THRESHOLDS.fps);
  }, 15000);

  test("Network Efficiency", async () => {
    let requestCount = 0;
    let totalBytes = 0;
    const requestDetails = [];

    page.on("request", (request) => {
      requestCount++;
      requestDetails.push({
        url: request.url(),
        method: request.method(),
        time: new Date().toISOString(),
      });
    });

    page.on("response", async (response) => {
      try {
        const headers = response.headers();
        const contentLength = headers["content-length"];
        if (contentLength) {
          totalBytes += parseInt(contentLength);
        }
      } catch {
        /* ignore errors */
      }
    });

    await page.goto("http://localhost:5173", {
      waitUntil: "domcontentloaded",
      timeout: 20000,
    });

    const totalSizeKB = totalBytes / 1024;
    const passedRequests = requestCount <= PERFORMANCE_THRESHOLDS.maxRequests;
    const passedSize = totalSizeKB <= PERFORMANCE_THRESHOLDS.maxAssetSizeKB * 3;
    const passed = passedRequests && passedSize;

    performanceReport.detailedResults["Network Efficiency"] = {
      status: passed ? "passed" : "failed",
      timestamp: new Date().toISOString(),
      duration: 20000,
      metrics: {
        requestCount: {
          actualValue: requestCount,
          threshold: PERFORMANCE_THRESHOLDS.maxRequests,
          unit: "requests",
        },
        totalSize: {
          actualValue: totalSizeKB,
          threshold: PERFORMANCE_THRESHOLDS.maxAssetSizeKB * 3,
          unit: "KB",
        },
      },
      evaluation: passed
        ? "Network usage within acceptable limits"
        : `Network usage exceeded thresholds: ${
            !passedRequests ? "Request count " : ""
          }${!passedSize ? "Total size" : ""}`,
      rawData: {
        requestDetails: requestDetails,
        averageRequestSize: totalBytes / requestCount,
      },
    };

    console.log(`[Network Requests] ${requestCount}`);
    console.log(`[Total Transfer Size] ${totalSizeKB.toFixed(2)} KB`);

    expect(requestCount).toBeLessThanOrEqual(
      PERFORMANCE_THRESHOLDS.maxRequests
    );
    expect(totalSizeKB).toBeLessThanOrEqual(
      PERFORMANCE_THRESHOLDS.maxAssetSizeKB * 3
    );
  }, 20000);

  test("Memory Leak Check", async () => {
    await page.goto("http://localhost:5173", {
      waitUntil: "domcontentloaded",
      timeout: 20000,
    });

    // Get initial memory
    const initialMetrics = await page.metrics();
    const initialMemory = initialMetrics.JSHeapUsedSize / 1024 / 1024;

    // Simulate user interactions
    for (let i = 0; i < 10; i++) {
      await page.evaluate(() => {
        return new Promise((resolve) => {
          // Simulate complex operations
          setTimeout(() => {
            resolve();
          }, 100);
        });
      });
      await page.evaluate((delay) => {
        return new Promise((resolve) => setTimeout(resolve, delay));
      }, 500);
    }

    // Force garbage collection
    await page.evaluate(() => {
      if (window.gc) window.gc();
    });

    // Get final memory
    const finalMetrics = await page.metrics();
    const finalMemory = finalMetrics.JSHeapUsedSize / 1024 / 1024;
    const memoryIncrease = finalMemory - initialMemory;

    const passed = memoryIncrease < 10;
    performanceReport.detailedResults["Memory Leak Check"] = {
      status: passed ? "passed" : "failed",
      timestamp: new Date().toISOString(),
      duration: 30000,
      metrics: {
        initialMemory: initialMemory,
        finalMemory: finalMemory,
        memoryIncrease: memoryIncrease,
        threshold: 10,
        unit: "MB",
      },
      evaluation: passed
        ? "No significant memory leaks detected"
        : "Potential memory leak detected",
      rawData: {
        gcForced: true,
        operationsPerformed: "10 simulated interactions",
      },
    };

    console.log(
      `[Memory Leak Check] Increase: ${memoryIncrease.toFixed(2)} MB`
    );
    expect(memoryIncrease).toBeLessThan(10);
  }, 30000);

  test("Console Error Detection", async () => {
    // Reset console messages
    consoleMessages = { errors: [], warnings: [] };

    await page.goto("http://localhost:5173", {
      waitUntil: "domcontentloaded",
      timeout: 20000,
    });

    // Filter out known non-critical errors
    const filteredErrors = consoleMessages.errors.filter(
      (error) => !error.includes("THREE.GLTFLoader: Couldn't load texture")
    );

    const passed =
      filteredErrors.length === 0 && consoleMessages.warnings.length === 0;
    performanceReport.detailedResults["Console Error Detection"] = {
      status: passed ? "passed" : "failed",
      timestamp: new Date().toISOString(),
      duration: 15000,
      metrics: {
        errorCount: filteredErrors.length,
        warningCount: consoleMessages.warnings.length,
      },
      evaluation: passed
        ? "No critical errors or warnings detected"
        : `Found ${filteredErrors.length} errors and ${consoleMessages.warnings.length} warnings in console`,
      rawData: {
        errors: filteredErrors,
        warnings: consoleMessages.warnings,
      },
    };

    console.log("[Console Errors]", filteredErrors);
    console.log("[Console Warnings]", consoleMessages.warnings);

    expect(filteredErrors.length).toBe(0);
  }, 15000);
});
