import { analyzeSerp, fetchSerpResults } from "@/lib/serp";
import { generateArticle, generateBrief } from "@/lib/openai";
import { ProjectWorkspace } from "@/components/dashboard/project-workspace";

function buildSerpSummary(results: Awaited<ReturnType<typeof fetchSerpResults>>) {
  return results
    .map((result) => `#${result.position} ${result.title} - ${result.meta}`)
    .join("\n");
}

export default async function ProjectPage({
  searchParams,
  params
}: {
  searchParams: { keyword?: string; country?: string; language?: string };
  params: { id: string };
}) {
  const keyword = searchParams.keyword || "seo content writing";
  const country = searchParams.country || "United States";
  const language = searchParams.language || "English";

  const serpResults = await fetchSerpResults(keyword, country, language);
  const analysis = analyzeSerp(serpResults);
  const serpSummary = buildSerpSummary(serpResults);
  const brief = await generateBrief(serpSummary);
  const article = await generateArticle(brief, serpSummary);

  return (
    <ProjectWorkspace
      projectId={params.id}
      keyword={keyword}
      country={country}
      language={language}
      serpResults={serpResults}
      analysis={analysis}
      brief={brief}
      article={article}
    />
  );
}
