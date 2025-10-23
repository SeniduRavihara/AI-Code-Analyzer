# AI Code Analyzer Backend

Express.js backend for the AI Code Analyzer with Docker code execution engine integration.

## Features

- **Base64 Code Encoding**: All code is encoded to base64 for transmission
- **Docker Integration**: Ready to integrate with your existing Docker execution engine
- **Multi-language Support**: Python, JavaScript, TypeScript, Java, C++, C#, Go, Rust
- **CORS Enabled**: Configured for frontend communication
- **Error Handling**: Comprehensive error handling and logging

## Installation

```bash
cd backend
npm install
```

## Running the Server

### Development Mode

```bash
npm run dev
```

### Production Mode

```bash
npm start
```

The server will start on `http://localhost:8000`

## API Endpoints

### POST /execute

Execute code with base64 encoding.

**Request:**

```json
{
  "code": "print('Hello, World!')",
  "language": "python"
}
```

**Response:**

```json
{
  "success": true,
  "output": "Code executed successfully in python",
  "execution_time": 0.123,
  "timestamp": "2024-01-01T12:00:00.000Z",
  "language": "python",
  "encoded_code": "cHJpbnQoJ0hlbGxvLCBXb3JsZCEnKQ=="
}
```

### POST /analyze

Analyze code for quality, security, and performance.

**Request:**

```json
{
  "code": "def hello():\n    print('Hello, World!')",
  "language": "python"
}
```

**Response:**

```json
{
  "success": true,
  "analysis": {
    "code_quality": {
      "score": 85,
      "issues": [],
      "suggestions": []
    },
    "complexity": {
      "cyclomatic": 1,
      "cognitive": 2,
      "maintainability": 95
    },
    "security": {
      "vulnerabilities": [],
      "recommendations": []
    },
    "performance": {
      "bottlenecks": [],
      "optimizations": []
    },
    "best_practices": {
      "violations": [],
      "improvements": []
    }
  },
  "ai_insights": {
    "summary": "Your python code has been analyzed successfully.",
    "detailed_analysis": "The code analysis reveals good structure...",
    "recommendations": ["Continue following coding standards"],
    "confidence": 0.85
  },
  "execution_time": 0.456,
  "timestamp": "2024-01-01T12:00:00.000Z",
  "language": "python",
  "encoded_code": "ZGVmIGhlbGxvKCk6CiAgICBwcmludCgnSGVsbG8sIFdvcmxkIScp"
}
```

### POST /docker-execute

Execute code using Docker containers (for direct Docker integration).

### POST /test-encoding

Test base64 encoding/decoding functionality.

### GET /health

Health check endpoint.

### GET /

API information and available endpoints.

## Base64 Encoding

All code is automatically encoded to base64 before transmission:

```javascript
// Encode
const encoded = Buffer.from(code, "utf8").toString("base64");

// Decode
const decoded = Buffer.from(encoded, "base64").toString("utf8");
```

## Docker Integration

The backend is ready to integrate with your existing Docker execution engine. You can:

1. Use the `/docker-execute` endpoint for direct Docker container execution
2. Modify the `/execute` endpoint to call your Docker containers
3. Integrate with your existing Python, Java, JavaScript runners

## Environment Variables

- `PORT`: Server port (default: 8000)

## Error Handling

All endpoints include comprehensive error handling:

- Input validation
- Base64 encoding/decoding errors
- Docker execution errors
- Server errors

## CORS Configuration

CORS is configured to allow requests from:

- `http://localhost:3000` (Next.js frontend)
- `http://127.0.0.1:3000`

## License

MIT License
