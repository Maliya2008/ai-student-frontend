import React, { useState, useRef } from 'react';
import axios from 'axios';
import './index.css';

function App() {
  const [problem, setProblem] = useState('');
  const [solution, setSolution] = useState(null);
  const [loading, setLoading] = useState(false);
  const [backendUrl, setBackendUrl] = useState('https://ai-student-backend-21nf.onrender.com');
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadType, setUploadType] = useState('math');
  const [uploadResult, setUploadResult] = useState(null);
  const fileInputRef = useRef(null);

  const solveMath = async () => {
    if (!problem.trim()) {
      alert('Please enter a math problem');
      return;
    }

    setLoading(true);
    setSolution(null);
    
    try {
      const response = await axios.post(`${backendUrl}/api/math/solve`, {
        problem: problem
      });
      setSolution(response.data);
    } catch (error) {
      console.error('Error:', error);
      setSolution({
        error: true,
        message: 'Failed to solve. Trying without AI...'
      });
    }
    setLoading(false);
  };

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Check file size (10MB limit)
      if (file.size > 10 * 1024 * 1024) {
        alert('File too large! Maximum size is 10MB.');
        return;
      }
      
      // Check file type
      const allowedTypes = [
        'image/jpeg', 'image/png', 'image/jpg',
        'application/pdf', 'text/plain',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
      ];
      
      if (!allowedTypes.includes(file.type)) {
        alert('Invalid file type. Please upload images, PDF, TXT, or DOCX files.');
        return;
      }
      
      setSelectedFile(file);
    }
  };

  const uploadFile = async () => {
    if (!selectedFile) {
      alert('Please select a file first');
      return;
    }

    setLoading(true);
    setUploadResult(null);
    
    const formData = new FormData();
    formData.append('file', selectedFile);
    
    try {
      const endpoint = uploadType === 'math' ? '/api/upload/math' : '/api/upload/essay';
      const response = await axios.post(`${backendUrl}${endpoint}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      
      setUploadResult(response.data);
      setSelectedFile(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
      
    } catch (error) {
      console.error('Upload error:', error);
      setUploadResult({
        error: true,
        message: 'Upload failed. Check backend URL and try again.'
      });
    }
    
    setLoading(false);
  };

  const testConnection = async () => {
    try {
      const response = await axios.get(backendUrl);
      alert(`✅ Backend Connected!\n\n${JSON.stringify(response.data, null, 2)}`);
    } catch (error) {
      alert(`❌ Connection Failed\n\nError: ${error.message}`);
    }
  };

  const quickExamples = [
    '2+2',
    '3*4+5',
    '√(16) + 2^3',
    'Solve 2x + 5 = 13',
    'Area of circle with radius 5',
    '∫(x^2) dx from 0 to 2'
  ];

  return (
    <div className="app">
      <header className="header">
        <h1>🎓 AI Student Assistant</h1>
        <p>Math Solver • Essay Analyzer • File Upload • AI Tutor</p>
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

      {/* FILE UPLOAD SECTION */}
      <div className="upload-section">
        <h2>📁 Upload Files for Analysis</h2>
        
        <div className="upload-controls">
          <div className="upload-type">
            <label>
              <input
                type="radio"
                value="math"
                checked={uploadType === 'math'}
                onChange={(e) => setUploadType(e.target.value)}
              />
              Math Problems
            </label>
            <label>
              <input
                type="radio"
                value="essay"
                checked={uploadType === 'essay'}
                onChange={(e) => setUploadType(e.target.value)}
              />
              Essays & Documents
            </label>
          </div>
          
          <div className="file-selector">
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileSelect}
              accept=".jpg,.jpeg,.png,.pdf,.txt,.docx"
              className="file-input"
              id="fileInput"
            />
            <label htmlFor="fileInput" className="file-label">
              📎 Choose File
            </label>
            {selectedFile && (
              <div className="file-info">
                <span>{selectedFile.name}</span>
                <span className="file-size">
                  {(selectedFile.size / 1024).toFixed(1)} KB
                </span>
              </div>
            )}
          </div>
          
          <button 
            onClick={uploadFile}
            disabled={!selectedFile || loading}
            className="upload-btn"
          >
            {loading ? 'Uploading...' : 'Upload & Analyze'}
          </button>
        </div>
        
        <div className="upload-info">
          <p>Supported formats:</p>
          <div className="formats">
            <span>📷 Images (JPG, PNG)</span>
            <span>📄 PDF</span>
            <span>📝 Text (TXT)</span>
            <span>📘 Word (DOCX)</span>
          </div>
          <p className="note">Max file size: 10MB</p>
        </div>
      </div>

      {/* MATH SOLVER SECTION */}
      <div className="math-solver">
        <h2>🧮 Text Math Solver</h2>
        <div className="input-group">
          <input
            type="text"
            value={problem}
            onChange={(e) => setProblem(e.target.value)}
            placeholder="Enter math problem or question..."
            className="math-input"
            disabled={loading}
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
          <div className="example-buttons">
            {quickExamples.map((example, index) => (
              <button 
                key={index}
                onClick={() => setProblem(example)}
                className="example-btn"
              >
                {example}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* RESULTS SECTION */}
      {(solution || uploadResult) && (
        <div className="results-section">
          <h2>📊 Results</h2>
          
          {solution && !solution.error && (
            <div className="result-card">
              <h3>Math Solution</h3>
              <div className="result-content">
                <p><strong>Problem:</strong> {solution.problem}</p>
                <p><strong>Result:</strong> {solution.result}</p>
                {solution.solution && (
                  <div className="ai-solution">
                    <strong>AI Solution:</strong>
                    <p className="ai-text">{solution.solution}</p>
                  </div>
                )}
                {solution.steps && (
                  <div className="steps">
                    <strong>Steps:</strong>
                    <ul>
                      {solution.steps.map((step, index) => (
                        <li key={index}>{step}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          )}
          
          {uploadResult && !uploadResult.error && (
            <div className="result-card">
              <h3>File Analysis Result</h3>
              <div className="result-content">
                <p><strong>File:</strong> {uploadResult.file?.name}</p>
                <p><strong>Type:</strong> {uploadResult.file?.type}</p>
                {uploadResult.solution && (
                  <div className="ai-solution">
                    <strong>Solution:</strong>
                    <p className="ai-text">{uploadResult.solution}</p>
                  </div>
                )}
                {uploadResult.analysis && (
                  <div className="ai-solution">
                    <strong>Analysis:</strong>
                    <p className="ai-text">{uploadResult.analysis}</p>
                  </div>
                )}
              </div>
            </div>
          )}
          
          {(solution?.error || uploadResult?.error) && (
            <div className="error-card">
              <h3>Error</h3>
              <p>{solution?.message || uploadResult?.message}</p>
            </div>
          )}
        </div>
      )}

      {/* FEATURES */}
      <div className="features">
        <h2>✨ Features</h2>
        <div className="feature-grid">
          <div className="feature-card">
            <h3>📸 Math from Images</h3>
            <p>Upload photos of math problems</p>
          </div>
          <div className="feature-card">
            <h3>📝 Essay Analysis</h3>
            <p>Get feedback on essays & documents</p>
          </div>
          <div className="feature-card">
            <h3>🧮 Step-by-Step</h3>
            <p>Detailed math solutions</p>
          </div>
          <div className="feature-card">
            <h3>🤖 AI Tutor</h3>
            <p>24/7 learning assistant</p>
          </div>
        </div>
      </div>

      <footer className="footer">
        <p>Powered by DeepSeek AI • Backend: {backendUrl}</p>
        <p className="footer-note">
          Add your DeepSeek API key to Render environment variables for full AI features
        </p>
      </footer>
    </div>
  );
}

export default App;
