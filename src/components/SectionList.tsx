import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Section } from "@/data/lessons";

interface SectionListProps {
  level: string;
  sections: Section[];
  onSelectSection: (section: Section) => void;
  onBack: () => void;
}

export const SectionList = ({ level, sections, onSelectSection, onBack }: SectionListProps) => {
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
        <h2 className="text-2xl font-bold text-foreground">{level} Sections</h2>
      </div>

      <div className="grid gap-4">
        {sections.map((section) => (
          <Card
            key={section.id}
            onClick={() => onSelectSection(section)}
            className="p-6 cursor-pointer transition-all duration-300 hover:shadow-md hover:scale-102 active:scale-98 bg-card border border-border"
          >
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center text-3xl">
                {section.icon}
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-foreground">{section.name}</h3>
                <p className="text-sm text-muted-foreground">
                  {section.type === "music" && "Audio lessons with player"}
                  {section.type === "recordings" && "Audio recordings organized by units"}
                  {section.type === "video" && "Download video materials"}
                  {section.type === "books" && "Download PDF books"}
                </p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
