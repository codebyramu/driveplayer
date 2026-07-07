import { create } from 'zustand';
import type { DriveNode, Theme, PlayerState } from './types';
import { getDummyNodes } from './dummyData';

interface AppState {
  theme: Theme;
  toggleTheme: () => void;
  
  currentFolderId: string | null;
  setCurrentFolderId: (id: string | null) => void;
  
  sidebarOpen: boolean;
  toggleSidebar: () => void;
  
  nodes: DriveNode[];
  
  selectedIds: Set<string>;
  toggleSelection: (id: string, isFolder: boolean) => void;
  clearSelection: () => void;
  
  queue: DriveNode[];
  addToQueue: (nodes: DriveNode[]) => void;
  removeFromQueue: (id: string) => void;
  reorderQueue: (startIndex: number, endIndex: number) => void;
  clearQueue: () => void;
  
  player: PlayerState;
  openPlayer: (startIndex?: number) => void;
  closePlayer: () => void;
  setPlayerState: (state: Partial<PlayerState>) => void;
  nextTrack: () => void;
  prevTrack: () => void;
}

const getStoredTheme = (): Theme => {
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem('theme');
    if (stored === 'dark' || stored === 'light') return stored;
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) return 'dark';
  }
  return 'dark'; // Default to dark for premium feel
};

export const useStore = create<AppState>((set) => ({
  theme: getStoredTheme(),
  toggleTheme: () => set((state) => {
    const newTheme = state.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('theme', newTheme);
    return { theme: newTheme };
  }),
  
  currentFolderId: null,
  setCurrentFolderId: (id) => set({ currentFolderId: id }),
  
  sidebarOpen: true,
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  
  nodes: getDummyNodes(),
  
  selectedIds: new Set(),
  toggleSelection: (id) => set((state) => {
    const newSelection = new Set(state.selectedIds);
    
    const toggleNodeAndChildren = (nodeId: string, select: boolean) => {
      if (select) {
        newSelection.add(nodeId);
      } else {
        newSelection.delete(nodeId);
      }
      // find children
      const children = state.nodes.filter(n => n.parentId === nodeId);
      children.forEach(c => toggleNodeAndChildren(c.id, select));
    };

    const isSelected = newSelection.has(id);
    toggleNodeAndChildren(id, !isSelected);
    
    // Also add to queue automatically if not folder, or extract files if folder
    // Actually, queue might be separate from selection, but let's sync them for now
    // Wait, prompt says: "Selections accumulate into a persistent floating Queue badge/drawer".
    
    return { selectedIds: newSelection };
  }),
  
  clearSelection: () => set({ selectedIds: new Set() }),
  
  queue: [],
  addToQueue: (nodes) => set((state) => {
    const newQueue = [...state.queue];
    const queueIds = new Set(newQueue.map(n => n.id));
    nodes.forEach(n => {
      if (!queueIds.has(n.id)) {
        newQueue.push(n);
      }
    });
    return { queue: newQueue };
  }),
  removeFromQueue: (id) => set((state) => ({ queue: state.queue.filter(n => n.id !== id) })),
  reorderQueue: (startIndex, endIndex) => set((state) => {
    const result = Array.from(state.queue);
    const [removed] = result.splice(startIndex, 1);
    result.splice(endIndex, 0, removed);
    return { queue: result };
  }),
  clearQueue: () => set({ queue: [] }),
  
  player: {
    isOpen: false,
    currentIndex: 0,
    isPlaying: false,
    volume: 1,
    speed: 1,
    shuffle: false,
    loop: false,
  },
  openPlayer: (startIndex = 0) => set((state) => ({
    player: { ...state.player, isOpen: true, currentIndex: startIndex, isPlaying: true }
  })),
  closePlayer: () => set((state) => ({
    player: { ...state.player, isOpen: false, isPlaying: false }
  })),
  setPlayerState: (updates) => set((state) => ({
    player: { ...state.player, ...updates }
  })),
  nextTrack: () => set((state) => {
    let nextIndex = state.player.currentIndex + 1;
    if (nextIndex >= state.queue.length) {
      nextIndex = state.player.loop ? 0 : state.queue.length - 1;
    }
    return { player: { ...state.player, currentIndex: nextIndex } };
  }),
  prevTrack: () => set((state) => {
    let prevIndex = state.player.currentIndex - 1;
    if (prevIndex < 0) {
      prevIndex = state.player.loop ? state.queue.length - 1 : 0;
    }
    return { player: { ...state.player, currentIndex: prevIndex } };
  })
}));
