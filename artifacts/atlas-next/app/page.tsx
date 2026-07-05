import { Container } from "@/components/container";
import { HeroSearch } from "@/components/hero-search";
import { QuickActions } from "@/components/quick-actions";
import { PopularSearches } from "@/components/popular-searches";
import { FeaturedHospitals } from "@/components/featured-hospitals";
import { TrustSection } from "@/components/trust-section";
import { HealthcareGuides } from "@/components/healthcare-guides";
import { ComingSoon } from "@/components/coming-soon";
import { Footer } from "@/components/footer";
import { listFeaturedHospitals } from "@/lib/hospitals";

// Server Component (default — no "use client" directive). FEATURE-001:
// Atlas Homepage Experience, extended in Capability-002 with a real
// "Featured Hospitals" section sourced from the database. Everything else
// on this page remains placeholder content — no auth, no other real
// business data.
export default async function Home() {
  const featuredHospitals = await listFeaturedHospitals(4);

  return (
    <>
      <main className="flex flex-col gap-16 pb-16 sm:gap-20">
        <Container>
          <HeroSearch />
        </Container>
        <Container>
          <QuickActions />
        </Container>
        <Container>
          <PopularSearches />
        </Container>
        <Container>
          <FeaturedHospitals hospitals={featuredHospitals} />
        </Container>
        <Container>
          <TrustSection />
        </Container>
        <Container>
          <HealthcareGuides />
        </Container>
        <Container>
          <ComingSoon />
        </Container>
      </main>
      <Footer />
    </>
  );
}
