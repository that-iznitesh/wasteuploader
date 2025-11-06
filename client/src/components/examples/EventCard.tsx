import EventCard from "../EventCard";
import { useToast } from "@/hooks/use-toast";

export default function EventCardExample() {
  const { toast } = useToast();
  
  return (
    <div className="p-4 max-w-sm mx-auto">
      <EventCard
        title="Beach Cleanup Drive"
        location="Santa Monica Beach"
        date="2025-11-15"
        participants={45}
        image="https://images.unsplash.com/photo-1618477388954-7852f32655ec?w=600"
        onJoin={() => {
          console.log("Joined event");
          toast({
            title: "Event Joined!",
            description: "You've successfully joined the cleanup drive",
          });
        }}
      />
    </div>
  );
}
