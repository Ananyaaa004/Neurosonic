import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './MusicSession.css';

const MusicSession = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { stressProbability } = location.state || {};
  const [timeLeft, setTimeLeft] = useState(5 * 60); // 5 minutes in seconds
  const [isTimerActive, setIsTimerActive] = useState(false);

  useEffect(() => {
    let timer;
    if (isTimerActive && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prevTime) => prevTime - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      navigate('/realtime');
    }
    return () => clearInterval(timer);
  }, [timeLeft, isTimerActive, navigate]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const handleSpotifyClick = () => {
    setIsTimerActive(true);
    window.open('https://open.spotify.com', '_blank');
  };

  return (
    <div className="music-session-container">
      <h1>Music Session</h1>
      <div className="session-content">
        <p className="session-text">
          Take a 5-minute break with this curated playlist:
        </p>
        <div className="timer-display">
          <p>Time Remaining: {formatTime(timeLeft)}</p>
        </div>
        <button onClick={handleSpotifyClick} className="spotify-button" disabled={isTimerActive}>
          <i className="fab fa-spotify"></i> {isTimerActive ? 'Playing...' : 'Play'}
        </button>
        <button onClick={() => navigate('/realtime')} className="complete-button">
          Return to RealTime
        </button>
      </div>
    </div>
  );
};

export default MusicSession; 