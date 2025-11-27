import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Shield, Lock } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import AdminPanel from "./AdminPanel";

export default function AdminLogin() {
  const [password, setPassword] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const { toast } = useToast();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Hash the password for comparison (simple check - in production use proper auth)
    const hashedInput = btoa(password); // Base64 encoding for basic obfuscation
    const correctHash = "a3VyYWMxMjMz"; // Base64 of "kurac1233"
    
    if (hashedInput === correctHash) {
      setIsAuthenticated(true);
      toast({
        title: "Success",
        description: "Welcome to the admin panel"
      });
    } else {
      toast({
        title: "Error",
        description: "Incorrect password",
        variant: "destructive"
      });
      setPassword("");
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setPassword("");
    toast({
      title: "Logged out",
      description: "You have been logged out successfully"
    });
  };

  if (isAuthenticated) {
    return <AdminPanel onLogout={handleLogout} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-3 sm:p-4">
      <Card className="w-full max-w-md border-2 border-[hsl(45,100%,51%)] shadow-2xl">
        <CardHeader className="bg-gradient-to-r from-[hsl(220,70%,15%)] to-[hsl(220,60%,20%)] text-white rounded-t-lg p-4 sm:p-6">
          <div className="flex justify-center mb-3 sm:mb-4">
            <div className="bg-[hsl(45,100%,51%)] p-3 sm:p-4 rounded-full">
              <Shield className="w-6 h-6 sm:w-8 sm:h-8 text-[hsl(220,70%,15%)]" />
            </div>
          </div>
          <CardTitle className="text-xl sm:text-2xl text-center">Admin Login</CardTitle>
          <p className="text-gray-300 text-xs sm:text-sm mt-2 text-center">
            Enter your password to access the admin panel
          </p>
        </CardHeader>
        <CardContent className="p-4 sm:p-6 md:p-8">
          <form onSubmit={handleLogin} className="space-y-4 sm:space-y-6">
            <div className="space-y-2">
              <Label htmlFor="password" className="text-[hsl(220,70%,15%)] text-sm">
                Password
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className="pl-9 sm:pl-10 text-sm"
                  autoFocus
                />
              </div>
            </div>

            <Button
              type="submit"
              className="w-full bg-[hsl(45,100%,51%)] hover:bg-[hsl(45,100%,45%)] text-[hsl(220,70%,15%)] text-sm sm:text-base"
              disabled={!password}
            >
              Login
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}