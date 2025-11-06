import { Button } from "@/components/ui/button";
import { Waves, LogOut } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { Badge } from "@/components/ui/badge";

interface HeaderProps {
  role: string;
  credits?: number;
  onLogout: () => void;
}

const roleNames: Record<string, string> = {
  public: "Public Citizen",
  collector: "Collector",
  recycler: "Recycler",
  buyer: "Buyer",
  admin: "Admin",
};

export default function Header({ role, credits, onLogout }: HeaderProps) {
  return (
    <header className="border-b border-border bg-background sticky top-0 z-50">
      <div className="flex items-center justify-between p-4 max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <Waves className="w-8 h-8 text-primary" />
          <div>
            <h1 className="text-xl font-bold">OceanReborn</h1>
            <p className="text-xs text-muted-foreground">{roleNames[role]}</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {credits !== undefined && (
            <Badge variant="secondary" className="text-sm px-4 py-2">
              {credits} Credits
            </Badge>
          )}
          <ThemeToggle />
          <Button
            variant="outline"
            size="sm"
            onClick={onLogout}
            data-testid="button-logout"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Switch Role
          </Button>
        </div>
      </div>
    </header>
  );
}
