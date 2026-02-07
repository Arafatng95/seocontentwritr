"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { RichTextEditor } from "@/components/rich-text-editor";
import { useToast } from "@/components/ui/toast";
import type { SerpResult } from "@/lib/serp";

export function ProjectWorkspace({
  projectId,
  keyword,
  country,
  language,
  serpResults,
  analysis,
  brief,
  article
}: {
  projectId: string;
  keyword: string;
  country: string;
  language: string;
  serpResults: SerpResult[];
  analysis: {
    commonWords: string[];
    averageTitleLength: number;
    repeatedHeadings: string[];
  };
  brief: string;
  article: string;
}) {
  const { notify } = useToast();
  const [briefText, setBriefText] = React.useState(brief);
  const [articleText, setArticleText] = React.useState(article);

  function handleRegenerate(type: "brief" | "article") {
    notify({
      title: "Connect OpenAI",
      description: `Enable the API key to regenerate the ${type}.`
    });
  }

  async function handleSave() {
    const response = await fetch(`/api/projects/${projectId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ serpResults, brief: briefText, article: articleText })
    });

    if (response.ok) {
      notify({ title: "Project saved", description: "Supabase data updated." });
    } else {
      notify({
        title: "Save failed",
        description: "Connect Supabase to persist this project.",
        variant: "error"
      });
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">{keyword}</h1>
          <p className="text-muted-foreground">
            {country} • {language}
          </p>
        </div>
        <Button variant="outline" onClick={handleSave}>
          Save project
        </Button>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Top 10 SERP results</CardTitle>
            <p className="text-sm text-muted-foreground">Latest competitor snapshot.</p>
          </div>
          <Badge>Live SERP</Badge>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>#</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Meta description</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {serpResults.map((result) => (
                <TableRow key={result.position}>
                  <TableCell>{result.position}</TableCell>
                  <TableCell className="font-medium">{result.title}</TableCell>
                  <TableCell className="text-muted-foreground">{result.meta}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <CardHeader>
            <CardTitle>SERP pattern analysis</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-muted-foreground">
            <div>
              <p className="text-foreground font-medium">Common title words</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {analysis.commonWords.map((word) => (
                  <Badge key={word} variant="outline">
                    {word}
                  </Badge>
                ))}
              </div>
            </div>
            <div>
              <p className="text-foreground font-medium">Average title length</p>
              <p>{analysis.averageTitleLength} characters</p>
            </div>
            <div>
              <p className="text-foreground font-medium">Repeated competitor headings</p>
              {analysis.repeatedHeadings.length ? (
                <ul className="mt-2 list-disc space-y-1 pl-4">
                  {analysis.repeatedHeadings.map((heading) => (
                    <li key={heading}>{heading}</li>
                  ))}
                </ul>
              ) : (
                <p>No repeated headings detected.</p>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>SEO content brief</CardTitle>
            <Button size="sm" variant="outline" onClick={() => handleRegenerate("brief")}>
              Regenerate
            </Button>
          </CardHeader>
          <CardContent>
            <textarea
              className="min-h-[240px] w-full rounded-lg border border-border bg-background p-3 text-sm"
              value={briefText}
              onChange={(event) => setBriefText(event.target.value)}
            />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Generated article</CardTitle>
          <Button size="sm" variant="outline" onClick={() => handleRegenerate("article")}>
            Regenerate
          </Button>
        </CardHeader>
        <CardContent>
          <RichTextEditor value={articleText} onChange={setArticleText} />
        </CardContent>
      </Card>
    </div>
  );
}
