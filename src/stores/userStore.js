import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const getInitialStreak = () => {
  return {
    count: 0,
    lastLoginDate: null,
  };
};

export const useUserStore = create(
  persist(
    (set, get) => ({
      profile: {
        name: 'Guest Player',
        avatar: 'user', // icon name
        joinDate: new Date().toISOString(),
      },
      stats: {
        xp: 0,
        level: 1,
        highestWpm: 0,
        avgAccuracy: 0,
        testsCompleted: 0,
        totalTimeSeconds: 0,
      },
      streak: getInitialStreak(),
      badges: [], // Array of badge IDs
      history: [], // Array of past test results

      // Actions
      updateProfile: (updates) => set((state) => ({
        profile: { ...state.profile, ...updates }
      })),

      addTestResult: (result) => set((state) => {
        const { wpm, accuracy, timeSeconds } = result;
        const newTestsCompleted = state.stats.testsCompleted + 1;
        
        // Calculate new moving average for accuracy
        const newAvgAccuracy = Math.round(
          ((state.stats.avgAccuracy * state.stats.testsCompleted) + accuracy) / newTestsCompleted
        );

        // Calculate XP gained based on WPM and accuracy
        const xpGained = Math.round((wpm * (accuracy / 100)) + (timeSeconds / 10));
        const newXp = state.stats.xp + xpGained;
        
        // Simple level curve: level = floor(sqrt(xp / 100)) + 1
        const newLevel = Math.floor(Math.sqrt(newXp / 100)) + 1;

        return {
          stats: {
            ...state.stats,
            xp: newXp,
            level: newLevel,
            highestWpm: Math.max(state.stats.highestWpm, wpm),
            avgAccuracy: newAvgAccuracy,
            testsCompleted: newTestsCompleted,
            totalTimeSeconds: state.stats.totalTimeSeconds + timeSeconds,
          },
          history: [...state.history, { ...result, date: new Date().toISOString() }].slice(-50), // Keep last 50
        };
      }),

      awardBadge: (badgeId) => set((state) => {
        if (!state.badges.includes(badgeId)) {
          return { badges: [...state.badges, badgeId] };
        }
        return state;
      }),

      checkDailyLogin: () => set((state) => {
        const today = new Date().toISOString().split('T')[0];
        const lastLogin = state.streak.lastLoginDate;
        
        if (lastLogin === today) return state; // Already logged in today

        const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
        
        let newCount = state.streak.count;
        if (lastLogin === yesterday) {
          newCount += 1; // Streak continues
        } else {
          newCount = 1; // Streak broken, reset
        }

        return {
          streak: {
            count: newCount,
            lastLoginDate: today,
          }
        };
      }),

      resetProgress: () => set(() => ({
        stats: { xp: 0, level: 1, highestWpm: 0, avgAccuracy: 0, testsCompleted: 0, totalTimeSeconds: 0 },
        badges: [],
        history: [],
      })),
    }),
    {
      name: 'typestrike-user-storage',
    }
  )
);
