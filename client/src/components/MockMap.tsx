import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin } from "lucide-react";

interface MapPin {
  id: string;
  lat: number;
  lng: number;
  type: string;
  status?: string;
}

interface MockMapProps {
  pins: MapPin[];
  height?: string;
  showLegend?: boolean;
}

export default function MockMap({ pins, height = "400px", showLegend = true }: MockMapProps) {
  return (
    <Card className="overflow-hidden">
      <div
        className="relative bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-950 dark:to-blue-900"
        style={{ height }}
      >
        <div className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}
        />
        
        {pins.map((pin, index) => (
          <div
            key={pin.id}
            className="absolute transform -translate-x-1/2 -translate-y-full cursor-pointer group"
            style={{
              left: `${30 + (index * 15) % 60}%`,
              top: `${20 + (index * 20) % 60}%`,
            }}
            data-testid={`map-pin-${pin.id}`}
          >
            <div className="relative">
              <div className="absolute inset-0 animate-ping opacity-75">
                <MapPin className="w-8 h-8 text-primary" />
              </div>
              <MapPin className="w-8 h-8 text-primary relative z-10" />
              
              <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                <div className="bg-card border border-card-border rounded-md p-2 shadow-lg whitespace-nowrap">
                  <p className="text-sm font-semibold">{pin.type}</p>
                  {pin.status && (
                    <Badge variant="secondary" className="text-xs mt-1">
                      {pin.status}
                    </Badge>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {showLegend && (
        <div className="p-4 border-t border-border flex flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-primary animate-pulse" />
            <span className="text-sm text-muted-foreground">Active Waste Locations</span>
          </div>
        </div>
      )}
    </Card>
  );
}
