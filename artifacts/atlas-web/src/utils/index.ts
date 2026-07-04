/**
 * Small, pure, dependency-free helper functions shared across the app
 * (formatting, parsing, guards, etc.).
 *
 * Distinction from `lib/`: `utils/` holds pure functions with no external
 * dependencies or side effects. `lib/` holds thin wrappers/configuration
 * around third-party libraries (e.g. `lib/utils.ts` already wraps
 * `clsx`/`tailwind-merge` for the `cn()` class helper used by `components/ui`).
 *
 * TODO(architecture): add real utilities as concrete needs arise. Avoid
 * speculative helpers with no caller.
 */

export {};
