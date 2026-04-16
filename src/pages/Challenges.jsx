import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Zap, Target, EyeOff, Timer, Code, CheckCircle2 } from 'lucide-react';
import { getDailyChallenges } from '../engine/challengeSystem';
import { useGameStore } from '../stores/gameStore';

const ICONS = {
  speed: <Zap size={24} />,
  accuracy: <Target size={24} />,
  blind: <EyeOff size={24} />,
  survival: <Timer size={24} />,
  code: <Code size={24} />,
};

const COLORS = {
  speed: 'primary',
  accuracy: 'success',
  blind: 'secondary',
  survival: 'warning',
  code: 'primary'
};

const Challenges = () => {
  const navigate = useNavigate();
  const { completedChallenges } = useGameStore();
  
  // Get challenges based on today's seed
  const dailyChallenges = useMemo(() => getDailyChallenges(), []);

  const handleStartChallenge = (challenge) => {
    navigate('/type', { 
      state: { 
        text: challenge.text, 
        mode: challenge.mode,
        isChallenge: true,
        challengeId: challenge.id 
      } 
    });
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Daily Challenges</h1>
        <p>Complete these tasks daily to earn massive XP and maintain your streak.</p>
      </div>

      <div className="challenge-grid">
        {dailyChallenges.map((challenge, index) => {
          const isCompleted = completedChallenges.includes(challenge.id);
          const colorName = COLORS[challenge.type] || 'primary';
          
          return (
            <motion.div
              key={challenge.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`glass-card ${isCompleted ? 'completed' : ''}`}
              style={{
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
                position: 'relative',
                overflow: 'hidden',
                borderColor: isCompleted ? 'var(--accent-success)' : ''
              }}
            >
              {isCompleted && (
                <div style={{
                  position: 'absolute',
                  top: '-20px',
                  right: '-20px',
                  width: '80px',
                  height: '80px',
                  background: 'var(--accent-success)',
                  opacity: 0.1,
                  borderRadius: '50%'
                }} />
              )}

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ 
                  color: `var(--accent-${colorName})`,
                  background: `rgba(var(--accent-${colorName}-rgb), 0.1)`,
                  padding: '12px',
                  borderRadius: '12px',
                  display: 'inline-flex'
                }}>
                  {ICONS[challenge.type]}
                </div>
                
                {isCompleted ? (
                   <div style={{ color: 'var(--accent-success)', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.8rem', fontWeight: 'bold' }}>
                    <CheckCircle2 size={16} /> COMPLETED
                  </div>
                ) : (
                  <div className="badge badge-primary">+{challenge.rewardPts} XP</div>
                )}
              </div>

              <div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>{challenge.name}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{challenge.desc}</p>
              </div>

              <div style={{ marginTop: 'auto' }}>
                <button 
                  className={`btn w-full ${isCompleted ? 'btn-secondary' : 'btn-primary'}`}
                  onClick={() => handleStartChallenge(challenge)}
                >
                  {isCompleted ? 'Play Again' : 'Start Challenge'}
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>
      
      <div style={{ marginTop: '48px', padding: '32px', textAlign: 'center', background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)' }}>
        <h3 style={{ marginBottom: '8px' }}>Come back tomorrow!</h3>
        <p style={{ color: 'var(--text-secondary)' }}>New challenges are generated daily at midnight.</p>
      </div>
    </div>
  );
};

export default Challenges;
