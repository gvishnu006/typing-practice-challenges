import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useGameStore = create(
  persist(
    (set, get) => ({
      // Current active test state
      activeTest: {
        isActive: false,
        text: '',
        mode: 'normal', // normal, blind, survival, code
        timeLimit: 0, // 0 for infinite/stopwatch
        wordsArray: [],
      },
      
      // Progression state (saved)
      unlockedLevels: [1], // Level IDs that are unlocked
      completedChallenges: [], // Challenge IDs completed today
      
      // Actions
      startTest: (text, mode = 'normal', timeLimit = 0) => set(() => ({
        activeTest: {
          isActive: true,
          text,
          mode,
          timeLimit,
          wordsArray: text.split(' '),
        }
      })),
      
      endTest: () => set((state) => ({
        activeTest: { ...state.activeTest, isActive: false }
      })),

      unlockLevel: (levelId) => set((state) => {
        if (!state.unlockedLevels.includes(levelId)) {
          return { unlockedLevels: [...state.unlockedLevels, levelId] };
        }
        return state;
      }),

      completeChallenge: (challengeId) => set((state) => {
        if (!state.completedChallenges.includes(challengeId)) {
          return { completedChallenges: [...state.completedChallenges, challengeId] };
        }
        return state;
      }),
      
      clearDailyChallenges: () => set(() => ({
        completedChallenges: []
      })),
    }),
    {
      name: 'typestrike-game-storage',
      partialize: (state) => ({ 
        unlockedLevels: state.unlockedLevels,
        completedChallenges: state.completedChallenges
      }), // Only persist progression, not active test
    }
  )
);
