import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Waves, MapPin, Recycle, ShoppingCart, Shield, Users, ArrowLeft } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import { useToast } from "@/hooks/use-toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

interface SignUpPageProps {
  onBack: () => void;
  onSignUpComplete: (role: string) => void;
}

const roleInfo = {
  public: {
    icon: MapPin,
    title: "Public Citizen",
    description: "Report ocean waste and join cleanup events",
    color: "text-blue-500",
  },
  collector: {
    icon: Recycle,
    title: "Collector",
    description: "Collect reported waste and earn rewards",
    color: "text-green-500",
  },
  recycler: {
    icon: Shield,
    title: "Recycler",
    description: "Process waste into reusable materials",
    color: "text-purple-500",
  },
  buyer: {
    icon: ShoppingCart,
    title: "Buyer",
    description: "Purchase recycled materials for your business",
    color: "text-orange-500",
  },
  admin: {
    icon: Users,
    title: "Admin",
    description: "Manage platform operations and monitor impact",
    color: "text-red-500",
  },
};

const signUpSchema = z.object({
  role: z.enum(["public", "collector", "recycler", "buyer", "admin"]),
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  confirmPassword: z.string(),
  organization: z.string().optional(),
  phone: z.string().optional(),
  location: z.string().min(2, "Location is required"),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
}).refine((data) => {
  if ((data.role === "recycler" || data.role === "buyer") && !data.organization) {
    return false;
  }
  return true;
}, {
  message: "Organization is required for this role",
  path: ["organization"],
}).refine((data) => {
  if ((data.role === "collector" || data.role === "recycler") && !data.phone) {
    return false;
  }
  return true;
}, {
  message: "Phone number is required for this role",
  path: ["phone"],
});

type SignUpFormValues = z.infer<typeof signUpSchema>;

export default function SignUpPage({ onBack, onSignUpComplete }: SignUpPageProps) {
  const { toast } = useToast();

  const form = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      role: "public",
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
      organization: "",
      phone: "",
      location: "",
    },
  });

  const selectedRole = form.watch("role");
  const currentRole = roleInfo[selectedRole];
  const RoleIcon = currentRole.icon;

  const onSubmit = (data: SignUpFormValues) => {
    toast({
      title: "Account Created!",
      description: `Welcome to OceanReborn as a ${currentRole.title}!`,
    });

    setTimeout(() => {
      onSignUpComplete(data.role);
    }, 1000);
  };

  const showOrganizationField = selectedRole === "recycler" || selectedRole === "buyer";
  const showPhoneField = selectedRole === "collector" || selectedRole === "recycler";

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
              variant="ghost"
              onClick={onBack}
              data-testid="button-back"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </div>
        </div>
      </header>

      {/* Sign Up Form */}
      <div className="container mx-auto px-4 py-12 max-w-2xl">
        <Card>
          <CardHeader className="text-center">
            <RoleIcon className={`w-16 h-16 ${currentRole.color} mx-auto mb-4`} />
            <CardTitle className="text-3xl">Create Your Account</CardTitle>
            <CardDescription className="text-lg">
              Join OceanReborn as a {currentRole.title}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                {/* Role Selection */}
                <FormField
                  control={form.control}
                  name="role"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Select Your Role</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-role">
                            <SelectValue />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="public">Public Citizen</SelectItem>
                          <SelectItem value="collector">Collector</SelectItem>
                          <SelectItem value="recycler">Recycler</SelectItem>
                          <SelectItem value="buyer">Buyer</SelectItem>
                          <SelectItem value="admin">Admin</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormDescription>{currentRole.description}</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Full Name */}
                <FormField
                  control={form.control}
                  name="fullName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="John Doe"
                          data-testid="input-fullname"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Email */}
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email Address</FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          placeholder="john@example.com"
                          data-testid="input-email"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Organization (for Recyclers and Buyers) */}
                {showOrganizationField && (
                  <FormField
                    control={form.control}
                    name="organization"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Organization Name</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Your Company Name"
                            data-testid="input-organization"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                )}

                {/* Phone (for Collectors and Recyclers) */}
                {showPhoneField && (
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone Number</FormLabel>
                        <FormControl>
                          <Input
                            type="tel"
                            placeholder="+1 (555) 123-4567"
                            data-testid="input-phone"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                )}

                {/* Location */}
                <FormField
                  control={form.control}
                  name="location"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Location</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="City, Country"
                          data-testid="input-location"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Password */}
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Password</FormLabel>
                      <FormControl>
                        <Input
                          type="password"
                          placeholder="••••••••"
                          data-testid="input-password"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Confirm Password */}
                <FormField
                  control={form.control}
                  name="confirmPassword"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Confirm Password</FormLabel>
                      <FormControl>
                        <Input
                          type="password"
                          placeholder="••••••••"
                          data-testid="input-confirm-password"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Submit Button */}
                <Button
                  type="submit"
                  className="w-full"
                  size="lg"
                  data-testid="button-signup"
                >
                  Create Account
                </Button>

                {/* Login Link */}
                <p className="text-center text-sm text-muted-foreground">
                  Already have an account?{" "}
                  <button
                    type="button"
                    className="text-primary underline-offset-4 hover:underline"
                    onClick={onBack}
                    data-testid="link-login"
                  >
                    Login here
                  </button>
                </p>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
