import { SearchIcon } from "./icons";

export function HeroSearch() {
  return (
    <section className="flex flex-col items-center gap-6 py-16 text-center sm:py-24">
      <h1 className="max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl">
        How can Atlas help you today?
      </h1>
      <p className="max-w-xl text-base text-muted-foreground sm:text-lg">
        Atlas helps you navigate healthcare with trustworthy, easy-to-understand guidance — from
        finding the right hospital to making sense of your medical reports.
      </p>
      {/*
        Search is visually complete but intentionally non-functional for
        FEATURE-001. No onSubmit/action is wired up and no API is called.
        TODO(search-module): connect this input to the future search
        module (query parsing, suggestions, results) once it exists —
        likely a client component wrapping this markup plus a data-access
        call in lib/, following the conventions in lib/README.md.
      */}
      <form
        role="search"
        aria-label="Search Atlas"
        className="flex w-full max-w-2xl items-center gap-2 rounded-full border border-border bg-card p-2 shadow-sm"
      >
        <SearchIcon className="ml-3 size-5 shrink-0 text-muted-foreground" />
        <input
          type="search"
          name="q"
          placeholder="Search hospitals, guides, or reports..."
          aria-label="Search hospitals, guides, or reports"
          className="w-full bg-transparent px-1 py-2 text-sm outline-none placeholder:text-muted-foreground"
        />
        <button
          type="submit"
          className="shrink-0 rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          Search
        </button>
      </form>
    </section>
  );
}
