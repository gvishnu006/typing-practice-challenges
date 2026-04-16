import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Target, Zap, AlertCircle } from 'lucide-react';

const formatTime = (seconds) => {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
};

const Metric = ({ icon, label, value, color, suffix = '' }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
    <div style={{ 
      color: `var(--accent-${color})`, 
      background: `rgba(var(--accent-${color}-rgb), 0.1)`,
      padding: '10px',
      borderRadius: '12px'
    }}>
      {icon}
    </div>
    <div>
      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>
        {label}
      </div>
      <div style={{ fontSize: '1.5rem', fontWeight: 800, fontFamily: 'var(--font-mono)' }}>
        <motion.span
          key={value}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          {value}
        </motion.span>
        <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginLeft: '4px' }}>
          {suffix}
        </span>
      </div>
    </div>
  </div>
);

const StatsBar = ({ wpm, accuracy, timeSeconds, errors }) => {
  return (
    <div className="glass-card" style={{ 
      display: 'flex', 
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '20px 32px',
      flexWrap: 'wrap',
      gap: '24px'
    }}>
      <Metric 
        icon={<Zap size={24} />} 
        label="Speed" 
        value={wpm} 
        color="primary" 
        suffix="WPM" 
      />
      <div style={{ width: '1px', height: '40px', background: 'var(--bg-glass-border)' }} />
      <Metric 
        icon={<Target size={24} />} 
        label="Accuracy" 
        value={accuracy} 
        color="success" 
        suffix="%" 
      />
      <div style={{ width: '1px', height: '40px', background: 'var(--bg-glass-border)' }} />
      <Metric 
        icon={<Clock size={24} />} 
        label="Time" 
        value={formatTime(timeSeconds)} 
        color="secondary" 
      />
      <div style={{ width: '1px', height: '40px', background: 'var(--bg-glass-border)' }} />
      <Metric 
        icon={<AlertCircle size={24} />} 
        label="Errors" 
        value={errors} 
        color="error" 
      />
    </div>
  );
};

export default StatsBar;
