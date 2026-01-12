import React, { useState } from 'react';
import axios from 'axios';
import './index.css';

function App() {
  const [problem, setProblem] = useState('');
  const [solution, setSolution] = useState(null);
  const [loading, setLoading] = useState(false);
  const [backendUrl, setBackendUrl] = useState('https://ai-student-backend-21nf.onrender.com');

  const solveMath = async () => {
    if (!problem.trim()) {
      alert('Please enter a math problem');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(`${backendUrl}/api/math/solve`, {
        problem: problem
      });
      setSolution(response.data);
    } catch (error) {
      console.error('Error:', error);
      setSolution({
        error: true,
        message: 'Failed to connect. Make sure backend is deployed.'
      });
    }
    setLoading(false);
  };

  const testConnection = async () => {
    try {
      const response = await axios.get(backendUrl);
      alert(`✅ Backend Connected!\n\nMessage: ${response.data.message}\nURL: ${backendUrl}`);
    } catch (error) {
      alert(`❌ Connection Failed\n\nError: ${error.message}\nURL: ${backendUrl}`);
    }
  };

  return (
    <div className="app">
      <header className="header">
        <h1>🎓 AI Student Assistant</h1>
        <p>Math Solver & Learning Companion</p>
      </header>

      <div className="backend-section">
        <input
          type="text"
          value={backendUrl}
          onChange={(e) => setBackendUrl(e.target.value)}
          placeholder="Enter backend URL"
          className="backend-input"
        />
        <button onClick={testConnection} className="test-btn">
          Test Connection
        </button>
      </div>

      <div className="math-solver">
        <h2>🧮 Math Problem Solver</h2>
        <div className="input-group">
          <input
            type="text"
            value={problem}
            onChange={(e) => setProblem(e.target.value)}
            placeholder="Enter math problem (2+2, 5*3, etc.)"
            className="math-input"
          />
          <button 
            onClick={solveMath} 
            disabled={loading}
            className="solve-btn"
          >
            {loading ? 'Solving...' : 'Solve'}
          </button>
        </div>

        <div className="examples">
          <p>Quick examples:</p>
          <button onClick={() => setProblem('2+2')}>2+2</button>
          <button onClick={() => setProblem('10*5')}>10×5</button>
          <button onClick={() => setProblem('100/4')}>100÷4</button>
          <button onClick={() => setProblem('15-7')}>15-7</button>
        </div>
      </div>

      {solution && (
        <div className="solution">
          <h3>Solution:</h3>
          <div className="solution-box">
            {solution.error ? (
              <div className="error">
                <strong>Error:</strong> {solution.message}
              </div>
            ) : (
              <>
                <p><strong>Problem:</strong> {solution.problem}</p>
                <p><strong>Result:</strong> {solution.result}</p>
                {solution.steps && (
                  <div>
                    <strong>Steps:</strong>
                    <ul>
                      {solution.steps.map((step, index) => (
                        <li key={index}>{step}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {solution.aiResponse && (
                  <div className="ai-explanation">
                    <strong>AI Explanation:</strong>
                    <p>{solution.aiResponse}</p>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}

      <div className="features">
        <h2>✨ Features</h2>
        <div className="feature-grid">
          <div className="feature-card">
            <h3>Math Solver</h3>
            <p>Step-by-step solutions</p>
          </div>
          <div className="feature-card">
            <h3>AI Tutor</h3>
            <p>24/7 learning assistant</p>
          </div>
          <div className="feature-card">
            <h3>Science Help</h3>
            <p>Physics, Chemistry, Biology</p>
          </div>
          <div className="feature-card">
            <h3>Study Tools</h3>
            <p>Flashcards, summaries, more</p>
          </div>
        </div>
      </div>

      <footer className="footer">
        <p>Powered by DeepSeek AI • Backend: {backendUrl}</p>
      </footer>
    </div>
  );
}


export default App;
