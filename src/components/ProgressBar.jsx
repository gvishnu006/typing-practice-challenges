import React from 'react';
import { motion } from 'framer-motion';

const ProgressBar = ({ progress, label, color = 'primary' }) => {
  const clampedProgress = Math.min(Math.max(progress, 0), 100);

  return (
    <div style={{ width: '100%' }}>
      {label && (
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          marginBottom: '8px',
          fontSize: '0.85rem',
          fontWeight: 600,
          color: 'var(--text-secondary)'
        }}>
          <span>{label}</span>
          <span>{Math.round(clampedProgress)}%</span>
        </div>
      )}
      <div className="progress-bar-container">
        <motion.div 
          className="progress-bar-fill"
          initial={{ width: 0 }}
          animate={{ width: `${clampedProgress}%` }}
          transition={{ type: 'spring', stiffness: 50, damping: 15 }}
          style={{
            background: color === 'primary' 
              ? 'var(--gradient-primary)' 
              : color === 'secondary'
                ? 'var(--gradient-secondary)'
                : `var(--accent-${color})`,
            boxShadow: `0 0 10px var(--accent-${color === 'primary' ? 'primary' : color})`
          }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
