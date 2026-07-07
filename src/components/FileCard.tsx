import { useStore } from '../store';
import type { DriveNode } from '../types';
import { Folder, Video, Image as ImageIcon, Music, Check, Play } from 'lucide-react';
import { formatSize } from '../utils/formatters';

interface FileCardProps {
  node: DriveNode;
}

export default function FileCard({ node }: FileCardProps) {
  const { selectedIds, toggleSelection, setCurrentFolderId, addToQueue, openPlayer } = useStore();
  
  const isSelected = selectedIds.has(node.id);
  const isFolder = node.type === 'folder';
  
  const handleCardClick = () => {
    if (isFolder) {
      setCurrentFolderId(node.id);
    } else {
      addToQueue([node]);
      const newQueue = useStore.getState().queue;
      const index = newQueue.findIndex(n => n.id === node.id);
      openPlayer(index !== -1 ? index : newQueue.length - 1);
    }
  };

  const handleCheckboxClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleSelection(node.id, isFolder);
    
    // Auto add to queue if selecting
    if (!isSelected) {
      if (!isFolder) {
        addToQueue([node]);
      } else {
        const { nodes } = useStore.getState();
        const getFilesRecursive = (folderId: string): DriveNode[] => {
          const children = nodes.filter(n => n.parentId === folderId);
          let files: DriveNode[] = [];
          children.forEach(c => {
            if (c.type === 'folder') files = [...files, ...getFilesRecursive(c.id)];
            else files.push(c);
          });
          return files;
        };
        addToQueue(getFilesRecursive(node.id));
      }
    }
  };

  const getIcon = () => {
    switch (node.type) {
      case 'folder': return <Folder size={48} style={{ color: 'var(--accent-color)' }} />;
      case 'video': return <Video size={48} />;
      case 'image': return <ImageIcon size={48} />;
      case 'audio': return <Music size={48} />;
    }
  };

  return (
    <div className="file-card" onClick={handleCardClick}>
      <div 
        className={`card-checkbox ${isSelected ? 'checked' : ''}`}
        onClick={handleCheckboxClick}
      >
        {isSelected && <Check size={14} />}
      </div>
      
      <div className="card-thumbnail">
        {node.thumbnailUrl ? (
          <img src={node.thumbnailUrl} alt={node.name} loading="lazy" />
        ) : (
          getIcon()
        )}
        {!isFolder && (
          <div className="play-overlay">
            <Play size={48} fill="currentColor" />
          </div>
        )}
      </div>
      
      <div className="card-info">
        <div className="card-title" title={node.name}>{node.name}</div>
        <div className="card-meta">
          <span style={{ textTransform: 'capitalize' }}>{node.type}</span>
          <span>{node.size ? formatSize(node.size) : ''}</span>
        </div>
      </div>
    </div>
  );
}
