import React, { useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { RefreshCw, Play, SkipForward } from 'lucide-react';
import { useLocation } from 'react-router-dom';

import { createTypingEngine } from '../engine/typingEngine';
import { TextGenerator } from '../engine/textGenerator';
import { useUserStore } from '../stores/userStore';
import { useSettingsStore } from '../stores/settingsStore';
import { soundManager } from '../engine/soundManager';

import TypingArea from '../components/TypingArea';
import StatsBar from '../components/StatsBar';
import Modal from '../components/Modal';
import KeyboardHeatmap from '../components/KeyboardHeatmap';

const TypingTest = () => {
  const location = useLocation();
  const { addTestResult } = useUserStore();
  const { focusMode, toggleFocusMode } = useSettingsStore();

  const [mode, setMode] = useState('normal');
  const [difficulty, setDifficulty] = useState('medium');
  const [showResults, setShowResults] = useState(false);
  
  // Custom store instance for this specific component
  // Using useMemo doesn't play well with Zustand create(), so we useState
  const [useEngine] = useState(() => createTypingEngine(TextGenerator.generateWords(30, 'medium')));
  const engineState = useEngine();
  
  // Parse params if came from challenges/levels
  useEffect(() => {
    // Basic setup, in a real app would read state from location.state
    if (location.state?.text) {
      useEngine.getState().reset(location.state.text);
      setMode(location.state.mode || 'normal');
    }
  }, [location, useEngine]);

  // Tick interval for WPM
  useEffect(() => {
    let interval;
    if (engineState.status === 'running') {
      interval = setInterval(() => {
        useEngine.getState().tick();
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [engineState.status, useEngine]);

  // Handle completion
  useEffect(() => {
    if (engineState.status === 'finished') {
      const finalState = useEngine.getState();
      
      // Save results
      addTestResult({
        wpm: finalState.wpm,
        accuracy: finalState.accuracy,
        timeSeconds: finalState.timeElapsed,
        mode: mode,
        date: new Date().toISOString()
      });

      // Show confetti if good
      if (finalState.wpm > 40 && finalState.accuracy > 90) {
        soundManager.playSuccess();
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#00d4ff', '#7c3aed', '#10b981']
        });
      } else {
        soundManager.playLevelUp(); // generic finish sound
      }

      setShowResults(true);
    }
  }, [engineState.status, addTestResult, mode, useEngine]);

  const handleInput = useCallback((key) => {
    useEngine.getState().processInput(key);
  }, [useEngine]);

  const handleRestart = useCallback(() => {
    setShowResults(false);
    useEngine.getState().reset(TextGenerator.generateWords(30, difficulty));
  }, [useEngine, difficulty]);

  // If focus mode enabled, add body class
  useEffect(() => {
    if (focusMode) {
      document.body.classList.add('focus-mode');
    } else {
      document.body.classList.remove('focus-mode');
    }
    return () => document.body.classList.remove('focus-mode');
  }, [focusMode]);

  return (
    <div className="page-container">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1>Typing Test</h1>
          <p>Mode: {mode.charAt(0).toUpperCase() + mode.slice(1)} | Difficulty: {difficulty}</p>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button className="btn btn-ghost btn-icon" onClick={() => toggleFocusMode()} title="Toggle Focus Mode">
            <SkipForward size={20} />
          </button>
          <button className="btn btn-secondary btn-icon" onClick={handleRestart} title="Restart">
            <RefreshCw size={20} />
          </button>
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}
      >
        <StatsBar 
          wpm={engineState.wpm} 
          accuracy={engineState.accuracy} 
          timeSeconds={engineState.timeElapsed}
          errors={engineState.incorrectChars}
        />

        <TypingArea 
          engineState={engineState} 
          onInput={handleInput} 
          isActive={!showResults}
          mode={mode}
        />
        
        {/* Helper text */}
        <div style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
            <kbd style={{ background: 'var(--bg-glass)', padding: '2px 6px', borderRadius: '4px' }}>Tab</kbd> + <kbd style={{ background: 'var(--bg-glass)', padding: '2px 6px', borderRadius: '4px' }}>Enter</kbd> to restart rapidly
          </span>
        </div>
      </motion.div>

      {/* Results Modal */}
      <Modal isOpen={showResults} onClose={handleRestart} title="Test Complete!">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          <div className="stats-grid">
            <div className="stat-card glass-card-static" style={{ textAlign: 'center' }}>
              <div className="stat-label">Speed</div>
              <div className="stat-value" style={{ color: 'var(--accent-primary)', fontSize: '2.5rem' }}>
                {engineState.wpm} <span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>WPM</span>
              </div>
            </div>
            
            <div className="stat-card glass-card-static" style={{ textAlign: 'center' }}>
              <div className="stat-label">Accuracy</div>
              <div className="stat-value" style={{ color: 'var(--accent-success)', fontSize: '2.5rem' }}>
                {engineState.accuracy}<span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>%</span>
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '16px' }}>
             <div className="stat-card glass-card-static">
              <div className="stat-label">Keystrokes</div>
              <div style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>
                <span style={{ color: 'var(--accent-success)' }}>{engineState.correctChars}</span>
                <span style={{ color: 'var(--text-muted)' }}> / </span>
                <span style={{ color: 'var(--accent-error)' }}>{engineState.incorrectChars}</span>
              </div>
            </div>
            <div className="stat-card glass-card-static">
              <div className="stat-label">Time</div>
              <div style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>{engineState.timeElapsed.toFixed(1)}s</div>
            </div>
          </div>

          <KeyboardHeatmap errorMap={engineState.errorMap} />

          <div style={{ display: 'flex', gap: '16px', marginTop: '16px' }}>
            <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setShowResults(false)}>Close</button>
            <button className="btn btn-primary" style={{ flex: 1 }} onClick={handleRestart}>Try Again</button>
          </div>
        </div>
      </Modal>

    </div>
  );
};

export default TypingTest;
