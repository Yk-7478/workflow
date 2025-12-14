"use client";
import { usePromptStore } from "@/store/promptStore";

export function PromptInput() {
  const prompt = usePromptStore((s) => s.prompt);
  const setPrompt = usePromptStore((s) => s.setPrompt);
  const generateWorkflow = usePromptStore((s) => s.generateWorkflow);
  const status = usePromptStore((s) => s.status);

  return (
    <div>
      <input
        placeholder="Enter prompt"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
      />
      <button onClick={generateWorkflow} disabled={status === "processing"}>
        {status === "processing" ? "Generating..." : "Generate Workflow"}
      </button>
    </div>
  );
}
