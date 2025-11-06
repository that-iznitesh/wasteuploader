import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import StatsCard from "@/components/StatsCard";
import AISuggestionBox from "@/components/AISuggestionBox";
import { Factory, Package, TrendingUp, Blocks } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const inventoryData = [
  { type: "Plastic Bottles", amount: 450, unit: "kg" },
  { type: "Fishing Nets", amount: 280, unit: "kg" },
  { type: "Glass", amount: 150, unit: "kg" },
  { type: "Metal", amount: 120, unit: "kg" },
];

const productionData = [
  { product: "Fabric", output: 120 },
  { product: "Bottles", output: 95 },
  { product: "Furniture", output: 45 },
  { product: "Accessories", output: 78 },
];

const blockchainLog = [
  { id: "TX001", action: "Waste Received", weight: "45 kg", timestamp: "2025-11-06 10:23" },
  { id: "TX002", action: "Processing Started", weight: "45 kg", timestamp: "2025-11-06 10:45" },
  { id: "TX003", action: "Product Created", weight: "40 kg", timestamp: "2025-11-06 12:15" },
];

export default function RecyclerDashboard() {
  return (
    <div className="min-h-screen bg-background">
      <div className="p-6 max-w-7xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Recycler Dashboard</h1>
          <p className="text-muted-foreground">Transform waste into sustainable products</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard title="Total Inventory" value={1000} icon={Package} suffix=" kg" />
          <StatsCard title="Products Made" value={245} icon={Factory} />
          <StatsCard title="Efficiency Rate" value={92} icon={TrendingUp} suffix="%" />
          <StatsCard title="Active Batches" value={8} icon={Blocks} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <AISuggestionBox suggestion="Plastic bottles detected → Can be converted to recycled fabric fiber for sustainable textiles and apparel manufacturing" />

            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Waste Inventory</h3>
                <Button data-testid="button-request-waste">Request Waste</Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {inventoryData.map((item) => (
                  <Card key={item.type} className="p-4 bg-muted/50">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-medium">{item.type}</p>
                        <p className="text-2xl font-bold text-primary">
                          {item.amount} <span className="text-sm">{item.unit}</span>
                        </p>
                      </div>
                      <Badge>Available</Badge>
                    </div>
                  </Card>
                ))}
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Production Tracker</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={productionData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="product" />
                  <YAxis />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "6px",
                    }}
                  />
                  <Bar dataKey="output" fill="hsl(var(--primary))" animationDuration={2000} />
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="p-6">
              <h3 className="font-semibold mb-4">Blockchain Log</h3>
              <div className="space-y-3 max-h-96 overflow-auto">
                {blockchainLog.map((log) => (
                  <div key={log.id} className="p-3 bg-muted rounded-md space-y-1">
                    <div className="flex justify-between items-start">
                      <Badge variant="secondary" className="text-xs">{log.id}</Badge>
                      <span className="text-xs text-muted-foreground">{log.timestamp}</span>
                    </div>
                    <p className="text-sm font-medium">{log.action}</p>
                    <p className="text-xs text-muted-foreground">{log.weight}</p>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold mb-4">Recycling Progress</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm">Processing</span>
                    <span className="text-sm font-semibold">68%</span>
                  </div>
                  <div className="h-3 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-primary" style={{ width: "68%" }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm">Quality Check</span>
                    <span className="text-sm font-semibold">92%</span>
                  </div>
                  <div className="h-3 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-primary" style={{ width: "92%" }} />
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
