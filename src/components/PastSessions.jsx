import React from 'react';
import './styles/PastSessions.css';

const PastSessions = () => {
  // Dummy data for past sessions
  const sessions = [
    {
      id: 1,
      date: '2024-03-15',
      time: '14:30',
      stressBefore: 0.75,
      stressAfter: 0.45,
      remarks: 'Stress Reduced',
      musicType: 'Calming Classical'
    },
    {
      id: 2,
      date: '2024-03-14',
      time: '11:15',
      stressBefore: 0.82,
      stressAfter: 0.78,
      remarks: 'Suggested Different Music',
      musicType: 'Ambient Sounds'
    },
    {
      id: 3,
      date: '2024-03-13',
      time: '16:45',
      stressBefore: 0.65,
      stressAfter: 0.35,
      remarks: 'Stress Reduced',
      musicType: 'Nature Sounds'
    },
    {
      id: 4,
      date: '2024-03-12',
      time: '09:30',
      stressBefore: 0.88,
      stressAfter: 0.42,
      remarks: 'Stress Reduced',
      musicType: 'Meditation Music'
    },
    {
      id: 5,
      date: '2024-03-11',
      time: '13:20',
      stressBefore: 0.72,
      stressAfter: 0.68,
      remarks: 'Suggested Different Music',
      musicType: 'Binaural Beats'
    }
  ];

  return (
    <div className="past-sessions-container">
      <h1>Past Sessions</h1>
      <div className="sessions-table-container">
        <table className="sessions-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Time</th>
              <th>Stress Before</th>
              <th>Stress After</th>
              <th>Music Type</th>
              <th>Remarks</th>
            </tr>
          </thead>
          <tbody>
            {sessions.map((session) => (
              <tr key={session.id}>
                <td>{session.date}</td>
                <td>{session.time}</td>
                <td>
                  <div className="stress-meter">
                    <div 
                      className="stress-bar before"
                      style={{ width: `${session.stressBefore * 100}%` }}
                    >
                      {Math.round(session.stressBefore * 100)}%
                    </div>
                  </div>
                </td>
                <td>
                  <div className="stress-meter">
                    <div 
                      className="stress-bar after"
                      style={{ width: `${session.stressAfter * 100}%` }}
                    >
                      {Math.round(session.stressAfter * 100)}%
                    </div>
                  </div>
                </td>
                <td>{session.musicType}</td>
                <td>
                  <span className={`remarks ${session.remarks === 'Stress Reduced' ? 'success' : 'warning'}`}>
                    {session.remarks}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PastSessions; 