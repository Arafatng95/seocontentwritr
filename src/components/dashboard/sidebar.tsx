import Link from "next/link";
import { LayoutDashboard, FilePlus2, Clock, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/new", label: "New project", icon: FilePlus2 },
  { href: "/dashboard/history", label: "History", icon: Clock }
];

export function DashboardSidebar({ className }: { className?: string }) {
  return (
    <aside className={cn("flex h-full w-full flex-col gap-6 border-r border-border/60 p-6", className)}>
      <Link href="/dashboard" className="flex items-center gap-2 text-lg font-semibold">
        <Sparkles className="h-5 w-5" /> SERPWriter
      </Link>
      <nav className="flex flex-col gap-2 text-sm">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex items-center gap-2 rounded-md px-3 py-2 text-muted-foreground transition hover:bg-muted hover:text-foreground"
          >
            <item.icon className="h-4 w-4" />
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="mt-auto rounded-xl border border-border/60 p-4 text-xs text-muted-foreground">
        <p className="text-sm font-semibold text-foreground">Need help?</p>
        <p className="mt-2">Invite team members or configure the DataForSEO API in settings.</p>
      </div>
    </aside>
  );
}
