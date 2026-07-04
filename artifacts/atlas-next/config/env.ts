import { z } from "zod";

// Client-exposed environment variables. Next.js only inlines vars prefixed
// with NEXT_PUBLIC_ into the browser bundle — anything else stays server-only
// automatically, unlike Vite where you must remember a different prefix.
// Add new public vars to the schema below AND to .env.example together.
const clientEnvSchema = z.object({
  NEXT_PUBLIC_API_BASE_URL: z.string().default("/api"),
});

export const env = clientEnvSchema.parse({
  NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL,
});

// TODO(architecture): add a server-only env schema here once server-side
// secrets (database URLs, API keys, session secrets) are introduced. Keep
// server-only vars validated separately from the client schema above so a
// server secret can never accidentally end up in a NEXT_PUBLIC_ export.
