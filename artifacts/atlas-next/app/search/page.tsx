import type { Metadata } from "next";
import { Container } from "@/components/container";
import { SearchBar } from "@/components/search-bar";
import { SearchResultSection } from "@/components/search-result-section";
import { SearchResultCard } from "@/components/search-result-card";
import { EmptySearchState } from "@/components/empty-search-state";
import {
  HospitalIcon,
  ClipboardIcon,
  MapPinIcon,
  UserIcon,
  BookOpenIcon,
} from "@/components/icons";

// FEATURE-002: Universal Healthcare Search Experience. Server Component —
// searchParams is read on the server and rendered as static HTML. This page
// intentionally has no API calls, no database access, and no real search
// logic: every result below is a hardcoded placeholder that establishes the
// layout future backend search will plug into (see the summary at the
// bottom of this file's sibling components for the resource-type shape).
type SearchPageProps = {
  searchParams: Promise<{ q?: string }>;
};

export async function generateMetadata({ searchParams }: SearchPageProps): Promise<Metadata> {
  const { q } = await searchParams;
  const query = q?.trim();
  return {
    title: query ? `Search results for "${query}" — Atlas` : "Search — Atlas",
  };
}

// Placeholder result data per resource type. No real hospital/doctor/report
// data — see individual TODOs below for what a real backend would supply.
const hospitalResults = [
  {
    title: "AIIMS Delhi",
    subtitle: "New Delhi",
    meta: ["Government", "Multi-specialty"],
    slug: "aiims-delhi",
  },
  {
    title: "Apollo Hospitals Delhi",
    subtitle: "New Delhi",
    meta: ["Private", "Multi-specialty"],
    slug: "apollo-hospitals-delhi",
  },
  {
    title: "SMS Hospital Jaipur",
    subtitle: "Jaipur",
    meta: ["Government", "Multi-specialty"],
    slug: "sms-hospital-jaipur",
  },
] as const;

const opdResults = [
  {
    title: "AIIMS Delhi OPD Timings",
    subtitle: "General outpatient department hours and walk-in guidance.",
  },
  {
    title: "Cardiology OPD Schedule",
    subtitle: "Typical outpatient scheduling for cardiology consultations.",
  },
  {
    title: "New Patient Registration Guide",
    subtitle: "What to bring and how registration works for first-time visits.",
  },
] as const;

const departmentResults = [
  { title: "Cardiology", subtitle: "Heart and cardiovascular care." },
  { title: "Orthopedics", subtitle: "Bones, joints, and musculoskeletal care." },
  { title: "Neurology", subtitle: "Brain, spine, and nervous system care." },
] as const;

const guideResults = [
  {
    title: "How OPD Registration Works",
    subtitle: "A walkthrough of what to expect when registering for an outpatient visit.",
  },
  {
    title: "Understanding Blood Test Reports",
    subtitle: "Plain-language explanations of common blood test values.",
  },
  {
    title: "Preparing for Your Hospital Visit",
    subtitle: "What to bring and how to prepare before you arrive.",
  },
] as const;

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q } = await searchParams;
  const query = q?.trim() ?? "";
  const hasQuery = query.length > 0;

  return (
    <main className="flex min-h-screen flex-col gap-10 py-12">
      <Container className="flex flex-col items-center gap-6">
        <SearchBar variant="compact" defaultValue={query} />
        {hasQuery ? (
          <div className="flex flex-col items-center gap-1 text-center">
            <h1 className="text-2xl font-semibold">Search Results</h1>
            <p className="text-muted-foreground">
              Showing results for: <span className="font-medium text-foreground">“{query}”</span>
            </p>
          </div>
        ) : null}
      </Container>

      <Container className="flex flex-col gap-10">
        {hasQuery ? (
          <>
            {/*
              Atlas searches across many kinds of healthcare resources, not
              just hospitals — each section below is a clearly separated
              placeholder category so that becomes obvious immediately.
            */}
            <SearchResultSection
              id="search-hospitals-heading"
              title="Hospitals"
              description="Hospitals matching your search."
            >
              {hospitalResults.map((hospital) => (
                <SearchResultCard
                  key={hospital.title}
                  icon={<HospitalIcon className="size-5" />}
                  title={hospital.title}
                  subtitle={hospital.subtitle}
                  meta={[...hospital.meta]}
                  actions={[
                    { label: "View Hospital", href: `/hospital/${hospital.slug}` },
                    { label: "OPD Information", href: "/opd-information" },
                    { label: "Departments", href: "/find-department" },
                  ]}
                />
              ))}
            </SearchResultSection>

            <SearchResultSection
              id="search-opd-heading"
              title="OPD Information"
              description="Outpatient department timings and registration guidance."
            >
              {opdResults.map((opd) => (
                <SearchResultCard
                  key={opd.title}
                  icon={<ClipboardIcon className="size-5" />}
                  title={opd.title}
                  subtitle={opd.subtitle}
                />
              ))}
            </SearchResultSection>

            <SearchResultSection
              id="search-departments-heading"
              title="Departments"
              description="Hospital departments related to your search."
            >
              {departmentResults.map((department) => (
                <SearchResultCard
                  key={department.title}
                  icon={<MapPinIcon className="size-5" />}
                  title={department.title}
                  subtitle={department.subtitle}
                />
              ))}
            </SearchResultSection>

            <SearchResultSection
              id="search-doctors-heading"
              title="Doctor Directory"
              description="Doctor profiles related to your search."
            >
              {/*
                TODO(data-integrity): doctor information must only ever be
                displayed once it is sourced from verified hospital data.
                No fake doctor names/specializations are used here —
                generic profile placeholders only, on purpose.
              */}
              {[1, 2, 3].map((placeholder) => (
                <SearchResultCard
                  key={placeholder}
                  icon={<UserIcon className="size-5" />}
                  title="Doctor Profile Placeholder"
                  subtitle="Doctor details will appear here once sourced from verified hospital data."
                />
              ))}
            </SearchResultSection>

            <SearchResultSection
              id="search-guides-heading"
              title="Healthcare Guides"
              description="Guides that may help with your search."
            >
              {guideResults.map((guide) => (
                <SearchResultCard
                  key={guide.title}
                  icon={<BookOpenIcon className="size-5" />}
                  title={guide.title}
                  subtitle={guide.subtitle}
                />
              ))}
            </SearchResultSection>
          </>
        ) : (
          <EmptySearchState />
        )}
      </Container>
    </main>
  );
}
