import { create } from "zustand";

type Node = { id: string; label: string };
type Edge = { from: string; to: string };

type PromptState = {
  prompt: string;
  nodes: Node[];
  edges: Edge[];
  status: "idle" | "processing" | "done";
  setPrompt: (text: string) => void;
  generateWorkflow: () => void;
};

// Fake API (simulates backend / AI)
function fakeGenerateWorkflow(prompt: string) {
  return new Promise<{ nodes: Node[]; edges: Edge[] }>((resolve) => {
    setTimeout(() => {
      resolve({
        nodes: [
          { id: "1", label: "Trigger" },
          { id: "2", label: "Action from prompt: " + prompt },
        ],
        edges: [{ from: "1", to: "2" }],
      });
    }, 1500);
  });
}

export const usePromptStore = create<PromptState>((set, get) => ({
  prompt: "",
  nodes: [],
  edges: [],
  status: "idle",

  setPrompt: (text) => set({ prompt: text }),

  generateWorkflow: async () => {
    set({ status: "processing" });

    const { nodes, edges } = await fakeGenerateWorkflow(get().prompt);

    set({
      nodes,
      edges,
      status: "done",
    });
  },
}));
