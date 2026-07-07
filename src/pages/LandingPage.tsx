import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Cloud, Play, Maximize2, Shield, ArrowRight } from 'lucide-react';
import { useStore } from '../store';

import type { Variants } from 'framer-motion';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } }
};

export default function LandingPage() {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useStore();
  
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)', overflowX: 'hidden', display: 'flex', flexDirection: 'column' }}>
      
      <nav style={{ padding: '1.5rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', background: 'var(--bg-primary)', zIndex: 10 }}>
        <div className="logo" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: 700, fontSize: '1.5rem' }}>
          <Cloud size={32} style={{ color: 'var(--accent-color)' }} />
          <span>DriveStream</span>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button onClick={toggleTheme} style={{ padding: '0.5rem 1rem', borderRadius: '2rem', border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', cursor: 'pointer' }}>
            {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
          </button>
          <button 
            onClick={() => navigate('/app')}
            style={{ padding: '0.5rem 1.5rem', borderRadius: '2rem', background: 'var(--accent-color)', color: 'white', fontWeight: 600, cursor: 'pointer', border: 'none' }}
          >
            Launch App
          </button>
        </div>
      </nav>

      <section style={{ padding: '8rem 2rem', textAlign: 'center', maxWidth: '1000px', margin: '0 auto', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <motion.div variants={containerVariants} initial="hidden" animate="visible">
          <motion.h1 
            variants={itemVariants}
            style={{ fontSize: 'clamp(3rem, 8vw, 5rem)', fontWeight: 800, lineHeight: 1.1, marginBottom: '1.5rem', letterSpacing: '-0.03em' }}
          >
            Your Personal <br />
            <span style={{ 
              color: 'var(--accent-color)',
              background: 'linear-gradient(90deg, var(--accent-color), #a855f7)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>Cinematic</span> Drive
          </motion.h1>
          <motion.p 
            variants={itemVariants}
            style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', marginBottom: '3rem', maxWidth: '600px', margin: '0 auto 3rem', lineHeight: 1.6 }}
          >
            Stream all your media directly from Google Drive. No downloads. Beautiful full-screen playback. Lightning fast.
          </motion.p>
          <motion.div variants={itemVariants} style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <motion.button 
              onClick={() => navigate('/app')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '1rem 2rem', borderRadius: '3rem', background: 'var(--accent-color)', color: 'white', fontSize: '1.1rem', fontWeight: 600, border: 'none', cursor: 'pointer', boxShadow: '0 10px 25px rgba(99, 102, 241, 0.4)' }}
            >
              Get Started <ArrowRight size={20} />
            </motion.button>
          </motion.div>
        </motion.div>
      </section>

      <section style={{ padding: '6rem 2rem', background: 'var(--bg-secondary)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {[
            { icon: <Play size={40} />, title: "Instant Streaming", desc: "No need to download massive files. Play videos and audio instantly from the cloud." },
            { icon: <Maximize2 size={40} />, title: "Cinematic Player", desc: "Immersive edge-to-edge playback experience with gorgeous glassmorphic controls." },
            { icon: <Shield size={40} />, title: "Private & Secure", desc: "Uses Google Identity Services. We never store your files. It's just a beautiful viewer." }
          ].map((feat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -8, scale: 1.02 }}
              style={{ padding: '3rem 2rem', background: 'var(--bg-card)', borderRadius: '1.5rem', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}
            >
              <div style={{ color: 'var(--accent-color)', marginBottom: '1.5rem' }}>{feat.icon}</div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', fontWeight: 600 }}>{feat.title}</h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>{feat.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
