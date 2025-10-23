# 🤖 AI Code Analyzer

A full-stack platform for analyzing and executing code with AI-powered insights. Execute code securely in Docker containers and get intelligent analysis across multiple programming languages.

![AI Code Analyzer](https://img.shields.io/badge/AI-Code%20Analyzer-blue)
![Next.js](https://img.shields.io/badge/Next.js-15-black)
![Express](https://img.shields.io/badge/Express-4.18-green)
![Docker](https://img.shields.io/badge/Docker-Enabled-blue)

## ✨ Features

- 🚀 **Multi-Language Support**: Python, Java, Ballerina (executing in Docker)
- 🔒 **Secure Execution**: Isolated Docker containers with resource limits
- 🧠 **AI Analysis**: Code quality scoring, complexity metrics, security checks
- ⚡ **Real-time Execution**: Instant code execution with live output
- 🎨 **Modern UI**: Next.js 15 + Monaco Editor (VS Code editor)
- 📊 **Performance Metrics**: Execution time, complexity analysis
- 🛡️ **Security First**: No network access, memory limits, process limits

## 🏗️ Architecture

```
┌─────────────────────────────────────────────┐
│          Frontend (Next.js 15)              │
│    Monaco Editor + Tailwind CSS             │
│           Port: 3000                        │
└──────────────────┬──────────────────────────┘
                   │ HTTP API
┌──────────────────▼──────────────────────────┐
│         Backend (Express.js)                │
│    Dockerode + Code Analysis                │
│           Port: 8000                        │
└──────────────────┬──────────────────────────┘
                   │ Docker API
┌──────────────────▼──────────────────────────┐
│        Docker Engine                        │
│   multi-lang-runner Container               │
│   (Python 3 + Java 17 + Ballerina)          │
└─────────────────────────────────────────────┘
```

## 🚀 Quick Start

### Prerequisites

- Docker Desktop (running)
- Node.js 18+
- npm or yarn

### Option 1: Interactive Setup (Recommended)

```powershell
.\quick-start.ps1
```

### Option 2: Manual Setup

**1. Build Docker Image**

```powershell
cd Code-Execution-Engine\multi-lang-runner
docker build -t multi-lang-runner:latest .
cd ..\..
```

**2. Install Dependencies**

```powershell
# Backend
cd backend
npm install

# Frontend (in new terminal)
cd frontend
npm install
```

**3. Start Servers**

```powershell
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

**4. Open Browser**

```
http://localhost:3000
```

## 📖 Detailed Setup

See [SETUP.md](./SETUP.md) for comprehensive setup instructions, troubleshooting, and testing guide.

## 🧪 Testing

Run the automated test script:

```powershell
.\test-setup.ps1
```

This will verify:

- ✅ Docker installation and status
- ✅ Docker image availability
- ✅ Python, Java, Ballerina execution
- ✅ Backend/Frontend dependencies
- ✅ Server status

## 📁 Project Structure

```
AI-Code-Analyzer/
├── frontend/                 # Next.js 15 + React 19
│   ├── src/
│   │   └── app/
│   │       ├── page.tsx     # Main UI component
│   │       └── globals.css  # Tailwind styles
│   └── package.json
│
├── backend/                  # Express.js API
│   ├── server.js            # Main server file
│   └── package.json
│
└── Code-Execution-Engine/    # Docker runners
    ├── multi-lang-runner/   # Unified Docker image (MAIN)
    │   ├── Dockerfile
    │   └── run-code.sh
    ├── hackathon-backend/   # Ballerina API (alternative)
    └── [other-runners]/     # Individual language runners
```

## 🎯 Usage Examples

### Python

```python
def fibonacci(n):
    if n <= 1:
        return n
    return fibonacci(n-1) + fibonacci(n-2)

for i in range(10):
    print(f"Fibonacci({i}) = {fibonacci(i)}")
```

### Java

```java
public class Main {
    public static void main(String[] args) {
        System.out.println("Hello from Java!");
        int[] numbers = {5, 2, 8, 1, 9};
        java.util.Arrays.sort(numbers);
        System.out.println(java.util.Arrays.toString(numbers));
    }
}
```

### Ballerina

```ballerina
import ballerina/io;

public function main() {
    io:println("Hello from Ballerina!");
    int sum = 0;
    foreach int i in 1...10 {
        sum += i;
    }
    io:println("Sum: ", sum);
}
```

## 🛠️ API Endpoints

### Backend API (Port 8000)

- `GET /health` - Health check
- `POST /execute` - Execute code in Docker
- `POST /analyze` - Analyze code with AI
- `POST /docker-execute` - Direct Docker execution

### Example Request

```bash
curl -X POST http://localhost:8000/execute \
  -H "Content-Type: application/json" \
  -d '{
    "code": "print(\"Hello World\")",
    "language": "python"
  }'
```

## 🔒 Security Features

- **Isolation**: Each execution in separate Docker container
- **Memory Limit**: 256MB RAM per container
- **CPU Limit**: 1 CPU core
- **Network**: Disabled (no internet access)
- **Process Limit**: Maximum 50 processes
- **Timeout**: 30 seconds maximum execution
- **Code Encoding**: Base64 encoding for transmission

## 🎨 Tech Stack

### Frontend

- Next.js 15 (with Turbopack)
- React 19
- TypeScript
- Monaco Editor (@monaco-editor/react)
- Tailwind CSS 4

### Backend

- Express.js 4.18
- Dockerode (Docker integration)
- CORS enabled
- Base64 encoding

### Execution Engine

- Docker
- Python 3
- Java 17 (OpenJDK)
- Ballerina 2201.9.0

## 🐛 Troubleshooting

### Docker image not found

```powershell
docker images | Select-String "multi-lang-runner"
# If not found, build it:
cd Code-Execution-Engine\multi-lang-runner
docker build -t multi-lang-runner:latest .
```

### Backend won't start

```powershell
# Check if port 8000 is in use
netstat -ano | findstr :8000

# Reinstall dependencies
cd backend
Remove-Item -Recurse node_modules
npm install
```

### Frontend build errors

```powershell
cd frontend
Remove-Item -Recurse .next
Remove-Item -Recurse node_modules
npm install
npm run dev
```

## 📊 Features Roadmap

- ✅ Python, Java, Ballerina execution
- ✅ Docker isolation and security
- ✅ Monaco code editor
- ✅ Real-time execution output
- ✅ AI-powered analysis
- 🔄 More languages (Node.js, Go, Rust)
- 🔄 Code collaboration features
- 🔄 Execution history
- 🔄 Code sharing
- 🔄 Performance benchmarking

## 📝 License

MIT

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For issues and questions, please create an issue in the repository.

---

**Made with ❤️ and AI**

**Happy Coding! 🚀**
