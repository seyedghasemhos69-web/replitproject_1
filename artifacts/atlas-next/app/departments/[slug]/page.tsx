import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/container";
import { SearchResultSection } from "@/components/search-result-section";
import { SearchResultCard } from "@/components/search-result-card";
import { HospitalIcon, ClockIcon, BookOpenIcon } from "@/components/icons";
import { getPublishedDepartmentBySlug, listHospitalsForDepartment } from "@/lib/departments";

// Capability-004: Public Department page. Server Component.
//
// Departments are reusable healthcare specialties — this page only ever
// reads a Department plus its associated hospitals, it never duplicates
// department content into hospital pages.
type DepartmentPageProps = {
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

export async function generateMetadata({ params }: DepartmentPageProps): Promise<Metadata> {
  const { slug } = await params;

  try {
    const department = await getPublishedDepartmentBySlug(slug);
    if (!department) {
      return { title: "Department Not Found | Atlas" };
    }
    return {
      title: department.seoTitle || `${department.name} | Atlas`,
      description: department.seoDescription || department.summary,
    };
  } catch {
    // Metadata generation must never throw — fall back to a generic title
    // and let the page body's own error handling surface the real error.
    return { title: "Department | Atlas" };
  }
}

export default async function DepartmentPage({ params }: DepartmentPageProps) {
  const { slug } = await params;
  const department = await getPublishedDepartmentBySlug(slug);

  if (!department) {
    notFound();
  }

  const relatedHospitals = await listHospitalsForDepartment(department.id);

  return (
    <main className="flex min-h-screen flex-col gap-10 py-10">
      <Container className="flex flex-col gap-4">
        <h1 className="text-3xl font-semibold">{department.name}</h1>
        <p className="max-w-2xl text-muted-foreground">{department.summary}</p>
        <span className="flex items-center gap-1 text-sm text-muted-foreground">
          <ClockIcon className="size-4" />
          Last verified: {formatDate(department.lastVerifiedAt)}
        </span>
      </Container>

      <Container>
        <section aria-labelledby="department-overview-heading">
          <h2 id="department-overview-heading" className="text-xl font-semibold">
            Overview
          </h2>
          <div className="mt-3 max-w-3xl whitespace-pre-wrap rounded-xl border border-border bg-card p-6 text-card-foreground">
            {department.overview}
          </div>
        </section>
      </Container>

      <Container>
        <section aria-labelledby="department-treats-heading">
          <h2 id="department-treats-heading" className="text-xl font-semibold">
            What It Treats
          </h2>
          <p className="mt-3 max-w-2xl whitespace-pre-wrap text-muted-foreground">
            {department.whatItTreats}
          </p>
        </section>
      </Container>

      <Container>
        <section aria-labelledby="department-symptoms-heading">
          <h2 id="department-symptoms-heading" className="text-xl font-semibold">
            Common Symptoms
          </h2>
          <p className="mt-3 max-w-2xl whitespace-pre-wrap text-muted-foreground">
            {department.commonSymptoms}
          </p>
        </section>
      </Container>

      <Container>
        <section aria-labelledby="department-when-to-visit-heading">
          <h2 id="department-when-to-visit-heading" className="text-xl font-semibold">
            When to Visit
          </h2>
          <p className="mt-3 max-w-2xl whitespace-pre-wrap text-muted-foreground">
            {department.whenToVisit}
          </p>
        </section>
      </Container>

      <Container>
        <section aria-labelledby="department-procedures-heading">
          <h2 id="department-procedures-heading" className="text-xl font-semibold">
            Common Procedures
          </h2>
          <p className="mt-3 max-w-2xl whitespace-pre-wrap text-muted-foreground">
            {department.commonProcedures}
          </p>
        </section>
      </Container>

      <Container>
        <SearchResultSection
          id="department-related-hospitals-heading"
          title="Available At"
          description="Hospitals that offer this department."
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
            <p className="text-muted-foreground">
              This department isn&apos;t linked to a hospital yet.
            </p>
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
