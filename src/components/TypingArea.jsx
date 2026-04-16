import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getCharState } from '../engine/typingEngine';
import { soundManager } from '../engine/soundManager';

const TypingArea = ({ 
  engineState, 
  onInput, 
  isActive = true,
  mode = 'normal' // normal, blind, code
}) => {
  const inputRef = useRef(null);
  
  // Focus hidden input on click
  const handleContainerClick = () => {
    if (isActive && inputRef.current) {
      inputRef.current.focus();
    }
  };

  // Keep focus if active
  useEffect(() => {
    if (isActive && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isActive]);

  const handleKeyDown = (e) => {
    if (!isActive) return;
    
    // Prevent default browser shortcuts except reload etc.
    if (!e.ctrlKey && !e.metaKey && !e.altKey && e.key.length === 1) {
      e.preventDefault();
      onInput(e.key);
      soundManager.playKeypress();
    } else if (e.key === 'Backspace') {
      e.preventDefault();
      onInput(e.key);
      soundManager.playKeypress();
    }
  };

  const { chars, userInput, cursorIndex, status } = engineState;

  // Render character by character
  const renderChars = () => {
    return chars.map((expectedChar, index) => {
      const inputChar = userInput[index];
      const charState = getCharState(index, cursorIndex, expectedChar, inputChar);
      
      let className = `typing-char ${charState}`;
      
      // Animations for blind mode
      if (mode === 'blind') {
        if (charState === 'correct' || charState === 'incorrect') {
          // Hide characters once typed in blind mode
          return (
            <motion.span 
              key={index}
              initial={{ opacity: 1 }}
              animate={{ opacity: 0 }}
              transition={{ delay: 0.5, duration: 2 }}
              className={className}
            >
              {expectedChar}
            </motion.span>
          );
        }
      }

      // We need to render spaces explicitly to maintain layout if they are incorrect
      const displayChar = expectedChar === ' ' && charState === 'incorrect' ? '_' : expectedChar;

      return (
        <span key={index} className={className}>
          {displayChar}
        </span>
      );
    });
  };

  return (
    <div 
      className="typing-display"
      onClick={handleContainerClick}
      style={{
        cursor: isActive ? 'text' : 'default',
        opacity: isActive ? 1 : 0.5,
        transition: 'opacity 0.3s',
        position: 'relative'
      }}
    >
      {/* Hidden input to capture mobile keyboard / maintain focus loop */}
      <input
        ref={inputRef}
        className="typing-input"
        type="text"
        onKeyDown={handleKeyDown}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck="false"
      />
      
      {/* Visual Error Shake Overlay */}
      <AnimatePresence>
        {chars[cursorIndex] && userInput[cursorIndex] && chars[cursorIndex] !== userInput[cursorIndex] && (
           <motion.div
            initial={{ opacity: 0.5, scale: 1 }}
            animate={{ opacity: 0, scale: 1.5 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'absolute',
              inset: 0,
              boxShadow: '0 0 40px var(--accent-error) inset',
              borderRadius: 'var(--radius-lg)',
              pointerEvents: 'none'
            }}
           />
        )}
      </AnimatePresence>

      <div style={{ wordBreak: 'break-word', whiteSpace: 'pre-wrap' }}>
        {renderChars()}
      </div>

      {status === 'idle' && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            pointerEvents: 'none',
            color: 'var(--text-muted)',
            fontSize: '0.9rem',
            background: 'var(--bg-secondary)',
            padding: '8px 16px',
            borderRadius: '20px',
            boxShadow: 'var(--shadow-md)'
          }}
        >
          Start typing to begin...
        </motion.div>
      )}
    </div>
  );
};

export default TypingArea;
