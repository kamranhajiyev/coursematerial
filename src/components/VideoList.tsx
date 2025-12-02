import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Download, Video, Play } from "lucide-react";
import { VideoItem } from "@/data/lessons";
import { useState } from "react";
import { VideoPlayer } from "./VideoPlayer";

interface VideoListProps {
  level: string;
  videos: VideoItem[];
  onBack: () => void;
}

export const VideoList = ({ level, videos, onBack }: VideoListProps) => {
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);

  if (selectedVideo && selectedVideo.videoUrl) {
    return (
      <VideoPlayer
        title={selectedVideo.title}
        videoUrl={selectedVideo.videoUrl}
        transcript={selectedVideo.transcript}
        onBack={() => setSelectedVideo(null)}
      />
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 mb-6">
        <Button
          variant="ghost"
          size="icon"
          onClick={onBack}
          className="h-10 w-10"
        >
          <ArrowLeft className="h-6 w-6" />
        </Button>
        <h2 className="text-2xl font-bold text-foreground">{level} - Video Materials</h2>
      </div>

      <div className="grid gap-3">
        {videos.map((video) => (
          <Card
            key={video.id}
            className="p-4 bg-card border border-border hover:border-primary/50 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center">
                <Video className="h-6 w-6 text-accent" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-foreground">{video.title}</h3>
                <p className="text-sm text-muted-foreground">{video.size}</p>
              </div>
              <div className="flex gap-2">
                {video.videoUrl && (
                  <Button
                    size="icon"
                    variant="default"
                    onClick={() => setSelectedVideo(video)}
                    className="h-10 w-10"
                  >
                    <Play className="h-5 w-5" />
                  </Button>
                )}
                <Button
                  size="icon"
                  variant="outline"
                  asChild
                  className="h-10 w-10"
                >
                  <a href={video.downloadUrl} download>
                    <Download className="h-5 w-5" />
                  </a>
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
