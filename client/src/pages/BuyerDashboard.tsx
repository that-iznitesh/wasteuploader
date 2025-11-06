import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import ProductCard from "@/components/ProductCard";
import StatsCard from "@/components/StatsCard";
import { mockProducts } from "@/lib/mockData";
import { ShoppingCart, Package, Leaf, TrendingUp } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import AnimatedCounter from "@/components/AnimatedCounter";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function BuyerDashboard() {
  const { toast } = useToast();

  const orders = [
    { id: "ORD001", product: "Recycled Water Bottle", quantity: 2, total: 50, date: "2025-11-05" },
    { id: "ORD002", product: "Eco Tote Bag", quantity: 1, total: 35, date: "2025-11-03" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="p-6 max-w-7xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Buyer Dashboard</h1>
          <p className="text-muted-foreground">Purchase sustainable products made from recycled ocean waste</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard title="Total Orders" value={12} icon={ShoppingCart} />
          <StatsCard title="Items Purchased" value={34} icon={Package} />
          <StatsCard title="CO₂ Offset" value={85} icon={Leaf} suffix=" kg" />
          <StatsCard title="Impact Score" value={92} icon={TrendingUp} suffix="/100" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card className="p-6">
              <div className="flex gap-4 mb-6">
                <Select defaultValue="all">
                  <SelectTrigger className="w-40" data-testid="select-filter-type">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Products</SelectItem>
                    <SelectItem value="bottles">Bottles</SelectItem>
                    <SelectItem value="bags">Bags</SelectItem>
                  </SelectContent>
                </Select>
                <Select defaultValue="high">
                  <SelectTrigger className="w-40" data-testid="select-filter-impact">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="high">High Impact</SelectItem>
                    <SelectItem value="medium">Medium Impact</SelectItem>
                    <SelectItem value="low">Low Impact</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {mockProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    name={product.name}
                    price={product.price}
                    impact={product.impact}
                    material={product.material}
                    image={product.image}
                    onBuy={() => {
                      toast({
                        title: "Added to Cart!",
                        description: `${product.name} added to your cart`,
                      });
                    }}
                  />
                ))}
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">My Orders</h3>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Order ID</TableHead>
                    <TableHead>Product</TableHead>
                    <TableHead>Quantity</TableHead>
                    <TableHead>Total</TableHead>
                    <TableHead>Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {orders.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell className="font-medium">{order.id}</TableCell>
                      <TableCell>{order.product}</TableCell>
                      <TableCell>{order.quantity}</TableCell>
                      <TableCell className="font-semibold">${order.total}</TableCell>
                      <TableCell className="text-muted-foreground">
                        {new Date(order.date).toLocaleDateString()}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="p-6">
              <h3 className="font-semibold mb-4">Impact Meter</h3>
              <div className="text-center mb-6">
                <div className="inline-flex items-center justify-center w-32 h-32 rounded-full bg-primary/10 mb-4 relative">
                  <div className="absolute inset-0 rounded-full border-8 border-primary" style={{ clipPath: "polygon(0 0, 100% 0, 100% 8%, 0 8%)" }} />
                  <div className="text-3xl font-bold text-primary">
                    <AnimatedCounter value={92} suffix="/100" />
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">Excellent Impact Score!</p>
              </div>

              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Sustainability</span>
                    <span className="font-semibold">95%</span>
                  </div>
                  <Progress value={95} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Eco Purchases</span>
                    <span className="font-semibold">88%</span>
                  </div>
                  <Progress value={88} className="h-2" />
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
