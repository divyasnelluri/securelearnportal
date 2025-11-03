import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, CheckCircle } from "lucide-react";
import { LucideIcon } from "lucide-react";

interface LessonCardProps {
  id: number;
  title: string;
  description: string;
  duration: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  completed?: boolean;
  icon: LucideIcon;
  onClick?: () => void;
}

export function LessonCard({
  id,
  title,
  description,
  duration,
  difficulty,
  completed = false,
  icon: Icon,
  onClick,
}: LessonCardProps) {
  const difficultyColors = {
    beginner: "bg-green-100 text-green-800 border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-800",
    intermediate: "bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/20 dark:text-yellow-400 dark:border-yellow-800",
    advanced: "bg-red-100 text-red-800 border-red-200 dark:bg-red-900/20 dark:text-red-400 dark:border-red-800",
  };

  return (
    <Card
      className="hover-elevate cursor-pointer transition-shadow"
      onClick={() => {
        onClick?.();
        console.log(`Clicked lesson ${id}: ${title}`);
      }}
      data-testid={`card-lesson-${id}`}
    >
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 gap-2">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary/10">
            <Icon className="h-4 w-4 text-primary" />
          </div>
          <CardTitle className="text-base">{title}</CardTitle>
        </div>
        {completed && <CheckCircle className="h-5 w-5 text-green-500" />}
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground mb-4">{description}</p>
        <div className="flex items-center gap-2 flex-wrap">
          <Badge className={difficultyColors[difficulty]} data-testid={`badge-difficulty-${id}`}>
            {difficulty}
          </Badge>
          <Badge variant="outline" className="gap-1">
            <Clock className="h-3 w-3" />
            {duration}
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
}
