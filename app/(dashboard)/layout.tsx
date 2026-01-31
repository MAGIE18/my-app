import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { IconLogout, IconLayoutDashboard, IconFolder } from "@tabler/icons-react";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();

  // 1. Verify User (Double check just to be safe)
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    redirect("/login");
  }

  // 2. Handle Sign Out (Server Action inline for simplicity)
  async function signOut() {
    "use server";
    const supabase = await createClient();
    await supabase.auth.signOut();
    redirect("/login");
  }

  return (
    <div className="flex h-screen bg-muted/20">
      {/* Sidebar */}
      <aside className="w-64 border-r bg-background hidden md:flex flex-col">
        <div className="h-14 flex items-center px-6 border-b font-semibold">
          MyApp
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <Link
            href="/"
            className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md bg-primary/10 text-primary"
          >
            <IconLayoutDashboard size={20} />
            Overview
          </Link>
          <Link
            href="/projects"
            className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md hover:bg-muted text-muted-foreground transition-colors"
          >
            <IconFolder size={20} />
            Projects
          </Link>
        </nav>
        
        {/* User Footer */}
        <div className="p-4 border-t">
          <div className="text-xs text-muted-foreground mb-2 truncate">
            {user.email}
          </div>
          <form action={signOut}>
            <button className="flex items-center gap-2 text-sm text-red-500 hover:text-red-600 font-medium">
              <IconLogout size={16} />
              Sign Out
            </button>
          </form>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-h-0 overflow-hidden">
        <header className="h-14 border-b bg-background flex items-center px-6 md:hidden">
          Mobile Header (TODO)
        </header>
        <div className="flex-1 overflow-auto p-6">
          {children}
        </div>
      </main>
    </div>
  );
}