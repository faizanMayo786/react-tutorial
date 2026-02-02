import { useState } from "react";
import "./App.css";
import PropsTutorial from "./PropsTutorial.jsx";
import ReactBasicsTutorial from "./ReactBasicsTutorial.jsx";

function App() {
  const [activeTab, setActiveTab] = useState("api"); // "api", "props", or "react"
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [logs, setLogs] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [response, setResponse] = useState(null);
  const [isStepByStep, setIsStepByStep] = useState(false);

  // Simple function to add logs
  const addLog = (message, data = null) => {
    const timestamp = new Date().toLocaleTimeString();
    console.log(`[${timestamp}] ${message}`, data || "");
    setLogs((prev) => [...prev, { message, data, timestamp }]);
  };

  // Reset everything
  const reset = () => {
    setLogs([]);
    setUserData(null);
    setError(null);
    setCurrentStep(0);
    setResponse(null);
    setLoading(false);
    setIsStepByStep(false);
  };

  // Step-by-step execution
  const executeNextStep = async () => {
    const url = "https://jsonplaceholder.typicode.com/users/1";

    try {
      if (currentStep === 0) {
        // Step 1: Make API request
        setLoading(true);
        addLog("Step 1: Calling fetch()...", `URL: ${url}`);
        const fetchResponse = await fetch(url);
        setResponse(fetchResponse);
        addLog("Step 1: Response received!", `Status: ${fetchResponse.status}`);
        setCurrentStep(1);
      } else if (currentStep === 1) {
        // Step 2: Check if response is OK
        addLog("Step 2: Checking if response is OK...");
        if (!response.ok) {
          throw new Error(`Failed to fetch data: ${response.status}`);
        }
        addLog("Step 2: Response is OK! ✅");
        setCurrentStep(2);
      } else if (currentStep === 2) {
        // Step 3: Parse JSON
        addLog("Step 3: Parsing JSON...");
        const data = await response.json();
        addLog(
          "Step 3: JSON parsed successfully!",
          `Data type: ${typeof data}`
        );
        setUserData(data);
        setCurrentStep(3);
      } else if (currentStep === 3) {
        // Step 4: Store in state
        addLog("Step 4: Data stored in React state! ✅");
        addLog("✅ All done!");
        setLoading(false);
        setCurrentStep(4);
      }
    } catch (err) {
      addLog("❌ Error:", err.message);
      setError(err.message);
      setLoading(false);
      setCurrentStep(4);
    }
  };

  // Start step-by-step mode
  const startStepByStep = () => {
    reset();
    setIsStepByStep(true);
    setCurrentStep(0);
  };

  // Function to fetch data from API (automatic)
  const fetchUserData = async () => {
    reset();
    setLoading(true);

    try {
      addLog("Step 1: Calling fetch()...");
      const fetchResponse = await fetch(
        "https://jsonplaceholder.typicode.com/users/1"
      );
      addLog("Step 2: Response received!", `Status: ${fetchResponse.status}`);

      if (!fetchResponse.ok) {
        throw new Error("Failed to fetch data");
      }
console.log(fetchResponse.body);
      addLog("Step 3: Parsing JSON...");
      const data = await fetchResponse.json();
      addLog("Step 4: JSON parsed successfully!");
      addLog("Step 5: Storing data in state... ✅");
      console.log(data);

      setUserData(data);
      addLog("✅ All done!");
    } catch (err) {
      addLog("❌ Error:", err.message);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <div className="tabs">
        <button
          className={`tab ${activeTab === "api" ? "active" : ""}`}
          onClick={() => setActiveTab("api")}
        >
          📡 API Demo
        </button>
        <button
          className={`tab ${activeTab === "props" ? "active" : ""}`}
          onClick={() => setActiveTab("props")}
        >
          📚 Props Tutorial
        </button>
        <button
          className={`tab ${activeTab === "react" ? "active" : ""}`}
          onClick={() => setActiveTab("react")}
        >
          ⚛️ React Basics
        </button>
      </div>

      {activeTab === "props" ? (
        <PropsTutorial />
      ) : activeTab === "react" ? (
        <ReactBasicsTutorial />
      ) : (
        <>
      <div className="header">
        <h1>🌐 API Learning Demo</h1>
        <p className="subtitle">Understanding fetch, await, and JSON parsing</p>
      </div>

      <div className="button-container">
        <button
          onClick={fetchUserData}
          disabled={loading || isStepByStep}
          className="fetch-button"
        >
          {loading ? "Loading..." : "📡 Fetch User Data (Auto)"}
        </button>
        <button
          onClick={startStepByStep}
          disabled={loading || isStepByStep}
          className="step-button"
        >
          🎯 Start Step-by-Step
        </button>
        {isStepByStep && (
          <button
            onClick={executeNextStep}
            disabled={loading || currentStep >= 4}
            className="next-step-button"
          >
            {currentStep === 0 && "▶️ Step 1: Call fetch()"}
            {currentStep === 1 && "▶️ Step 2: Check response"}
            {currentStep === 2 && "▶️ Step 3: Parse JSON"}
            {currentStep === 3 && "▶️ Step 4: Store in state"}
            {currentStep >= 4 && "✅ Complete"}
          </button>
        )}
        {(logs.length > 0 || isStepByStep) && (
          <button onClick={reset} className="reset-button">
            🔄 Reset
          </button>
        )}
      </div>

      {isStepByStep && (
        <div className="step-indicator">
          <h3>Current Step: {currentStep + 1} / 4</h3>
          <div className="step-progress">
            <div className={`step-dot ${currentStep >= 0 ? "active" : ""}`}>
              1
            </div>
            <div
              className={`step-line ${currentStep >= 1 ? "active" : ""}`}
            ></div>
            <div className={`step-dot ${currentStep >= 1 ? "active" : ""}`}>
              2
            </div>
            <div
              className={`step-line ${currentStep >= 2 ? "active" : ""}`}
            ></div>
            <div className={`step-dot ${currentStep >= 2 ? "active" : ""}`}>
              3
            </div>
            <div
              className={`step-line ${currentStep >= 3 ? "active" : ""}`}
            ></div>
            <div className={`step-dot ${currentStep >= 3 ? "active" : ""}`}>
              4
            </div>
          </div>
        </div>
      )}

      {/* Simple Code Display */}
      <div className="code-display">
        <h3>💻 The Code:</h3>
        <pre className="code-snippet">
          {`const fetchUserData = async () => {
  // Step 1: Make API request
  const response = await fetch(url);
  ${isStepByStep && currentStep >= 1 ? "✅" : ""}
  
  // Step 2: Check response
  if (!response.ok) {
    throw new Error('Failed');
  }
  ${isStepByStep && currentStep >= 2 ? "✅" : ""}
  
  // Step 3: Parse JSON
  const data = await response.json();
  ${isStepByStep && currentStep >= 3 ? "✅" : ""}
  
  // Step 4: Store in state
  setUserData(data);
  ${isStepByStep && currentStep >= 4 ? "✅" : ""}
}`}
        </pre>
        {isStepByStep && (
          <div className="current-step-highlight">
            {currentStep === 0 && "👉 Currently at: Step 1 - Calling fetch()"}
            {currentStep === 1 && "👉 Currently at: Step 2 - Checking response"}
            {currentStep === 2 && "👉 Currently at: Step 3 - Parsing JSON"}
            {currentStep === 3 && "👉 Currently at: Step 4 - Storing in state"}
            {currentStep >= 4 && "✅ All steps completed!"}
          </div>
        )}
      </div>

      {/* Simple Logs Display */}
      {logs.length > 0 && (
        <div className="logs-container">
          <h3>📋 Execution Logs:</h3>
          <div className="logs-list">
            {logs.map((log, index) => (
              <div key={index} className="log-item">
                <span className="log-time">{log.timestamp}</span>
                <span className="log-message">{log.message}</span>
                {log.data && <code className="log-data">{log.data}</code>}
              </div>
            ))}
          </div>
        </div>
      )}

      {error && <div className="error-message">⚠️ Error: {error}</div>}

      {userData && (
        <div className="user-card">
          <h2>👤 User Data:</h2>
          <div className="user-info">
            <p>
              <strong>Name:</strong> {userData.name}
            </p>
            <p>
              <strong>Email:</strong> {userData.email}
            </p>
            <p>
              <strong>Phone:</strong> {userData.phone}
            </p>
            <p>
              <strong>City:</strong> {userData.address.city}
            </p>
            <p>
              <strong>Company:</strong> {userData.company.name}
            </p>
          </div>
          <details className="json-view">
            <summary>📄 View Raw JSON</summary>
            <pre>{JSON.stringify(userData, null, 2)}</pre>
          </details>
        </div>
      )}
        </>
      )}
    </div>
  );
}

export default App;
