const mockBrief = `## SEO Content Brief

**Goal:** Help marketers understand how to craft SERP-driven content that ranks.

**Target persona:** Content marketing managers, SEO strategists, and in-house writers.

**Key sections:**
- Intro: Why SERP analysis matters
- Competitor insights: title patterns, intent cues
- Step-by-step workflow
- SEO checklist + FAQs
- CTA to start building a brief
`;

const mockArticle = `# SERPWriter: How to Build Content That Ranks

Search results already tell you what Google rewards. The fastest way to win is to study the top 10 listings, extract their intent, and build a better article.

## Why SERP analysis matters
Top-ranking pages show you the questions people expect to be answered. When you align your outline to those questions, you improve relevance and depth.

## Build a SERP-driven outline
Start by grouping competitor titles into themes. Look for repeated words, similar formatting, and shared value props.

## Draft the article
Use the outline to draft each section, then layer in internal links, FAQs, and conversion-focused CTAs.

## Final checklist
- Match intent
- Include FAQs
- Optimize title length
- Add helpful visuals

**Next step:** Generate your brief in SERPWriter and publish faster.
`;

async function callOpenAI(prompt: string) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return null;
  }

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "You are an SEO strategist." },
        { role: "user", content: prompt }
      ],
      temperature: 0.7
    })
  });

  if (!response.ok) {
    return null;
  }

  const data = await response.json();
  return data?.choices?.[0]?.message?.content as string | undefined;
}

export async function generateBrief(serpSummary: string) {
  const prompt = `Create an SEO content brief based on the following SERP insights:\n${serpSummary}`;
  const response = await callOpenAI(prompt);
  return response || mockBrief;
}

export async function generateArticle(brief: string, serpSummary: string) {
  const prompt = `Write a long-form SEO blog article using this brief:\n${brief}\n\nSERP insights:\n${serpSummary}`;
  const response = await callOpenAI(prompt);
  return response || mockArticle;
}
