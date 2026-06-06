import { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize, Minimize, SkipBack, SkipForward } from 'lucide-react';

interface VideoPlayerControlsProps {
  isPlaying: boolean;
  onPlayPause: () => void;
  currentTime: number;
  duration: number;
  onSeek: (time: number) => void;
  volume: number;
  onVolumeChange: (volume: number) => void;
  onFullscreen: () => void;
  isFullscreen: boolean;
  onSkipBack?: () => void;
  onSkipForward?: () => void;
}

export function VideoPlayerControls({
  isPlaying,
  onPlayPause,
  currentTime,
  duration,
  onSeek,
  volume,
  onVolumeChange,
  onFullscreen,
  isFullscreen,
  onSkipBack,
  onSkipForward,
}: VideoPlayerControlsProps) {
  const [isMuted, setIsMuted] = useState(false);
  const [showVolumeSlider, setShowVolumeSlider] = useState(false);
  const volumeRef = useRef<HTMLDivElement>(null);

  const formatTime = (seconds: number) => {
    if (!seconds || isNaN(seconds)) return '0:00';
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);
    
    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    onSeek(percent * duration);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    onVolumeChange(newVolume);
    if (newVolume > 0) {
      setIsMuted(false);
    }
  };

  const toggleMute = () => {
    if (isMuted) {
      onVolumeChange(0.5);
      setIsMuted(false);
    } else {
      onVolumeChange(0);
      setIsMuted(true);
    }
  };

  return (
    <div className="bg-gradient-to-t from-black/80 to-transparent p-4 space-y-2">
      {/* Progress Bar */}
      <div
        onClick={handleProgressClick}
        className="w-full h-1 bg-white/20 rounded-full cursor-pointer hover:h-2 transition-all group"
      >
        <div
          className="h-full bg-primary rounded-full transition-all"
          style={{ width: `${(currentTime / duration) * 100}%` }}
        >
          <div className="float-right w-3 h-3 bg-white rounded-full -mt-1 opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between text-white">
        <div className="flex items-center gap-2">
          {/* Play/Pause */}
          <button
            onClick={onPlayPause}
            className="p-2 hover:bg-white/20 rounded-lg transition-colors"
            title={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? (
              <Pause className="w-5 h-5" />
            ) : (
              <Play className="w-5 h-5" />
            )}
          </button>

          {/* Skip Buttons */}
          {onSkipBack && (
            <button
              onClick={onSkipBack}
              className="p-2 hover:bg-white/20 rounded-lg transition-colors"
              title="Skip Back 10s"
            >
              <SkipBack className="w-5 h-5" />
            </button>
          )}

          {onSkipForward && (
            <button
              onClick={onSkipForward}
              className="p-2 hover:bg-white/20 rounded-lg transition-colors"
              title="Skip Forward 10s"
            >
              <SkipForward className="w-5 h-5" />
            </button>
          )}

          {/* Volume Control */}
          <div className="relative" ref={volumeRef}>
            <button
              onClick={toggleMute}
              className="p-2 hover:bg-white/20 rounded-lg transition-colors"
              onMouseEnter={() => setShowVolumeSlider(true)}
              onMouseLeave={() => setShowVolumeSlider(false)}
              title={isMuted ? 'Unmute' : 'Mute'}
            >
              {isMuted || volume === 0 ? (
                <VolumeX className="w-5 h-5" />
              ) : (
                <Volume2 className="w-5 h-5" />
              )}
            </button>

            {showVolumeSlider && (
              <div
                className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 bg-black/80 p-2 rounded-lg"
                onMouseEnter={() => setShowVolumeSlider(true)}
                onMouseLeave={() => setShowVolumeSlider(false)}
              >
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={isMuted ? 0 : volume}
                  onChange={handleVolumeChange}
                  className="w-20 h-1 accent-primary"
                  style={{ transform: 'rotate(270deg)', transformOrigin: 'left' }}
                />
              </div>
            )}
          </div>

          {/* Time Display */}
          <span className="text-sm ml-2 min-w-[100px]">
            {formatTime(currentTime)} / {formatTime(duration)}
          </span>
        </div>

        {/* Fullscreen */}
        <button
          onClick={onFullscreen}
          className="p-2 hover:bg-white/20 rounded-lg transition-colors"
          title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
        >
          {isFullscreen ? (
            <Minimize className="w-5 h-5" />
          ) : (
            <Maximize className="w-5 h-5" />
          )}
        </button>
      </div>
    </div>
  );
}
