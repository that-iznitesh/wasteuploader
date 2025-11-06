import ProductCard from "../ProductCard";
import { useToast } from "@/hooks/use-toast";

export default function ProductCardExample() {
  const { toast } = useToast();
  
  return (
    <div className="p-4 max-w-sm mx-auto">
      <ProductCard
        name="Recycled Water Bottle"
        price={25}
        impact="High"
        material="Ocean Plastic"
        image="recycled-bottle"
        onBuy={() => {
          console.log("Product purchased");
          toast({
            title: "Added to Cart!",
            description: "Recycled Water Bottle added to your cart",
          });
        }}
      />
    </div>
  );
}
