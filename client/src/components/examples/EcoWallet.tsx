import EcoWallet from "../EcoWallet";
import { mockTransactions } from "@/lib/mockData";
import { useToast } from "@/hooks/use-toast";

export default function EcoWalletExample() {
  const { toast } = useToast();
  
  return (
    <div className="p-4 max-w-4xl mx-auto">
      <EcoWallet
        credits={850}
        transactions={mockTransactions}
        onRedeem={() => {
          console.log("Redeem clicked");
          toast({
            title: "Redemption Available!",
            description: "Choose your reward from available options",
          });
        }}
      />
    </div>
  );
}
