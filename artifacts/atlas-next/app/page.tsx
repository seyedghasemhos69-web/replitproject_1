// Server Component (default — no "use client" directive needed here).
// This route intentionally contains no business logic or product UI; it
// only proves the foundation renders. Replace with the real Atlas homepage
// once product/design requirements exist. See ./README.md at the project
// root for the architecture this foundation establishes.
export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 p-8 text-center">
      <h1 className="text-2xl font-semibold">Atlas — Next.js Foundation</h1>
      <p className="max-w-md text-sm text-neutral-500">
        This is the engineering scaffold for the Atlas frontend rebuild on Next.js 15 (App
        Router). No product pages, auth, or business logic have been implemented yet.
      </p>
    </main>
  );
}
