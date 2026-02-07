import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function POST(
  request: Request,
  { params }: { params: { id: string } }
) {
  const supabase = createSupabaseServerClient();
  const { data: userData } = await supabase.auth.getUser();

  if (!userData.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { serpResults, brief, article } = body;

  if (serpResults?.length) {
    const rows = serpResults.map((result: any) => ({
      project_id: params.id,
      title: result.title,
      url: result.url,
      meta: result.meta,
      position: result.position
    }));
    await supabase.from("serp_results").insert(rows);
  }

  if (brief) {
    await supabase.from("briefs").insert({ project_id: params.id, brief_text: brief });
  }

  if (article) {
    await supabase
      .from("articles")
      .insert({ project_id: params.id, article_text: article });
  }

  return NextResponse.json({ status: "ok" });
}
