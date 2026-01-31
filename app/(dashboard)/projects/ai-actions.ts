"use server";

import { generateText } from "ai"; // <--- Switch to generateText
import { aiModel } from "@/lib/ai/config"; 
import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function generateProjectTasks(projectId: string) {
  console.log("🤖 AI Action Started for project:", projectId);

  try {
    const supabase = await createClient();

    // 1. Get Project
    const { data: project } = await supabase
      .from("projects")
      .select("*")
      .eq("id", projectId)
      .single();

    if (!project) throw new Error("Project not found");
    console.log("✅ Project Found:", project.name);

    // 2. Call Groq AI (Text Mode)
    // We explicitly ask for JSON in the system prompt.
    console.log("⏳ Calling Groq AI...");
    
    const { text } = await generateText({
      model: aiModel,
      system: `
        You are a technical Project Manager.
        You must output ONLY valid JSON.
        Do not output markdown blocks like \`\`\`json.
        Do not include any conversational text.
        
        Output format:
        {
          "tasks": [
            { "content": "Task description here" }
          ]
        }
      `,
      prompt: `Generate 3-5 high-value technical tasks for: "${project.name}". Description: ${project.description}`,
    });

    console.log("✅ Raw AI Response:", text);

    // 3. Parse the JSON manually
    // We clean the string just in case the AI added markdown backticks
    const cleanedText = text.replace(/```json/g, "").replace(/```/g, "").trim();
    const data = JSON.parse(cleanedText);

    if (!data.tasks || !Array.isArray(data.tasks)) {
      throw new Error("Invalid JSON structure returned by AI");
    }

    // 4. Insert Tasks
    const tasksToInsert = data.tasks.map((t: any) => ({
      project_id: projectId,
      content: t.content,
    }));

    const { error: insertError } = await supabase.from("tasks").insert(tasksToInsert);

    if (insertError) throw new Error(insertError.message);
    
    console.log("✅ Success! Tasks inserted.");
    revalidatePath("/projects");
    return { success: true };

  } catch (error: any) {
    console.error("🔥 CRITICAL FAILURE:", error.message);
    console.error(error);
    throw new Error("Failed to generate tasks");
  }
}