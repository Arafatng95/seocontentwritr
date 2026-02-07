export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 py-10">
      <div className="container flex flex-col items-start justify-between gap-6 text-sm md:flex-row">
        <div>
          <p className="text-base font-semibold">SERPWriter</p>
          <p className="text-muted-foreground">
            Build SEO content with confidence using live SERP intelligence.
          </p>
        </div>
        <div className="flex gap-6 text-muted-foreground">
          <span>Security</span>
          <span>Docs</span>
          <span>Status</span>
        </div>
      </div>
    </footer>
  );
}
