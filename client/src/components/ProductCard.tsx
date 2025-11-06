import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Leaf } from "lucide-react";
import bottleImg from "@assets/generated_images/Recycled_water_bottle_2f59dcc1.png";
import bagImg from "@assets/generated_images/Recycled_tote_bag_74ba19b6.png";
import furnitureImg from "@assets/generated_images/Recycled_outdoor_furniture_a8b96d23.png";

const imageMap: Record<string, string> = {
  "recycled-bottle": bottleImg,
  "recycled-bag": bagImg,
  "recycled-furniture": furnitureImg,
};

interface ProductCardProps {
  name: string;
  price: number;
  impact: string;
  material: string;
  image: string;
  onBuy?: () => void;
}

export default function ProductCard({ name, price, impact, material, image, onBuy }: ProductCardProps) {
  const impactColors = {
    High: "bg-green-500",
    Medium: "bg-yellow-500",
    Low: "bg-orange-500",
  };

  return (
    <Card className="overflow-hidden group hover-elevate" data-testid={`product-card-${name.replace(/\s+/g, '-').toLowerCase()}`}>
      <div className="relative h-48 overflow-hidden bg-muted">
        <img
          src={imageMap[image] || bottleImg}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <Badge className={`absolute top-4 right-4 ${impactColors[impact as keyof typeof impactColors]} text-white`}>
          {impact} Impact
        </Badge>
      </div>

      <div className="p-4 space-y-3">
        <div>
          <h3 className="font-semibold text-lg mb-1">{name}</h3>
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <Leaf className="w-4 h-4" />
            <span>Made from {material}</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold">${price}</span>
          <Button onClick={onBuy} data-testid="button-buy-product">
            Buy Now
          </Button>
        </div>
      </div>
    </Card>
  );
}
