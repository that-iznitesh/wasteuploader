import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import MockMap from "@/components/MockMap";
import StatsCard from "@/components/StatsCard";
import { Truck, Package, MapPin, TrendingUp } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";
import { useState } from "react";

const wasteData = [
  { name: "Plastic", value: 450, color: "hsl(var(--chart-1))" },
  { name: "Fishing Nets", value: 280, color: "hsl(var(--chart-2))" },
  { name: "Glass", value: 150, color: "hsl(var(--chart-3))" },
  { name: "Metal", value: 120, color: "hsl(var(--chart-4))" },
];

const performanceData = [
  { day: "Mon", collected: 45 },
  { day: "Tue", collected: 52 },
  { day: "Wed", collected: 48 },
  { day: "Thu", collected: 61 },
  { day: "Fri", collected: 55 },
  { day: "Sat", collected: 70 },
];

export default function CollectorDashboard() {
  const [showCollected, setShowCollected] = useState(false);

  const pins = [
    { id: "1", lat: 0, lng: 0, type: "Plastic Waste", status: "Pending" },
    { id: "2", lat: 0, lng: 0, type: "Fishing Nets", status: "High Priority" },
    { id: "3", lat: 0, lng: 0, type: "Glass", status: "Pending" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="p-6 max-w-7xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Collector Dashboard</h1>
          <p className="text-muted-foreground">Manage waste collection and optimize routes</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard title="Today's Collections" value={12} icon={Truck} />
          <StatsCard title="Pending Pickups" value={8} icon={Package} />
          <StatsCard title="Active Routes" value={3} icon={MapPin} />
          <StatsCard title="Efficiency" value={94} icon={TrendingUp} suffix="%" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card className="p-4 mb-4">
              <div className="flex gap-4">
                <Select defaultValue="all">
                  <SelectTrigger className="w-40" data-testid="select-type">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="plastic">Plastic</SelectItem>
                    <SelectItem value="nets">Fishing Nets</SelectItem>
                  </SelectContent>
                </Select>
                <Select defaultValue="all">
                  <SelectTrigger className="w-40" data-testid="select-urgency">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Urgency</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </Card>
            <MockMap pins={pins} height="500px" />
          </div>

          <div className="space-y-6">
            <Card className="p-6">
              <h3 className="font-semibold mb-4">Waste Summary</h3>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={wasteData}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    dataKey="value"
                    label
                  >
                    {wasteData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <Label htmlFor="show-collected">Show Collected</Label>
                <Switch
                  id="show-collected"
                  checked={showCollected}
                  onCheckedChange={setShowCollected}
                  data-testid="switch-show-collected"
                />
              </div>
              <div className="space-y-2">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-muted rounded-md">
                    <span className="text-sm">Pickup #{i}</span>
                    <Badge variant={showCollected ? "default" : "secondary"}>
                      {showCollected ? "Collected" : "Pending"}
                    </Badge>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>

        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Performance Overview</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "6px",
                }}
              />
              <Line
                type="monotone"
                dataKey="collected"
                stroke="hsl(var(--primary))"
                strokeWidth={2}
                animationDuration={2000}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
}
