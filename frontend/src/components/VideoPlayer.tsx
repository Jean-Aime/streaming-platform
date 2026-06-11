import { useEffect, useRef, useState } from "react";
import { Play, Pause, Volume2, VolumeX, Maximize, SkipBack, SkipForward, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

interface VideoPlayerProps {
  src: string;
  poster?: string;
  title?: string;
  /** Called with percent progress (0-100) when user pauses or every 30s */
  onProgress?: (progress: number) => void;
}

function fmt(secs: number) {
  if (!isFinite(secs)) return "0:00";
  const m = Math.floor(secs / 60);
  const s = Math.floor(secs % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function VideoPlayer({ src, poster, title, onProgress }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const progressTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [showControls, setShowControls] = useState(true);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const onTime = () => setCurrent(v.currentTime);
    const onMeta = () => setDuration(v.duration);
    const onPlay = () => {
      setPlaying(true);
      // Report progress every 30s while playing
      progressTimerRef.current = setInterval(() => {
        if (v.duration) {
          onProgress?.(Math.round((v.currentTime / v.duration) * 100));
        }
      }, 30000);
    };
    const onPause = () => {
      setPlaying(false);
      if (progressTimerRef.current) clearInterval(progressTimerRef.current);
      if (v.duration) onProgress?.(Math.round((v.currentTime / v.duration) * 100));
    };
    v.addEventListener("timeupdate", onTime);
    v.addEventListener("loadedmetadata", onMeta);
    v.addEventListener("play", onPlay);
    v.addEventListener("pause", onPause);
    return () => {
      v.removeEventListener("timeupdate", onTime);
      v.removeEventListener("loadedmetadata", onMeta);
      v.removeEventListener("play", onPlay);
      v.removeEventListener("pause", onPause);
      if (progressTimerRef.current) clearInterval(progressTimerRef.current);
    };
  }, [onProgress]);

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) v.play();
    else v.pause();
  };

  const seek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = videoRef.current;
    if (!v) return;
    const t = (Number(e.target.value) / 100) * duration;
    v.currentTime = t;
    setCurrent(t);
  };

  const skip = (delta: number) => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = Math.max(0, Math.min(duration, v.currentTime + delta));
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  const changeVolume = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = videoRef.current;
    if (!v) return;
    const val = Number(e.target.value) / 100;
    v.volume = val;
    setVolume(val);
    if (val > 0 && v.muted) {
      v.muted = false;
      setMuted(false);
    }
  };

  const fullscreen = () => {
    const el = wrapperRef.current;
    if (!el) return;
    if (document.fullscreenElement) document.exitFullscreen();
    else el.requestFullscreen();
  };

  const progress = duration ? (current / duration) * 100 : 0;

  return (
    <div
      ref={wrapperRef}
      onMouseMove={() => setShowControls(true)}
      onMouseLeave={() => playing && setShowControls(false)}
      className="group relative aspect-video w-full overflow-hidden rounded-2xl bg-black ring-1 ring-border"
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        className="h-full w-full"
        onClick={toggle}
        playsInline
      />

      {/* Center play overlay */}
      {!playing && (
        <button
          onClick={toggle}
          className="absolute inset-0 flex items-center justify-center bg-black/30 transition-opacity"
          aria-label="Play"
        >
          <span className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/90 text-primary-foreground shadow-2xl transition-transform hover:scale-110">
            <Play className="h-8 w-8 fill-current" />
          </span>
        </button>
      )}

      {/* Controls */}
      <div
        className={cn(
          "absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent px-4 pb-3 pt-12 transition-opacity duration-300",
          showControls || !playing ? "opacity-100" : "opacity-0"
        )}
      >
        {title && (
          <div className="mb-2 truncate text-sm font-semibold text-white">{title}</div>
        )}

        {/* Progress */}
        <div className="mb-2 flex items-center gap-2 text-[11px] font-mono text-white/90">
          <span>{fmt(current)}</span>
          <input
            type="range"
            min={0}
            max={100}
            step={0.1}
            value={progress}
            onChange={seek}
            className="reba-range flex-1"
            style={{ background: `linear-gradient(to right, var(--primary) 0%, var(--primary) ${progress}%, rgba(255,255,255,0.2) ${progress}%, rgba(255,255,255,0.2) 100%)` }}
          />
          <span>{fmt(duration)}</span>
        </div>

        {/* Buttons */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <ControlBtn onClick={() => skip(-10)} label="Rewind 10s"><SkipBack className="h-4 w-4" /></ControlBtn>
            <ControlBtn onClick={toggle} label={playing ? "Pause" : "Play"}>
              {playing ? <Pause className="h-5 w-5 fill-current" /> : <Play className="h-5 w-5 fill-current" />}
            </ControlBtn>
            <ControlBtn onClick={() => skip(10)} label="Forward 10s"><SkipForward className="h-4 w-4" /></ControlBtn>

            <div className="ml-2 flex items-center gap-2">
              <ControlBtn onClick={toggleMute} label={muted ? "Unmute" : "Mute"}>
                {muted || volume === 0 ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </ControlBtn>
              <input
                type="range"
                min={0}
                max={100}
                value={muted ? 0 : volume * 100}
                onChange={changeVolume}
                className="reba-range w-20"
                aria-label="Volume"
              />
            </div>
          </div>

          <div className="flex items-center gap-1">
            <ControlBtn label="Settings"><Settings className="h-4 w-4" /></ControlBtn>
            <ControlBtn onClick={fullscreen} label="Fullscreen"><Maximize className="h-4 w-4" /></ControlBtn>
          </div>
        </div>
      </div>
    </div>
  );
}

function ControlBtn({ children, onClick, label }: { children: React.ReactNode; onClick?: () => void; label: string }) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      title={label}
      className="flex h-9 w-9 items-center justify-center rounded-lg text-white/90 transition-colors hover:bg-white/10 hover:text-white"
    >
      {children}
    </button>
  );
}
