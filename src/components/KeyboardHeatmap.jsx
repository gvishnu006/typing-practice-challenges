import React from 'react';

// Standard QWERTY layout
const KEYBOARD_ROWS = [
  ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
  ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
  ['z', 'x', 'c', 'v', 'b', 'n', 'm'],
  [' '] // Spacebar
];

const KeyboardHeatmap = ({ errorMap = {} }) => {
  // Find max errors to normalize heatmap
  const maxErrors = Math.max(...Object.values(errorMap), 1); // Avoid div by 0

  const getHeatClass = (key) => {
    const errCount = errorMap[key] || 0;
    if (errCount === 0) return 'heat-0';
    
    // Scale 1 to 5 based on relative frequency
    const ratio = errCount / maxErrors;
    if (ratio > 0.8) return 'heat-5';
    if (ratio > 0.6) return 'heat-4';
    if (ratio > 0.4) return 'heat-3';
    if (ratio > 0.2) return 'heat-2';
    return 'heat-1';
  };

  return (
    <div className="keyboard-heatmap glass-card-static">
      <h3 style={{ marginBottom: '16px', fontSize: '1rem', color: 'var(--text-secondary)' }}>Problematic Keys</h3>
      
      {KEYBOARD_ROWS.map((row, rIndex) => (
        <div key={rIndex} className={`keyboard-row ${rIndex === 0 ? '' : rIndex === 1 ? 'ml-4' : rIndex === 2 ? 'ml-8' : ''}`}>
          {row.map((key) => {
            const isSpace = key === ' ';
            const errCount = errorMap[key] || 0;
            return (
              <div 
                key={key} 
                className={`keyboard-key ${isSpace ? 'space-bar' : ''} ${getHeatClass(key)} tooltip-wrapper`}
              >
                {isSpace ? 'SPACE' : key.toUpperCase()}
                {errCount > 0 && (
                  <div className="tooltip">
                    {errCount} error{errCount !== 1 ? 's' : ''}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ))}
      
      <div style={{ display: 'flex', gap: '16px', marginTop: '24px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div className="keyboard-key heat-0" style={{ width: '20px', height: '20px' }} /> Perfect
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div className="keyboard-key heat-2" style={{ width: '20px', height: '20px' }} /> Some errors
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div className="keyboard-key heat-5" style={{ width: '20px', height: '20px' }} /> Many errors
        </div>
      </div>
    </div>
  );
};

export default KeyboardHeatmap;
