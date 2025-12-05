import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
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

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          onClick={onBack}
          className="h-10 w-10"
        >
          <ArrowLeft className="h-6 w-6" />
        </Button>
        <h2 className="text-2xl font-bold text-foreground">{title}</h2>
      </div>

      <Card className="overflow-hidden border-2 border-border bg-gradient-to-br from-card to-card/50 shadow-lg">
        <div className="aspect-video bg-black relative">
          <video
            ref={videoRef}
            src={videoUrl}
            controls
            className="w-full h-full"
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
          >
            Your browser does not support the video tag.
          </video>
        </div>

        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-1">
                Now Playing
              </h3>
              <p className="text-sm text-muted-foreground">
                Use the video controls to play, pause, adjust volume, and go fullscreen
              </p>
            </div>
            {transcript && (
              <Button
                variant="outline"
                onClick={() => setShowTranscript(!showTranscript)}
              >
                {showTranscript ? "Hide" : "Show"} Transcript
              </Button>
            )}
          </div>

          {showTranscript && transcript && (
            <div className="mt-4 p-4 bg-muted/50 rounded-lg border border-border">
              <h4 className="text-sm font-semibold text-foreground mb-2">Transcript</h4>
              <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-wrap">
                {transcript}
              </p>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};
