import { Link } from "wouter";
import { ArrowRight, Building2, FileText, Activity, BookOpen, ShieldCheck, HeartPulse } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { SearchBar } from "@/components/ui/search-bar";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <SectionContainer className="bg-primary/5 pt-16 pb-24 md:pt-24 md:pb-32 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-32 opacity-10 pointer-events-none">
          <HeartPulse className="w-96 h-96 text-primary" />
        </div>
        <div className="max-w-3xl space-y-6 relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground leading-tight">
            Navigate your healthcare <br/><span className="text-primary">with confidence</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl">
            A clear, calm front door to the healthcare system. Find the right hospital, understand outpatient procedures, and make sense of complex medical reports.
          </p>
          <div className="pt-4 max-w-xl flex flex-col sm:flex-row gap-4">
            <SearchBar placeholder="What are you looking for today?" className="h-12 text-base" />
            <Button size="lg" className="h-12 px-8">Search</Button>
          </div>
        </div>
      </SectionContainer>

      {/* How can Atlas help you today? (Quick Action Cards) */}
      <SectionContainer>
        <div className="mb-10 text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold mb-4 tracking-tight">How can Atlas help you today?</h2>
          <p className="text-muted-foreground">Select an option below to find information, services, and guidance tailored to your needs.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <QuickActionCard 
            title="Find a Hospital" 
            description="Search and compare medical facilities by specialty, location, and ratings."
            icon={<Building2 className="w-8 h-8 text-blue-500" />}
            href="/hospitals"
          />
          <QuickActionCard 
            title="OPD Information" 
            description="Understand outpatient department schedules, procedures, and what to expect."
            icon={<Activity className="w-8 h-8 text-green-500" />}
            href="/guides"
          />
          <QuickActionCard 
            title="Hospital Guides" 
            description="Read comprehensive guides on navigating specific hospital systems."
            icon={<BookOpen className="w-8 h-8 text-orange-500" />}
            href="/guides"
          />
          <QuickActionCard 
            title="Understand Reports" 
            description="Get help making sense of medical jargon and lab test results."
            icon={<FileText className="w-8 h-8 text-purple-500" />}
            href="/reports"
          />
        </div>
      </SectionContainer>

      {/* Featured Hospitals */}
      <SectionContainer className="bg-muted/30">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <h2 className="text-3xl font-bold mb-2 tracking-tight">Featured Hospitals</h2>
            <p className="text-muted-foreground">Top-rated facilities for specialized care.</p>
          </div>
          <Button variant="outline" asChild>
            <Link href="/hospitals">View All Hospitals <ArrowRight className="ml-2 w-4 h-4" /></Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <HospitalCard name="Regional General Hospital" type="Public • Multi-specialty" rating="4.8" distance="2.5 km" />
          <HospitalCard name="City Heart Institute" type="Private • Cardiology" rating="4.9" distance="4.1 km" />
          <HospitalCard name="Metro Children's Care" type="Public • Pediatrics" rating="4.7" distance="6.8 km" />
        </div>
      </SectionContainer>

      {/* Popular Healthcare Guides */}
      <SectionContainer>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <h2 className="text-3xl font-bold mb-2 tracking-tight">Popular Healthcare Guides</h2>
            <p className="text-muted-foreground">Clear, simple explanations of complex medical processes.</p>
          </div>
          <Button variant="outline" asChild>
            <Link href="/guides">View All Guides <ArrowRight className="ml-2 w-4 h-4" /></Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <GuideCard 
            title="What to bring for an MRI scan" 
            description="A complete checklist of documents, preparations, and what to expect during your first MRI appointment."
            category="Preparation"
            readTime="5 min read"
          />
          <GuideCard 
            title="Understanding Complete Blood Count (CBC)" 
            description="Break down the jargon in your blood test results. Learn what hemoglobin, WBC, and platelets mean."
            category="Lab Results"
            readTime="8 min read"
          />
          <GuideCard 
            title="Navigating the Outpatient Department (OPD)" 
            description="Step-by-step guide from registration to consultation. How to save time and reduce anxiety."
            category="Hospital Navigation"
            readTime="6 min read"
          />
          <GuideCard 
            title="Questions to ask your cardiologist" 
            description="A printable list of important questions to ask during your heart consultation."
            category="Consultation"
            readTime="4 min read"
          />
        </div>
      </SectionContainer>

      {/* Trust & Privacy */}
      <SectionContainer className="bg-primary text-primary-foreground">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <ShieldCheck className="w-16 h-16 mb-6 opacity-90" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">Your health data is private and secure</h2>
            <p className="text-primary-foreground/80 text-lg mb-8">
              We believe healthcare information should be clear, but never compromised. Atlas employs bank-grade security and strict privacy protocols to ensure your data stays yours.
            </p>
            <Button variant="secondary" size="lg" asChild>
              <Link href="/privacy">Read our Privacy Policy</Link>
            </Button>
          </div>
          <div className="bg-background/10 rounded-2xl p-8 backdrop-blur-sm border border-primary-foreground/10">
            <ul className="space-y-6">
              <li className="flex gap-4">
                <div className="bg-background/20 p-2 rounded-full h-fit">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg">No third-party sharing</h4>
                  <p className="text-primary-foreground/70 text-sm">We never sell or share your personal health data with advertisers or third parties.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="bg-background/20 p-2 rounded-full h-fit">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg">End-to-end encryption</h4>
                  <p className="text-primary-foreground/70 text-sm">All medical reports and queries are encrypted in transit and at rest.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="bg-background/20 p-2 rounded-full h-fit">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg">You control your data</h4>
                  <p className="text-primary-foreground/70 text-sm">Download or delete your entire history at any time with a single click.</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </SectionContainer>
    </div>
  );
}

