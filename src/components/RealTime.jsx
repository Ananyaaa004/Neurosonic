import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './RealTime.css';

const RealTime = () => {
  const [file, setFile] = useState(null);
  const [stressProbability, setStressProbability] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [uploadStatus, setUploadStatus] = useState(false);
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      if (selectedFile.type !== 'text/csv') {
        setError('Please upload a CSV file');
        setFile(null);
        setUploadStatus(false);
        return;
      }
      setFile(selectedFile);
      setUploadStatus(true);
      setError(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      setError('Please select a file first');
      return;
    }

    setIsLoading(true);
    setError(null);
    const formData = new FormData();
    formData.append('file', file);

    try {
      console.log('Sending request to API...'); // Debug log
      const response = await fetch('https://eeg-stress-prediction.onrender.com/predict', {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        },
        mode: 'cors' // Explicitly set CORS mode
      });

      console.log('Response status:', response.status); // Debug log
      
      if (!response.ok) {
        let errorMessage = 'Failed to analyze the file';
        try {
          const errorData = await response.json();
          errorMessage = errorData.message || errorMessage;
        } catch (e) {
          console.error('Error parsing error response:', e);
        }
        throw new Error(errorMessage);
      }

      const data = await response.json();
      console.log('API Response:', data); // Debug log
      
      if (data && typeof data.mean_stress_probability === 'number') {
        setStressProbability(data.mean_stress_probability);
      } else {
        throw new Error('Invalid response format from server');
      }
    } catch (error) {
      console.error('Detailed error:', error); // Debug log
      setError(error.message || 'An error occurred while analyzing the file. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleStartMusicSession = () => {
    navigate('/music-session', { state: { stressProbability } });
  };

  return (
    <div className="real-time-container">
      <h1>Real-Time Stress Analysis</h1>
      
      <div className="upload-section">
        <form onSubmit={handleSubmit} className="upload-form">
          <div className="upload-area">
            <input
              type="file"
              accept=".csv"
              onChange={handleFileChange}
              className="file-input"
              id="eeg-input"
            />
            <label htmlFor="eeg-input" className="file-label">
              {uploadStatus ? file.name : 'Choose CSV File'}
            </label>
          </div>
          {error && <p className="error-message">{error}</p>}
          <button type="submit" disabled={!file || isLoading} className="analyze-button">
            {isLoading ? 'Analyzing...' : 'Analyze Stress'}
          </button>
        </form>
      </div>

      {stressProbability !== null && (
        <div className="result-section">
          <h2>Stress Analysis Result</h2>
          <div className="stress-meter-container">
            <div className="stress-meter">
              <div 
                className="stress-bar"
                style={{ width: `${stressProbability * 100}%` }}
              >
                {Math.round(stressProbability * 100)}%
              </div>
            </div>
            <p className="stress-level">
              {stressProbability > 0.5 ? 'High Stress Level' : 'Low Stress Level'}
            </p>
          </div>
          <button onClick={handleStartMusicSession} className="music-button">
            Start Music Session
          </button>
        </div>
      )}
    </div>
  );
};

export default RealTime; 