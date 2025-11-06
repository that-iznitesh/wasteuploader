import StatsCard from "../StatsCard";
import { Trash2 } from "lucide-react";

export default function StatsCardExample() {
  return (
    <div className="p-4 max-w-sm mx-auto">
      <StatsCard
        title="Total Waste Collected"
        value={1245}
        icon={Trash2}
        suffix=" kg"
        trend={{ value: 12, isPositive: true }}
      />
    </div>
  );
}
