"use client";

import { useState } from "react";
import { generateProjectTasks } from "./ai-actions";
import { IconWand, IconLoader } from "@tabler/icons-react";

export function GeneratePlanButton({ projectId }: { projectId: string }) {
  const [loading, setLoading] = useState(false);

  async function handleGenerate() {
    setLoading(true);
    try {
      await generateProjectTasks(projectId);
      // No need to set state manually; revalidatePath refreshes the page data
    } catch (e) {
      alert("Failed to generate tasks");
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      onClick={handleGenerate}
      disabled={loading}
      className="mt-4 text-xs flex items-center gap-2 px-3 py-2 bg-purple-100 text-purple-700 rounded-md font-medium hover:bg-purple-200 transition-colors disabled:opacity-50"
    >
      {loading ? <IconLoader className="animate-spin" size={14} /> : <IconWand size={14} />}
      {loading ? "Generating Tasks..." : "Auto-Generate Tasks"}
    </button>
  );
}