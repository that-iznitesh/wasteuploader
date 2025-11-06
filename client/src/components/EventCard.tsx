import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Users } from "lucide-react";
import { useState } from "react";

interface EventCardProps {
  title: string;
  location: string;
  date: string;
  participants: number;
  image: string;
  joined?: boolean;
  onJoin?: () => void;
}

export default function EventCard({ title, location, date, participants, image, joined = false, onJoin }: EventCardProps) {
  const [isJoined, setIsJoined] = useState(joined);

  const handleJoin = () => {
    setIsJoined(true);
    onJoin?.();
  };

  return (
    <Card className="overflow-hidden group hover-elevate" data-testid={`event-card-${title.replace(/\s+/g, '-').toLowerCase()}`}>
      <div className="relative h-48 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
        {isJoined && (
          <Badge className="absolute top-4 right-4 bg-primary">
            Joined
          </Badge>
        )}
      </div>
      
      <div className="p-6 space-y-4">
        <h3 className="font-semibold text-lg">{title}</h3>
        
        <div className="space-y-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            <span>{new Date(date).toLocaleDateString()}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            <span>{location}</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4" />
            <span>{participants} participants</span>
          </div>
        </div>
        
        <Button
          className="w-full"
          variant={isJoined ? "secondary" : "default"}
          onClick={handleJoin}
          disabled={isJoined}
          data-testid="button-join-event"
        >
          {isJoined ? "Joined" : "Join Event"}
        </Button>
      </div>
    </Card>
  );
}
