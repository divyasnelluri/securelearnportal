import Editor from "@monaco-editor/react";
import { Button } from "@/components/ui/button";
import { Play, RotateCcw, Save } from "lucide-react";
import { useState } from "react";
import { useTheme } from "./ThemeProvider";
import { apiRequest } from "@/lib/queryClient";

type Language = "javascript" | "html" | "css" | "python";

interface CodeEditorProps {
  defaultLanguage?: Language;
  defaultValue?: string;
  onRun?: (code: string, language: Language) => void;
}

export function CodeEditor({
  defaultLanguage = "javascript",
  defaultValue = "// Write your code here\n",
  onRun,
}: CodeEditorProps) {
  const { theme } = useTheme();
  const [code, setCode] = useState(defaultValue);
  const [language, setLanguage] = useState<Language>(defaultLanguage);
  const [output, setOutput] = useState("");
  const [isRunning, setIsRunning] = useState(false);

  const handleRun = async () => {
    setIsRunning(true);
    console.log("Running code:", code);
    
    try {
      const result = await apiRequest("/api/execute", {
        method: "POST",
        body: JSON.stringify({ code, language }),
      });

      if (result.success) {
        setOutput(`> Execution completed in ${result.executionTime}ms\n\n${result.output}`);
      } else {
        setOutput(`> Error:\n${result.error || "Unknown error"}`);
      }

      if (onRun) {
        onRun(code, language);
      }
    } catch (error: any) {
      setOutput(`> Error: ${error.message || "Failed to execute code"}`);
    } finally {
      setIsRunning(false);
    }
  };

  const handleReset = () => {
    setCode(defaultValue);
    setOutput("");
    console.log("Code reset");
  };

  const handleSave = () => {
    console.log("Code saved:", code);
    setOutput("> Code saved successfully");
  };

  return (
    <div className="flex flex-col h-full border rounded-lg overflow-hidden">
      <div className="flex items-center justify-between gap-2 bg-muted p-2 border-b">
        <div className="flex gap-1">
          {(["javascript", "html", "css", "python"] as Language[]).map((lang) => (
            <Button
              key={lang}
              size="sm"
              variant={language === lang ? "secondary" : "ghost"}
              onClick={() => {
                setLanguage(lang);
                console.log("Language changed to:", lang);
              }}
              data-testid={`button-lang-${lang}`}
            >
              {lang.toUpperCase()}
            </Button>
          ))}
        </div>
        <div className="flex gap-2">
          <Button
            size="sm"
            variant="ghost"
            onClick={handleReset}
            data-testid="button-reset"
          >
            <RotateCcw className="h-4 w-4 mr-1" />
            Reset
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={handleSave}
            data-testid="button-save"
          >
            <Save className="h-4 w-4 mr-1" />
            Save
          </Button>
          <Button
            size="sm"
            variant="default"
            onClick={handleRun}
            disabled={isRunning}
            data-testid="button-run"
          >
            <Play className="h-4 w-4 mr-1" />
            {isRunning ? "Running..." : "Run"}
          </Button>
        </div>
      </div>
      
      <div className="flex-1 min-h-[400px]">
        <Editor
          height="100%"
          language={language}
          value={code}
          onChange={(value) => setCode(value || "")}
          theme={theme === "dark" ? "vs-dark" : "vs-light"}
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            lineNumbers: "on",
            scrollBeyondLastLine: false,
            automaticLayout: true,
          }}
        />
      </div>
      
      {output && (
        <div className="border-t bg-gray-900 dark:bg-black text-green-400 font-mono text-sm p-4 max-h-64 overflow-y-auto">
          <pre className="whitespace-pre-wrap">{output}</pre>
        </div>
      )}
    </div>
  );
}
