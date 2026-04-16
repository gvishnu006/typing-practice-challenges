import React from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { Keyboard, Home, Trophy, Map, LayoutDashboard, Crown, Settings, Moon, Sun } from 'lucide-react';
import { useSettingsStore } from '../stores/settingsStore';
import { useUserStore } from '../stores/userStore';

const Navbar = () => {
  const { theme, setTheme, focusMode } = useSettingsStore();
  const { stats } = useUserStore();
  const location = useLocation();

  if (focusMode && location.pathname === '/type') return null;

  const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark');

  const links = [
    { path: '/', icon: <Home size={18} />, label: 'Home' },
    { path: '/type', icon: <Keyboard size={18} />, label: 'Practice' },
    { path: '/challenges', icon: <Trophy size={18} />, label: 'Challenges' },
    { path: '/levels', icon: <Map size={18} />, label: 'Levels' },
    { path: '/dashboard', icon: <LayoutDashboard size={18} />, label: 'Dashboard' },
    { path: '/leaderboard', icon: <Crown size={18} />, label: 'Leaderboard' },
  ];

  return (
    <motion.nav 
      className="navbar"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: 'var(--navbar-height)',
        background: 'var(--bg-glass)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid var(--bg-glass-border)',
        zIndex: 50,
        display: 'flex',
        alignItems: 'center',
        padding: '0 24px',
        justifyContent: 'space-between'
      }}
    >
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 800, fontSize: '1.25rem' }}>
        <div style={{ 
          background: 'var(--gradient-primary)', 
          padding: '6px', 
          borderRadius: '8px',
          color: 'white' 
        }}>
          <Keyboard size={20} />
        </div>
        <span className="gradient-text" style={{ letterSpacing: '-0.5px' }}>TypeStrike</span>
      </Link>

      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
        {links.map((link) => {
          const isActive = location.pathname === link.path || (link.path !== '/' && location.pathname.startsWith(link.path));
          
          return (
            <Link 
              key={link.path} 
              to={link.path}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 12px',
                borderRadius: '8px',
                color: isActive ? 'var(--text-primary)' : 'var(--text-muted)',
                background: isActive ? 'var(--bg-glass)' : 'transparent',
                fontSize: '0.875rem',
                fontWeight: isActive ? 600 : 500,
                transition: 'all 0.2s',
                position: 'relative',
              }}
            >
              {isActive && (
                <motion.div
                  layoutId="navIndicator"
                  style={{
                    position: 'absolute',
                    bottom: -1,
                    left: '10%',
                    right: '10%',
                    height: '2px',
                    background: 'var(--accent-primary)',
                    boxShadow: 'var(--glow-primary)',
                    borderRadius: '2px'
                  }}
                />
              )}
              {link.icon}
              <span className="hide-on-mobile" style={{ display: typeof window !== 'undefined' && window.innerWidth < 768 ? 'none' : 'inline' }}>
                {link.label}
              </span>
            </Link>
          );
        })}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        {/* User Level Badge */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          padding: '6px 12px',
          background: 'var(--bg-input)',
          borderRadius: '20px',
          fontSize: '0.8rem',
          fontWeight: 600,
          border: '1px solid var(--bg-glass-border)'
        }}>
          <span style={{ color: 'var(--accent-warning)' }}>Level {stats.level}</span>
          <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--text-muted)' }} />
          <span>{stats.xp} XP</span>
        </div>

        <button 
          onClick={toggleTheme}
          className="btn-icon"
          style={{ color: 'var(--text-secondary)' }}
        >
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        <Link to="/settings" className="btn-icon" style={{ color: 'var(--text-secondary)' }}>
          <Settings size={20} />
        </Link>
      </div>
    </motion.nav>
  );
};

export default Navbar;