function QuickActionCard({ title, description, icon, href }: { title: string, description: string, icon: React.ReactNode, href: string }) {
  return (
    <Link href={href}>
      <Card className="h-full hover-elevate transition-all border-muted hover:border-primary/50 cursor-pointer group">
        <CardHeader>
          <div className="mb-4 bg-muted/50 w-14 h-14 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
            {icon}
          </div>
          <CardTitle className="text-xl">{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">{description}</p>
        </CardContent>
        <CardFooter>
          <span className="text-primary font-medium text-sm flex items-center group-hover:underline">
            Explore <ArrowRight className="ml-1 w-3 h-3 transition-transform group-hover:translate-x-1" />
          </span>
        </CardFooter>
      </Card>
    </Link>
  );
}

function HospitalCard({ name, type, rating, distance }: { name: string, type: string, rating: string, distance: string }) {
  return (
    <Card className="overflow-hidden flex flex-col hover-elevate border-muted transition-all cursor-pointer">
      <div className="h-40 bg-muted flex items-center justify-center relative">
        <Building2 className="w-12 h-12 text-muted-foreground/30" />
        <div className="absolute top-3 right-3 bg-background/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-medium border shadow-sm">
          {distance}
        </div>
      </div>
      <CardHeader className="flex-1">
        <div className="flex justify-between items-start gap-2 mb-1">
          <CardTitle className="text-lg leading-tight">{name}</CardTitle>
          <div className="flex items-center gap-1 bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-400 px-2 py-0.5 rounded text-sm font-semibold shrink-0">
            ★ {rating}
          </div>
        </div>
        <CardDescription>{type}</CardDescription>
      </CardHeader>
    </Card>
  );
}

function GuideCard({ title, description, category, readTime }: { title: string, description: string, category: string, readTime: string }) {
  return (
    <Card className="hover-elevate transition-all border-muted cursor-pointer flex flex-col">
      <CardHeader>
        <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground mb-2">
          <span className="bg-primary/10 text-primary px-2 py-1 rounded-md">{category}</span>
          <span>•</span>
          <span>{readTime}</span>
        </div>
        <CardTitle className="text-xl leading-snug">{title}</CardTitle>
      </CardHeader>
      <CardContent className="flex-1">
        <p className="text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}
