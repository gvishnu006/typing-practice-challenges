import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Lock, Star } from 'lucide-react';
import { generateLevels } from '../engine/challengeSystem';
import { useGameStore } from '../stores/gameStore';
import { TextGenerator } from '../engine/textGenerator';

const Levels = () => {
  const navigate = useNavigate();
  const { unlockedLevels } = useGameStore();
  const allLevels = useMemo(() => generateLevels(), []);

  const handleStartLevel = (level) => {
    if (!unlockedLevels.includes(level.id)) return;
    
    // Generate text JIT
    let text = '';
    if (level.mode === 'code') text = TextGenerator.getCodeSnippet();
    else text = TextGenerator.generateWords(level.textParams.len, level.textParams.diff);

    navigate('/type', { 
      state: { 
        text, 
        mode: level.mode,
        isLevel: true,
        levelId: level.id,
        targetWpm: level.targetWpm,
        targetAcc: level.targetAcc
      } 
    });
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Campaign Mode</h1>
        <p>100 levels of increasing difficulty. Unlock them sequentially.</p>
      </div>

      <div className="level-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))', gap: '16px' }}>
        {allLevels.map((level, index) => {
          const isUnlocked = unlockedLevels.includes(level.id);
          const isBoss = level.id % 10 === 0;

          return (
            <motion.div
              key={level.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index < 20 ? index * 0.02 : 0 }}
              onClick={() => handleStartLevel(level)}
              className={`glass-card ${!isUnlocked ? 'locked' : ''} ${isBoss ? 'boss-level' : ''}`}
              style={{
                aspectRatio: '1/1',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                cursor: isUnlocked ? 'pointer' : 'not-allowed',
                background: !isUnlocked ? 'var(--bg-tertiary)' : 
                            isBoss ? 'var(--gradient-secondary)' : 'var(--bg-glass)',
                opacity: !isUnlocked ? 0.5 : 1,
                border: isBoss && isUnlocked ? 'none' : '1px solid var(--bg-glass-border)',
                transition: 'transform 0.2s, box-shadow 0.2s',
                ...(isUnlocked && { ':hover': { transform: 'translateY(-4px)' } }) // simulate hover
              }}
            >
              {isUnlocked ? (
                <>
                  <div style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '8px' }}>
                    {level.id}
                  </div>
                  <div style={{ display: 'flex', gap: '2px', color: isBoss ? '#fff' : 'var(--accent-warning)' }}>
                    <Star size={12} fill="currentColor" />
                    <Star size={12} fill="currentColor" />
                    <Star size={12} fill="currentColor" />
                  </div>
                </>
              ) : (
                <>
                  <Lock size={24} style={{ marginBottom: '8px', color: 'var(--text-muted)' }} />
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Lvl {level.id}</div>
                </>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default Levels;
