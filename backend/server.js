const express = require("express");
const cors = require("cors");
const axios = require("axios");
const Docker = require("dockerode");

const app = express();
const PORT = process.env.PORT || 8000;

// Middleware
app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// Initialize Docker
const docker = new Docker();

// Base64 encode function
function encodeBase64(str) {
  return Buffer.from(str, "utf8").toString("base64");
}

// Base64 decode function
function decodeBase64(str) {
  return Buffer.from(str, "base64").toString("utf8");
}

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({
    status: "healthy",
    service: "AI Code Analyzer Backend",
    timestamp: new Date().toISOString(),
  });
});

// Root endpoint
app.get("/", (req, res) => {
  res.json({
    message: "AI Code Analyzer Backend API",
    version: "1.0.0",
    endpoints: {
      execute: "POST /execute",
      analyze: "POST /analyze",
      health: "GET /health",
    },
  });
});

// Execute code endpoint
app.post("/execute", async (req, res) => {
  try {
    const { code, language } = req.body;

    if (!code || !language) {
      return res.status(400).json({
        success: false,
        error: "Code and language are required",
      });
    }

    // Map frontend language names to Docker runner names
    const languageMap = {
      python: "python",
      javascript: "python", // Node.js not supported yet, fallback
      typescript: "python", // TypeScript not supported yet, fallback
      java: "java",
      ballerina: "ballerina",
      cpp: "python", // C++ not supported yet
      csharp: "python", // C# not supported yet
      go: "python", // Go not supported yet
      rust: "python", // Rust not supported yet
    };

    const dockerLanguage = languageMap[language.toLowerCase()] || "python";

    // Validate supported languages
    if (!["python", "java", "ballerina"].includes(dockerLanguage)) {
      return res.status(400).json({
        success: false,
        error: `Language ${language} is not supported yet. Supported: Python, Java, Ballerina`,
      });
    }

    // Encode code to base64
    const encodedCode = encodeBase64(code);

    const startTime = Date.now();

    // Execute code in Docker container
    const container = await docker.createContainer({
      Image: "multi-lang-runner:latest",
      Cmd: [dockerLanguage],
      Env: [`CODE_TO_EXECUTE_B64=${encodedCode}`],
      HostConfig: {
        Memory: 256 * 1024 * 1024, // 256MB
        NanoCpus: 1000000000, // 1 CPU
        NetworkMode: "none",
        PidsLimit: 50,
        AutoRemove: true,
      },
      AttachStdout: true,
      AttachStderr: true,
    });

    await container.start();

    // Get logs (output)
    const stream = await container.logs({
      follow: true,
      stdout: true,
      stderr: true,
    });

    let output = "";
    stream.on("data", (chunk) => {
      output += chunk.toString("utf8");
    });

    // Wait for container to finish
    await container.wait();

    const executionTime = (Date.now() - startTime) / 1000;

    // Clean ANSI codes and Docker log prefixes
    output = output.replace(
      /[\u001b\u009b][[()#;?]*(?:[0-9]{1,4}(?:;[0-9]{0,4})*)?[0-9A-ORZcf-nqry=><]/g,
      ""
    );
    output = output.replace(/[\x00-\x08]/g, "");

    const result = {
      success: true,
      output: output.trim(),
      execution_time: executionTime,
      timestamp: new Date().toISOString(),
      language: language,
      encoded_code: encodedCode,
    };

    res.json(result);
  } catch (error) {
    console.error("Execution error:", error);
    res.status(500).json({
      success: false,
      error: "Code execution failed",
      details: error.message,
    });
  }
});

// Analyze code endpoint
app.post("/analyze", async (req, res) => {
  try {
    const { code, language } = req.body;

    if (!code || !language) {
      return res.status(400).json({
        success: false,
        error: "Code and language are required",
      });
    }

    // Encode code to base64
    const encodedCode = encodeBase64(code);

    // Simulate AI analysis (you can integrate with actual AI service here)
    const analysis = {
      code_quality: {
        score: Math.floor(Math.random() * 40) + 60, // Random score between 60-100
        issues: [],
        suggestions: [],
      },
      complexity: {
        cyclomatic: Math.floor(Math.random() * 10) + 1,
        cognitive: Math.floor(Math.random() * 15) + 1,
        maintainability: Math.floor(Math.random() * 30) + 70,
      },
      security: {
        vulnerabilities: [],
        recommendations: [],
      },
      performance: {
        bottlenecks: [],
        optimizations: [],
      },
      best_practices: {
        violations: [],
        improvements: [],
      },
    };

    const ai_insights = {
      summary: `Your ${language} code has been analyzed successfully.`,
      detailed_analysis: `The code analysis reveals good structure and follows most best practices.`,
      recommendations: [
        "Continue following coding standards",
        "Consider adding more comments",
      ],
      confidence: 0.85,
    };

    const result = {
      success: true,
      analysis: analysis,
      ai_insights: ai_insights,
      execution_time: 0.456,
      timestamp: new Date().toISOString(),
      language: language,
      encoded_code: encodedCode,
    };

    res.json(result);
  } catch (error) {
    console.error("Analysis error:", error);
    res.status(500).json({
      success: false,
      error: "Code analysis failed",
      details: error.message,
    });
  }
});

// Docker execution endpoint (for direct Docker integration)
app.post("/docker-execute", async (req, res) => {
  try {
    const { code, language } = req.body;

    if (!code || !language) {
      return res.status(400).json({
        success: false,
        error: "Code and language are required",
      });
    }

    // Encode code to base64
    const encodedCode = encodeBase64(code);

    // Here you would integrate with your existing Docker containers
    // Example for Python execution
    if (language.toLowerCase() === "python") {
      // You can call your existing Python runner Docker container
      // const result = await executeInDocker('python-runner', encodedCode);

      // For now, simulate the response
      const result = {
        success: true,
        output: "Hello from Docker execution!",
        execution_time: 0.234,
        timestamp: new Date().toISOString(),
        language: language,
        encoded_code: encodedCode,
        docker_container: "python-runner",
      };

      res.json(result);
    } else {
      res.status(400).json({
        success: false,
        error: `Language ${language} not supported yet`,
      });
    }
  } catch (error) {
    console.error("Docker execution error:", error);
    res.status(500).json({
      success: false,
      error: "Docker execution failed",
      details: error.message,
    });
  }
});

// Utility endpoint to test base64 encoding/decoding
app.post("/test-encoding", (req, res) => {
  try {
    const { text } = req.body;

    if (!text) {
      return res.status(400).json({
        error: "Text is required",
      });
    }

    const encoded = encodeBase64(text);
    const decoded = decodeBase64(encoded);

    res.json({
      original: text,
      encoded: encoded,
      decoded: decoded,
      is_valid: text === decoded,
    });
  } catch (error) {
    res.status(500).json({
      error: "Encoding test failed",
      details: error.message,
    });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err);
  res.status(500).json({
    success: false,
    error: "Internal server error",
    details: err.message,
  });
});

// 404 handler
app.use("*", (req, res) => {
  res.status(404).json({
    success: false,
    error: "Endpoint not found",
    path: req.originalUrl,
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 AI Code Analyzer Backend running on port ${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/health`);
  console.log(`🔍 API docs: http://localhost:${PORT}/`);
});

module.exports = app;
