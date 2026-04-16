import React from 'react';
import { motion } from 'framer-motion';
import { useSettingsStore } from '../stores/settingsStore';

const Settings = () => {
  const { 
    theme, setTheme, 
    soundEnabled, toggleSound, 
    volume, setVolume,
    focusMode, toggleFocusMode
  } = useSettingsStore();

  return (
    <div className="page-container" style={{ maxWidth: '800px' }}>
      <div className="page-header">
        <h1>Settings</h1>
        <p>Customize your typing experience.</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass-card" style={{ padding: '32px' }}>
          <h3 style={{ marginBottom: '24px', borderBottom: '1px solid var(--bg-glass-border)', paddingBottom: '12px' }}>Appearance</h3>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <div>
              <div style={{ fontWeight: 600 }}>Theme Mode</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Toggle dark or light UI</div>
            </div>
            <div style={{ display: 'flex', gap: '8px', background: 'var(--bg-input)', padding: '4px', borderRadius: '8px' }}>
              <button 
                className={`btn btn-sm ${theme === 'light' ? 'btn-primary' : 'btn-ghost'}`}
                onClick={() => setTheme('light')}
              >
                Light
              </button>
              <button 
                className={`btn btn-sm ${theme === 'dark' ? 'btn-primary' : 'btn-ghost'}`}
                onClick={() => setTheme('dark')}
              >
                Dark
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontWeight: 600 }}>Focus Mode Active Default</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Hide UI elements during tests by default</div>
            </div>
            <button 
              className={`btn ${focusMode ? 'btn-primary' : 'btn-secondary'}`}
              onClick={toggleFocusMode}
            >
              {focusMode ? 'Enabled' : 'Disabled'}
            </button>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card" style={{ padding: '32px' }}>
          <h3 style={{ marginBottom: '24px', borderBottom: '1px solid var(--bg-glass-border)', paddingBottom: '12px' }}>Audio</h3>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <div>
              <div style={{ fontWeight: 600 }}>Sound Effects</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Keyboard clicks and alerts</div>
            </div>
             <button 
              className={`btn ${soundEnabled ? 'btn-primary' : 'btn-secondary'}`}
              onClick={toggleSound}
            >
              {soundEnabled ? 'Enabled' : 'Muted'}
            </button>
          </div>

          {soundEnabled && (
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontWeight: 600 }}>Volume</div>
              </div>
              <input 
                type="range" 
                min="0" max="1" step="0.1" 
                value={volume} 
                onChange={(e) => setVolume(parseFloat(e.target.value))}
                style={{ width: '150px' }}
              />
            </div>
          )}
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card" style={{ padding: '32px', borderColor: 'rgba(239, 68, 68, 0.2)' }}>
          <h3 style={{ color: 'var(--accent-error)', marginBottom: '24px', borderBottom: '1px solid rgba(239, 68, 68, 0.2)', paddingBottom: '12px' }}>Danger Zone</h3>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontWeight: 600 }}>Reset Progress</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Permanently delete all stats, history, and levels.</div>
            </div>
            <button 
              className="btn"
              style={{ background: 'rgba(239, 68, 68, 0.1)', color: 'var(--accent-error)' }}
              onClick={() => {
                if(window.confirm('Are you sure you want to reset all progress? This cannot be undone.')) {
                  localStorage.removeItem('typestrike-user-storage');
                  localStorage.removeItem('typestrike-game-storage');
                  window.location.reload();
                }
              }}
            >
              Factory Reset
            </button>
          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default Settings;
