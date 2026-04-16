import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useUserStore } from '../stores/userStore';

const generateMockLeaderboard = () => {
  const names = ['Alex', 'Sarah', 'Jordan', 'Taylor', 'Casey', 'Morgan', 'Sam', 'Riley'];
  return Array.from({ length: 49 }, (_, i) => ({
    id: `u_${i}`,
    name: `${names[Math.floor(Math.random() * names.length)]}${Math.floor(Math.random() * 999)}`,
    wpm: Math.floor(Math.random() * 100) + 40,
    accuracy: Math.floor(Math.random() * 15) + 85,
    xp: Math.floor(Math.random() * 10000)
  }));
};

const Leaderboard = () => {
  const { profile, stats } = useUserStore();
  const [data, setData] = useState([]);
  const [sortBy, setSortBy] = useState('wpm');

  useEffect(() => {
    const mock = generateMockLeaderboard();
    // Add current user
    mock.push({
      id: 'current_user',
      name: profile.name,
      wpm: stats.highestWpm,
      accuracy: Math.round(stats.avgAccuracy),
      xp: stats.xp,
      isCurrentUser: true
    });
    
    // Initial sort
    setData(mock.sort((a, b) => b.wpm - a.wpm));
  }, [profile, stats]);

  const handleSort = (key) => {
    setSortBy(key);
    setData([...data].sort((a, b) => b[key] - a[key]));
  };

  return (
    <div className="page-container">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <h1>Global Leaderboard</h1>
          <p>See how you rank against typists worldwide.</p>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button 
            className={`btn btn-sm ${sortBy === 'wpm' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => handleSort('wpm')}
          >
            Sort by WPM
          </button>
          <button 
            className={`btn btn-sm ${sortBy === 'xp' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => handleSort('xp')}
          >
            Sort by XP
          </button>
        </div>
      </div>

      <div className="glass-card" style={{ padding: '24px', overflowX: 'auto' }}>
        <table className="leaderboard-table">
          <thead>
            <tr>
              <th style={{ width: '80px', textAlign: 'center' }}>Rank</th>
              <th>Player</th>
              <th style={{ textAlign: 'right' }}>Top WPM</th>
              <th style={{ textAlign: 'right' }}>Accuracy</th>
              <th style={{ textAlign: 'right' }}>Total XP</th>
            </tr>
          </thead>
          <tbody>
            {data.map((user, index) => (
              <motion.tr 
                key={user.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: Math.min(index * 0.05, 1) }}
                className={user.isCurrentUser ? 'current-user' : ''}
              >
                <td style={{ textAlign: 'center', fontWeight: 'bold' }}>
                  {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `#${index + 1}`}
                </td>
                <td style={{ fontWeight: user.isCurrentUser ? 700 : 500, display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ 
                    width: '24px', height: '24px', 
                    borderRadius: '50%', 
                    background: user.isCurrentUser ? 'var(--gradient-primary)' : 'var(--bg-tertiary)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '0.6rem', color: 'white'
                  }}>
                    {user.name.charAt(0)}
                  </div>
                  {user.name} {user.isCurrentUser && '(You)'}
                </td>
                <td style={{ textAlign: 'right', color: 'var(--accent-primary)', fontWeight: 'bold' }}>{user.wpm}</td>
                <td style={{ textAlign: 'right' }}>{user.accuracy}%</td>
                <td style={{ textAlign: 'right', fontFamily: 'var(--font-mono)' }}>{user.xp}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Leaderboard;
