import { redirect } from "next/navigation";
import { DashboardSidebar } from "@/components/dashboard/sidebar";
import { DashboardTopbar } from "@/components/dashboard/topbar";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export default async function DashboardLayout({
  children
}: {
  children: React.ReactNode;
}) {
  if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    const supabase = createSupabaseServerClient();
    const { data } = await supabase.auth.getSession();

    if (!data.session) {
      redirect("/login");
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="grid min-h-screen lg:grid-cols-[260px_1fr]">
        <DashboardSidebar className="hidden lg:flex" />
        <div className="flex min-h-screen flex-col">
          <DashboardTopbar />
          <main className="flex-1 px-6 py-8 md:px-10">{children}</main>
        </div>
      </div>
    </div>
  );
}
