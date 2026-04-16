import React from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Keyboard, Zap, Trophy, TrendingUp, Flame } from 'lucide-react';
import { useUserStore } from '../stores/userStore';

const Home = () => {
  const { profile, stats, streak } = useUserStore();
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <div className="page-container" style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
      
      {/* Hero Section */}
      <motion.section 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        style={{ 
          textAlign: 'center', 
          padding: '60px 0',
          position: 'relative'
        }}
      >
        <motion.div variants={itemVariants} style={{ display: 'inline-block', marginBottom: '16px' }}>
          <div className="badge badge-primary">
            <Flame size={14} /> {streak.count} Day Streak!
          </div>
        </motion.div>
        
        <motion.h1 variants={itemVariants} style={{ fontSize: '4rem', marginBottom: '16px', letterSpacing: '-1px' }}>
          Welcome back, <span className="gradient-text">{profile.name}</span>
        </motion.h1>
        
        <motion.p variants={itemVariants} style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto 40px' }}>
          Ready to push your limits? Your highest WPM is <span style={{ color: 'var(--text-primary)', fontWeight: 'bold' }}>{stats.highestWpm}</span>. 
          Let's try to beat it today.
        </motion.p>
        
        <motion.div variants={itemVariants} style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
          <button 
            className="btn btn-primary btn-lg"
            onClick={() => navigate('/type')}
          >
            <Keyboard size={20} /> Practice Now
          </button>
          <button 
            className="btn btn-secondary btn-lg"
            onClick={() => navigate('/challenges')}
          >
            <Zap size={20} /> Daily Challenge
          </button>
        </motion.div>
      </motion.section>

      {/* Stats Summary */}
      <motion.section 
        className="stats-grid"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <div className="glass-card stat-card">
          <div className="stat-label flex items-center gap-8">
            <TrendingUp size={16} /> Highest WPM
          </div>
          <div className="stat-value text-accent-primary gradient-text">{stats.highestWpm}</div>
          <div className="stat-sub">Across all tests</div>
        </div>
        
        <div className="glass-card stat-card">
          <div className="stat-label flex items-center gap-8">
            <Trophy size={16} /> Current Level
          </div>
          <div className="stat-value">{stats.level}</div>
          <div className="stat-sub">{stats.xp} Total XP</div>
        </div>
        
        <div className="glass-card stat-card">
          <div className="stat-label flex items-center gap-8">
            <Zap size={16} /> Avg Accuracy
          </div>
          <div className="stat-value">{stats.avgAccuracy}%</div>
          <div className="stat-sub">Lifetime average</div>
        </div>
      </motion.section>

      {/* Features Banner */}
      <motion.section
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="glass-card"
        style={{
          padding: '40px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '24px',
          background: 'var(--gradient-card)'
        }}
      >
        <h2 style={{ fontSize: '2rem' }}>Ready for a real challenge?</h2>
        <p style={{ color: 'var(--text-secondary)', textAlign: 'center', maxWidth: '500px' }}>
          Test your skills against others in real-time or conquer the 100 level campaign.
        </p>
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <Link to="/levels" className="btn btn-secondary">Campaign Mode (100 Levels)</Link>
          <Link to="/multiplayer" className="btn btn-primary">Multiplayer Race</Link>
        </div>
      </motion.section>

    </div>
  );
};

export default Home;
