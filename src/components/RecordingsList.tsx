import { Button } from "@/components/ui/button";
import { ArrowLeft, Music, ChevronDown, ChevronUp } from "lucide-react";
import { Unit, Lesson } from "@/data/lessons";
import { Card } from "@/components/ui/card";
import { useState } from "react";

interface RecordingsListProps {
  level: string;
  sectionName: string;
  units: Unit[];
  onSelectLesson: (lesson: Lesson, unitId: number) => void;
  onBack: () => void;
}

export const RecordingsList = ({ level, sectionName, units, onSelectLesson, onBack }: RecordingsListProps) => {
  const [expandedUnit, setExpandedUnit] = useState<number | null>(null);

  const toggleUnit = (unitId: number) => {
    setExpandedUnit(expandedUnit === unitId ? null : unitId);
  };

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
        <div>
          <p className="text-sm text-muted-foreground">{level}</p>
          <h2 className="text-2xl font-bold text-foreground">{sectionName} - Recordings</h2>
        </div>
      </div>

      <div className="grid gap-3">
        {units.map((unit) => (
          <Card key={unit.id} className="overflow-hidden border border-border bg-card">
            <button
              onClick={() => toggleUnit(unit.id)}
              className="w-full p-4 flex items-center justify-between hover:bg-muted/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Music className="h-5 w-5 text-primary" />
                </div>
                <div className="text-left">
                  <h3 className="font-semibold text-foreground">{unit.title}</h3>
                  <p className="text-sm text-muted-foreground">{unit.recordings.length} recordings</p>
                </div>
              </div>
              {expandedUnit === unit.id ? (
                <ChevronUp className="h-5 w-5 text-muted-foreground" />
              ) : (
                <ChevronDown className="h-5 w-5 text-muted-foreground" />
              )}
            </button>
            
            {expandedUnit === unit.id && (
              <div className="border-t border-border bg-muted/20">
                {unit.recordings.map((recording) => (
                  <button
                    key={recording.id}
                    onClick={() => onSelectLesson(recording, unit.id)}
                    className="w-full p-3 pl-6 flex items-center gap-3 hover:bg-muted/50 transition-colors border-b border-border last:border-b-0"
                  >
                    <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                      <Music className="h-4 w-4 text-primary" />
                    </div>
                    <div className="flex-1 text-left">
                      <p className="text-sm font-medium text-foreground">{recording.title}</p>
                      <p className="text-xs text-muted-foreground">Tap to play</p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
};
