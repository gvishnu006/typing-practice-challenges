import React from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { useUserStore } from '../stores/userStore';

const Dashboard = () => {
  const { profile, stats, history } = useUserStore();

  // Prepare chart data from history
  const chartData = history.map((item, index) => ({
    name: `Test ${index + 1}`,
    wpm: item.wpm,
    accuracy: item.accuracy
  }));

  // Dummy error map since history doesn't store full error maps yet
  const dummyErrorMap = { 'a': 12, 'e': 8, 't': 15, 's': 5, 'n': 3, 'i': 10 };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Dashboard</h1>
        <p>Track your typing progression and statistics.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(250px, 1fr) 2fr', gap: '24px' }}>
        
        {/* Profile Sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <motion.div className="glass-card" style={{ padding: '24px', textAlign: 'center' }}>
            <div style={{ 
              width: '100px', height: '100px', 
              borderRadius: '50%', 
              background: 'var(--gradient-primary)',
              margin: '0 auto 16px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '2.5rem', fontWeight: 'bold', color: 'white'
            }}>
              {profile.name.charAt(0)}
            </div>
            <h2>{profile.name}</h2>
            <p style={{ color: 'var(--text-secondary)' }}>Joined {new Date(profile.joinDate).toLocaleDateString()}</p>
            
            <div style={{ marginTop: '24px', background: 'var(--bg-input)', padding: '16px', borderRadius: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ fontWeight: 'bold' }}>Level {stats.level}</span>
                <span style={{ color: 'var(--accent-primary)' }}>{stats.xp} XP</span>
              </div>
              <div className="progress-bar-container" style={{ height: '6px' }}>
                <div className="progress-bar-fill" style={{ width: `${(stats.xp % 100)}%` }} />
              </div>
            </div>
          </motion.div>

          <div className="glass-card" style={{ padding: '24px' }}>
             <h3 style={{ marginBottom: '16px' }}>Overview</h3>
             <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Tests Completed</span>
                  <span style={{ fontWeight: 'bold' }}>{stats.testsCompleted}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Total Time</span>
                  <span style={{ fontWeight: 'bold' }}>{Math.round(stats.totalTimeSeconds / 60)} min</span>
                </div>
             </div>
          </div>
        </div>

        {/* Main Content */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          <div className="glass-card" style={{ padding: '24px', height: '350px' }}>
            <h3 style={{ marginBottom: '24px' }}>WPM Progression (Last 50 tests)</h3>
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--bg-glass-border)', borderRadius: '8px' }}
                    itemStyle={{ color: 'var(--accent-primary)' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="wpm" 
                    stroke="var(--accent-primary)" 
                    strokeWidth={3}
                    dot={{ fill: 'var(--accent-primary)', strokeWidth: 2 }}
                    activeDot={{ r: 8 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
                Complete some tests to see your progress graph.
              </div>
            )}
          </div>

          <div className="glass-card" style={{ padding: '24px' }}>
            <h3 style={{ marginBottom: '16px' }}>Recent History</h3>
            {history.length > 0 ? (
              <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ color: 'var(--text-muted)', borderBottom: '1px solid var(--bg-glass-border)' }}>
                    <th style={{ padding: '12px 8px' }}>Date</th>
                    <th style={{ padding: '12px 8px' }}>Mode</th>
                    <th style={{ padding: '12px 8px' }}>WPM</th>
                    <th style={{ padding: '12px 8px' }}>Accuracy</th>
                  </tr>
                </thead>
                <tbody>
                  {history.slice().reverse().slice(0, 5).map((test, i) => (
                    <tr key={i} style={{ borderBottom: '1px solid var(--bg-glass-border)' }}>
                      <td style={{ padding: '16px 8px' }}>{new Date(test.date).toLocaleDateString()}</td>
                      <td style={{ padding: '16px 8px', textTransform: 'capitalize' }}>{test.mode}</td>
                      <td style={{ padding: '16px 8px', color: 'var(--accent-primary)', fontWeight: 'bold' }}>{test.wpm}</td>
                      <td style={{ padding: '16px 8px' }}>{test.accuracy}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
               <div style={{ padding: '24px', textAlign: 'center', color: 'var(--text-muted)' }}>No history yet.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
