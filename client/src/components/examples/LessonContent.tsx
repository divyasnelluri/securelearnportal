import { ThemeProvider } from "../ThemeProvider";
import { LessonContent } from "../LessonContent";

export default function LessonContentExample() {
  return (
    <ThemeProvider>
      <div className="h-screen">
        <LessonContent />
      </div>
    </ThemeProvider>
  );
}
