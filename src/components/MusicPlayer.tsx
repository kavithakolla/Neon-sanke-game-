import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, Music } from 'lucide-react';

const TRACKS = [
  {
    id: 1,
    title: "Neon Horizon (AI Gen)",
    artist: "SynthMind",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
  },
  {
    id: 2,
    title: "Cybernetic Pulse (AI Gen)",
    artist: "NeuralBeats",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
  },
  {
    id: 3,
    title: "Digital Dreamscape (AI Gen)",
    artist: "AlgoRhythm",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
  }
];

export function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch(e => console.error("Playback failed:", e));
    }
  }, [currentTrackIndex, isPlaying]);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(e => console.error("Playback failed:", e));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
  };

  const handleEnded = () => {
    nextTrack();
  };

  return (
    <div className="bg-black/80 border border-fuchsia-500/50 rounded-xl p-6 backdrop-blur-md shadow-[0_0_20px_rgba(217,70,239,0.3)] w-full max-w-md mx-auto flex flex-col gap-4">
      <audio 
        ref={audioRef} 
        src={currentTrack.url} 
        onEnded={handleEnded}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />
      
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 shrink-0 rounded-full bg-fuchsia-900/50 border border-fuchsia-500 flex items-center justify-center shadow-[0_0_10px_rgba(217,70,239,0.5)]">
          <Music className="text-fuchsia-400" size={24} />
        </div>
        <div className="flex-1 overflow-hidden">
          <h3 className="text-fuchsia-300 font-bold truncate text-lg neon-text-magenta">{currentTrack.title}</h3>
          <p className="text-fuchsia-500/80 text-sm truncate">{currentTrack.artist}</p>
        </div>
      </div>

      <div className="flex items-center justify-center gap-6 mt-2">
        <button onClick={prevTrack} className="text-fuchsia-400 hover:text-fuchsia-200 transition-colors hover:shadow-[0_0_10px_rgba(217,70,239,0.8)] rounded-full p-2">
          <SkipBack size={24} />
        </button>
        <button 
          onClick={togglePlay} 
          className="w-14 h-14 shrink-0 flex items-center justify-center bg-fuchsia-600 hover:bg-fuchsia-500 text-white rounded-full transition-all shadow-[0_0_15px_rgba(217,70,239,0.6)] hover:shadow-[0_0_25px_rgba(217,70,239,0.9)]"
        >
          {isPlaying ? <Pause size={28} /> : <Play size={28} className="ml-1" />}
        </button>
        <button onClick={nextTrack} className="text-fuchsia-400 hover:text-fuchsia-200 transition-colors hover:shadow-[0_0_10px_rgba(217,70,239,0.8)] rounded-full p-2">
          <SkipForward size={24} />
        </button>
      </div>

      <div className="flex items-center gap-3 mt-2">
        <button onClick={() => setIsMuted(!isMuted)} className="text-fuchsia-400 hover:text-fuchsia-200 shrink-0">
          {isMuted || volume === 0 ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </button>
        <input 
          type="range" 
          min="0" 
          max="1" 
          step="0.01" 
          value={isMuted ? 0 : volume}
          onChange={(e) => {
            setVolume(parseFloat(e.target.value));
            if (isMuted) setIsMuted(false);
          }}
          className="flex-1 h-1 bg-fuchsia-950 rounded-lg appearance-none cursor-pointer accent-fuchsia-500"
        />
      </div>
    </div>
  );
}
