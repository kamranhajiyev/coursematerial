import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, SkipBack, SkipForward } from "lucide-react";
import { useState, useRef } from "react";

interface VideoPlayerProps {
  title: string;
  videoUrl: string;
  transcript?: string;
  onBack: () => void;
}

export const VideoPlayer = ({ title, videoUrl, transcript, onBack }: VideoPlayerProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const skipBackward = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = Math.max(0, videoRef.current.currentTime - 1);
    }
  };

  const skipForward = () => {
    if (videoRef.current) {
      const duration = videoRef.current.duration;
      const newTime = videoRef.current.currentTime + 1;

      // Handle case where duration might be NaN (video not loaded yet)
      if (!isNaN(duration)) {
        videoRef.current.currentTime = Math.min(duration, newTime);
      } else {
        videoRef.current.currentTime = newTime;
      }
    }
  };

  // Prevent right-click and download
  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          onClick={onBack}
          className="h-10 w-10 hover:bg-accent/10 transition-colors"
        >
          <ArrowLeft className="h-6 w-6" />
        </Button>
        <h2 className="text-2xl font-bold text-foreground">{title}</h2>
      </div>

      <Card className="overflow-hidden border border-border/50 bg-gradient-to-br from-card via-card to-card/80 shadow-2xl backdrop-blur-sm">
        <div
          className="aspect-video bg-gradient-to-br from-black to-gray-900 relative rounded-t-xl overflow-hidden"
          onContextMenu={handleContextMenu}
        >
          <video
            ref={videoRef}
            src={videoUrl}
            controlsList="nodownload"
            disablePictureInPicture
            className="w-full h-full object-contain"
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            controls
          >
            Your browser does not support the video tag.
          </video>

          {/* Overlay to prevent right-click on video */}
          <div
            className="absolute inset-0 pointer-events-none"
            onContextMenu={handleContextMenu}
          />
        </div>

        {/* Custom Skip Controls */}
        <div className="flex items-center justify-center gap-3 py-4 border-b border-border/30">
          <Button
            variant="default"
            size="sm"
            onClick={skipBackward}
            className="rounded-full px-4 py-2 bg-primary hover:bg-primary/90 transition-all duration-200 flex items-center gap-2"
          >
            <SkipBack className="h-4 w-4" />
            <span className="text-xs font-medium">1s</span>
          </Button>
          <Button
            variant="default"
            size="sm"
            onClick={skipForward}
            className="rounded-full px-4 py-2 bg-primary hover:bg-primary/90 transition-all duration-200 flex items-center gap-2"
          >
            <span className="text-xs font-medium">1s</span>
            <SkipForward className="h-4 w-4" />
          </Button>
        </div>

        <div className="p-8 space-y-6 bg-gradient-to-b from-card/50 to-card">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div className="flex-1 min-w-[200px]">
              <h3 className="text-xl font-bold text-foreground mb-2 flex items-center gap-2">
                <div className="w-1 h-6 bg-primary rounded-full" />
                Now Playing
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Use the video controls to play, pause, adjust volume, and enter fullscreen mode for the best viewing experience.
              </p>
            </div>
            {transcript && (
              <Button
                variant="outline"
                onClick={() => setShowTranscript(!showTranscript)}
                className="px-6 py-2 rounded-full border-2 hover:bg-accent/10 hover:border-primary/50 transition-all duration-200 shadow-sm"
              >
                {showTranscript ? "Hide" : "Show"} Transcript
              </Button>
            )}
          </div>

          {showTranscript && transcript && (
            <div className="mt-6 p-6 bg-gradient-to-br from-muted/30 to-muted/50 rounded-2xl border border-border/50 shadow-inner backdrop-blur-sm">
              <h4 className="text-base font-bold text-foreground mb-4 flex items-center gap-2">
                <div className="w-1 h-5 bg-accent rounded-full" />
                Transcript
              </h4>
              <div className="max-h-96 overflow-y-auto pr-2 custom-scrollbar">
                <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-wrap">
                  {transcript}
                </p>
              </div>
            </div>
          )}
        </div>
      </Card>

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
    </div>
  );
};
