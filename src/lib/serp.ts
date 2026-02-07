export interface SerpResult {
  title: string;
  url: string;
  meta: string;
  position: number;
  headings?: string[];
}

const mockResults: SerpResult[] = [
  {
    title: "How to Write SEO Content That Ranks in 2024",
    url: "https://example.com/seo-content-2024",
    meta: "Step-by-step guide to planning and writing SEO content that wins featured snippets.",
    position: 1,
    headings: ["What is SEO content?", "Step-by-step workflow", "Content checklist"]
  },
  {
    title: "SEO Content Strategy: From Keyword to Outline",
    url: "https://example.com/seo-content-strategy",
    meta: "Turn keyword research into a content outline that beats competitors.",
    position: 2,
    headings: ["Keyword research", "SERP intent", "Outline builder"]
  },
  {
    title: "Content Brief Template for SEO Teams",
    url: "https://example.com/content-brief-template",
    meta: "Downloadable template plus tips for creating effective briefs.",
    position: 3,
    headings: ["Brief sections", "Tone of voice", "FAQs"]
  },
  {
    title: "SERP Analysis: Learn What Google Rewards",
    url: "https://example.com/serp-analysis",
    meta: "Analyze the top ranking pages to understand patterns and intent.",
    position: 4,
    headings: ["Title length", "Content depth", "Search intent"]
  },
  {
    title: "AI Writing Tools for SEO Content",
    url: "https://example.com/ai-writing-tools",
    meta: "Discover AI tools that help you draft and optimize SEO articles faster.",
    position: 5,
    headings: ["AI workflow", "Human editing", "Publishing checklist"]
  },
  {
    title: "SEO Copywriting Checklist",
    url: "https://example.com/seo-copywriting-checklist",
    meta: "Use this checklist to ensure your content meets on-page SEO best practices.",
    position: 6,
    headings: ["On-page checklist", "Linking strategy", "Metadata"]
  },
  {
    title: "Content Optimization Guide",
    url: "https://example.com/content-optimization-guide",
    meta: "Optimize content for readability, keyword coverage, and conversion.",
    position: 7,
    headings: ["Readability", "Keyword coverage", "Conversion tips"]
  },
  {
    title: "The Ultimate Guide to SEO Blogging",
    url: "https://example.com/seo-blogging-guide",
    meta: "Everything you need to build a repeatable SEO blogging engine.",
    position: 8,
    headings: ["Blog strategy", "Content calendar", "Promotion"]
  },
  {
    title: "How to Beat the Top 10 SERP Results",
    url: "https://example.com/beat-serp",
    meta: "Tactics for outperforming competitors in the search results.",
    position: 9,
    headings: ["Competitive gaps", "SERP features", "Optimization roadmap"]
  },
  {
    title: "SEO Content Workflow for Agencies",
    url: "https://example.com/seo-workflow-agency",
    meta: "A repeatable workflow for agencies managing multiple SEO content projects.",
    position: 10,
    headings: ["Client intake", "Briefing", "Delivery"]
  }
];

export async function fetchSerpResults(keyword: string, country: string, language: string) {
  const login = process.env.DATAFORSEO_LOGIN;
  const password = process.env.DATAFORSEO_PASSWORD;

  if (!login || !password) {
    return mockResults;
  }

  const auth = Buffer.from(`${login}:${password}`).toString("base64");

  const response = await fetch("https://api.dataforseo.com/v3/serp/google/organic/live", {
    method: "POST",
    headers: {
      Authorization: `Basic ${auth}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify([
      {
        keyword,
        location_name: country,
        language_name: language,
        device: "desktop",
        os: "windows"
      }
    ])
  });

  if (!response.ok) {
    return mockResults;
  }

  const data = await response.json();
  const items = data?.tasks?.[0]?.result?.[0]?.items || [];

  return items.slice(0, 10).map((item: any, index: number) => ({
    title: item.title || "Untitled",
    url: item.url || "",
    meta: item.description || "",
    position: item.rank_absolute || index + 1,
    headings: item?.extra?.headings || []
  })) as SerpResult[];
}

export function analyzeSerp(results: SerpResult[]) {
  const titles = results.map((result) => result.title);
  const words = titles
    .join(" ")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, "")
    .split(" ")
    .filter((word) => word.length > 3);

  const wordFrequency = words.reduce<Record<string, number>>((acc, word) => {
    acc[word] = (acc[word] || 0) + 1;
    return acc;
  }, {});

  const commonWords = Object.entries(wordFrequency)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([word]) => word);

  const averageTitleLength = Math.round(
    titles.reduce((acc, title) => acc + title.length, 0) / Math.max(titles.length, 1)
  );

  const headingMap = results.flatMap((result) => result.headings || []);
  const headingFrequency = headingMap.reduce<Record<string, number>>((acc, heading) => {
    acc[heading] = (acc[heading] || 0) + 1;
    return acc;
  }, {});
  const repeatedHeadings = Object.entries(headingFrequency)
    .filter(([, count]) => count > 1)
    .map(([heading]) => heading);

  return { commonWords, averageTitleLength, repeatedHeadings };
}
