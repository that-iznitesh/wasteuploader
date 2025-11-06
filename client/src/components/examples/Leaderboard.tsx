import Leaderboard from "../Leaderboard";
import { mockLeaderboard } from "@/lib/mockData";

export default function LeaderboardExample() {
  return (
    <div className="p-4 max-w-2xl mx-auto">
      <Leaderboard entries={mockLeaderboard} />
    </div>
  );
}
