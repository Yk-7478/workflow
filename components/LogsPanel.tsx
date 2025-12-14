"use client";
import { usePromptStore } from "@/store/promptStore";

export function LogsPanel() {
  const logs = usePromptStore((s) => s.logs);
  return <pre>{logs.join("\n")}</pre>;
}