import { SearchIcon } from "./icons";

export function HeroSearch() {
  return (
    <section className="flex flex-col items-center gap-6 py-16 text-center sm:py-24">
      <h1 className="max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl">
        Healthcare Guidance Made Simple
      </h1>
      <p className="max-w-xl text-base text-muted-foreground sm:text-lg">
        Atlas helps you find the right hospital, understand your medical reports, prepare for
        appointments, and navigate healthcare with confidence.
      </p>
      {/*
        Search is visually complete but intentionally non-functional for
        FEATURE-001. No onSubmit/action is wired up and no API is called.
        TODO(search-module): connect this input to the future search
        module (query parsing, suggestions, results) once it exists —
        likely a client component wrapping this markup plus a data-access
        call in lib/, following the conventions in lib/README.md.

        Sized and styled to be the primary visual focus of the hero per
        product review — larger max-width, padding, and shadow than other
        interactive elements on the page.
      */}
      <form
        role="search"
        aria-label="Search Atlas"
        className="flex w-full max-w-3xl items-center gap-2 rounded-full border border-border bg-card p-3 shadow-md"
      >
        <SearchIcon className="ml-3 size-6 shrink-0 text-muted-foreground" />
        <input
          type="search"
          name="q"
          placeholder="Search hospitals, OPD, reports, departments, insurance..."
          aria-label="Search hospitals, OPD, reports, departments, insurance"
          className="w-full bg-transparent px-1 py-2.5 text-base outline-none placeholder:text-muted-foreground"
        />
        <button
          type="submit"
          className="shrink-0 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          Search
        </button>
      </form>
    </section>
  );
}
