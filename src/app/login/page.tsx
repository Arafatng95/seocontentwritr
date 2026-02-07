import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { LoginForm } from "@/components/login-form";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="section">
        <div className="container flex justify-center">
          <LoginForm />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
