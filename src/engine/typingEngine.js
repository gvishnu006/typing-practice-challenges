import { create } from 'zustand';

// Creates an ephemeral store for the active typing session
// We don't persist this because if they refresh mid-test, it should reset
export const createTypingEngine = (initialText = '') => {
  return create((set, get) => ({
    // State
    text: initialText,
    chars: initialText.split(''),
    userInput: '',
    cursorIndex: 0,
    
    // Status
    status: 'idle', // 'idle' | 'running' | 'finished'
    startTime: null,
    endTime: null,
    timeElapsed: 0,
    
    // Stats
    wpm: 0,
    accuracy: 100,
    correctChars: 0,
    incorrectChars: 0,
    totalKeystrokes: 0,
    
    // Tracking for graphs/heatmaps
    errorMap: {}, // Record which keys were missed { 'a': 2, 'b': 1 }
    wpmHistory: [], // [{ time: 5, wpm: 45 }, { time: 10, wpm: 50 }]
    
    // Actions
    start: () => set({ 
      status: 'running', 
      startTime: Date.now(),
      wpmHistory: []
    }),
    
    finish: () => set((state) => {
      const endTime = Date.now();
      const timeElapsedSecs = (endTime - state.startTime) / 1000;
      // Final WPM calc: (correct chars / 5) / (seconds / 60)
      const finalWpm = Math.round((state.correctChars / 5) / (timeElapsedSecs / 60)) || 0;
      
      return { 
        status: 'finished',
        endTime,
        wpm: finalWpm
      };
    }),

    reset: (newText = null) => set((state) => {
      const txt = newText !== null ? newText : state.text;
      return {
        text: txt,
        chars: txt.split(''),
        userInput: '',
        cursorIndex: 0,
        status: 'idle',
        startTime: null,
        endTime: null,
        timeElapsed: 0,
        wpm: 0,
        accuracy: 100,
        correctChars: 0,
        incorrectChars: 0,
        totalKeystrokes: 0,
        errorMap: {},
        wpmHistory: []
      };
    }),

    // Process a single keystroke
    processInput: (key) => {
      const state = get();
      
      if (state.status === 'finished') return;
      if (state.status === 'idle') {
        state.start();
      }

      // Handle Backspace
      if (key === 'Backspace') {
        if (state.cursorIndex > 0) {
          const removedChar = state.userInput[state.cursorIndex - 1];
          const expectedChar = state.chars[state.cursorIndex - 1];
          
          let wasCorrect = removedChar === expectedChar;
          
          set((s) => ({
            userInput: s.userInput.slice(0, -1),
            cursorIndex: s.cursorIndex - 1,
            correctChars: wasCorrect ? s.correctChars - 1 : s.correctChars,
            // We don't decrement incorrectChars because accuracy penalty remains
          }));
        }
        return;
      }

      // Ignore modifiers and non-character keys (rough check)
      if (key.length > 1) return;

      const expectedChar = state.chars[state.cursorIndex];
      const isCorrect = key === expectedChar;
      
      // Update error map if wrong
      const newErrorMap = { ...state.errorMap };
      if (!isCorrect) {
        newErrorMap[expectedChar] = (newErrorMap[expectedChar] || 0) + 1;
      }

      const nextCursor = state.cursorIndex + 1;
      const newTotalKeystrokes = state.totalKeystrokes + 1;
      const newCorrectChars = state.correctChars + (isCorrect ? 1 : 0);
      const newIncorrectChars = state.incorrectChars + (isCorrect ? 0 : 1);
      
      // Calculate current accuracy
      const currentAccuracy = Math.round((newCorrectChars / newTotalKeystrokes) * 100);

      // Check if finished
      const isFinished = nextCursor >= state.chars.length;

      set((s) => ({
        userInput: s.userInput + key,
        cursorIndex: nextCursor,
        totalKeystrokes: newTotalKeystrokes,
        correctChars: newCorrectChars,
        incorrectChars: newIncorrectChars,
        accuracy: currentAccuracy,
        errorMap: newErrorMap
      }));

      if (isFinished) {
        get().finish();
      }
    },

    // Tick function to update time and WPM periodically (called from a useEffect interval)
    tick: () => {
      const state = get();
      if (state.status !== 'running') return;

      const timeElapsedSecs = (Date.now() - state.startTime) / 1000;
      const currentWpm = Math.round((state.correctChars / 5) / (timeElapsedSecs / 60)) || 0;

      // Every 5 seconds, record history point
      const newHistory = [...state.wpmHistory];
      if (Math.floor(timeElapsedSecs) > state.wpmHistory.length * 5) {
        newHistory.push({ time: Math.floor(timeElapsedSecs), wpm: currentWpm });
      }

      set({
        timeElapsed: timeElapsedSecs,
        wpm: currentWpm,
        wpmHistory: newHistory
      });
    }
  }));
};

// Helper exports
export const getCharState = (index, cursorIndex, expectedChar, inputChar) => {
  if (index === cursorIndex) return 'current';
  if (index > cursorIndex) return 'pending';
  return expectedChar === inputChar ? 'correct' : 'incorrect';
};
