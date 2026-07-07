import type { DriveNode } from './types';

// Dummy media assets
const VIDEOS = [
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
];

const IMAGES = [
  'https://images.unsplash.com/photo-1682687982501-1e58f813fb31',
  'https://images.unsplash.com/photo-1682695796254-16a757412c26',
  'https://images.unsplash.com/photo-1682687220063-4742bd7fd538',
];

const AUDIOS = [
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
];

export const getDummyNodes = (): DriveNode[] => {
  const nodes: DriveNode[] = [];
  
  // Root folder A-F
  const mainFolders = ['A', 'B', 'C', 'D', 'E', 'F'];
  
  let idCounter = 1;

  mainFolders.forEach(folderName => {
    const folderId = `folder_${folderName}`;
    nodes.push({
      id: folderId,
      name: `Folder ${folderName}`,
      type: 'folder',
      parentId: null,
    });
    
    // 10 subfolders
    for (let i = 1; i <= 10; i++) {
      const subFolderId = `sub_${folderName}_${i}`;
      nodes.push({
        id: subFolderId,
        name: `Sub-folder ${i}`,
        type: 'folder',
        parentId: folderId,
      });

      // Add a few media files in each subfolder
      // Video
      nodes.push({
        id: `file_${idCounter++}`,
        name: `Video_${folderName}_${i}.mp4`,
        type: 'video',
        size: 15432000,
        url: VIDEOS[i % VIDEOS.length],
        thumbnailUrl: IMAGES[(i+1) % IMAGES.length] + '?w=400&q=80',
        parentId: subFolderId,
        duration: 120,
      });
      
      // Image
      nodes.push({
        id: `file_${idCounter++}`,
        name: `Photo_${folderName}_${i}.jpg`,
        type: 'image',
        size: 2450000,
        url: IMAGES[i % IMAGES.length] + '?w=1200&q=90',
        thumbnailUrl: IMAGES[i % IMAGES.length] + '?w=400&q=80',
        parentId: subFolderId,
      });

      // Audio
      nodes.push({
        id: `file_${idCounter++}`,
        name: `Track_${folderName}_${i}.mp3`,
        type: 'audio',
        size: 4500000,
        url: AUDIOS[i % AUDIOS.length],
        parentId: subFolderId,
        duration: 180,
      });
    }
  });

  return nodes;
};
