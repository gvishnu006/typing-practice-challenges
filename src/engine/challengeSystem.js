import { TextGenerator } from './textGenerator';

// Daily Challenges Generator (determinate based on date seed)
export const getDailyChallenges = () => {
  const seed = TextGenerator.getDailySeed();
  
  // Custom seeded random for reproducibility per day
  let s = seed % 2147483647;
  const rng = () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };

  const challengeTypes = [
    { type: 'speed', name: 'Speed Demon', desc: 'Type easy words as fast as possible.', mode: 'normal' },
    { type: 'accuracy', name: 'Perfect Execution', desc: 'Type hard words with high accuracy focus.', mode: 'normal' },
    { type: 'blind', name: 'Blind Master', desc: 'Characters disappear as you type.', mode: 'blind' },
    { type: 'survival', name: 'Survival Mode', desc: 'Beat the clock, avoid mistakes.', mode: 'survival', timeLimit: 60 },
    { type: 'code', name: 'Hacker Mode', desc: 'Type a random code snippet.', mode: 'code' }
  ];

  const challenges = [];
  
  // Pick 3 random challenges for the day
  const pickedIndices = [];
  while (pickedIndices.length < 3) {
    const idx = Math.floor(rng() * challengeTypes.length);
    if (!pickedIndices.includes(idx)) {
      pickedIndices.push(idx);
      
      const conf = challengeTypes[idx];
      let text = '';
      
      if (conf.type === 'speed') text = TextGenerator.generateWords(30, 'easy', rng);
      else if (conf.type === 'accuracy') text = TextGenerator.generateWords(20, 'hard', rng);
      else if (conf.type === 'code') text = TextGenerator.getCodeSnippet(rng);
      else text = TextGenerator.generateWords(25, 'medium', rng);

      challenges.push({
        id: `daily-${seed}-${idx}`,
        ...conf,
        text,
        rewardPts: 50 + Math.floor(rng() * 50)
      });
    }
  }

  return challenges;
};

// 100 Levels Generator
export const generateLevels = () => {
  const levels = [];
  
  for (let i = 1; i <= 100; i++) {
    // Difficulty curve
    const isBossLevel = i % 10 === 0;
    let difficulty = 'easy';
    let targetWpm = 20 + Math.floor(i / 2);
    let targetAcc = 85 + (i > 50 ? 5 : 0);
    
    if (i > 30) difficulty = 'medium';
    if (i > 70) difficulty = 'hard';

    let textLen = 15 + Math.floor(i / 2) > 50 ? 50 : 15 + Math.floor(i / 2);
    
    let mode = 'normal';
    // Introduce modes at higher levels
    if (i > 20 && i % 4 === 0) mode = 'blind';
    if (i > 40 && i % 5 === 0) mode = 'code';

    levels.push({
      id: i,
      title: isBossLevel ? `Boss Level ${i}` : `Level ${i}`,
      difficulty,
      mode,
      targetWpm,
      targetAcc,
      textParams: { len: textLen, diff: difficulty, mode }, // Text generated JIT to save memory
      rewardPts: (isBossLevel ? 100 : 20) + i
    });
  }
  
  return levels;
};

export const LEVELS = generateLevels();
