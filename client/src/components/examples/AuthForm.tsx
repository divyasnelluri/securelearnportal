import { ThemeProvider } from "../ThemeProvider";
import { AuthForm } from "../AuthForm";
import { useState } from "react";

export default function AuthFormExample() {
  const [mode, setMode] = useState<"login" | "signup">("login");

  return (
    <ThemeProvider>
      <div className="flex items-center justify-center min-h-screen p-8 bg-background">
        <AuthForm
          mode={mode}
          onSubmit={(data) => console.log("Auth submitted:", data)}
          onToggleMode={() => setMode(mode === "login" ? "signup" : "login")}
        />
      </div>
    </ThemeProvider>
  );
}
