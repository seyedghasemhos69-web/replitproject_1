import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/container";
import { SearchResultSection } from "@/components/search-result-section";
import { SearchResultCard } from "@/components/search-result-card";
import { HospitalIcon, ClockIcon, BookOpenIcon } from "@/components/icons";
import { getPublishedFacilityBySlug, listHospitalsForFacility } from "@/lib/facilities";

// Capability-005: Public Facility page. Server Component.
//
// Facilities are reusable hospital capabilities (Emergency, Blood Bank,
// Pharmacy, etc.) — this page only ever reads a Facility plus its
// associated hospitals, it never duplicates facility content into hospital
// pages.
type FacilityPageProps = {
  params: Promise<{ slug: string }>;
};

function formatDate(value: string | null | undefined): string {
  if (!value) return "Not yet verified";
  return new Date(value).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export async function generateMetadata({ params }: FacilityPageProps): Promise<Metadata> {
  const { slug } = await params;

  try {
    const facility = await getPublishedFacilityBySlug(slug);
    if (!facility) {
      return { title: "Facility Not Found | Atlas" };
    }
    return {
      title: facility.seoTitle || `${facility.name} | Atlas`,
      description: facility.seoDescription || facility.summary,
    };
  } catch {
    // Metadata generation must never throw — fall back to a generic title
    // and let the page body's own error handling surface the real error.
    return { title: "Facility | Atlas" };
  }
}

export default async function FacilityPage({ params }: FacilityPageProps) {
  const { slug } = await params;
  const facility = await getPublishedFacilityBySlug(slug);

  if (!facility) {
    notFound();
  }

  const relatedHospitals = await listHospitalsForFacility(facility.id);

  return (
    <main className="flex min-h-screen flex-col gap-10 py-10">
      <Container className="flex flex-col gap-4">
        <h1 className="text-3xl font-semibold">{facility.name}</h1>
        <p className="max-w-2xl text-muted-foreground">{facility.summary}</p>
        <span className="flex items-center gap-1 text-sm text-muted-foreground">
          <ClockIcon className="size-4" />
          Last verified: {formatDate(facility.lastVerifiedAt)}
        </span>
      </Container>

      <Container>
        <section aria-labelledby="facility-overview-heading">
          <h2 id="facility-overview-heading" className="text-xl font-semibold">
            Overview
          </h2>
          <div className="mt-3 max-w-3xl whitespace-pre-wrap rounded-xl border border-border bg-card p-6 text-card-foreground">
            {facility.overview}
          </div>
        </section>
      </Container>

      <Container>
        <section aria-labelledby="facility-patient-information-heading">
          <h2 id="facility-patient-information-heading" className="text-xl font-semibold">
            Patient Information
          </h2>
          <p className="mt-3 max-w-2xl whitespace-pre-wrap text-muted-foreground">
            {facility.patientInformation}
          </p>
        </section>
      </Container>

      <Container>
        <SearchResultSection
          id="facility-related-hospitals-heading"
          title="Available At"
          description="Hospitals that offer this facility."
        >
          {relatedHospitals.length > 0 ? (
            relatedHospitals.map((hospital) => (
              <SearchResultCard
                key={hospital.id}
                icon={<HospitalIcon className="size-5" />}
                title={hospital.name}
                subtitle={hospital.city}
                meta={[hospital.hospitalType]}
                actions={[{ label: "View Hospital", href: `/hospitals/${hospital.slug}` }]}
              />
            ))
          ) : (
            <p className="text-muted-foreground">This facility isn&apos;t linked to a hospital yet.</p>
          )}
        </SearchResultSection>
      </Container>

      <Container>
        <Link
          href="/"
          className="inline-flex w-fit items-center gap-2 text-sm font-medium text-primary hover:underline"
        >
          <BookOpenIcon className="size-4" />
          Back to Home
        </Link>
      </Container>
    </main>
  );
}
