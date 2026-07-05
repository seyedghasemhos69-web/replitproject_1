import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/container";
import { SearchResultSection } from "@/components/search-result-section";
import { SearchResultCard } from "@/components/search-result-card";
import { HospitalIcon, ClockIcon, BookOpenIcon } from "@/components/icons";
import { getPublishedGuideBySlug, listHospitalsForGuide } from "@/lib/guides";

// Capability-003, Phase 7: Public Guide page. Server Component.
//
// Guides are reusable healthcare knowledge objects — this page only ever
// reads a Guide plus its associated hospitals, it never duplicates guide
// content into hospital pages. "Related Guides" is an explicit placeholder
// per the spec (no relatedness concept exists yet).
type GuidePageProps = {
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

export async function generateMetadata({ params }: GuidePageProps): Promise<Metadata> {
  const { slug } = await params;

  try {
    const guide = await getPublishedGuideBySlug(slug);
    if (!guide) {
      return { title: "Guide Not Found | Atlas" };
    }
    return {
      title: `${guide.title} | Atlas`,
      description: guide.seoDescription || guide.summary,
    };
  } catch {
    // Metadata generation must never throw — fall back to a generic title
    // and let the page body's own error handling surface the real error.
    return { title: "Guide | Atlas" };
  }
}

export default async function GuidePage({ params }: GuidePageProps) {
  const { slug } = await params;
  const guide = await getPublishedGuideBySlug(slug);

  if (!guide) {
    notFound();
  }

  const relatedHospitals = await listHospitalsForGuide(guide.id);

  return (
    <main className="flex min-h-screen flex-col gap-10 py-10">
      <Container className="flex flex-col gap-4">
        <span className="w-fit rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
          {guide.category}
        </span>
        <h1 className="text-3xl font-semibold">{guide.title}</h1>
        <p className="max-w-2xl text-muted-foreground">{guide.summary}</p>
        <span className="flex items-center gap-1 text-sm text-muted-foreground">
          <ClockIcon className="size-4" />
          Last verified: {formatDate(guide.lastVerifiedAt)}
        </span>
      </Container>

      <Container>
        <section aria-labelledby="guide-content-heading">
          <h2 id="guide-content-heading" className="sr-only">
            Guide Content
          </h2>
          <div className="max-w-3xl whitespace-pre-wrap rounded-xl border border-border bg-card p-6 text-card-foreground">
            {guide.content}
          </div>
        </section>
      </Container>

      <Container>
        <SearchResultSection
          id="guide-related-hospitals-heading"
          title="Related Hospitals"
          description="Hospitals where this guide applies."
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
            <p className="text-muted-foreground">This guide isn&apos;t linked to a hospital yet.</p>
          )}
        </SearchResultSection>
      </Container>

      <Container>
        <section aria-labelledby="guide-related-guides-heading">
          <h2 id="guide-related-guides-heading" className="text-xl font-semibold">
            Related Guides
          </h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Related guide recommendations aren&apos;t available yet — this section is a placeholder
            until a relatedness concept is designed.
          </p>
        </section>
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
