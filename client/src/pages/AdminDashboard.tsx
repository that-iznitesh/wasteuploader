import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import StatsCard from "@/components/StatsCard";
import MockMap from "@/components/MockMap";
import { Trash2, CheckCircle, Recycle, Users, AlertTriangle } from "lucide-react";
import { BarChart, Bar, PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useState } from "react";

const rewardData = [
  { reporter: "Sarah O.", reports: 145, credits: 2580 },
  { reporter: "Mike W.", reports: 132, credits: 2340 },
  { reporter: "Elena M.", reports: 118, credits: 2100 },
];

const walletData = [
  { name: "Earned", value: 12500, color: "hsl(var(--chart-1))" },
  { name: "Redeemed", value: 4200, color: "hsl(var(--chart-2))" },
  { name: "Donated", value: 1800, color: "hsl(var(--chart-3))" },
];

const forecastData = [
  { date: "Nov 7", predicted: 45, actual: 42 },
  { date: "Nov 8", predicted: 52, actual: null },
  { date: "Nov 9", predicted: 58, actual: null },
  { date: "Nov 10", predicted: 48, actual: null },
];

export default function AdminDashboard() {
  const [verificationQueue] = useState([
    { id: "1", reporter: "John Doe", type: "Plastic", location: "Marina Bay", status: "pending" },
    { id: "2", reporter: "Jane Smith", type: "Fishing Nets", location: "Harbor", status: "pending" },
  ]);

  const pins = [
    { id: "1", lat: 0, lng: 0, type: "High Risk Zone", status: "Warning" },
    { id: "2", lat: 0, lng: 0, type: "Monitored Area", status: "Active" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="p-6 max-w-7xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <p className="text-muted-foreground">Platform management and analytics</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <StatsCard title="Total Waste" value={1245} icon={Trash2} suffix=" kg" />
          <StatsCard title="Collected" value={890} icon={CheckCircle} suffix=" kg" />
          <StatsCard title="Recycled" value={675} icon={Recycle} suffix=" kg" />
          <StatsCard title="Users" value={3450} icon={Users} />
          <StatsCard title="CO₂ Offset" value={285} icon={AlertTriangle} suffix=" kg" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Waste Verification Queue</h3>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Reporter</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {verificationQueue.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>{item.reporter}</TableCell>
                    <TableCell>{item.type}</TableCell>
                    <TableCell>{item.location}</TableCell>
                    <TableCell className="space-x-2">
                      <Button size="sm" variant="default" data-testid={`button-approve-${item.id}`}>
                        Approve
                      </Button>
                      <Button size="sm" variant="destructive" data-testid={`button-reject-${item.id}`}>
                        Reject
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">User Management</h3>
            <div className="space-y-3">
              {["Alice Johnson", "Bob Wilson", "Carol Davis"].map((user, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-muted rounded-md">
                  <div>
                    <p className="font-medium">{user}</p>
                    <p className="text-sm text-muted-foreground">Public User</p>
                  </div>
                  <div className="space-x-2">
                    <Button size="sm" variant="outline" data-testid={`button-promote-${i}`}>
                      Promote
                    </Button>
                    <Button size="sm" variant="destructive" data-testid={`button-ban-${i}`}>
                      Ban
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Early Warning Map</h3>
            <MockMap pins={pins} height="300px" showLegend={false} />
            <div className="mt-4 p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-md">
              <div className="flex items-center gap-2 text-yellow-700 dark:text-yellow-500">
                <AlertTriangle className="w-5 h-5" />
                <p className="text-sm font-medium">Warning: High accumulation predicted near Bay of Bengal (next week)</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Forecast Chart</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={forecastData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "6px",
                  }}
                />
                <Legend />
                <Line type="monotone" dataKey="predicted" stroke="hsl(var(--chart-1))" strokeWidth={2} strokeDasharray="5 5" />
                <Line type="monotone" dataKey="actual" stroke="hsl(var(--chart-2))" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Reward Analytics</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={rewardData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="reporter" />
                <YAxis />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "6px",
                  }}
                />
                <Bar dataKey="credits" fill="hsl(var(--primary))" />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">EcoWallet Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={walletData}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  dataKey="value"
                  label
                >
                  {walletData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </div>
      </div>
    </div>
  );
}
