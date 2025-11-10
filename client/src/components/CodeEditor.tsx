import { useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  language?: "python" | "javascript";
}

export function CodeEditor({
  value,
  onChange,
  placeholder = "Paste your code here...",
  language = "python",
}: CodeEditorProps) {
  const [lineCount, setLineCount] = useState(1);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = e.target.value;
    onChange(newValue);
    setLineCount(newValue.split("\n").length);
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <Label htmlFor="code-input" className="text-sm font-medium">
          Code Input
        </Label>
        <span className="text-xs text-muted-foreground">
          {lineCount} {lineCount === 1 ? "line" : "lines"} · {language}
        </span>
      </div>
      <div className="relative">
        <Textarea
          id="code-input"
          value={value}
          onChange={handleChange}
          placeholder={placeholder}
          className="font-mono text-sm min-h-[400px] resize-y"
          data-testid="input-code-editor"
        />
      </div>
    </div>
  );
}
