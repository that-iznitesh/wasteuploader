import { useState } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import RoleSelector from "@/components/RoleSelector";
import Header from "@/components/Header";
import PublicDashboard from "@/pages/PublicDashboard";
import CollectorDashboard from "@/pages/CollectorDashboard";
import RecyclerDashboard from "@/pages/RecyclerDashboard";
import BuyerDashboard from "@/pages/BuyerDashboard";
import AdminDashboard from "@/pages/AdminDashboard";

function App() {
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [credits] = useState(850);

  const renderDashboard = () => {
    switch (selectedRole) {
      case "public":
        return <PublicDashboard />;
      case "collector":
        return <CollectorDashboard />;
      case "recycler":
        return <RecyclerDashboard />;
      case "buyer":
        return <BuyerDashboard />;
      case "admin":
        return <AdminDashboard />;
      default:
        return null;
    }
  };

  if (!selectedRole) {
    return (
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <RoleSelector selectedRole="" onRoleChange={setSelectedRole} />
          <Toaster />
        </TooltipProvider>
      </QueryClientProvider>
    );
  }

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen bg-background">
          <Header
            role={selectedRole}
            credits={selectedRole === "public" ? credits : undefined}
            onLogout={() => setSelectedRole(null)}
          />
          {renderDashboard()}
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
