import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Coins, ArrowDownToLine, Gift, DollarSign } from "lucide-react";
import AnimatedCounter from "./AnimatedCounter";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface Transaction {
  id: string;
  type: string;
  amount: number;
  description: string;
  date: string;
}

interface EcoWalletProps {
  credits: number;
  transactions: Transaction[];
  onRedeem?: () => void;
}

export default function EcoWallet({ credits, transactions, onRedeem }: EcoWalletProps) {
  const nextMilestone = 1000;
  const progress = (credits / nextMilestone) * 100;

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-32 h-32 rounded-full bg-primary/10 mb-4 relative">
            <div className="absolute inset-0 rounded-full border-8 border-primary" style={{ clipPath: `polygon(0 0, 100% 0, 100% ${100 - progress}%, 0 ${100 - progress}%)` }} />
            <div className="text-3xl font-bold text-primary z-10">
              <AnimatedCounter value={credits} />
            </div>
          </div>
          <h3 className="text-xl font-semibold mb-2">Green Credits</h3>
          <Progress value={progress} className="h-2 max-w-xs mx-auto" />
          <p className="text-sm text-muted-foreground mt-2">
            {nextMilestone - credits} credits to next milestone
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <Button variant="outline" className="flex-col h-auto py-4" data-testid="button-convert">
            <DollarSign className="w-5 h-5 mb-1" />
            <span className="text-xs">Convert</span>
          </Button>
          <Button
            variant="default"
            className="flex-col h-auto py-4"
            onClick={onRedeem}
            data-testid="button-redeem"
          >
            <Gift className="w-5 h-5 mb-1" />
            <span className="text-xs">Redeem</span>
          </Button>
          <Button variant="outline" className="flex-col h-auto py-4" data-testid="button-donate">
            <ArrowDownToLine className="w-5 h-5 mb-1" />
            <span className="text-xs">Donate</span>
          </Button>
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Transaction History</h3>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Type</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {transactions.map((tx) => (
              <TableRow key={tx.id}>
                <TableCell>
                  <Badge variant={tx.type === "Earned" ? "default" : "secondary"}>
                    {tx.type}
                  </Badge>
                </TableCell>
                <TableCell>{tx.description}</TableCell>
                <TableCell className={tx.amount > 0 ? "text-green-600" : "text-red-600"}>
                  {tx.amount > 0 ? "+" : ""}{tx.amount}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {new Date(tx.date).toLocaleDateString()}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
