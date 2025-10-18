import PasswordStrengthChecker from "@/components/PasswordStrengthChecker";
import { Shield } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-2xl mb-4">
            <Shield className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-3 tracking-tight">
            Password Checker
          </h1>
          <p className="text-muted-foreground text-lg">
            Create a secure password with real-time strength analysis
          </p>
        </div>
        
        <div className="bg-card border border-border rounded-2xl p-8 shadow-2xl">
          <PasswordStrengthChecker />
        </div>
        
        <div className="mt-8 text-center text-sm text-muted-foreground">
          <p>Built with React • TypeScript • Tailwind CSS</p>
        </div>
      </div>
    </div>
  );
};

export default Index;
