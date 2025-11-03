import { ThemeProvider } from "../ThemeProvider";
import { CodeEditor } from "../CodeEditor";

export default function CodeEditorExample() {
  return (
    <ThemeProvider>
      <div className="p-8 h-screen">
        <CodeEditor
          defaultLanguage="javascript"
          defaultValue="console.log('Hello, World!');"
          onRun={(code, lang) => console.log("Running:", code, "in", lang)}
        />
      </div>
    </ThemeProvider>
  );
}
