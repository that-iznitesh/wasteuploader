import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Lock } from "lucide-react";

interface BadgeItem {
  id: string;
  name: string;
  icon: string;
  unlocked: boolean;
}

interface BadgeGridProps {
  badges: BadgeItem[];
}

export default function BadgeGrid({ badges }: BadgeGridProps) {
  return (
    <Card className="p-6">
      <h2 className="text-2xl font-bold mb-6">Achievements</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {badges.map((badge) => (
          <div
            key={badge.id}
            className={`relative p-6 rounded-md text-center transition-all ${
              badge.unlocked
                ? "bg-primary/10 border-2 border-primary hover-elevate"
                : "bg-muted/50 opacity-60"
            }`}
            data-testid={`badge-${badge.id}`}
          >
            {!badge.unlocked && (
              <div className="absolute top-2 right-2">
                <Lock className="w-4 h-4 text-muted-foreground" />
              </div>
            )}
            <div className="text-4xl mb-3 filter grayscale-0">
              {badge.icon}
            </div>
            <p className="font-semibold text-sm">{badge.name}</p>
            {badge.unlocked && (
              <Badge variant="secondary" className="mt-2">
                Unlocked
              </Badge>
            )}
          </div>
        ))}
      </div>
    </Card>
  );
}
