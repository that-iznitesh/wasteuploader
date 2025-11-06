import { useState } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import LandingPage from "@/pages/LandingPage";
import SignUpPage from "@/pages/SignUpPage";
import RoleSelector from "@/components/RoleSelector";
import Header from "@/components/Header";
import PublicDashboard from "@/pages/PublicDashboard";
import CollectorDashboard from "@/pages/CollectorDashboard";
import RecyclerDashboard from "@/pages/RecyclerDashboard";
import BuyerDashboard from "@/pages/BuyerDashboard";
import AdminDashboard from "@/pages/AdminDashboard";

type ViewState = "landing" | "signup" | "role-selector" | "dashboard";

function App() {
  const [view, setView] = useState<ViewState>("landing");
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

  const handleGetStarted = () => {
    setView("signup");
  };

  const handleSignUpComplete = (role: string) => {
    setSelectedRole(role);
    setView("dashboard");
  };

  const handleBackToLanding = () => {
    setView("landing");
    setSelectedRole(null);
  };

  const handleLogout = () => {
    setView("role-selector");
    setSelectedRole(null);
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        {view === "landing" && (
          <LandingPage onGetStarted={handleGetStarted} />
        )}

        {view === "signup" && (
          <SignUpPage
            onBack={handleBackToLanding}
            onSignUpComplete={handleSignUpComplete}
          />
        )}

        {view === "role-selector" && (
          <RoleSelector
            selectedRole={selectedRole || ""}
            onRoleChange={(role) => {
              setSelectedRole(role);
              setView("dashboard");
            }}
          />
        )}

        {view === "dashboard" && selectedRole && (
          <div className="min-h-screen bg-background">
            <Header
              role={selectedRole}
              credits={selectedRole === "public" ? credits : undefined}
              onLogout={handleLogout}
            />
            {renderDashboard()}
          </div>
        )}

        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
