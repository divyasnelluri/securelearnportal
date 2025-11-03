import { ProgressCard } from "@/components/ProgressCard";
import { LessonCard } from "@/components/LessonCard";
import { BookOpen, Code, Trophy, Clock } from "lucide-react";

export default function Dashboard() {
  const lessons = [
    {
      id: 4,
      title: "Input/Output",
      description: "Master reading input and displaying output in your programs",
      duration: "20 min",
      difficulty: "beginner" as const,
      icon: Code,
    },
    {
      id: 5,
      title: "Debugging Basics",
      description: "Learn essential debugging techniques and tools",
      duration: "25 min",
      difficulty: "beginner" as const,
      icon: Code,
    },
    {
      id: 21,
      title: "OOP Principles",
      description: "Introduction to object-oriented programming concepts",
      duration: "30 min",
      difficulty: "intermediate" as const,
      icon: BookOpen,
    },
  ];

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
          value={12}
          total={50}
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
          {lessons.map((lesson) => (
            <LessonCard key={lesson.id} {...lesson} />
          ))}
        </div>
      </div>
    </div>
  );
}
