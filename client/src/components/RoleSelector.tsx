import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Truck, Factory, ShoppingBag, Shield, Waves } from "lucide-react";

const roles = [
  { id: "public", name: "Public Citizen", icon: Users, description: "Report waste & join cleanups" },
  { id: "collector", name: "Collector", icon: Truck, description: "Manage waste collection routes" },
  { id: "recycler", name: "Recycler", icon: Factory, description: "Transform waste into products" },
  { id: "buyer", name: "Buyer", icon: ShoppingBag, description: "Purchase recycled products" },
  { id: "admin", name: "Admin", icon: Shield, description: "Platform management" },
];

interface RoleSelectorProps {
  selectedRole: string;
  onRoleChange: (role: string) => void;
}

export default function RoleSelector({ selectedRole, onRoleChange }: RoleSelectorProps) {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-5xl">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <Waves className="w-12 h-12 text-primary" />
          </div>
          <h1 className="text-4xl font-bold mb-2">OceanReborn</h1>
          <p className="text-muted-foreground">Select your role to continue</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {roles.map((role) => {
            const Icon = role.icon;
            const isSelected = selectedRole === role.id;
            
            return (
              <Card
                key={role.id}
                className={`p-6 cursor-pointer transition-all hover-elevate ${
                  isSelected ? "ring-2 ring-primary" : ""
                }`}
                onClick={() => onRoleChange(role.id)}
                data-testid={`role-card-${role.id}`}
              >
                <div className="flex flex-col items-center text-center gap-4">
                  <div className={`p-4 rounded-md ${isSelected ? "bg-primary text-primary-foreground" : "bg-muted"}`}>
                    <Icon className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{role.name}</h3>
                    <p className="text-sm text-muted-foreground">{role.description}</p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
        
        {selectedRole && (
          <div className="mt-8 text-center">
            <Button size="lg" data-testid="button-continue">
              Continue as {roles.find(r => r.id === selectedRole)?.name}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
