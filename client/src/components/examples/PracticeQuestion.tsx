import { ThemeProvider } from "../ThemeProvider";
import { PracticeQuestion } from "../PracticeQuestion";

export default function PracticeQuestionExample() {
  const question = {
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
  };

  return (
    <ThemeProvider>
      <div className="p-8">
        <PracticeQuestion question={question} />
      </div>
    </ThemeProvider>
  );
}
