"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { z } from "zod";

// Validation Schema
const projectSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  description: z.string().optional(),
});

export async function createProject(prevState: any, formData: FormData) {
  const supabase = await createClient();

  // 1. Get User
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Unauthorized" };

  // 2. Validate Input
  const parsed = projectSchema.safeParse({
    name: formData.get("name"),
    description: formData.get("description"),
  });

  if (!parsed.success) {
    return { error: parsed.error.flatten().fieldErrors.name?.[0] || "Invalid input" };
  }

  // 3. Insert into DB
  const { error } = await supabase.from("projects").insert({
    name: parsed.data.name,
    description: parsed.data.description,
    user_id: user.id,
  });

  if (error) return { error: error.message };

  // 4. Refresh Page
  revalidatePath("/projects");
  return { success: true };
}