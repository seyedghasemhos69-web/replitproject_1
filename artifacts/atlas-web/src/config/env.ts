/**
 * Centralized, validated access to client-side environment variables.
 *
 * Vite only exposes env vars prefixed with `VITE_` to client code
 * (see https://vite.dev/guide/env-and-mode.html). Add new variables to
 * `.env.example` and the schema below together so the app fails fast with a
 * clear error instead of silently reading `undefined`.
 *
 * TODO(architecture): as real features land, extend this schema with the
 * variables they need (e.g. API base URL overrides, feature flags,
 * analytics/observability keys). Do not read `import.meta.env` directly
 * outside this file — keep validation centralized here.
 */
import { z } from "zod/v4";

const envSchema = z.object({
  MODE: z.string(),
  BASE_URL: z.string(),
  DEV: z.boolean(),
  PROD: z.boolean(),
});

export const env = envSchema.parse(import.meta.env);
