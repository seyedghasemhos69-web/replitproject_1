import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/container";
import { SearchResultSection } from "@/components/search-result-section";
import { SearchResultCard } from "@/components/search-result-card";
import { FlaskIcon, ClockIcon, BookOpenIcon, MapPinIcon, AlertTriangleIcon } from "@/components/icons";
import {
  getPublishedMedicalKnowledgeBySlug,
  listDepartmentsForKnowledge,
  listGuidesForKnowledge,
} from "@/lib/medical-knowledge";

// Capability-006: Public Medical Knowledge page. Server Component.
//
// EDUCATIONAL INFORMATION ONLY. This page never renders patient-specific
// data, report values/ranges, or a diagnosis — only what the test/procedure
// is, why it's done, how to prepare, and how it's performed. The
// disclaimer footer below is required on every render of this page.
//
// This entity is intentionally NOT linked from the Homepage or Hospital
// pages (Capability-006 only integrates with Search) and has no
// relationship to Hospital — only to Department and Guide.
type MedicalKnowledgePageProps = {
  params: Promise<{ slug: string }>;
};

const KNOWLEDGE_TYPE_LABELS: Record<string, string> = {
  LABORATORY_TEST: "Laboratory Test",
  IMAGING: "Imaging",
  DIAGNOSTIC_PROCEDURE: "Diagnostic Procedure",
  SCREENING: "Screening",
  MEASUREMENT: "Measurement",
};

function formatDate(value: string | null | undefined): string {
  if (!value) return "Not yet verified";
  return new Date(value).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export async function generateMetadata({ params }: MedicalKnowledgePageProps): Promise<Metadata> {
  const { slug } = await params;

  try {
    const entry = await getPublishedMedicalKnowledgeBySlug(slug);
    if (!entry) {
      return { title: "Medical Knowledge Not Found | Atlas" };
    }
    return {
      title: entry.seoTitle || `${entry.name} | Atlas`,
      description: entry.seoDescription || entry.summary,
    };
  } catch {
    // Metadata generation must never throw — fall back to a generic title
    // and let the page body's own error handling surface the real error.
    return { title: "Medical Knowledge | Atlas" };
  }
}

export default async function MedicalKnowledgePage({ params }: MedicalKnowledgePageProps) {
  const { slug } = await params;
  const entry = await getPublishedMedicalKnowledgeBySlug(slug);

  if (!entry) {
    notFound();
  }

  const [relatedDepartments, relatedGuides] = await Promise.all([
    listDepartmentsForKnowledge(entry.id),
    listGuidesForKnowledge(entry.id),
  ]);

  return (
    <main className="flex min-h-screen flex-col gap-10 py-10">
      <Container className="flex flex-col gap-4">
        <span className="w-fit rounded-full bg-muted px-3 py-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {KNOWLEDGE_TYPE_LABELS[entry.knowledgeType] ?? entry.knowledgeType}
        </span>
        <h1 className="text-3xl font-semibold">{entry.name}</h1>
        <p className="max-w-2xl text-muted-foreground">{entry.summary}</p>
        <span className="flex items-center gap-1 text-sm text-muted-foreground">
          <ClockIcon className="size-4" />
          Last verified: {formatDate(entry.lastVerifiedAt)}
        </span>
      </Container>

      <Container>
        <section aria-labelledby="knowledge-overview-heading">
          <h2 id="knowledge-overview-heading" className="text-xl font-semibold">
            Overview
          </h2>
          <div className="mt-3 max-w-3xl whitespace-pre-wrap rounded-xl border border-border bg-card p-6 text-card-foreground">
            {entry.overview}
          </div>
        </section>
      </Container>

      <Container>
        <section aria-labelledby="knowledge-purpose-heading">
          <h2 id="knowledge-purpose-heading" className="text-xl font-semibold">
            Purpose
          </h2>
          <p className="mt-3 max-w-2xl whitespace-pre-wrap text-muted-foreground">{entry.purpose}</p>
        </section>
      </Container>

      <Container>
        <section aria-labelledby="knowledge-preparation-heading">
          <h2 id="knowledge-preparation-heading" className="text-xl font-semibold">
            Preparation
          </h2>
          <p className="mt-3 max-w-2xl whitespace-pre-wrap text-muted-foreground">
            {entry.preparation}
          </p>
        </section>
      </Container>

      <Container>
        <section aria-labelledby="knowledge-how-performed-heading">
          <h2 id="knowledge-how-performed-heading" className="text-xl font-semibold">
            How It Is Performed
          </h2>
          <p className="mt-3 max-w-2xl whitespace-pre-wrap text-muted-foreground">
            {entry.howItIsPerformed}
          </p>
        </section>
      </Container>

      <Container>
        <SearchResultSection
          id="knowledge-related-departments-heading"
          title="Related Departments"
          description="Departments this test or procedure is commonly associated with."
        >
          {relatedDepartments.length > 0 ? (
            relatedDepartments.map((department) => (
              <SearchResultCard
                key={department.id}
                icon={<MapPinIcon className="size-5" />}
                title={department.name}
                subtitle={department.summary}
                actions={[{ label: "View Department", href: `/departments/${department.slug}` }]}
              />
            ))
          ) : (
            <p className="text-muted-foreground">Not yet linked to a department.</p>
          )}
        </SearchResultSection>
      </Container>

      <Container>
        <SearchResultSection
          id="knowledge-related-guides-heading"
          title="Related Guides"
          description="Guides that may help you understand this further."
        >
          {relatedGuides.length > 0 ? (
            relatedGuides.map((guide) => (
              <SearchResultCard
                key={guide.id}
                icon={<BookOpenIcon className="size-5" />}
                title={guide.title}
                subtitle={guide.summary}
                meta={[guide.category]}
                actions={[{ label: "View Guide", href: `/guides/${guide.slug}` }]}
              />
            ))
          ) : (
            <p className="text-muted-foreground">Not yet linked to a guide.</p>
          )}
        </SearchResultSection>
      </Container>

      <Container>
        <div
          role="note"
          className="flex max-w-3xl items-start gap-3 rounded-xl border border-border bg-muted p-4 text-sm text-muted-foreground"
        >
          <AlertTriangleIcon className="mt-0.5 size-4 shrink-0" />
          <p>
            This information is provided for educational purposes only and should not replace
            professional medical advice, diagnosis or treatment. Always consult a qualified
            healthcare professional regarding your own medical condition.
          </p>
        </div>
      </Container>

      <Container>
        <Link
          href="/"
          className="inline-flex w-fit items-center gap-2 text-sm font-medium text-primary hover:underline"
        >
          <FlaskIcon className="size-4" />
          Back to Home
        </Link>
      </Container>
    </main>
  );
}
