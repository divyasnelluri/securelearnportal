import { ThemeProvider } from "../ThemeProvider";
import { LessonCard } from "../LessonCard";
import { Code } from "lucide-react";

export default function LessonCardExample() {
  return (
    <ThemeProvider>
      <div className="p-8">
        <div className="max-w-sm">
          <LessonCard
            id={1}
            title="Variables & Types"
            description="Learn the fundamentals of variables and data types in programming"
            duration="15 min"
            difficulty="beginner"
            completed={true}
            icon={Code}
            onClick={() => console.log("Lesson clicked")}
          />
        </div>
      </div>
    </ThemeProvider>
  );
}
