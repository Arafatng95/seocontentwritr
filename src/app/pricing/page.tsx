import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

const plans = [
  {
    name: "Starter",
    price: "$29",
    description: "For solo writers validating SERP-driven content.",
    features: ["10 projects", "Basic SERP analysis", "Markdown export"]
  },
  {
    name: "Team",
    price: "$79",
    description: "For marketing teams scaling content production.",
    features: ["Unlimited projects", "AI briefs + articles", "Supabase sync"]
  },
  {
    name: "Agency",
    price: "Custom",
    description: "For agencies managing multiple client workspaces.",
    features: ["Dedicated support", "Custom SERP markets", "Priority model routing"]
  }
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="section">
        <div className="container space-y-10">
          <div className="space-y-3 text-center">
            <h1 className="text-4xl font-semibold">Pricing built for content velocity</h1>
            <p className="text-muted-foreground">
              Choose a plan that matches your publishing cadence.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {plans.map((plan) => (
              <Card key={plan.name} className="flex flex-col">
                <CardHeader>
                  <CardTitle>{plan.name}</CardTitle>
                  <p className="text-3xl font-semibold">{plan.price}</p>
                </CardHeader>
                <CardContent className="flex-1">
                  <p className="text-sm text-muted-foreground">{plan.description}</p>
                  <ul className="mt-4 space-y-2 text-sm">
                    {plan.features.map((feature) => (
                      <li key={feature}>• {feature}</li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button asChild className="w-full">
                    <Link href="/login">Get started</Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
