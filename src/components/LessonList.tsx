import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Music } from "lucide-react";
import { Lesson } from "@/data/lessons";

interface LessonListProps {
  level: string;
  lessons: Lesson[];
  onSelectLesson: (lesson: Lesson) => void;
  onBack: () => void;
}

export const LessonList = ({ level, lessons, onSelectLesson, onBack }: LessonListProps) => {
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
        <h2 className="text-2xl font-bold text-foreground">{level} - Recordings</h2>
      </div>

      <div className="grid gap-3">
        {lessons.map((lesson) => (
          <Card
            key={lesson.id}
            onClick={() => onSelectLesson(lesson)}
            className="p-4 cursor-pointer transition-all duration-300 hover:shadow-md hover:scale-102 active:scale-98 bg-card border border-border"
          >
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Music className="h-6 w-6 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-foreground">{lesson.title}</h3>
                <p className="text-sm text-muted-foreground">Tap to play</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
