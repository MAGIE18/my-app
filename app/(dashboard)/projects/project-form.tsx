"use client";

import { useActionState } from "react";
import { createProject } from "./actions";
import { IconPlus } from "@tabler/icons-react";

export function AddProjectForm() {
  const [state, action, isPending] = useActionState(createProject, null);

  return (
    <form action={action} className="flex gap-2 items-start mb-8 p-4 border rounded-lg bg-background">
      <div className="grid gap-2 flex-1">
        <input
          name="name"
          placeholder="Project Name (e.g. AI Chatbot)"
          className="flex h-10 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          required
        />
        <input
          name="description"
          placeholder="Short description..."
          className="flex h-10 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
        />
        {state?.error && <p className="text-red-500 text-xs">{state.error}</p>}
      </div>
      <button
        type="submit"
        disabled={isPending}
        className="h-10 px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:bg-primary/90 disabled:opacity-50 flex items-center gap-2"
      >
        {isPending ? "Adding..." : <><IconPlus size={16} /> Add Project</>}
      </button>
    </form>
  );
}