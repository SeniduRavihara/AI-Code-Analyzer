# 🚀 AI Code Analyzer - Setup & Run Guide

This guide will help you set up and run the complete AI Code Analyzer with Docker-based code execution.

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- ✅ **Docker Desktop** - Running and accessible
- ✅ **Node.js** (v18 or later) - For backend and frontend
- ✅ **npm** or **yarn** - Package manager

## 🛠️ Step 1: Build the Docker Image

The multi-language runner Docker container is the core execution engine. Build it first:

```powershell
# Navigate to the multi-lang-runner directory
cd Code-Execution-Engine\multi-lang-runner

# Build the Docker image
docker build -t multi-lang-runner:latest .

# Verify the image was created
docker images | Select-String "multi-lang-runner"
```

**Expected Output:**

```
multi-lang-runner   latest   <image-id>   <time>   <size>
```

## 🔧 Step 2: Test Docker Image (Optional but Recommended)

Test the Docker image to ensure it works correctly:

### Test Python:

```powershell
$code = [Convert]::ToBase64String([System.Text.Encoding]::UTF8.GetBytes("print('Hello from Python')"))
docker run --rm -e CODE_TO_EXECUTE_B64=$code multi-lang-runner:latest python
```

**Expected Output:** `Hello from Python`

### Test Java:

```powershell
$javaCode = "public class Main { public static void main(String[] args) { System.out.println(`"Hello from Java`"); } }"
$code = [Convert]::ToBase64String([System.Text.Encoding]::UTF8.GetBytes($javaCode))
docker run --rm -e CODE_TO_EXECUTE_B64=$code multi-lang-runner:latest java
```

**Expected Output:** `Hello from Java`

### Test Ballerina:

```powershell
$balCode = "import ballerina/io; public function main() { io:println(`"Hello from Ballerina`"); }"
$code = [Convert]::ToBase64String([System.Text.Encoding]::UTF8.GetBytes($balCode))
docker run --rm -e CODE_TO_EXECUTE_B64=$code multi-lang-runner:latest ballerina
```

**Expected Output:** `Hello from Ballerina`

## 🖥️ Step 3: Setup & Start Backend

The backend handles code execution and analysis requests:

```powershell
# Navigate to backend directory
cd ..\..\backend

# Install dependencies
npm install

# Start the backend server
npm run dev
```

**Expected Output:**

```
🚀 AI Code Analyzer Backend running on port 8000
📊 Health check: http://localhost:8000/health
🔍 API docs: http://localhost:8000/
```

**Keep this terminal running!**

## 🌐 Step 4: Setup & Start Frontend

Open a **new terminal** and start the frontend:

```powershell
# Navigate to frontend directory (from project root)
cd frontend

# Install dependencies
npm install

# Start the Next.js development server
npm run dev
```

**Expected Output:**

```
  ▲ Next.js 15.x.x
  - Local:        http://localhost:3000
  - Ready in X.Xs
```

**Keep this terminal running too!**

## ✅ Step 5: Verify Everything is Working

### 1. Check Backend Health

Open your browser and visit: http://localhost:8000/health

You should see:

```json
{
  "status": "healthy",
  "service": "AI Code Analyzer Backend",
  "timestamp": "..."
}
```

### 2. Open Frontend

Visit: http://localhost:3000

You should see the AI Code Analyzer interface!

### 3. Test Code Execution

1. The default Python code should already be loaded
2. Click the **"Run Code"** button (green button with ▶️)
3. Click the **"Execution"** tab to see the output
4. You should see the sorted array and Fibonacci results!

### 4. Try Different Languages

**Python Example:**

```python
def greet(name):
    return f"Hello, {name}!"

print(greet("World"))
print(greet("AI Code Analyzer"))
```

**Java Example:**

```java
public class Main {
    public static void main(String[] args) {
        System.out.println("Hello from Java!");
        for (int i = 1; i <= 5; i++) {
            System.out.println("Count: " + i);
        }
    }
}
```

**Ballerina Example:**

```ballerina
import ballerina/io;

public function main() {
    io:println("Hello from Ballerina!");
    int sum = 0;
    foreach int i in 1...5 {
        sum += i;
    }
    io:println("Sum of 1 to 5: ", sum);
}
```

## 🎯 Features to Test

### ✨ Code Execution

- ▶️ Click **"Run Code"** to execute your code
- View output in the **"Execution"** tab
- See real-time execution in secure Docker container

### 🔍 Code Analysis

- 🧠 Click **"Analyze Code"** to get AI insights
- View quality score, complexity metrics
- Check security vulnerabilities
- Get performance recommendations

### 🎨 UI Features

- Switch between 8 programming languages
- Session timer tracks your coding time
- Monaco Editor with syntax highlighting
- Responsive, modern UI with animations

## 🐛 Troubleshooting

### Issue: "Docker image not found"

**Solution:** Make sure you built the Docker image (Step 1)

```powershell
docker images | Select-String "multi-lang-runner"
```

### Issue: "Backend connection error"

**Solution:**

1. Check if backend is running on port 8000
2. Visit http://localhost:8000/health
3. Check for port conflicts

### Issue: "Code execution timeout"

**Solution:**

1. The execution timeout is 30 seconds
2. Optimize your code or reduce complexity
3. Check Docker Desktop is running

### Issue: Frontend won't start

**Solution:**

1. Check if port 3000 is available
2. Clear node_modules and reinstall: `Remove-Item -Recurse node_modules; npm install`
3. Clear Next.js cache: `Remove-Item -Recurse .next`

## 📊 Architecture Overview

```
┌─────────────────┐
│   Frontend      │  ← Next.js 15 + React 19
│  (Port 3000)    │     Monaco Editor
└────────┬────────┘
         │ HTTP
         ▼
┌─────────────────┐
│   Backend       │  ← Express.js + Dockerode
│  (Port 8000)    │     /execute, /analyze
└────────┬────────┘
         │ Docker API
         ▼
┌─────────────────┐
│ Docker Engine   │  ← multi-lang-runner
│                 │     Python, Java, Ballerina
└─────────────────┘
```

## 🎓 Usage Tips

1. **Start with the default code** - It demonstrates multiple algorithms
2. **Use the language selector** - Switch between Python, Java, Ballerina
3. **Try the examples** - Test different algorithms and data structures
4. **Check execution output** - Always view in the "Execution" tab
5. **Review analysis** - Get AI insights for code improvement

## 🔒 Security Features

- ✅ Isolated Docker containers
- ✅ Memory limit: 256MB per execution
- ✅ CPU limit: 1 core
- ✅ No network access from containers
- ✅ Process limit: 50 processes
- ✅ 30-second timeout
- ✅ Base64 encoding for code transmission

## 🚀 What's Next?

- Try complex algorithms (sorting, searching, dynamic programming)
- Test edge cases and error handling
- Compare implementations across languages
- Use AI analysis to improve code quality
- Build your own code examples

## 📝 Supported Languages

Currently executing in Docker:

- ✅ **Python 3** - Full support
- ✅ **Java 17** - Full support
- ✅ **Ballerina 2201.9.0** - Full support

Frontend support (analysis only):

- JavaScript, TypeScript, C++, C#, Go, Rust

## 📞 Need Help?

Check the logs:

- **Backend logs:** Terminal where you ran `npm run dev` in backend
- **Frontend logs:** Terminal where you ran `npm run dev` in frontend
- **Docker logs:** `docker logs <container-id>`

---

**Happy Coding! 🎉**
