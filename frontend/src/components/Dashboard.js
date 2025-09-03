import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import API from '../services/api';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    bestSession: 0,
    worstSession: 0,
    notesCount: 0,
    pendingAssignments: 0,
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Get Pomodoro analytics
        const pomodoroRes = await API.get('/pomodoro/analytics');
        const notesRes = await API.get('/notes');
        // Add assignments API call when implemented
        
        setStats({
          bestSession: pomodoroRes.data.best,
          worstSession: pomodoroRes.data.worst,
          notesCount: notesRes.data.length,
          pendingAssignments: 0, // Update when assignments implemented
        });
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="dashboard">
      <h1>Welcome, {user.name}</h1>
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Best Focus Session</h3>
          <p>{stats.bestSession} minutes</p>
        </div>
        <div className="stat-card">
          <h3>Worst Focus Session</h3>
          <p>{stats.worstSession} minutes</p>
        </div>
        <div className="stat-card">
          <h3>Notes</h3>
          <p>{stats.notesCount}</p>
        </div>
        <div className="stat-card">
          <h3>Pending Assignments</h3>
          <p>{stats.pendingAssignments}</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;