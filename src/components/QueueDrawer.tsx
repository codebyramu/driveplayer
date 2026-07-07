import { useState } from 'react';
import { useStore } from '../store';
import { ListVideo, X, Play, Trash2, GripVertical, Image as ImageIcon, Music, Video } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function QueueDrawer() {
  const { queue, removeFromQueue, clearQueue, openPlayer } = useStore();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className="queue-trigger" onClick={() => setIsOpen(!isOpen)}>
        <ListVideo size={28} />
        {queue.length > 0 && (
          <div className="queue-badge">{queue.length}</div>
        )}
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            style={{
              position: 'fixed',
              bottom: '5.5rem',
              right: '2rem',
              width: '380px',
              maxHeight: '65vh',
              background: 'var(--bg-card)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: '1px solid var(--glass-border)',
              borderRadius: '1rem',
              boxShadow: 'var(--shadow-lg)',
              display: 'flex',
              flexDirection: 'column',
              zIndex: 50,
              overflow: 'hidden'
            }}
          >
            <div className="flex items-center justify-between p-4" style={{ borderBottom: '1px solid var(--border-color)', background: 'var(--glass-bg)' }}>
              <div className="flex items-center gap-2 font-bold" style={{ fontSize: '1.1rem' }}>
                <ListVideo size={22} style={{ color: 'var(--accent-color)' }} />
                Queue ({queue.length})
              </div>
              <div className="flex gap-4">
                <button onClick={clearQueue} style={{ color: 'var(--danger)' }} title="Clear Queue">
                  <Trash2 size={18} />
                </button>
                <button onClick={() => setIsOpen(false)} style={{ color: 'var(--text-secondary)' }}>
                  <X size={20} />
                </button>
              </div>
            </div>
            
            <div style={{ flex: 1, overflowY: 'auto', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {queue.length === 0 ? (
                <div style={{ padding: '3rem 1rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                  Queue is empty
                </div>
              ) : (
                queue.map((node, index) => (
                  <div 
                    key={`${node.id}-${index}`} 
                    className="flex items-center gap-3 p-2 rounded-lg" 
                    style={{ background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', transition: 'background 0.2s' }}
                  >
                    <GripVertical size={16} style={{ color: 'var(--text-secondary)', cursor: 'grab' }} />
                    <div style={{ width: '48px', height: '48px', borderRadius: '6px', overflow: 'hidden', background: 'rgba(0,0,0,0.1)', flexShrink: 0, position: 'relative' }}>
                      {node.thumbnailUrl ? (
                        <img src={node.thumbnailUrl} alt={node.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      ) : (
                        <div className="flex items-center justify-center h-full" style={{ color: 'var(--text-secondary)' }}>
                          {node.type === 'video' ? <Video size={20} /> : node.type === 'image' ? <ImageIcon size={20} /> : <Music size={20} />}
                        </div>
                      )}
                    </div>
                    <div style={{ flex: 1, overflow: 'hidden' }}>
                      <div style={{ fontSize: '0.95rem', fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{node.name}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'capitalize' }}>{node.type}</div>
                    </div>
                    <button onClick={() => removeFromQueue(node.id)} style={{ color: 'var(--text-secondary)', padding: '0.5rem', borderRadius: '50%' }}>
                      <X size={16} />
                    </button>
                  </div>
                ))
              )}
            </div>
            
            {queue.length > 0 && (
              <div className="p-4" style={{ borderTop: '1px solid var(--border-color)', background: 'var(--glass-bg)' }}>
                <button 
                  onClick={() => openPlayer(0)}
                  style={{ width: '100%', padding: '0.85rem', borderRadius: '0.75rem', background: 'var(--accent-color)', color: 'white', fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', transition: 'background 0.2s' }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--accent-hover)')}
                  onMouseLeave={(e) => (e.currentTarget.style.background = 'var(--accent-color)')}
                >
                  <Play fill="white" size={20} />
                  Play Queue
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
