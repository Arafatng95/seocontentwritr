import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function DashboardTopbar() {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-border/60 px-8 py-5">
      <div>
        <p className="text-sm text-muted-foreground">Welcome back</p>
        <h2 className="text-xl font-semibold">Your content workspace</h2>
      </div>
      <div className="flex items-center gap-3">
        <Badge variant="outline">Supabase connected</Badge>
        <Button variant="outline" size="sm">
          Settings
        </Button>
      </div>
    </div>
  );
}
