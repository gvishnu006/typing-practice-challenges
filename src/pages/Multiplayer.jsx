import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { createTypingEngine } from '../engine/typingEngine';
import { TextGenerator } from '../engine/textGenerator';
import { useUserStore } from '../stores/userStore';
import { soundManager } from '../engine/soundManager';
import TypingArea from '../components/TypingArea';

const Multiplayer = () => {
  const { profile } = useUserStore();
  const [phase, setPhase] = useState('matchmaking'); // matchmaking, countdown, racing, finished
  const [countdown, setCountdown] = useState(3);
  
  // Game state
  const [useEngine] = useState(() => createTypingEngine(TextGenerator.generateWords(30, 'medium')));
  const engineState = useEngine();
  
  // Opponent simulation state
  const [opponentProgress, setOpponentProgress] = useState(0);
  const [opponentWpm, setOpponentWpm] = useState(0);
  
  const [winner, setWinner] = useState(null); // 'user' | 'opponent'

  const targetLength = engineState.chars.length;
  const userProgress = (engineState.cursorIndex / targetLength) * 100;

  useEffect(() => {
    if (phase === 'matchmaking') {
      const timer = setTimeout(() => {
        setPhase('countdown');
      }, 2000);
      return () => clearTimeout(timer);
    }
    
    if (phase === 'countdown') {
      if (countdown > 0) {
        soundManager.playCountdown();
        const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
        return () => clearTimeout(timer);
      } else {
        soundManager.playGo();
        setPhase('racing');
        useEngine.getState().start();
      }
    }
  }, [phase, countdown, useEngine]);

  // Race loop
  useEffect(() => {
    let loop;
    if (phase === 'racing') {
      // User update loop
      loop = setInterval(() => {
        useEngine.getState().tick();
        
        // Sim opponent (moves randomly based on target WPM of ~70)
        setOpponentProgress((prev) => {
          if (prev >= 100) return 100;
          const increment = (Math.random() * 2) + 0.5; // Random jump
          const next = prev + increment;
          return next > 100 ? 100 : next;
        });

        // Set fake WPM for opponent
        setOpponentWpm(Math.floor(65 + Math.random() * 15));

      }, 500); // Check half-second intervals
      
      // Check win condition
      if (engineState.status === 'finished' && !winner) {
        setWinner('user');
        setPhase('finished');
        soundManager.playSuccess();
        confetti();
      } else if (opponentProgress >= 100 && !winner) {
        setWinner('opponent');
        setPhase('finished');
        soundManager.playError(); // Defeat sound
      }
    }
    return () => clearInterval(loop);
  }, [phase, engineState.status, opponentProgress, winner, useEngine]);

  const handleInput = useCallback((key) => {
    if (phase === 'racing') {
      useEngine.getState().processInput(key);
    }
  }, [phase, useEngine]);

  return (
    <div className="page-container">
      <div className="page-header text-center">
        <h1>Multiplayer Race</h1>
        <p>Beta: Racing against an AI ghost.</p>
      </div>

      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        
        {/* Race Tracks */}
        <div className="glass-card" style={{ padding: '24px', marginBottom: '32px' }}>
          
          {/* Opponent Track */}
          <div className="race-track opponent">
            <div className="racer-name">
              <div style={{ width: '20px', height: '20px', background: 'var(--gradient-secondary)', borderRadius: '50%' }} />
              GhostTyper99 
              <span className="badge badge-secondary" style={{ marginLeft: 'auto' }}>{opponentWpm} WPM</span>
            </div>
            <div className="race-bar">
              <div className="race-fill shadow-md" style={{ width: `${opponentProgress}%` }}>
                🚘
              </div>
            </div>
          </div>

          {/* User Track */}
          <div className="race-track user">
            <div className="racer-name">
              <div style={{ width: '20px', height: '20px', background: 'var(--gradient-primary)', borderRadius: '50%' }} />
              {profile.name}
              <span className="badge badge-primary" style={{ marginLeft: 'auto' }}>{engineState.wpm} WPM</span>
            </div>
            <div className="race-bar">
              <div className="race-fill shadow-md" style={{ width: `${userProgress}%` }}>
                🚀
              </div>
            </div>
          </div>

        </div>

        {/* Play Area */}
        <div style={{ opacity: phase === 'racing' || phase === 'finished' ? 1 : 0.2, filter: phase === 'racing' ? 'none' : 'blur(4px)', transition: 'all 0.5s' }}>
          <TypingArea 
            engineState={engineState}
            onInput={handleInput}
            isActive={phase === 'racing'}
          />
        </div>

      </div>

      {/* Overlays */}
      <AnimatePresence>
        {phase === 'matchmaking' && (
          <motion.div className="countdown-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="glass-card" style={{ padding: '40px', textAlign: 'center' }}>
              <div style={{ fontSize: '3rem', animation: 'spin 2s linear infinite', marginBottom: '16px' }}>⏳</div>
              <h2>Finding Opponent...</h2>
            </div>
          </motion.div>
        )}

        {phase === 'countdown' && (
          <motion.div className="countdown-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="countdown-number" key={countdown}>
              {countdown > 0 ? countdown : 'GO!'}
            </div>
          </motion.div>
        )}

        {phase === 'finished' && (
          <motion.div className="countdown-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="glass-card text-center" style={{ padding: '48px 64px', minWidth: '400px' }}>
              <h1 style={{ fontSize: '3rem', marginBottom: '16px', color: winner === 'user' ? 'var(--accent-success)' : 'var(--accent-error)' }}>
                {winner === 'user' ? 'VICTORY!' : 'DEFEAT'}
              </h1>
              <div style={{ fontSize: '1.5rem', marginBottom: '32px' }}>
                Your speed: <span style={{ fontWeight: 'bold' }}>{engineState.wpm} WPM</span>
              </div>
              <button className="btn btn-primary btn-lg w-full" onClick={() => window.location.reload()}>
                Race Again
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Multiplayer;
