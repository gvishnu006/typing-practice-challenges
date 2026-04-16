import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';

// Stores
import { useSettingsStore } from './stores/settingsStore';
import { useUserStore } from './stores/userStore';
import { soundManager } from './engine/soundManager';

// Components
import Navbar from './components/Navbar';

// Pages
import Home from './pages/Home';
import TypingTest from './pages/TypingTest';
import Challenges from './pages/Challenges';
import Levels from './pages/Levels';
import Dashboard from './pages/Dashboard';
import Leaderboard from './pages/Leaderboard';
import Multiplayer from './pages/Multiplayer';
import Settings from './pages/Settings';

const PageWrapper = ({ children }) => {
  const location = useLocation();
  return (
    <motion.div
      key={location.pathname}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      style={{ width: '100%', height: '100%' }}
    >
      {children}
    </motion.div>
  );
};

const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
        <Route path="/type" element={<PageWrapper><TypingTest /></PageWrapper>} />
        <Route path="/challenges" element={<PageWrapper><Challenges /></PageWrapper>} />
        <Route path="/levels" element={<PageWrapper><Levels /></PageWrapper>} />
        <Route path="/dashboard" element={<PageWrapper><Dashboard /></PageWrapper>} />
        <Route path="/leaderboard" element={<PageWrapper><Leaderboard /></PageWrapper>} />
        <Route path="/multiplayer" element={<PageWrapper><Multiplayer /></PageWrapper>} />
        <Route path="/settings" element={<PageWrapper><Settings /></PageWrapper>} />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  const { theme, soundEnabled, volume } = useSettingsStore();
  const { checkDailyLogin } = useUserStore();

  useEffect(() => {
    // Apply theme to document
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    // Initialize sound and checks on mount
    soundManager.init();
    soundManager.setEnabled(soundEnabled);
    soundManager.setVolume(volume);
    checkDailyLogin();
  }, [soundEnabled, volume, checkDailyLogin]);

  return (
    <Router>
      <div className="app-background"></div>
      <Navbar />
      <main style={{ flex: 1, position: 'relative' }}>
        <AnimatedRoutes />
      </main>
    </Router>
  );
}

export default App;
