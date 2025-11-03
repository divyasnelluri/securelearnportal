import { ThemeProvider } from "../ThemeProvider";
import { ProgressCard } from "../ProgressCard";
import { BookOpen } from "lucide-react";

export default function ProgressCardExample() {
  return (
    <ThemeProvider>
      <div className="p-8">
        <div className="max-w-sm">
          <ProgressCard
            title="Lessons Completed"
            value={12}
            total={50}
            icon={BookOpen}
            description="Keep going! You're making great progress"
          />
        </div>
      </div>
    </ThemeProvider>
  );
}
