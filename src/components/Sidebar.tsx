import { useStore } from '../store';
import { Folder, HardDrive, Clock, Star, Trash2, Settings, LogIn } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Sidebar() {
  const { sidebarOpen, nodes, currentFolderId, setCurrentFolderId } = useStore();
  
  const rootFolders = nodes.filter(n => n.parentId === null && n.type === 'folder');

  return (
    <motion.aside 
      className={`sidebar ${!sidebarOpen ? 'closed' : ''}`}
      initial={false}
      animate={{ width: sidebarOpen ? 280 : 0, opacity: sidebarOpen ? 1 : 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      style={{ display: 'flex', flexDirection: 'column', height: '100%' }}
    >
      <div style={{ padding: '1rem', flex: 1, overflowY: 'auto' }}>
        <div style={{ marginBottom: '1.5rem' }}>
          <div className="sidebar-header" style={{ padding: '0.5rem 1rem' }}>Main Menu</div>
          <div className={`folder-item ${currentFolderId === null ? 'active' : ''}`} onClick={() => setCurrentFolderId(null)}>
            <HardDrive size={18} />
            <span>My Drive</span>
          </div>
          <div className="folder-item">
            <Clock size={18} />
            <span>Recent</span>
          </div>
          <div className="folder-item">
            <Star size={18} />
            <span>Starred</span>
          </div>
          <div className="folder-item">
            <Trash2 size={18} />
            <span>Trash</span>
          </div>
        </div>

        <div>
          <div className="sidebar-header" style={{ padding: '0.5rem 1rem' }}>Folders</div>
          {rootFolders.map(folder => (
            <div 
              key={folder.id}
              className={`folder-item ${currentFolderId === folder.id ? 'active' : ''}`}
              onClick={() => setCurrentFolderId(folder.id)}
            >
              <Folder size={18} />
              <span>{folder.name}</span>
            </div>
          ))}
        </div>
      </div>
      
      <div style={{ padding: '1rem', borderTop: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <button className="folder-item" style={{ width: '100%', justifyContent: 'flex-start', margin: 0 }}>
          <Settings size={18} />
          <span>Settings</span>
        </button>
        <button className="folder-item" style={{ width: '100%', justifyContent: 'flex-start', margin: 0, background: 'var(--accent-color)', color: 'white', fontWeight: 600 }}>
          <LogIn size={18} />
          <span>Sign In with Google</span>
        </button>
      </div>
    </motion.aside>
  );
}
