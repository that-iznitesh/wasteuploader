import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import AnimatedCounter from "./AnimatedCounter";
import { Waves, Calendar, Leaf } from "lucide-react";

const monthlyData = [
  { month: "Jun", waste: 45 },
  { month: "Jul", waste: 52 },
  { month: "Aug", waste: 48 },
  { month: "Sep", waste: 68 },
  { month: "Oct", waste: 75 },
  { month: "Nov", waste: 82 },
];

export default function ImpactDashboard() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-muted-foreground">Waste Collected</h3>
            <Waves className="w-5 h-5 text-primary" />
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold">
              <AnimatedCounter value={370} suffix=" kg" />
            </div>
            <Progress value={74} className="h-2" />
            <p className="text-xs text-muted-foreground">74% of yearly goal</p>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-muted-foreground">Events Joined</h3>
            <Calendar className="w-5 h-5 text-primary" />
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold">
              <AnimatedCounter value={12} />
            </div>
            <Progress value={48} className="h-2" />
            <p className="text-xs text-muted-foreground">48% participation rate</p>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-muted-foreground">CO₂ Saved</h3>
            <Leaf className="w-5 h-5 text-primary" />
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold">
              <AnimatedCounter value={145} suffix=" kg" />
            </div>
            <Progress value={62} className="h-2" />
            <p className="text-xs text-muted-foreground">Equivalent to 32 trees</p>
          </div>
        </Card>
      </div>

      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Monthly Contribution Trend</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
            <XAxis dataKey="month" className="text-muted-foreground" />
            <YAxis className="text-muted-foreground" />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "6px",
              }}
            />
            <Line
              type="monotone"
              dataKey="waste"
              stroke="hsl(var(--primary))"
              strokeWidth={2}
              dot={{ fill: "hsl(var(--primary))", r: 4 }}
              animationDuration={2000}
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
}
