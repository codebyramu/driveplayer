import { useStore } from '../store';
import type { DriveNode } from '../types';
import { ChevronRight, Play } from 'lucide-react';
import FileCard from './FileCard';

export default function MainArea() {
  const { nodes, currentFolderId, setCurrentFolderId, selectedIds, addToQueue, openPlayer } = useStore();
  
  const currentChildren = nodes.filter(n => n.parentId === currentFolderId);
  
  // Build breadcrumbs
  const buildPath = (id: string | null): DriveNode[] => {
    if (!id) return [];
    const node = nodes.find(n => n.id === id);
    if (!node) return [];
    return [...buildPath(node.parentId), node];
  };
  
  const path = buildPath(currentFolderId);

  const handlePlaySelected = () => {
    const selectedFiles = nodes.filter(n => selectedIds.has(n.id) && n.type !== 'folder');
    if (selectedFiles.length > 0) {
      addToQueue(selectedFiles);
      openPlayer(0);
    }
  };

  return (
    <div className="main-area">
      <div className="breadcrumbs">
        <span className="breadcrumb-item" onClick={() => setCurrentFolderId(null)}>My Drive</span>
        {path.map(node => (
          <span key={node.id} className="flex items-center gap-2">
            <ChevronRight size={16} className="breadcrumb-separator" />
            <span 
              className={`breadcrumb-item ${node.id === currentFolderId ? 'current' : ''}`}
              onClick={() => setCurrentFolderId(node.id)}
            >
              {node.name}
            </span>
          </span>
        ))}
        
        {selectedIds.size > 0 && (
          <button 
            className="flex items-center gap-2 ml-auto glass"
            style={{ padding: '0.5rem 1.25rem', borderRadius: '2rem', background: 'var(--accent-color)', color: 'white', fontWeight: 'bold' }}
            onClick={handlePlaySelected}
          >
            <Play size={18} fill="white" />
            Play Selected
          </button>
        )}
      </div>
      
      <div className="file-grid">
        {currentChildren.map(node => (
          <FileCard key={node.id} node={node} />
        ))}
        {currentChildren.length === 0 && (
          <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '4rem', color: 'var(--text-secondary)' }}>
            This folder is empty.
          </div>
        )}
      </div>
    </div>
  );
}
