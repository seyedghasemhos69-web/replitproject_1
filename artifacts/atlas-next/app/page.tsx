import { Container } from "@/components/container";
import { HeroSearch } from "@/components/hero-search";
import { QuickActions } from "@/components/quick-actions";
import { PopularSearches } from "@/components/popular-searches";
import { TrustSection } from "@/components/trust-section";
import { HealthcareGuides } from "@/components/healthcare-guides";
import { ComingSoon } from "@/components/coming-soon";
import { Footer } from "@/components/footer";

// Server Component (default — no "use client" directive). FEATURE-001:
// Atlas Homepage Experience. Purely a user-experience layer: no auth, no
// database access, no API calls, and no real hospital/business data —
// every section below renders static, placeholder content only.
export default function Home() {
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
