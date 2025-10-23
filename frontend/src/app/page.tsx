"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const Editor = dynamic(() => import("@monaco-editor/react"), { ssr: false });

interface AnalysisResult {
  success: boolean;
  analysis: {
    code_quality: {
      score: number;
      issues: string[];
      suggestions: string[];
    };
    complexity: {
      cyclomatic: number;
      cognitive: number;
      maintainability: number;
    };
    security: {
      vulnerabilities: string[];
      recommendations: string[];
    };
    performance: {
      bottlenecks: string[];
      optimizations: string[];
    };
    best_practices: {
      violations: string[];
      improvements: string[];
    };
  };
  ai_insights: {
    summary: string;
    detailed_analysis: string;
    recommendations: string[];
    confidence: number;
  };
  execution_time: number;
  timestamp: string;
  language: string;
}

export default function Home() {
  const [code, setCode] = useState(`# AI Code Analyzer - Sample Python Code
def fibonacci(n):
    """Calculate the nth Fibonacci number"""
    if n <= 1:
        return n
    return fibonacci(n-1) + fibonacci(n-2)

def bubble_sort(arr):
    """Sort array using bubble sort algorithm"""
    n = len(arr)
    for i in range(n):
        for j in range(0, n-i-1):
            if arr[j] > arr[j+1]:
                arr[j], arr[j+1] = arr[j+1], arr[j]
    return arr

# Example usage
numbers = [64, 34, 25, 12, 22, 11, 90]
print("Original array:", numbers)
sorted_numbers = bubble_sort(numbers)
print("Sorted array:", sorted_numbers)

# Test Fibonacci
for i in range(10):
    print(f"Fibonacci({i}) = {fibonacci(i)}")`);

  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isExecuting, setIsExecuting] = useState(false);
  const [executionOutput, setExecutionOutput] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedLanguage, setSelectedLanguage] = useState("python");
  const [sessionTime, setSessionTime] = useState("00:00:00");

  const languages = [
    { value: "python", label: "Python", icon: "🐍" },
    { value: "javascript", label: "JavaScript", icon: "🟨" },
    { value: "typescript", label: "TypeScript", icon: "🔷" },
    { value: "java", label: "Java", icon: "☕" },
    { value: "cpp", label: "C++", icon: "⚡" },
    { value: "csharp", label: "C#", icon: "🔷" },
    { value: "go", label: "Go", icon: "🐹" },
    { value: "rust", label: "Rust", icon: "🦀" },
  ];

  // Session timer
  useEffect(() => {
    const startTime = Date.now();
    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const hours = Math.floor(elapsed / 3600000);
      const minutes = Math.floor((elapsed % 3600000) / 60000);
      const seconds = Math.floor((elapsed % 60000) / 1000);
      setSessionTime(
        `${hours.toString().padStart(2, "0")}:${minutes
          .toString()
          .padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`
      );
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const executeCode = async () => {
    setIsExecuting(true);
    setError(null);
    setExecutionOutput(null);

    try {
      const response = await fetch("http://localhost:8000/execute", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          code: code,
          language: selectedLanguage,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      if (data.success) {
        setExecutionOutput(data.output);
        setActiveTab("execution");
      } else {
        setError(data.error || "Execution failed");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Execution failed");
    } finally {
      setIsExecuting(false);
    }
  };

  const analyzeCode = async () => {
    setIsAnalyzing(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch("http://localhost:8000/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          code: code,
          language: selectedLanguage,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Analysis failed");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const copyCode = () => {
    navigator.clipboard.writeText(code);
  };

  const resetCode = () => {
    setCode(`# AI Code Analyzer
# Write your code here and get intelligent analysis

def example_function():
    """Example function for analysis"""
    x = 10
    y = x * 2
    return y

# Your code here...
print("Hello, AI Code Analyzer!")`);
  };

  const getLanguageIcon = (lang: string) => {
    return languages.find((l) => l.value === lang)?.icon || "💻";
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-400";
    if (score >= 60) return "text-yellow-400";
    return "text-red-400";
  };

  const getScoreBg = (score: number) => {
    if (score >= 80)
      return "from-green-500/20 to-emerald-500/20 border-green-500/30";
    if (score >= 60)
      return "from-yellow-500/20 to-orange-500/20 border-yellow-500/30";
    return "from-red-500/20 to-pink-500/20 border-red-500/30";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0a] via-[#111111] to-[#0a0a0a] text-white">
      {/* Premium Header */}
      <header className="bg-gradient-to-r from-[#0a0a0a] via-[#111111] to-[#0a0a0a] border-b border-[#1f1f1f] shadow-2xl backdrop-blur-xl">
        <div className="max-w-full px-8 py-6">
          <div className="flex items-center justify-between">
            {/* Left Section - Branding */}
            <div className="flex items-center space-x-6">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-2xl blur opacity-40 group-hover:opacity-60 transition-opacity duration-300"></div>
                <div className="relative bg-gradient-to-r from-[#1a1a1a] to-[#262626] p-4 rounded-2xl border border-[#333] shadow-xl">
                  <span className="text-3xl">🧠</span>
                </div>
              </div>

              <div className="flex flex-col">
                <div className="flex items-center space-x-3">
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-white via-gray-100 to-gray-300 bg-clip-text text-transparent">
                    AI Code Analyzer
                  </h1>
                  <div className="flex items-center px-3 py-1.5 bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30 rounded-full shadow-lg">
                    <span className="text-blue-400 mr-1.5">✨</span>
                    <span className="text-sm font-medium text-blue-300">
                      AI Powered
                    </span>
                  </div>
                </div>
                <p className="text-gray-400 mt-1">
                  Intelligent code analysis, quality assessment, and
                  optimization suggestions
                </p>
              </div>
            </div>

            {/* Center Section - Language Selector */}
            <div className="hidden lg:flex items-center space-x-6">
              <div className="flex items-center space-x-4">
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-green-500/20 rounded-lg blur-sm"></div>
                  <div className="relative flex items-center space-x-2 px-4 py-2.5 bg-gradient-to-r from-[#1a1a1a] to-[#222222] border border-emerald-500/20 rounded-lg">
                    <span className="text-emerald-400">
                      {getLanguageIcon(selectedLanguage)}
                    </span>
                    <select
                      value={selectedLanguage}
                      onChange={(e) => setSelectedLanguage(e.target.value)}
                      className="bg-transparent text-sm font-medium text-gray-200 border-none outline-none cursor-pointer"
                    >
                      {languages.map((lang) => (
                        <option
                          key={lang.value}
                          value={lang.value}
                          className="bg-[#1a1a1a] text-white"
                        >
                          {lang.icon} {lang.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex items-center space-x-3 px-4 py-2.5 bg-gradient-to-r from-[#1a1a1a] to-[#1f1f1f] border border-[#333] rounded-lg">
                  <span className="text-blue-400">📊</span>
                  <span className="text-sm text-gray-300">
                    Session: {sessionTime}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Section - Action Controls */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <button className="p-3 bg-gradient-to-b from-[#2a2a2a] to-[#1f1f1f] hover:from-[#333] hover:to-[#2a2a2a] border border-[#404040] hover:border-[#525252] rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95 group">
                  <span className="text-gray-400 group-hover:text-white transition-all duration-300">
                    ⚙️
                  </span>
                </button>
              </div>

              <div className="w-px h-10 bg-gradient-to-b from-transparent via-[#404040] to-transparent"></div>

              <button
                onClick={executeCode}
                disabled={isExecuting}
                className="group relative px-8 py-3 bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600 hover:from-emerald-500 hover:via-green-500 hover:to-teal-500 border border-emerald-500/50 rounded-xl shadow-lg hover:shadow-emerald-500/25 hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 skew-x-12"></div>
                <div className="relative flex items-center space-x-2">
                  {isExecuting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      <span className="text-white font-medium">Running...</span>
                    </>
                  ) : (
                    <>
                      <span className="text-white group-hover:scale-110 transition-transform duration-200">
                        ▶️
                      </span>
                      <span className="text-white font-medium">Run Code</span>
                    </>
                  )}
                </div>
              </button>

              <button
                onClick={analyzeCode}
                disabled={isAnalyzing}
                className="group relative px-8 py-3 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:from-blue-500 hover:via-purple-500 hover:to-pink-500 border border-blue-500/50 rounded-xl shadow-lg hover:shadow-blue-500/25 hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 skew-x-12"></div>
                <div className="relative flex items-center space-x-2">
                  {isAnalyzing ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      <span className="text-white font-medium">
                        Analyzing...
                      </span>
                    </>
                  ) : (
                    <>
                      <span className="text-white group-hover:scale-110 transition-transform duration-200">
                        🔍
                      </span>
                      <span className="text-white font-medium">
                        Analyze Code
                      </span>
                    </>
                  )}
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Status Bar */}
        <div className="flex items-center justify-between px-8 py-3 bg-gradient-to-r from-[#0f0f0f] to-[#141414] border-t border-[#1a1a1a]">
          <div className="flex items-center space-x-6 text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
              <span className="text-gray-400">AI Ready</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-blue-400">💻</span>
              <span className="text-gray-500">
                Language: {selectedLanguage.toUpperCase()}
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-purple-400">🧠</span>
              <span className="text-gray-500">AI Analysis Engine</span>
            </div>
          </div>

          <div className="flex items-center space-x-4 text-sm text-gray-500">
            <span>Intelligent Code Analysis</span>
            <span>•</span>
            <span>Press Ctrl+Enter to analyze</span>
          </div>
        </div>
      </header>

      {/* Error Banner */}
      {error && (
        <div className="mx-8 mt-6 p-4 bg-gradient-to-r from-red-900/30 to-red-800/30 border border-red-500/50 rounded-xl backdrop-blur-sm shadow-lg">
          <div className="flex items-start space-x-3">
            <span className="text-red-400 flex-shrink-0 mt-0.5">❌</span>
            <div>
              <p className="text-red-300 font-medium">{error}</p>
              <p className="text-red-400 text-sm mt-1">
                Make sure the backend server is running on http://localhost:8000
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Main Interface */}
      <div className="flex-1 flex h-[calc(100vh-200px)]">
        {/* Code Editor Panel */}
        <div className="flex-1 flex flex-col bg-gradient-to-br from-[#1a1a1a] to-[#1f1f1f] m-4 rounded-2xl border border-[#2a2a2a] shadow-2xl overflow-hidden">
          {/* Editor Header */}
          <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-[#1f1f1f] to-[#252525] border-b border-[#2a2a2a]">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 px-3 py-2 bg-gradient-to-r from-[#2a2a2a] to-[#333333] border border-[#404040] rounded-lg">
                <span className="text-blue-400">📜</span>
                <span className="text-sm text-gray-200 font-medium">
                  main.
                  {selectedLanguage === "javascript"
                    ? "js"
                    : selectedLanguage === "typescript"
                    ? "ts"
                    : selectedLanguage === "cpp"
                    ? "cpp"
                    : selectedLanguage === "csharp"
                    ? "cs"
                    : selectedLanguage === "go"
                    ? "go"
                    : selectedLanguage === "rust"
                    ? "rs"
                    : "py"}
                </span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-400">
                <span>💻</span>
                <span>
                  {languages.find((l) => l.value === selectedLanguage)?.label ||
                    "Code"}
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <button
                onClick={copyCode}
                className="p-2.5 bg-gradient-to-b from-[#2a2a2a] to-[#222222] hover:from-[#333333] hover:to-[#2a2a2a] border border-[#404040] hover:border-[#525252] rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95 group"
                title="Copy code"
              >
                <span className="text-gray-400 group-hover:text-white transition-colors duration-200">
                  📋
                </span>
              </button>

              <button
                onClick={resetCode}
                className="p-2.5 bg-gradient-to-b from-[#2a2a2a] to-[#222222] hover:from-[#333333] hover:to-[#2a2a2a] border border-[#404040] hover:border-[#525252] rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95 group"
                title="Reset code"
              >
                <span className="text-gray-400 group-hover:text-white transition-all duration-200">
                  🔄
                </span>
              </button>

              <button className="p-2.5 bg-gradient-to-b from-[#2a2a2a] to-[#222222] hover:from-[#333333] hover:to-[#2a2a2a] border border-[#404040] hover:border-[#525252] rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95 group">
                <span className="text-gray-400 group-hover:text-white transition-colors duration-200">
                  ⋯
                </span>
              </button>
            </div>
          </div>

          {/* Monaco Editor */}
          <div className="flex-1 relative">
            <Editor
              height="100%"
              defaultLanguage={selectedLanguage}
              value={code}
              onChange={(value) => setCode(value || "")}
              theme="vs-dark"
              options={{
                fontSize: 14,
                fontFamily:
                  'Monaco, Menlo, "Fira Code", "Ubuntu Mono", monospace',
                minimap: { enabled: false },
                scrollBeyondLastLine: false,
                automaticLayout: true,
                tabSize: 4,
                insertSpaces: true,
                wordWrap: "on",
                lineNumbers: "on",
                renderLineHighlight: "line",
                cursorStyle: "line",
                smoothScrolling: true,
                fontLigatures: true,
                bracketPairColorization: { enabled: true },
                guides: {
                  bracketPairs: true,
                  indentation: true,
                },
              }}
            />
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/5 via-transparent to-transparent"></div>
          </div>

          {/* Editor Footer */}
          <div className="px-6 py-3 bg-gradient-to-r from-[#1a1a1a] to-[#1f1f1f] border-t border-[#2a2a2a]">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center space-x-4 text-gray-500">
                <span>Lines: {code.split("\n").length}</span>
                <span>•</span>
                <span>Characters: {code.length}</span>
                <span>•</span>
                <span>Ready for analysis</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-400">
                <span>🧠</span>
                <span>AI Analysis Ready</span>
              </div>
            </div>
          </div>
        </div>

        {/* Analysis Results Panel */}
        <div className="w-1/2 flex flex-col bg-gradient-to-br from-[#1a1a1a] to-[#1f1f1f] m-4 ml-0 rounded-2xl border border-[#2a2a2a] shadow-2xl overflow-hidden">
          {/* Results Header */}
          <div className="px-6 py-4 bg-gradient-to-r from-[#1f1f1f] to-[#252525] border-b border-[#2a2a2a]">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2 px-3 py-2 bg-gradient-to-r from-[#2a2a2a] to-[#333333] border border-[#404040] rounded-lg">
                  <span className="text-purple-400">🧠</span>
                  <span className="text-sm text-gray-200 font-medium">
                    AI Analysis
                  </span>
                </div>
                {result && (
                  <div className="flex items-center space-x-2">
                    {result.success ? (
                      <span className="text-green-400">✅</span>
                    ) : (
                      <span className="text-red-400">❌</span>
                    )}
                    <span
                      className={`text-sm font-medium ${
                        result.success ? "text-green-400" : "text-red-400"
                      }`}
                    >
                      {result.success ? "Analysis Complete" : "Analysis Failed"}
                    </span>
                  </div>
                )}
              </div>

              <div className="flex items-center space-x-2">
                <button className="p-2 bg-gradient-to-b from-[#2a2a2a] to-[#222222] hover:from-[#333333] hover:to-[#2a2a2a] border border-[#404040] hover:border-[#525252] rounded-lg transition-all duration-200 group">
                  <span className="text-gray-400 group-hover:text-white transition-colors duration-200">
                    ⬇️
                  </span>
                </button>
                <button className="p-2 bg-gradient-to-b from-[#2a2a2a] to-[#222222] hover:from-[#333333] hover:to-[#2a2a2a] border border-[#404040] hover:border-[#525252] rounded-lg transition-all duration-200 group">
                  <span className="text-gray-400 group-hover:text-white transition-colors duration-200">
                    📤
                  </span>
                </button>
              </div>
            </div>

            {/* Tab Navigation */}
            <div className="flex items-center space-x-1 mt-4">
              {[
                "execution",
                "overview",
                "quality",
                "security",
                "performance",
                "insights",
              ].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    activeTab === tab
                      ? "bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30 text-blue-300"
                      : "text-gray-400 hover:text-white hover:bg-[#2a2a2a]"
                  }`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Results Content */}
          <div className="flex-1 overflow-auto">
            {isExecuting ? (
              <div className="flex items-center justify-center h-full">
                <div className="text-center space-y-4">
                  <div className="relative">
                    <div className="w-16 h-16 border-4 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-emerald-400 text-2xl">⚡</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <p className="text-gray-300 font-medium">
                      Executing your code...
                    </p>
                    <p className="text-gray-500 text-sm">
                      Running in secure Docker container
                    </p>
                  </div>
                </div>
              </div>
            ) : isAnalyzing ? (
              <div className="flex items-center justify-center h-full">
                <div className="text-center space-y-4">
                  <div className="relative">
                    <div className="w-16 h-16 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-blue-400 text-2xl">🧠</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <p className="text-gray-300 font-medium">
                      AI is analyzing your code...
                    </p>
                    <p className="text-gray-500 text-sm">
                      This may take a few moments
                    </p>
                  </div>
                </div>
              </div>
            ) : executionOutput && activeTab === "execution" ? (
              <div className="p-6">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-white">
                      Execution Output
                    </h3>
                    <div className="flex items-center space-x-2 text-sm text-emerald-400">
                      <span>✅</span>
                      <span>Executed Successfully</span>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-[#1a1a1a] to-[#0f0f0f] border border-emerald-500/20 rounded-xl p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="text-sm font-semibold text-emerald-400 flex items-center space-x-2">
                        <span>💻</span>
                        <span>Console Output</span>
                      </h4>
                      <button
                        onClick={() =>
                          navigator.clipboard.writeText(executionOutput)
                        }
                        className="px-3 py-1 bg-[#2a2a2a] hover:bg-[#333] border border-[#404040] rounded-lg text-xs text-gray-400 hover:text-white transition-all duration-200"
                      >
                        📋 Copy
                      </button>
                    </div>
                    <pre className="bg-black/50 border border-[#333] rounded-lg p-4 overflow-x-auto">
                      <code className="text-sm text-gray-300 font-mono whitespace-pre-wrap">
                        {executionOutput}
                      </code>
                    </pre>
                  </div>

                  <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-xl p-4">
                    <div className="flex items-start space-x-3">
                      <span className="text-blue-400 text-xl">💡</span>
                      <div className="flex-1">
                        <h4 className="text-sm font-semibold text-blue-300 mb-1">
                          Execution Info
                        </h4>
                        <p className="text-xs text-gray-400">
                          Code was executed in a secure Docker container with
                          resource limits (256MB RAM, 1 CPU core, no network
                          access).
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : result ? (
              <div className="p-6">
                {activeTab === "execution" && !executionOutput && (
                  <div className="flex items-center justify-center h-full">
                    <div className="text-center space-y-4">
                      <div className="text-6xl">▶️</div>
                      <div className="space-y-2">
                        <p className="text-gray-300 font-medium">
                          No execution output yet
                        </p>
                        <p className="text-gray-500 text-sm">
                          Click &quot;Run Code&quot; to execute your code
                        </p>
                      </div>
                    </div>
                  </div>
                )}
                {activeTab === "overview" && (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold text-white">
                        Analysis Overview
                      </h3>
                      <div className="flex items-center space-x-2 text-sm text-gray-400">
                        <span>📊</span>
                        <span>
                          Quality Score: {result.analysis.code_quality.score}
                          /100
                        </span>
                      </div>
                    </div>

                    {/* Quality Score */}
                    <div
                      className={`bg-gradient-to-r ${getScoreBg(
                        result.analysis.code_quality.score
                      )} border rounded-xl p-6`}
                    >
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="text-lg font-semibold text-white">
                          Code Quality Score
                        </h4>
                        <span
                          className={`text-3xl font-bold ${getScoreColor(
                            result.analysis.code_quality.score
                          )}`}
                        >
                          {result.analysis.code_quality.score}/100
                        </span>
                      </div>
                      <div className="w-full bg-[#1a1a1a] rounded-full h-3 mb-4">
                        <div
                          className={`h-3 rounded-full transition-all duration-300 ${
                            result.analysis.code_quality.score >= 80
                              ? "bg-gradient-to-r from-green-500 to-emerald-500"
                              : result.analysis.code_quality.score >= 60
                              ? "bg-gradient-to-r from-yellow-500 to-orange-500"
                              : "bg-gradient-to-r from-red-500 to-pink-500"
                          }`}
                          style={{
                            width: `${result.analysis.code_quality.score}%`,
                          }}
                        ></div>
                      </div>
                      <p className="text-gray-300 text-sm">
                        {result.analysis.code_quality.score >= 80
                          ? "Excellent code quality!"
                          : result.analysis.code_quality.score >= 60
                          ? "Good code with room for improvement"
                          : "Code needs significant improvements"}
                      </p>
                    </div>

                    {/* Quick Stats */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-gradient-to-br from-[#252526] to-[#2a2a2a] border border-[#3e3e3e] rounded-xl p-4">
                        <div className="flex items-center space-x-3 mb-2">
                          <span className="text-orange-400">⚡</span>
                          <span className="text-sm font-medium text-gray-300">
                            Complexity
                          </span>
                        </div>
                        <p className="text-white font-medium">
                          Cyclomatic: {result.analysis.complexity.cyclomatic}
                        </p>
                        <p className="text-gray-400 text-sm">
                          Cognitive: {result.analysis.complexity.cognitive}
                        </p>
                      </div>

                      <div className="bg-gradient-to-br from-[#252526] to-[#2a2a2a] border border-[#3e3e3e] rounded-xl p-4">
                        <div className="flex items-center space-x-3 mb-2">
                          <span className="text-red-400">🔒</span>
                          <span className="text-sm font-medium text-gray-300">
                            Security
                          </span>
                        </div>
                        <p className="text-white font-medium">
                          {result.analysis.security.vulnerabilities.length}{" "}
                          Issues
                        </p>
                        <p className="text-gray-400 text-sm">
                          {result.analysis.security.recommendations.length}{" "}
                          Recommendations
                        </p>
                      </div>

                      <div className="bg-gradient-to-br from-[#252526] to-[#2a2a2a] border border-[#3e3e3e] rounded-xl p-4">
                        <div className="flex items-center space-x-3 mb-2">
                          <span className="text-green-400">🚀</span>
                          <span className="text-sm font-medium text-gray-300">
                            Performance
                          </span>
                        </div>
                        <p className="text-white font-medium">
                          {result.analysis.performance.bottlenecks.length}{" "}
                          Bottlenecks
                        </p>
                        <p className="text-gray-400 text-sm">
                          {result.analysis.performance.optimizations.length}{" "}
                          Optimizations
                        </p>
                      </div>

                      <div className="bg-gradient-to-br from-[#252526] to-[#2a2a2a] border border-[#3e3e3e] rounded-xl p-4">
                        <div className="flex items-center space-x-3 mb-2">
                          <span className="text-blue-400">📋</span>
                          <span className="text-sm font-medium text-gray-300">
                            Best Practices
                          </span>
                        </div>
                        <p className="text-white font-medium">
                          {result.analysis.best_practices.violations.length}{" "}
                          Violations
                        </p>
                        <p className="text-gray-400 text-sm">
                          {result.analysis.best_practices.improvements.length}{" "}
                          Improvements
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "quality" && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold text-white">
                        Code Quality Analysis
                      </h3>
                    </div>

                    {/* Issues */}
                    {result.analysis.code_quality.issues.length > 0 && (
                      <div className="space-y-3">
                        <h4 className="text-md font-medium text-red-400">
                          Issues Found
                        </h4>
                        {result.analysis.code_quality.issues.map(
                          (issue, index) => (
                            <div
                              key={index}
                              className="bg-gradient-to-r from-red-900/20 to-red-800/20 border border-red-500/30 rounded-xl p-4"
                            >
                              <div className="flex items-start space-x-3">
                                <span className="text-red-400 flex-shrink-0 mt-0.5">
                                  ⚠️
                                </span>
                                <p className="text-red-300">{issue}</p>
                              </div>
                            </div>
                          )
                        )}
                      </div>
                    )}

                    {/* Suggestions */}
                    {result.analysis.code_quality.suggestions.length > 0 && (
                      <div className="space-y-3">
                        <h4 className="text-md font-medium text-blue-400">
                          Suggestions
                        </h4>
                        {result.analysis.code_quality.suggestions.map(
                          (suggestion, index) => (
                            <div
                              key={index}
                              className="bg-gradient-to-r from-blue-900/20 to-blue-800/20 border border-blue-500/30 rounded-xl p-4"
                            >
                              <div className="flex items-start space-x-3">
                                <span className="text-blue-400 flex-shrink-0 mt-0.5">
                                  💡
                                </span>
                                <p className="text-blue-300">{suggestion}</p>
                              </div>
                            </div>
                          )
                        )}
                      </div>
                    )}
                  </div>
                )}

                {activeTab === "security" && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold text-white">
                        Security Analysis
                      </h3>
                    </div>

                    {/* Vulnerabilities */}
                    {result.analysis.security.vulnerabilities.length > 0 && (
                      <div className="space-y-3">
                        <h4 className="text-md font-medium text-red-400">
                          Security Vulnerabilities
                        </h4>
                        {result.analysis.security.vulnerabilities.map(
                          (vuln, index) => (
                            <div
                              key={index}
                              className="bg-gradient-to-r from-red-900/20 to-red-800/20 border border-red-500/30 rounded-xl p-4"
                            >
                              <div className="flex items-start space-x-3">
                                <span className="text-red-400 flex-shrink-0 mt-0.5">
                                  🔒
                                </span>
                                <p className="text-red-300">{vuln}</p>
                              </div>
                            </div>
                          )
                        )}
                      </div>
                    )}

                    {/* Recommendations */}
                    {result.analysis.security.recommendations.length > 0 && (
                      <div className="space-y-3">
                        <h4 className="text-md font-medium text-green-400">
                          Security Recommendations
                        </h4>
                        {result.analysis.security.recommendations.map(
                          (rec, index) => (
                            <div
                              key={index}
                              className="bg-gradient-to-r from-green-900/20 to-green-800/20 border border-green-500/30 rounded-xl p-4"
                            >
                              <div className="flex items-start space-x-3">
                                <span className="text-green-400 flex-shrink-0 mt-0.5">
                                  🛡️
                                </span>
                                <p className="text-green-300">{rec}</p>
                              </div>
                            </div>
                          )
                        )}
                      </div>
                    )}
                  </div>
                )}

                {activeTab === "performance" && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold text-white">
                        Performance Analysis
                      </h3>
                    </div>

                    {/* Bottlenecks */}
                    {result.analysis.performance.bottlenecks.length > 0 && (
                      <div className="space-y-3">
                        <h4 className="text-md font-medium text-orange-400">
                          Performance Bottlenecks
                        </h4>
                        {result.analysis.performance.bottlenecks.map(
                          (bottleneck, index) => (
                            <div
                              key={index}
                              className="bg-gradient-to-r from-orange-900/20 to-orange-800/20 border border-orange-500/30 rounded-xl p-4"
                            >
                              <div className="flex items-start space-x-3">
                                <span className="text-orange-400 flex-shrink-0 mt-0.5">
                                  🐌
                                </span>
                                <p className="text-orange-300">{bottleneck}</p>
                              </div>
                            </div>
                          )
                        )}
                      </div>
                    )}

                    {/* Optimizations */}
                    {result.analysis.performance.optimizations.length > 0 && (
                      <div className="space-y-3">
                        <h4 className="text-md font-medium text-green-400">
                          Optimization Suggestions
                        </h4>
                        {result.analysis.performance.optimizations.map(
                          (opt, index) => (
                            <div
                              key={index}
                              className="bg-gradient-to-r from-green-900/20 to-green-800/20 border border-green-500/30 rounded-xl p-4"
                            >
                              <div className="flex items-start space-x-3">
                                <span className="text-green-400 flex-shrink-0 mt-0.5">
                                  ⚡
                                </span>
                                <p className="text-green-300">{opt}</p>
                              </div>
                            </div>
                          )
                        )}
                      </div>
                    )}
                  </div>
                )}

                {activeTab === "insights" && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold text-white">
                        AI Insights
                      </h3>
                      <div className="flex items-center space-x-2 text-sm text-gray-400">
                        <span>
                          {Math.round(result.ai_insights.confidence * 100)}%
                          confidence
                        </span>
                      </div>
                    </div>

                    {/* Summary */}
                    <div className="bg-gradient-to-br from-[#252526] to-[#2a2a2a] border border-[#3e3e3e] rounded-xl p-6">
                      <h4 className="text-md font-medium text-white mb-3">
                        Summary
                      </h4>
                      <p className="text-gray-200 leading-relaxed">
                        {result.ai_insights.summary}
                      </p>
                    </div>

                    {/* Detailed Analysis */}
                    <div className="bg-gradient-to-br from-[#252526] to-[#2a2a2a] border border-[#3e3e3e] rounded-xl p-6">
                      <h4 className="text-md font-medium text-white mb-3">
                        Detailed Analysis
                      </h4>
                      <p className="text-gray-200 leading-relaxed whitespace-pre-wrap">
                        {result.ai_insights.detailed_analysis}
                      </p>
                    </div>

                    {/* Recommendations */}
                    {result.ai_insights.recommendations.length > 0 && (
                      <div className="space-y-3">
                        <h4 className="text-md font-medium text-blue-400">
                          AI Recommendations
                        </h4>
                        {result.ai_insights.recommendations.map(
                          (rec, index) => (
                            <div
                              key={index}
                              className="bg-gradient-to-r from-blue-900/20 to-blue-800/20 border border-blue-500/30 rounded-xl p-4"
                            >
                              <div className="flex items-start space-x-3">
                                <span className="text-blue-400 flex-shrink-0 mt-0.5">
                                  🤖
                                </span>
                                <p className="text-blue-300">{rec}</p>
                              </div>
                            </div>
                          )
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center justify-center h-full">
                <div className="text-center space-y-6">
                  <div className="relative">
                    <div className="w-20 h-20 bg-gradient-to-r from-[#252526] to-[#2a2a2a] border border-[#3e3e3e] rounded-2xl flex items-center justify-center shadow-xl">
                      <div className="text-4xl">🧠</div>
                    </div>
                    <div className="absolute -top-1 -right-1 w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                      <span className="text-white">✨</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-semibold text-white">
                      Ready for AI Analysis
                    </h3>
                    <p className="text-gray-400 max-w-sm">
                      Analyze your code to get intelligent insights on quality,
                      security, performance, and best practices.
                    </p>
                  </div>
                  <div className="flex items-center justify-center space-x-4 text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <span>🧠</span>
                      <span>AI Powered</span>
                    </div>
                    <span>•</span>
                    <div className="flex items-center space-x-1">
                      <span>⚡</span>
                      <span>Real-time Analysis</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
