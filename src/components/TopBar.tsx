import { useStore } from '../store';
import { Sun, Moon, Menu, Cloud } from 'lucide-react';
import { motion } from 'framer-motion';

export default function TopBar() {
  const { theme, toggleTheme, toggleSidebar } = useStore();

  return (
    <header className="topbar glass">
      <div className="flex items-center gap-4">
        <button className="icon-btn" onClick={toggleSidebar}>
          <Menu size={20} />
        </button>
        <div className="logo">
          <Cloud className="logo-icon" size={28} />
          <span>DriveStream</span>
        </div>
      </div>
      
      <div className="topbar-actions">
        <button className="icon-btn" onClick={toggleTheme}>
          <motion.div
            initial={false}
            animate={{ rotate: theme === 'dark' ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            {theme === 'dark' ? <Moon size={20} /> : <Sun size={20} />}
          </motion.div>
        </button>
        <div className="icon-btn" style={{ background: 'var(--accent-color)', color: 'white', fontWeight: 'bold' }}>
          U
        </div>
      </div>
    </header>
  );
}
