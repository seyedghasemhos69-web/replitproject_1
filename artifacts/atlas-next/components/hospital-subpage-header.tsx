import { VerifiedBadge } from "./verified-badge";

// Header for hospital sub-pages (e.g. OPD Information) that need the
// parent hospital name plus a page-specific heading. Kept separate from
// HospitalHeader (used on the hospital profile itself) since sub-pages
// show the hospital name as secondary context rather than as the primary
// heading — reusable for future hospital sub-pages beyond OPD.
export function HospitalSubpageHeader({
  hospitalName,
  pageTitle,
  lastUpdated,
}: {
  hospitalName: string;
  pageTitle: string;
  lastUpdated: string;
}) {
  return (
    <header className="flex flex-col gap-3">
      <VerifiedBadge />
      <div className="flex flex-col gap-1">
        <p className="text-sm font-medium text-muted-foreground">{hospitalName}</p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{pageTitle}</h1>
      </div>
      <p className="text-sm text-muted-foreground">Last updated: {lastUpdated}</p>
    </header>
  );
}
