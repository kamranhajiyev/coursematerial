import { useState, useRef, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, FileText, Gauge, Rewind, FastForward } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface AudioPlayerProps {
  title: string;
  audioSrc: string;
  transcript?: string;
  onNext?: () => void;
  onPrevious?: () => void;
}

export const AudioPlayer = ({ title, audioSrc, transcript, onNext, onPrevious }: AudioPlayerProps) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const audioRef = useRef<HTMLAudioElement>(null);

  const speedOptions = [0.5, 0.75, 1, 1.25, 1.5, 2];

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => setCurrentTime(audio.currentTime);
    const handleLoadedMetadata = () => setDuration(audio.duration);
    const handleEnded = () => setIsPlaying(false);

    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("loadedmetadata", handleLoadedMetadata);
    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
      audio.removeEventListener("ended", handleEnded);
    };
  }, []);

  // Autoplay when audio source changes
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch((e) => {
          console.log("Autoplay prevented", e);
          setIsPlaying(false);
        });
    }
  }, [audioSrc]);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleProgressChange = (value: number[]) => {
    if (audioRef.current) {
      audioRef.current.currentTime = value[0];
      setCurrentTime(value[0]);
    }
  };

  const handleVolumeChange = (value: number[]) => {
    const newVolume = value[0];
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
    if (newVolume === 0) {
      setIsMuted(true);
    } else {
      setIsMuted(false);
    }
  };

  const toggleMute = () => {
    if (audioRef.current) {
      if (isMuted) {
        audioRef.current.volume = volume;
        setIsMuted(false);
      } else {
        audioRef.current.volume = 0;
        setIsMuted(true);
      }
    }
  };

  const handleSpeedChange = (speed: number) => {
    setPlaybackSpeed(speed);
    if (audioRef.current) {
      audioRef.current.playbackRate = speed;
    }
  };

  const skipBackward = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = Math.max(0, audioRef.current.currentTime - 1);
    }
  };

  const skipForward = () => {
    if (audioRef.current) {
      const duration = audioRef.current.duration;
      const newTime = audioRef.current.currentTime + 1;
      if (!isNaN(duration)) {
        audioRef.current.currentTime = Math.min(duration, newTime);
      } else {
        audioRef.current.currentTime = newTime;
      }
    }
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  return (
    <Card className="p-6 bg-gradient-to-br from-card via-card to-card/95 shadow-xl border-2">
      <audio ref={audioRef} src={audioSrc} />

      <div className="mb-6">
        <h3 className="text-xl font-bold text-foreground mb-1">{title}</h3>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="px-2 py-1 rounded-full bg-primary/10 text-primary font-medium">
            {formatTime(currentTime)} / {formatTime(duration)}
          </span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-6">
        <Slider
          value={[currentTime]}
          max={duration || 100}
          step={0.1}
          onValueChange={handleProgressChange}
          className="w-full"
        />
      </div>

      {/* Playback Controls */}
      <div className="flex items-center justify-center gap-6 mb-6">
        <Button
          variant="ghost"
          size="icon"
          onClick={onPrevious}
          disabled={!onPrevious}
          className="h-14 w-14 hover:bg-secondary hover:scale-110 transition-all disabled:opacity-30"
        >
          <SkipBack className="h-7 w-7" />
        </Button>

        <Button
          size="icon"
          onClick={togglePlay}
          className="h-20 w-20 rounded-full bg-gradient-to-br from-primary via-primary to-primary/90 hover:scale-110 transition-all shadow-lg hover:shadow-primary/50"
        >
          {isPlaying ? (
            <Pause className="h-9 w-9" />
          ) : (
            <Play className="h-9 w-9 ml-1" />
          )}
        </Button>

        <Button
          variant="ghost"
          size="icon"
          onClick={onNext}
          disabled={!onNext}
          className="h-14 w-14 hover:bg-secondary hover:scale-110 transition-all disabled:opacity-30"
        >
          <SkipForward className="h-7 w-7" />
        </Button>
      </div>

      {/* Controls Row */}
      <div className="flex items-center gap-3 mb-4">
        {/* Speed Control */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              size="sm"
              className="h-10 px-3 gap-2 hover:bg-secondary"
            >
              <Gauge className="h-4 w-4" />
              <span className="text-sm font-medium">{playbackSpeed}x</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            {speedOptions.map((speed) => (
              <DropdownMenuItem
                key={speed}
                onClick={() => handleSpeedChange(speed)}
                className={playbackSpeed === speed ? "bg-secondary" : ""}
              >
                <span className="font-medium">{speed}x</span>
                {speed === 1 && <span className="ml-2 text-xs text-muted-foreground">(Normal)</span>}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Skip Controls */}
        <Button
          variant="outline"
          size="sm"
          onClick={skipBackward}
          className="h-10 px-3 gap-2 hover:bg-secondary"
        >
          <Rewind className="h-4 w-4" />
          <span className="text-xs">1s</span>
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={skipForward}
          className="h-10 px-3 gap-2 hover:bg-secondary"
        >
          <span className="text-xs">1s</span>
          <FastForward className="h-4 w-4" />
        </Button>

        {/* Volume Control */}
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleMute}
          className="h-10 w-10 hover:bg-secondary"
        >
          {isMuted ? (
            <VolumeX className="h-5 w-5" />
          ) : (
            <Volume2 className="h-5 w-5" />
          )}
        </Button>
        <Slider
          value={[isMuted ? 0 : volume]}
          max={1}
          step={0.01}
          onValueChange={handleVolumeChange}
          className="flex-1"
        />
      </div>

      {/* Transcript */}
      {transcript && (
        <Collapsible open={showTranscript} onOpenChange={setShowTranscript} className="mt-4">
          <CollapsibleTrigger asChild>
            <Button
              variant="outline"
              className="w-full flex items-center justify-center gap-2"
            >
              <FileText className="h-4 w-4" />
              {showTranscript ? "Hide Transcript" : "Show Transcript"}
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="mt-3">
            <div className="rounded-xl bg-card border border-border overflow-hidden shadow-sm">
              <div className="flex items-center gap-2 p-4 border-b border-border">
                <div className="w-1 h-6 bg-primary rounded-full" />
                <h4 className="text-base font-bold text-foreground">Transcript</h4>
              </div>
              <div className="p-4 max-h-96 overflow-y-auto custom-scrollbar">
                <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-wrap">{transcript}</p>
              </div>
            </div>
          </CollapsibleContent>
        </Collapsible>
      )}

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: hsl(var(--muted-foreground) / 0.3);
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: hsl(var(--muted-foreground) / 0.5);
        }
      `}</style>
    </Card>
  );
};
