import { storage } from "./storage";
import type { InsertLesson } from "@shared/schema";

const lessons: InsertLesson[] = [
  {
    slug: "01-variables-and-types",
    title: "Variables & Types",
    moduleNumber: 1,
    orderInModule: 1,
    difficulty: "beginner",
    estimatedMinutes: 15,
    tags: ["fundamentals", "syntax", "variables"],
    objectives: [
      "Understand what variables are and how to declare them",
      "Learn about different data types in programming",
      "Practice variable assignment and manipulation"
    ],
    content: `# Variables & Types

Variables are containers for storing data values. In programming, we use variables to store information that can be referenced and manipulated in our programs.

## What is a Variable?

A variable is a named location in memory that stores a value. Think of it as a labeled box where you can put different things.

## Data Types

Programming languages have different types of data:

### Primitive Types
- **Numbers**: Integers (1, 2, 3) and decimals (3.14, 2.5)
- **Strings**: Text values enclosed in quotes ("hello", 'world')
- **Booleans**: True or false values
- **Null/Undefined**: Represents absence of value

### Declaration Syntax

In JavaScript:
\`\`\`javascript
let age = 25;           // number
const name = "Alice";   // string
let isStudent = true;   // boolean
\`\`\`

In Python:
\`\`\`python
age = 25              # number
name = "Alice"        # string
is_student = True     # boolean
\`\`\``,
    codeExamples: [
      {
        language: "javascript",
        code: "let message = 'Hello, World!';\nlet count = 42;\nconst PI = 3.14159;\n\nconsole.log(typeof message); // 'string'\nconsole.log(typeof count);   // 'number'",
        explanation: "Declaring variables with different data types"
      }
    ],
    practiceQuestions: [
      {
        id: 1,
        question: "What is the correct way to declare a variable in JavaScript?",
        type: "multiple-choice",
        options: ["variable x = 5;", "let x = 5;", "v x = 5;", "var: x = 5;"],
        correctAnswer: 1,
        hint: "Modern JavaScript uses 'let' or 'const' for variable declarations."
      },
      {
        id: 2,
        question: "Which of the following is NOT a primitive data type?",
        type: "multiple-choice",
        options: ["string", "number", "boolean", "array"],
        correctAnswer: 3,
        hint: "Arrays are objects, not primitive types."
      },
      {
        id: 3,
        question: "What will console.log(typeof null) output?",
        type: "multiple-choice",
        options: ["'null'", "'object'", "'undefined'", "'number'"],
        correctAnswer: 1,
        hint: "This is a known quirk in JavaScript."
      }
    ],
    projectDescription: "Create a program that declares variables of different types and performs basic operations on them.",
    published: true,
  },
  {
    slug: "02-control-flow",
    title: "Control Flow",
    moduleNumber: 1,
    orderInModule: 2,
    difficulty: "beginner",
    estimatedMinutes: 20,
    tags: ["fundamentals", "conditionals", "if-else"],
    objectives: [
      "Understand conditional statements (if/else)",
      "Learn about comparison operators",
      "Master basic program flow control"
    ],
    content: `# Control Flow

Control flow determines the order in which code executes. Conditional statements allow your program to make decisions.

## If Statements

The most basic form of control flow:

\`\`\`javascript
if (condition) {
  // code executes if condition is true
}
\`\`\`

## If-Else Statements

\`\`\`javascript
if (age >= 18) {
  console.log("Adult");
} else {
  console.log("Minor");
}
\`\`\`

## Comparison Operators

- \`==\` equal to (loose)
- \`===\` equal to (strict)
- \`!=\` not equal
- \`<\` less than
- \`>\` greater than
- \`<=\` less than or equal
- \`>=\` greater than or equal`,
    codeExamples: [
      {
        language: "javascript",
        code: "let score = 85;\n\nif (score >= 90) {\n  console.log('A');\n} else if (score >= 80) {\n  console.log('B');\n} else {\n  console.log('C');\n}",
        explanation: "Using if-else chains for grading"
      }
    ],
    practiceQuestions: [
      {
        id: 1,
        question: "What does === check in JavaScript?",
        type: "multiple-choice",
        options: ["Value only", "Type only", "Both value and type", "Neither"],
        correctAnswer: 2
      },
      {
        id: 2,
        question: "What will: if (0) { console.log('yes') } print?",
        type: "multiple-choice",
        options: ["'yes'", "Nothing", "Error", "undefined"],
        correctAnswer: 1,
        hint: "0 is falsy in JavaScript"
      },
      {
        id: 3,
        question: "Which operator checks if values are NOT equal?",
        type: "multiple-choice",
        options: ["<>", "!=", "!==", "Both B and C"],
        correctAnswer: 3
      }
    ],
    projectDescription: "Build a simple calculator that performs different operations based on user input.",
    published: true,
  },
  {
    slug: "03-functions",
    title: "Functions",
    moduleNumber: 1,
    orderInModule: 3,
    difficulty: "beginner",
    estimatedMinutes: 25,
    tags: ["fundamentals", "functions", "reusability"],
    objectives: [
      "Learn how to define and call functions",
      "Understand parameters and return values",
      "Master function scope and closures"
    ],
    content: `# Functions

Functions are reusable blocks of code that perform specific tasks.

## Function Declaration

\`\`\`javascript
function greet(name) {
  return "Hello, " + name;
}

console.log(greet("Alice")); // "Hello, Alice"
\`\`\`

## Arrow Functions

\`\`\`javascript
const add = (a, b) => a + b;
console.log(add(5, 3)); // 8
\`\`\`

## Parameters and Return Values

Functions can accept inputs (parameters) and produce outputs (return values).`,
    codeExamples: [
      {
        language: "javascript",
        code: "function calculateArea(width, height) {\n  return width * height;\n}\n\nconst area = calculateArea(10, 5);\nconsole.log(area); // 50",
        explanation: "Function with parameters and return value"
      }
    ],
    practiceQuestions: [
      {
        id: 1,
        question: "What does a function return if no return statement is specified?",
        type: "multiple-choice",
        options: ["null", "undefined", "0", "false"],
        correctAnswer: 1
      },
      {
        id: 2,
        question: "Can functions be assigned to variables?",
        type: "multiple-choice",
        options: ["Yes", "No", "Only in JavaScript", "Only arrow functions"],
        correctAnswer: 0
      },
      {
        id: 3,
        question: "What is the output of: const x = () => 5; console.log(x());",
        type: "multiple-choice",
        options: ["undefined", "5", "() => 5", "Error"],
        correctAnswer: 1
      }
    ],
    projectDescription: "Create a library of utility functions for common operations.",
    published: true,
  }
];

