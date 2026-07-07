export type MediaType = 'video' | 'audio' | 'image' | 'folder';

export interface DriveNode {
  id: string;
  name: string;
  type: MediaType;
  size?: number; // bytes, undefined for folders
  url?: string;
  thumbnailUrl?: string;
  parentId: string | null;
  duration?: number; // seconds
}

export type Theme = 'dark' | 'light';

export interface PlayerState {
  isOpen: boolean;
  currentIndex: number;
  isPlaying: boolean;
  volume: number;
  speed: number;
  shuffle: boolean;
  loop: boolean;
}
