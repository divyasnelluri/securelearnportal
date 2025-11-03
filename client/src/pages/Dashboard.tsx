import { ProgressCard } from "@/components/ProgressCard";
import { LessonCard } from "@/components/LessonCard";
import { BookOpen, Code, Trophy, Clock } from "lucide-react";
import { useQuery } from "@tanstack/react-query";

export default function Dashboard() {
  const { data: lessons, isLoading } = useQuery<any[]>({
    queryKey: ["/api/lessons"],
  });

  const { data: progress } = useQuery<any[]>({
    queryKey: ["/api/progress"],
  });

  const completedLessons = progress?.filter(p => p.completed).length || 0;
  const totalLessons = lessons?.length || 50;

  const suggestedLessons = lessons?.slice(completedLessons, completedLessons + 3) || [];

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2" data-testid="text-page-title">
          Dashboard
        </h1>
        <p className="text-muted-foreground">
          Track your progress and continue learning
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <ProgressCard
          title="Lessons Completed"
          value={completedLessons}
          total={totalLessons}
          icon={BookOpen}
          description="Keep going!"
        />
        <ProgressCard
          title="Current Streak"
          value={7}
          total={30}
          icon={Trophy}
          description="Days in a row"
        />
        <ProgressCard
          title="Total Time"
          value={180}
          total={500}
          icon={Clock}
          description="Minutes learned"
        />
        <ProgressCard
          title="Exercises Solved"
          value={36}
          total={150}
          icon={Code}
          description="Practice problems"
        />
      </div>

      <div>
        <h2 className="text-2xl font-semibold mb-4">Suggested Next Lessons</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {suggestedLessons.map((lesson) => (
            <LessonCard
              key={lesson.id}
              id={lesson.id}
              title={lesson.title}
              description={lesson.objectives[0] || "Learn key programming concepts"}
              duration={`${lesson.estimatedMinutes} min`}
              difficulty={lesson.difficulty}
              icon={Code}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
