import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Trophy, Medal, Award } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";

interface LeaderboardEntry {
  rank: number;
  name: string;
  avatar: string;
  credits: number;
  reports: number;
}

interface LeaderboardProps {
  entries: LeaderboardEntry[];
}

export default function Leaderboard({ entries }: LeaderboardProps) {
  const [filter, setFilter] = useState("all");

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Trophy className="w-5 h-5 text-yellow-500" />;
    if (rank === 2) return <Medal className="w-5 h-5 text-gray-400" />;
    if (rank === 3) return <Award className="w-5 h-5 text-amber-600" />;
    return null;
  };

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Top Ocean Protectors</h2>
        <Select value={filter} onValueChange={setFilter}>
          <SelectTrigger className="w-40" data-testid="select-leaderboard-filter">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Time</SelectItem>
            <SelectItem value="month">This Month</SelectItem>
            <SelectItem value="region">My Region</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-3">
        {entries.map((entry) => (
          <div
            key={entry.rank}
            className={`flex items-center gap-4 p-4 rounded-md hover-elevate ${
              entry.rank <= 3 ? "bg-accent/50" : "bg-muted/50"
            }`}
            data-testid={`leaderboard-entry-${entry.rank}`}
          >
            <div className="flex items-center justify-center w-8">
              {getRankIcon(entry.rank) || (
                <span className="text-lg font-bold text-muted-foreground">
                  {entry.rank}
                </span>
              )}
            </div>

            <Avatar>
              <AvatarFallback className="bg-primary text-primary-foreground">
                {entry.avatar}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1">
              <p className="font-semibold">{entry.name}</p>
              <p className="text-sm text-muted-foreground">{entry.reports} reports</p>
            </div>

            <Badge variant="secondary" className="text-lg font-bold px-4">
              {entry.credits.toLocaleString()}
            </Badge>
          </div>
        ))}
      </div>
    </Card>
  );
}
