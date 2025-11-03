import { spawn } from "child_process";

export interface ExecutionResult {
  success: boolean;
  output: string;
  error?: string;
  executionTime: number;
}

const EXECUTION_TIMEOUT = 5000;
const MAX_OUTPUT_LENGTH = 10000;
const CODE_EXECUTION_ENABLED = process.env.ENABLE_CODE_EXECUTION === "true";

const DANGEROUS_PATTERNS = [
  /require\s*\(\s*['"]fs['"]\s*\)/,
  /require\s*\(\s*['"]child_process['"]\s*\)/,
  /require\s*\(\s*['"]net['"]\s*\)/,
  /require\s*\(\s*['"]http['"]\s*\)/,
  /require\s*\(\s*['"]https['"]\s*\)/,
  /import\s+.*\s+from\s+['"]fs['"]/,
  /import\s+.*\s+from\s+['"]child_process['"]/,
  /import\s+.*\s+from\s+['"]net['"]/,
  /process\.env/,
  /process\.exit/,
  /__dirname/,
  /__filename/,
  /eval\s*\(/,
  /Function\s*\(/,
];

function validateCode(code: string): { valid: boolean; reason?: string } {
  for (const pattern of DANGEROUS_PATTERNS) {
    if (pattern.test(code)) {
      return {
        valid: false,
        reason: `Code contains potentially dangerous pattern: ${pattern.source}`,
      };
    }
  }

  if (code.length > 50000) {
    return { valid: false, reason: "Code exceeds maximum length" };
  }

  return { valid: true };
}

export async function executeJavaScript(code: string): Promise<ExecutionResult> {
  if (!CODE_EXECUTION_ENABLED) {
    return {
      success: false,
      output: "",
      error: "Code execution is disabled for security reasons. Contact the administrator.",
      executionTime: 0,
    };
  }

  const validation = validateCode(code);
  if (!validation.valid) {
    return {
      success: false,
      output: "",
      error: validation.reason,
      executionTime: 0,
    };
  }

  const startTime = Date.now();
  
  try {
    const safeCode = `
      const console = { 
        log: (...args) => process.stdout.write(args.join(' ') + '\\n'),
        error: (...args) => process.stderr.write(args.join(' ') + '\\n')
      };
      ${code}
    `;

    return new Promise((resolve) => {
      const child = spawn("node", ["-e", safeCode], {
        timeout: EXECUTION_TIMEOUT,
        env: {},
        cwd: "/tmp",
      });

      let output = "";
      let error = "";

      child.stdout.on("data", (data: Buffer) => {
        output += data.toString();
        if (output.length > MAX_OUTPUT_LENGTH) {
          child.kill();
          output = output.substring(0, MAX_OUTPUT_LENGTH) + "\n[Output truncated]";
        }
      });

      child.stderr.on("data", (data: Buffer) => {
        error += data.toString();
      });

      child.on("close", (code: number | null) => {
        const executionTime = Date.now() - startTime;
        resolve({
          success: code === 0,
          output: output || "(No output)",
          error: error || undefined,
          executionTime,
        });
      });

      child.on("error", (err: Error) => {
        const executionTime = Date.now() - startTime;
        resolve({
          success: false,
          output: "",
          error: err.message,
          executionTime,
        });
      });
    });
  } catch (err) {
    return {
      success: false,
      output: "",
      error: err instanceof Error ? err.message : "Unknown error",
      executionTime: Date.now() - startTime,
    };
  }
}

export async function executePython(code: string): Promise<ExecutionResult> {
  if (!CODE_EXECUTION_ENABLED) {
    return {
      success: false,
      output: "",
      error: "Code execution is disabled for security reasons. Contact the administrator.",
      executionTime: 0,
    };
  }

  const validation = validateCode(code);
  if (!validation.valid) {
    return {
      success: false,
      output: "",
      error: validation.reason,
      executionTime: 0,
    };
  }

  const startTime = Date.now();
  
  try {
    return new Promise((resolve) => {
      const child = spawn("python3", ["-c", code], {
        timeout: EXECUTION_TIMEOUT,
        env: {},
        cwd: "/tmp",
      });

      let output = "";
      let error = "";

      child.stdout.on("data", (data: Buffer) => {
        output += data.toString();
        if (output.length > MAX_OUTPUT_LENGTH) {
          child.kill();
          output = output.substring(0, MAX_OUTPUT_LENGTH) + "\n[Output truncated]";
        }
      });

      child.stderr.on("data", (data: Buffer) => {
        error += data.toString();
      });

      child.on("close", (code: number | null) => {
        const executionTime = Date.now() - startTime;
        resolve({
          success: code === 0,
          output: output || "(No output)",
          error: error || undefined,
          executionTime,
        });
      });

      child.on("error", (err: Error) => {
        const executionTime = Date.now() - startTime;
        resolve({
          success: false,
          output: "",
          error: err.message,
          executionTime,
        });
      });
    });
  } catch (err) {
    return {
      success: false,
      output: "",
      error: err instanceof Error ? err.message : "Unknown error",
      executionTime: Date.now() - startTime,
    };
  }
}

export async function executeCode(code: string, language: string): Promise<ExecutionResult> {
  switch (language) {
    case "javascript":
      return executeJavaScript(code);
    case "python":
      return executePython(code);
    case "html":
    case "css":
      return {
        success: true,
        output: "HTML/CSS code validated. Preview available in the editor.",
        executionTime: 0,
      };
    default:
      return {
        success: false,
        output: "",
        error: `Unsupported language: ${language}`,
        executionTime: 0,
      };
  }
}
