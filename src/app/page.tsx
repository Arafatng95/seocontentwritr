import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <section className="section">
          <div className="container grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-6">
              <Badge>Live SERP intelligence</Badge>
              <h1 className="text-4xl font-semibold leading-tight md:text-5xl">
                SERPWriter turns search results into SEO-ready content.
              </h1>
              <p className="text-lg text-muted-foreground">
                Analyze competitor headlines, map intent, and generate publishing-ready briefs and
                articles in minutes. Built for modern content teams.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button asChild size="lg">
                  <Link href="/dashboard/new">Start a project</Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/pricing">View pricing</Link>
                </Button>
              </div>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span>✓ SERP pattern detection</span>
                <span>✓ AI briefs + articles</span>
                <span>✓ Supabase ready</span>
              </div>
            </div>
            <Card className="bg-gradient-to-br from-muted to-background">
              <CardHeader>
                <CardTitle>Workflow snapshot</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm text-muted-foreground">
                <div>
                  <p className="text-foreground">1. Enter keyword + market</p>
                  <p>Fetch top 10 SERP competitors in seconds.</p>
                </div>
                <div>
                  <p className="text-foreground">2. Review patterns</p>
                  <p>Compare titles, word counts, and intent signals.</p>
                </div>
                <div>
                  <p className="text-foreground">3. Generate content</p>
                  <p>Build briefs and full articles with AI assistance.</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
        <section className="section bg-muted/40">
          <div className="container grid gap-6 md:grid-cols-3">
            {[
              {
                title: "SERP analysis",
                body: "Spot patterns across titles, meta descriptions, and headings to align with search intent."
              },
              {
                title: "Brief builder",
                body: "Generate structured briefs with outlines, FAQs, and target angles."
              },
              {
                title: "Article editor",
                body: "Edit, export, and ship content in HTML or Markdown."
              }
            ].map((item) => (
              <Card key={item.title}>
                <CardHeader>
                  <CardTitle>{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{item.body}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
