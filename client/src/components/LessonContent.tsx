import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Clock } from "lucide-react";

interface LessonContentProps {
  title: string;
  difficulty?: "beginner" | "intermediate" | "advanced";
  estimatedTime?: string;
  tags?: string[];
  objectives?: string[];
  content?: string;
}

export function LessonContent({
  title = "Variables & Types",
  difficulty = "beginner",
  estimatedTime = "15 min",
  tags = ["fundamentals", "syntax"],
  objectives = [
    "Understand what variables are and how to declare them",
    "Learn about different data types",
    "Practice variable assignment and manipulation",
  ],
  content = `Variables are containers for storing data values. In programming, we use variables to store information that can be referenced and manipulated in our programs.`,
}: LessonContentProps) {
  const difficultyColors = {
    beginner: "bg-green-100 text-green-800 border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-800",
    intermediate: "bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/20 dark:text-yellow-400 dark:border-yellow-800",
    advanced: "bg-red-100 text-red-800 border-red-200 dark:bg-red-900/20 dark:text-red-400 dark:border-red-800",
  };

  return (
    <div className="h-full overflow-y-auto">
      <div className="space-y-6 p-6">
        <div className="space-y-4">
          <div className="flex items-center gap-2 flex-wrap">
            <Badge className={difficultyColors[difficulty]} data-testid={`badge-difficulty-${difficulty}`}>
              {difficulty}
            </Badge>
            <Badge variant="outline" className="gap-1" data-testid="badge-time">
              <Clock className="h-3 w-3" />
              {estimatedTime}
            </Badge>
            {tags.map((tag, idx) => (
              <Badge key={idx} variant="secondary" data-testid={`badge-tag-${idx}`}>
                {tag}
              </Badge>
            ))}
          </div>
          
          <h1 className="text-3xl font-bold" data-testid="text-lesson-title">{title}</h1>
        </div>

        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-3">Learning Objectives</h2>
          <ul className="space-y-2 list-disc list-inside text-sm leading-relaxed">
            {objectives.map((objective, idx) => (
              <li key={idx} data-testid={`text-objective-${idx}`}>{objective}</li>
            ))}
          </ul>
        </Card>

        <div className="prose dark:prose-invert max-w-none">
          <h2 className="text-xl font-semibold mb-3">Explanation</h2>
          <p className="leading-relaxed text-sm" data-testid="text-content">
            {content}
          </p>
        </div>

        <Card className="p-6 bg-muted">
          <h3 className="text-lg font-semibold mb-3">Example</h3>
          <pre className="bg-background p-4 rounded-md border text-sm font-mono overflow-x-auto">
            <code>{`// Declaring variables
let name = "Alice";
let age = 25;
const PI = 3.14159;

// Using variables
console.log("Hello, " + name);
console.log("Age: " + age);`}</code>
          </pre>
        </Card>

        <div className="flex justify-between pt-6 border-t">
          <Button variant="outline" data-testid="button-prev-lesson">
            <ChevronLeft className="h-4 w-4 mr-1" />
            Previous Lesson
          </Button>
          <Button data-testid="button-next-lesson">
            Next Lesson
            <ChevronRight className="h-4 w-4 ml-1" />
          </Button>
        </div>
      </div>
    </div>
  );
}
