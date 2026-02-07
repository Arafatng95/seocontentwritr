# SERPWriter

SERPWriter is a minimal SaaS scaffold for generating SEO briefs and long-form articles from SERP competitor data. It uses Next.js 14 App Router, TailwindCSS, shadcn/ui-style primitives, Supabase Auth, and optional DataForSEO/OpenAI integrations.

## Getting started

1. Install dependencies:

```bash
npm install
```

2. Create a `.env.local` file using the template below.
3. Run the dev server:

```bash
npm run dev
```

## Environment variables

Create `.env.local` in the project root:

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=

# OpenAI
OPENAI_API_KEY=

# DataForSEO
DATAFORSEO_LOGIN=
DATAFORSEO_PASSWORD=
```

## Supabase schema

Use `supabase/schema.sql` to create the required tables in your Supabase project.
