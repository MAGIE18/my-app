export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Overview</h1>
        <button className="px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:bg-primary/90">
          New Project
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {/* Metric Cards */}
        {[1, 2, 3].map((i) => (
          <div key={i} className="p-6 rounded-xl border bg-background shadow-sm">
            <div className="text-sm font-medium text-muted-foreground">
              Total Revenue
            </div>
            <div className="text-2xl font-bold mt-2">$45,231.89</div>
          </div>
        ))}
      </div>
      
      <div className="rounded-xl border bg-background shadow-sm p-8 min-h-[300px] flex items-center justify-center text-muted-foreground">
        Chart Placeholder
      </div>
    </div>
  );
}