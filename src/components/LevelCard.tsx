import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface LevelCardProps {
  level: string;
  description: string;
  icon: string;
  onClick: () => void;
  gradient: "primary" | "accent";
}

export const LevelCard = ({ level, description, icon, onClick, gradient }: LevelCardProps) => {
  return (
    <Card
      onClick={onClick}
      className={cn(
        "p-6 cursor-pointer transition-all duration-300 hover:scale-105 active:scale-95",
        "border-none shadow-lg hover:shadow-xl",
        gradient === "primary" && "bg-gradient-to-br from-primary to-primary/80",
        gradient === "accent" && "bg-gradient-to-br from-accent to-accent/80"
      )}
    >
      <div className="flex items-center gap-4">
        <div className="text-5xl flex items-center justify-center">
          {icon.startsWith('/') || icon.startsWith('http') ? (
            <img src={icon} alt={level} className="w-16 h-16 object-contain rounded-lg" />
          ) : (
            icon
          )}
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-bold text-primary-foreground mb-1">{level}</h3>
          <p className="text-sm text-primary-foreground/90">{description}</p>
        </div>
      </div>
    </Card>
  );
};
