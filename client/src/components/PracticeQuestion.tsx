import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { CheckCircle, XCircle } from "lucide-react";
import { useState } from "react";

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  hint?: string;
}

interface PracticeQuestionProps {
  question: Question;
}

export function PracticeQuestion({ question }: PracticeQuestionProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<string>("");
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const handleSubmit = () => {
    const answerIndex = parseInt(selectedAnswer);
    const correct = answerIndex === question.correctAnswer;
    setIsCorrect(correct);
    setSubmitted(true);
    console.log(`Answer ${correct ? "correct" : "incorrect"}`);
  };

  const handleReset = () => {
    setSelectedAnswer("");
    setSubmitted(false);
    setIsCorrect(false);
  };

  return (
    <Card className="p-6">
      <div className="space-y-4">
        <h3 className="text-lg font-semibold" data-testid={`text-question-${question.id}`}>
          {question.question}
        </h3>
        
        <RadioGroup value={selectedAnswer} onValueChange={setSelectedAnswer}>
          <div className="space-y-3">
            {question.options.map((option, idx) => (
              <div
                key={idx}
                className={`flex items-center space-x-3 border rounded-md p-3 ${
                  submitted
                    ? idx === question.correctAnswer
                      ? "border-green-500 bg-green-50 dark:bg-green-950"
                      : selectedAnswer === idx.toString() && !isCorrect
                      ? "border-red-500 bg-red-50 dark:bg-red-950"
                      : ""
                    : "hover-elevate"
                }`}
              >
                <RadioGroupItem
                  value={idx.toString()}
                  id={`option-${question.id}-${idx}`}
                  disabled={submitted}
                  data-testid={`radio-option-${idx}`}
                />
                <Label
                  htmlFor={`option-${question.id}-${idx}`}
                  className="flex-1 cursor-pointer"
                >
                  {option}
                </Label>
                {submitted && idx === question.correctAnswer && (
                  <CheckCircle className="h-5 w-5 text-green-500" />
                )}
                {submitted && selectedAnswer === idx.toString() && !isCorrect && (
                  <XCircle className="h-5 w-5 text-red-500" />
                )}
              </div>
            ))}
          </div>
        </RadioGroup>

        {submitted && (
          <div
            className={`p-4 rounded-md ${
              isCorrect
                ? "bg-green-50 border border-green-200 dark:bg-green-950 dark:border-green-800"
                : "bg-red-50 border border-red-200 dark:bg-red-950 dark:border-red-800"
            }`}
          >
            <p className={`font-medium ${isCorrect ? "text-green-800 dark:text-green-400" : "text-red-800 dark:text-red-400"}`}>
              {isCorrect ? "Correct! Well done!" : "Incorrect. Try again!"}
            </p>
            {!isCorrect && question.hint && (
              <p className="text-sm mt-2 text-muted-foreground">
                Hint: {question.hint}
              </p>
            )}
          </div>
        )}

        <div className="flex gap-2">
          {!submitted ? (
            <Button
              onClick={handleSubmit}
              disabled={!selectedAnswer}
              data-testid="button-submit-answer"
            >
              Submit Answer
            </Button>
          ) : (
            <Button onClick={handleReset} variant="outline" data-testid="button-try-again">
              Try Again
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}