for (let i = 4; i <= 50; i++) {
  const moduleNumber = Math.ceil(i / 10);
  const orderInModule = ((i - 1) % 10) + 1;
  
  let difficulty: "beginner" | "intermediate" | "advanced";
  if (i <= 20) difficulty = "beginner";
  else if (i <= 40) difficulty = "intermediate";
  else difficulty = "advanced";

  let moduleTitle = "";
  if (moduleNumber === 1) moduleTitle = "Fundamentals";
  else if (moduleNumber === 2) moduleTitle = "Intermediate";
  else if (moduleNumber === 3) moduleTitle = "Data Structures";
  else if (moduleNumber === 4) moduleTitle = "Algorithms";
  else moduleTitle = "Computer Architecture";

  lessons.push({
    slug: `${String(i).padStart(2, '0')}-lesson-${i}`,
    title: `Lesson ${i}: ${moduleTitle} - Part ${orderInModule}`,
    moduleNumber,
    orderInModule,
    difficulty,
    estimatedMinutes: 15 + (i % 5) * 5,
    tags: [moduleTitle.toLowerCase(), `lesson-${i}`],
    objectives: [
      `Understand key concepts from ${moduleTitle}`,
      "Apply learned principles in practice",
      "Complete exercises and projects"
    ],
    content: `# Lesson ${i}: ${moduleTitle} - Part ${orderInModule}

This lesson covers important concepts in ${moduleTitle}.

## Key Concepts

Content for lesson ${i} goes here with detailed explanations and examples.

## Practice

Apply what you've learned through hands-on exercises.`,
    codeExamples: [
      {
        language: "javascript",
        code: `// Example code for lesson ${i}\nconsole.log("Learning ${moduleTitle}");`,
        explanation: "Sample code demonstration"
      }
    ],
    practiceQuestions: [
      {
        id: 1,
        question: `What is the main topic of lesson ${i}?`,
        type: "multiple-choice",
        options: [`${moduleTitle}`, "Other topic", "None", "All of the above"],
        correctAnswer: 0
      },
      {
        id: 2,
        question: "Is this lesson completed?",
        type: "multiple-choice",
        options: ["Yes", "No", "Maybe", "Unknown"],
        correctAnswer: 0
      },
      {
        id: 3,
        question: "What should you do after this lesson?",
        type: "multiple-choice",
        options: ["Practice", "Skip", "Forget", "Nothing"],
        correctAnswer: 0
      }
    ],
    projectDescription: `Complete a project demonstrating mastery of ${moduleTitle} concepts.`,
    published: true,
  });
}

async function seedLessons() {
  try {
    console.log("Seeding lessons...");
    
    for (const lesson of lessons) {
      const existing = await storage.getLessonBySlug(lesson.slug);
      if (!existing) {
        await storage.createLesson(lesson);
        console.log(`✓ Created lesson: ${lesson.title}`);
      } else {
        console.log(`- Lesson already exists: ${lesson.title}`);
      }
    }
    
    console.log(`\n✓ Seeding complete! ${lessons.length} lessons total.\n`);
  } catch (error) {
    console.error("Error seeding lessons:", error);
    throw error;
  }
}

seedLessons()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
