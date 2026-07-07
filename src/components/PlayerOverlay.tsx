import { useEffect, useRef, useState } from 'react';
import { useStore } from '../store';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Play, Pause, SkipBack, SkipForward, Shuffle, Repeat, Volume2, Maximize } from 'lucide-react';

export default function PlayerOverlay() {
  const { player, queue, closePlayer, nextTrack, prevTrack, setPlayerState } = useStore();
  const [controlsVisible, setControlsVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const hideControlsTimeoutRef = useRef<number | undefined>(undefined);

  const currentMedia = queue[player.currentIndex];

  useEffect(() => {
    const handleMouseMove = () => {
      setControlsVisible(true);
      if (hideControlsTimeoutRef.current) clearTimeout(hideControlsTimeoutRef.current);
      hideControlsTimeoutRef.current = window.setTimeout(() => setControlsVisible(false), 3000);
    };
    
    if (player.isOpen) {
      window.addEventListener('mousemove', handleMouseMove);
      handleMouseMove();
    }
    
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [player.isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!player.isOpen) return;
      switch (e.key) {
        case 'Escape': closePlayer(); break;
        case ' ': 
        case 'k':
          setPlayerState({ isPlaying: !player.isPlaying });
          break;
        case 'ArrowRight': nextTrack(); break;
        case 'ArrowLeft': prevTrack(); break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [player.isOpen, player.isPlaying, closePlayer, nextTrack, prevTrack, setPlayerState]);

  useEffect(() => {
    if (!currentMedia) return;
    
    if (currentMedia.type === 'image' && player.isPlaying) {
      const timer = setTimeout(() => nextTrack(), 5000); 
      return () => clearTimeout(timer);
    }
    
    const mediaElement = currentMedia.type === 'video' ? videoRef.current : audioRef.current;
    if (mediaElement) {
      if (player.isPlaying) {
        mediaElement.play().catch(console.error);
      } else {
        mediaElement.pause();
      }
    }
  }, [currentMedia, player.isPlaying, player.currentIndex, nextTrack]);

  const handleTimeUpdate = (e: React.SyntheticEvent<HTMLMediaElement>) => {
    const media = e.currentTarget;
    setProgress((media.currentTime / media.duration) * 100);
  };

  if (!player.isOpen || !currentMedia) return null;

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(5, 5, 5, 0.95)',
          backdropFilter: 'blur(24px)',
          zIndex: 100,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column'
        }}
      >
        <button 
          onClick={closePlayer}
          style={{ position: 'absolute', top: '2rem', right: '2rem', color: 'rgba(255,255,255,0.7)', zIndex: 110, padding: '1rem', transition: 'color 0.2s', borderRadius: '50%', background: 'rgba(255,255,255,0.1)' }}
          onMouseEnter={e => e.currentTarget.style.color = 'white'}
          onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.7)'}
        >
          <X size={28} />
        </button>

        <div style={{ flex: 1, width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
          <AnimatePresence mode="wait">
            {currentMedia.type === 'video' && (
              <motion.video 
                key={currentMedia.id}
                ref={videoRef}
                src={currentMedia.url}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }}
                onTimeUpdate={handleTimeUpdate}
                onEnded={nextTrack}
                autoPlay={player.isPlaying}
              />
            )}
            
            {currentMedia.type === 'image' && (
              <motion.img 
                key={currentMedia.id}
                src={currentMedia.url}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.8 }}
                style={{ maxHeight: '85%', maxWidth: '90%', objectFit: 'contain', boxShadow: '0 30px 60px rgba(0,0,0,0.5)', borderRadius: '12px' }}
              />
            )}
            
            {currentMedia.type === 'audio' && (
              <motion.div
                key={currentMedia.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem' }}
              >
                <div style={{ width: '280px', height: '280px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--accent-color), #4a00e0)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 60px rgba(138, 43, 226, 0.4)' }}>
                  <Volume2 size={100} color="white" />
                </div>
                <h2 style={{ color: 'white', fontSize: '2.5rem', fontWeight: 700, textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>{currentMedia.name}</h2>
                <audio 
                  ref={audioRef} 
                  src={currentMedia.url} 
                  onTimeUpdate={handleTimeUpdate}
                  onEnded={nextTrack}
                  autoPlay={player.isPlaying}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Controls Bar */}
        <motion.div 
          initial={{ y: '100%' }}
          animate={{ y: controlsVisible ? 0 : '100%' }}
          transition={{ duration: 0.3 }}
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            padding: '2rem 3rem',
            background: 'linear-gradient(to top, rgba(0,0,0,0.9), transparent)',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.5rem',
            zIndex: 110
          }}
        >
          {/* Progress bar */}
          {(currentMedia.type === 'video' || currentMedia.type === 'audio') && (
            <div 
              style={{ height: '6px', background: 'rgba(255,255,255,0.2)', borderRadius: '3px', cursor: 'pointer', position: 'relative' }}
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const pos = (e.clientX - rect.left) / rect.width;
                const media = currentMedia.type === 'video' ? videoRef.current : audioRef.current;
                if (media) media.currentTime = pos * media.duration;
              }}
            >
              <div style={{ width: `${progress}%`, height: '100%', background: 'var(--accent-color)', borderRadius: '3px', position: 'absolute', transition: 'width 0.1s linear' }} />
              <div style={{ position: 'absolute', left: `${progress}%`, top: '50%', transform: 'translate(-50%, -50%)', width: '14px', height: '14px', background: 'white', borderRadius: '50%', boxShadow: '0 2px 5px rgba(0,0,0,0.3)' }} />
            </div>
          )}

          <div className="flex items-center justify-between" style={{ color: 'white' }}>
            <div className="flex items-center gap-4" style={{ width: '30%' }}>
              <span style={{ fontSize: '1.25rem', fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{currentMedia.name}</span>
            </div>
            
            <div className="flex items-center justify-center gap-6" style={{ width: '40%' }}>
              <button onClick={() => setPlayerState({ shuffle: !player.shuffle })} style={{ opacity: player.shuffle ? 1 : 0.5, transition: 'opacity 0.2s' }}>
                <Shuffle size={20} />
              </button>
              <button onClick={prevTrack} style={{ transition: 'transform 0.1s' }} onMouseDown={e => e.currentTarget.style.transform = 'scale(0.9)'} onMouseUp={e => e.currentTarget.style.transform = 'scale(1)'}><SkipBack size={32} /></button>
              
              <button 
                onClick={() => setPlayerState({ isPlaying: !player.isPlaying })}
                style={{ width: '72px', height: '72px', borderRadius: '50%', background: 'white', color: 'black', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'transform 0.1s, box-shadow 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.boxShadow = '0 0 20px rgba(255,255,255,0.4)'}
                onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}
                onMouseDown={e => e.currentTarget.style.transform = 'scale(0.95)'}
                onMouseUp={e => e.currentTarget.style.transform = 'scale(1)'}
              >
                {player.isPlaying ? <Pause size={36} fill="black" /> : <Play size={36} fill="black" style={{ marginLeft: '6px' }} />}
              </button>
              
              <button onClick={nextTrack} style={{ transition: 'transform 0.1s' }} onMouseDown={e => e.currentTarget.style.transform = 'scale(0.9)'} onMouseUp={e => e.currentTarget.style.transform = 'scale(1)'}><SkipForward size={32} /></button>
              <button onClick={() => setPlayerState({ loop: !player.loop })} style={{ opacity: player.loop ? 1 : 0.5, transition: 'opacity 0.2s' }}>
                <Repeat size={20} />
              </button>
            </div>
            
            <div className="flex items-center justify-end gap-4" style={{ width: '30%' }}>
              <Volume2 size={24} />
              <input 
                type="range" 
                min="0" max="1" step="0.01" 
                value={player.volume} 
                onChange={(e) => {
                  const vol = parseFloat(e.target.value);
                  setPlayerState({ volume: vol });
                  if (videoRef.current) videoRef.current.volume = vol;
                  if (audioRef.current) audioRef.current.volume = vol;
                }}
                style={{ width: '120px', accentColor: 'var(--accent-color)' }}
              />
              <button onClick={() => {
                if (document.fullscreenElement) {
                  document.exitFullscreen();
                } else {
                  document.documentElement.requestFullscreen();
                }
              }}>
                <Maximize size={24} />
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
