import BadgeGrid from "../BadgeGrid";
import { mockBadges } from "@/lib/mockData";

export default function BadgeGridExample() {
  return (
    <div className="p-4 max-w-4xl mx-auto">
      <BadgeGrid badges={mockBadges} />
    </div>
  );
}
