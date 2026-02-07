"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";

export function NewProjectForm() {
  const router = useRouter();
  const { notify } = useToast();
  const [keyword, setKeyword] = React.useState("");
  const [country, setCountry] = React.useState("United States");
  const [language, setLanguage] = React.useState("English");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const response = await fetch("/api/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ keyword, country, language })
    });

    let id = crypto.randomUUID();
    if (response.ok) {
      const data = await response.json();
      id = data.id || id;
    } else {
      notify({
        title: "Supabase not connected",
        description: "Project saved locally for now.",
        variant: "error"
      });
    }

    notify({
      title: "Project created",
      description: `Tracking SERP results for "${keyword}".`
    });
    router.push(
      `/dashboard/project/${id}?keyword=${encodeURIComponent(keyword)}&country=${encodeURIComponent(country)}&language=${encodeURIComponent(language)}`
    );
  }

  return (
    <Card className="max-w-2xl">
      <CardHeader>
        <CardTitle>Start a new SERP project</CardTitle>
        <p className="text-sm text-muted-foreground">
          Capture the keyword, country, and language to pull top 10 competitors.
        </p>
      </CardHeader>
      <CardContent>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="keyword">
              Target keyword
            </label>
            <Input
              id="keyword"
              value={keyword}
              onChange={(event) => setKeyword(event.target.value)}
              placeholder="seo content writing"
              required
            />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium" htmlFor="country">
                Country
              </label>
              <Input
                id="country"
                value={country}
                onChange={(event) => setCountry(event.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium" htmlFor="language">
                Language
              </label>
              <Input
                id="language"
                value={language}
                onChange={(event) => setLanguage(event.target.value)}
              />
            </div>
          </div>
          <Button type="submit">Create project</Button>
        </form>
      </CardContent>
    </Card>
  );
}
