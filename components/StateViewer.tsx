"use client";
import { usePromptStore } from "@/store/promptStore";

export function StateViewer() {
  const state = usePromptStore();
  return <pre>{JSON.stringify(state, null, 2)}</pre>;
}