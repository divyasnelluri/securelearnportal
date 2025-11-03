import { AuthForm } from "@/components/AuthForm";
import { useState } from "react";

export default function Auth() {
  const [mode, setMode] = useState<"login" | "signup">("login");

  const handleSubmit = (data: { email: string; password: string; username?: string }) => {
    console.log("Auth submitted:", data);
  };

  return (
    <div className="flex items-center justify-center min-h-screen p-8">
      <AuthForm
        mode={mode}
        onSubmit={handleSubmit}
        onToggleMode={() => setMode(mode === "login" ? "signup" : "login")}
      />
    </div>
  );
}
