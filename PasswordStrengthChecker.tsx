import { useState } from "react";
import { Eye, EyeOff, Lock, Check, X } from "lucide-react";

type StrengthLevel = "weak" | "medium" | "strong" | "";

interface StrengthResult {
  level: StrengthLevel;
  percentage: number;
  suggestions: string[];
}

const PasswordStrengthChecker = () => {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [strength, setStrength] = useState<StrengthResult>({
    level: "",
    percentage: 0,
    suggestions: [],
  });

  const checkPasswordStrength = (pwd: string): StrengthResult => {
    if (!pwd) {
      return { level: "", percentage: 0, suggestions: [] };
    }

    let score = 0;
    const suggestions: string[] = [];

    // Length check
    if (pwd.length >= 8) {
      score += 25;
    } else {
      suggestions.push("Use at least 8 characters");
    }

    // Uppercase check
    if (/[A-Z]/.test(pwd)) {
      score += 25;
    } else {
      suggestions.push("Add uppercase letters");
    }

    // Lowercase check
    if (/[a-z]/.test(pwd)) {
      score += 15;
    } else {
      suggestions.push("Add lowercase letters");
    }

    // Number check
    if (/[0-9]/.test(pwd)) {
      score += 20;
    } else {
      suggestions.push("Include numbers");
    }

    // Special character check
    if (/[^A-Za-z0-9]/.test(pwd)) {
      score += 15;
    } else {
      suggestions.push("Add symbols (!@#$%^&*)");
    }

    let level: StrengthLevel = "weak";
    if (score >= 80) {
      level = "strong";
    } else if (score >= 50) {
      level = "medium";
    }

    return { level, percentage: score, suggestions };
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newPassword = e.target.value;
    setPassword(newPassword);
    setStrength(checkPasswordStrength(newPassword));
  };

  const getStrengthColor = () => {
    switch (strength.level) {
      case "weak":
        return "bg-strength-weak";
      case "medium":
        return "bg-strength-medium";
      case "strong":
        return "bg-strength-strong";
      default:
        return "bg-muted";
    }
  };

  const getStrengthGlow = () => {
    switch (strength.level) {
      case "weak":
        return "shadow-[0_0_20px_hsl(var(--glow-weak))]";
      case "medium":
        return "shadow-[0_0_20px_hsl(var(--glow-medium))]";
      case "strong":
        return "shadow-[0_0_20px_hsl(var(--glow-strong))]";
      default:
        return "";
    }
  };

  const getStrengthText = () => {
    switch (strength.level) {
      case "weak":
        return "Weak";
      case "medium":
        return "Medium";
      case "strong":
        return "Strong";
      default:
        return "";
    }
  };

  return (
    <div className="w-full max-w-md mx-auto space-y-6">
      <div className="space-y-2">
        <div className="flex items-center gap-2 mb-4">
          <Lock className="w-6 h-6 text-primary" />
          <h2 className="text-2xl font-bold text-foreground">Password Strength</h2>
        </div>
        
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={handlePasswordChange}
            placeholder="Enter your password"
            className="w-full px-4 py-3 bg-secondary border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-all pr-12 font-mono"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
          >
            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        </div>

        {password && (
          <div className="space-y-2 animate-slide-up">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Strength</span>
              {strength.level && (
                <span
                  className={`font-semibold ${
                    strength.level === "weak"
                      ? "text-strength-weak"
                      : strength.level === "medium"
                      ? "text-strength-medium"
                      : "text-strength-strong"
                  }`}
                >
                  {getStrengthText()}
                </span>
              )}
            </div>
            
            <div className="h-2 bg-secondary rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-500 ease-out ${getStrengthColor()} ${getStrengthGlow()}`}
                style={{ width: `${strength.percentage}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {password && strength.suggestions.length > 0 && (
        <div className="space-y-2 animate-slide-up">
          <p className="text-sm font-medium text-muted-foreground">Suggestions:</p>
          <ul className="space-y-2">
            {strength.suggestions.map((suggestion, index) => (
              <li
                key={index}
                className="flex items-start gap-2 text-sm text-foreground bg-secondary/50 px-3 py-2 rounded-md"
              >
                <X className="w-4 h-4 text-destructive flex-shrink-0 mt-0.5" />
                <span>{suggestion}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {password && strength.level === "strong" && (
        <div className="flex items-start gap-2 text-sm text-strength-strong bg-strength-strong/10 px-3 py-2 rounded-md animate-slide-up border border-strength-strong/20">
          <Check className="w-4 h-4 flex-shrink-0 mt-0.5" />
          <span className="font-medium">Excellent! Your password is strong.</span>
        </div>
      )}
    </div>
  );
};

export default PasswordStrengthChecker;
