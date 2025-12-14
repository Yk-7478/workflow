"use client";
import { usePromptStore } from "@/store/promptStore";

export function WorkflowView() {
  const nodes = usePromptStore((s) => s.nodes);
  const edges = usePromptStore((s) => s.edges);

  return (
    <div>
      <h3>Nodes</h3>
      <ul>
        {nodes.map((n) => (
          <li key={n.id}>{n.label}</li>
        ))}
      </ul>

      <h3>Edges</h3>
      <ul>
        {edges.map((e, i) => (
          <li key={i}>
            {e.from} → {e.to}
          </li>
        ))}
      </ul>
    </div>
  );
}
