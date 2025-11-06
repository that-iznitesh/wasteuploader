import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Waves, MapPin, Recycle, ShoppingCart, Shield, Trophy, Coins, Users, TrendingUp, Award } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";

interface LandingPageProps {
  onGetStarted: () => void;
}

export default function LandingPage({ onGetStarted }: LandingPageProps) {
  const roles = [
    {
      icon: MapPin,
      title: "Public Citizen",
      description: "Report ocean waste, earn credits, join cleanup events",
      color: "text-blue-500",
    },
    {
      icon: Recycle,
      title: "Collector",
      description: "Collect reported waste, earn rewards, track collections",
      color: "text-green-500",
    },
    {
      icon: Shield,
      title: "Recycler",
      description: "Process waste into materials, manage inventory",
      color: "text-purple-500",
    },
    {
      icon: ShoppingCart,
      title: "Buyer",
      description: "Purchase recycled materials, track sustainability",
      color: "text-orange-500",
    },
    {
      icon: Users,
      title: "Admin",
      description: "Oversee platform operations, monitor impact",
      color: "text-red-500",
    },
  ];

  const features = [
    {
      icon: Trophy,
      title: "Gamified Rewards",
      description: "Earn green credits and badges for your environmental contributions",
    },
    {
      icon: MapPin,
      title: "Real-time Tracking",
      description: "Track waste reports and collections on interactive maps",
    },
    {
      icon: TrendingUp,
      title: "Impact Analytics",
      description: "Visualize your environmental impact with detailed charts",
    },
    {
      icon: Award,
      title: "Leaderboards",
      description: "Compete with others and climb the environmental hero ranks",
    },
    {
      icon: Coins,
      title: "Green Credits",
      description: "Accumulate credits for participation and redeem rewards",
    },
    {
      icon: Recycle,
      title: "Marketplace",
      description: "Buy and sell recycled materials in our green marketplace",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background/95 backdrop-blur sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Waves className="w-8 h-8 text-primary" />
            <span className="text-2xl font-bold">OceanReborn</span>
          </div>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <Button
              variant="outline"
              onClick={onGetStarted}
              data-testid="button-login"
            >
              Login
            </Button>
            <Button
              onClick={onGetStarted}
              data-testid="button-get-started"
            >
              Get Started
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-muted/30 border-b border-border">
        <div className="container mx-auto px-4 py-16 text-center">
          <div className="flex items-center justify-center mb-6">
            <Waves className="w-16 h-16 text-primary" />
          </div>
          <Badge className="mb-6" variant="outline" data-testid="badge-platform-type">
            Multi-Stakeholder Dashboard Platform
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Transforming Ocean Waste
            <br />
            Into Global Impact
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            A comprehensive platform connecting citizens, collectors, recyclers, and buyers
            in the fight against ocean pollution
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button
              size="lg"
              onClick={onGetStarted}
              data-testid="button-hero-join"
            >
              Join Now
            </Button>
            <Button
              size="lg"
              variant="outline"
              data-testid="button-hero-learn"
            >
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Platform Features</h2>
            <p className="text-lg text-muted-foreground">
              Everything you need to make a real environmental impact
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="hover-elevate">
                <CardHeader>
                  <feature.icon className="w-12 h-12 text-primary mb-4" />
                  <CardTitle data-testid={`text-feature-${feature.title.toLowerCase().replace(/\s+/g, '-')}`}>
                    {feature.title}
                  </CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Roles Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Choose Your Role</h2>
            <p className="text-lg text-muted-foreground">
              Select the role that best fits your environmental mission
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {roles.map((role, index) => (
              <Card key={index} className="hover-elevate">
                <CardHeader>
                  <role.icon className={`w-12 h-12 ${role.color} mb-4`} />
                  <CardTitle data-testid={`text-role-${role.title.toLowerCase().replace(/\s+/g, '-')}`}>
                    {role.title}
                  </CardTitle>
                  <CardDescription className="min-h-12">
                    {role.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button
                    className="w-full"
                    onClick={onGetStarted}
                    data-testid={`button-role-${role.title.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    Sign Up as {role.title}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold mb-2" data-testid="stat-waste-reports">50K+</div>
              <div className="text-lg opacity-90">Waste Reports</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2" data-testid="stat-kg-collected">1.2M</div>
              <div className="text-lg opacity-90">Kg Collected</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2" data-testid="stat-active-users">15K</div>
              <div className="text-lg opacity-90">Active Users</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2" data-testid="stat-cleanup-events">500+</div>
              <div className="text-lg opacity-90">Cleanup Events</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Make a Difference?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of environmental heroes working together to clean our oceans
          </p>
          <Button
            size="lg"
            onClick={onGetStarted}
            data-testid="button-cta-join"
          >
            Get Started Today
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 bg-muted/30">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Waves className="w-6 h-6 text-primary" />
            <span className="font-semibold text-foreground">OceanReborn</span>
          </div>
          <p>&copy; 2025 OceanReborn. Together for cleaner oceans.</p>
        </div>
      </footer>
    </div>
  );
}
