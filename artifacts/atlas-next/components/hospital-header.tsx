import { VerifiedBadge } from "./verified-badge";

// Header for a hospital profile (/hospital/[slug]). All fields are
// placeholder values passed in by the page — no data fetching here.
export function HospitalHeader({
  name,
  city,
  type,
  lastUpdated,
}: {
  name: string;
  city: string;
  type: string;
  lastUpdated: string;
}) {
  return (
    <header id="hospital-header" className="flex flex-col gap-3">
      <VerifiedBadge />
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{name}</h1>
      <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
        <span>{city}</span>
        <span aria-hidden="true">·</span>
        <span>{type}</span>
        <span aria-hidden="true">·</span>
        <span>Last updated: {lastUpdated}</span>
      </div>
    </header>
  );
}
