import { GuideCard } from "./guide-card";

// Placeholder-only content. Per FEATURE-001, no real guide pages exist —
// these cards intentionally have no links.
const guides = [
  {
    title: "How OPD Registration Works",
    description: "A walkthrough of what to expect when registering for an outpatient visit.",
  },
  {
    title: "Understanding Blood Test Reports",
    description: "Plain-language explanations of common blood test values.",
  },
  {
    title: "Preparing for Your Hospital Visit",
    description: "What to bring and how to prepare before you arrive.",
  },
] as const;

export function HealthcareGuides() {
  return (
    <section aria-labelledby="healthcare-guides-heading">
      <h2 id="healthcare-guides-heading" className="text-xl font-semibold">
        Popular Healthcare Guides
      </h2>
      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {guides.map((guide) => (
          <GuideCard key={guide.title} {...guide} />
        ))}
      </div>
    </section>
  );
}
