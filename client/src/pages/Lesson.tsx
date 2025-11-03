import { LessonContent } from "@/components/LessonContent";
import { CodeEditor } from "@/components/CodeEditor";
import { PracticeQuestion } from "@/components/PracticeQuestion";
import { Card } from "@/components/ui/card";

export default function Lesson() {
  const practiceQuestions = [
    {
      id: 1,
      question: "What is the correct way to declare a variable in JavaScript?",
      options: [
        "variable x = 5;",
        "let x = 5;",
        "v x = 5;",
        "var: x = 5;",
      ],
      correctAnswer: 1,
      hint: "Modern JavaScript uses 'let' or 'const' for variable declarations.",
    },
    {
      id: 2,
      question: "Which of the following is NOT a primitive data type in JavaScript?",
      options: ["string", "number", "boolean", "array"],
      correctAnswer: 3,
      hint: "Arrays are objects, not primitive types.",
    },
    {
      id: 3,
      question: "What will console.log(typeof null) output?",
      options: ["'null'", "'object'", "'undefined'", "'number'"],
      correctAnswer: 1,
      hint: "This is a known quirk in JavaScript.",
    },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full">
      <div className="overflow-hidden">
        <LessonContent />
      </div>
      
      <div className="space-y-6 overflow-y-auto">
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4">Interactive Exercise</h2>
          <CodeEditor
            defaultLanguage="javascript"
            defaultValue="// Try declaring variables with different data types\nlet message = 'Hello, World!';\nlet age = 25;\nconst PI = 3.14159;\n\nconsole.log(typeof message);\nconsole.log(typeof age);\nconsole.log(typeof PI);"
          />
        </Card>

        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Practice Questions</h2>
          {practiceQuestions.map((question) => (
            <PracticeQuestion key={question.id} question={question} />
          ))}
        </div>
      </div>
    </div>
  );
}
