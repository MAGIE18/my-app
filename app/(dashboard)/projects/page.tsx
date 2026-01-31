import { createClient } from "@/lib/supabase/server";
import { AddProjectForm } from "./project-form";
import { GeneratePlanButton } from "./generate-button";
import { ProjectChat } from "./project-chat"; // <--- New Import
import { IconFolder, IconCalendar } from "@tabler/icons-react";

export default async function ProjectsPage() {
  const supabase = await createClient();

  // Fetch Projects AND their Tasks (using the relationship)
  const { data: projects } = await supabase
    .from("projects")
    .select("*, tasks(*)") 
    .order("created_at", { ascending: false });

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold tracking-tight">My Projects</h1>
      </div>

      {/* The Form */}
      <AddProjectForm />

      {/* The List */}
      <div className="grid gap-4 md:grid-cols-2">
        {projects?.length === 0 ? (
          <div className="col-span-2 text-center py-12 text-muted-foreground border border-dashed rounded-lg">
            No projects found. Create one above!
          </div>
        ) : (
          projects?.map((project) => (
            <div
              key={project.id}
              className="p-6 rounded-xl border bg-background shadow-sm hover:shadow-md transition-shadow flex flex-col"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 text-primary rounded-lg">
                    <IconFolder size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold">{project.name}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-1">
                      {project.description || "No description"}
                    </p>
                  </div>
                </div>
                <span className="px-2 py-1 text-xs rounded-full bg-green-500/10 text-green-600 font-medium capitalize">
                  {project.status}
                </span>
              </div>
              
              {/* AI Actions Area */}
              <div className="flex items-center gap-2 mt-4">
                <GeneratePlanButton projectId={project.id} />
                <ProjectChat project={project} />
              </div>

              {/* Task List */}
              <div className="mt-4 space-y-2 flex-1">
                {project.tasks?.length > 0 ? (
                    project.tasks.map((task: any) => (
                    <div key={task.id} className="flex items-center gap-2 text-sm p-2 bg-muted/30 rounded border">
                      <div className={`w-2 h-2 rounded-full ${task.is_completed ? 'bg-green-500' : 'bg-yellow-500'}`} />
                      <span className={task.is_completed ? "line-through text-muted-foreground" : ""}>
                        {task.content}
                      </span>
                    </div>
                  ))
                ) : (
                  <div className="text-xs text-muted-foreground italic pl-1 pt-2">
                    No tasks yet. Use AI to generate some!
                  </div>
                )}
              </div>

              <div className="mt-4 pt-4 border-t flex items-center text-xs text-muted-foreground gap-2">
                <IconCalendar size={14} />
                {new Date(project.created_at).toLocaleDateString()}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}