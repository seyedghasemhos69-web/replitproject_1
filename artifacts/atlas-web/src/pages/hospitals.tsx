import { Building2 } from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { PageHeader } from "@/components/ui/page-header";
import { SearchBar } from "@/components/ui/search-bar";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function Hospitals() {
  return (
    <PageContainer>
      <PageHeader 
        title="Find a Hospital" 
        description="Search our directory of healthcare facilities. Filter by specialty, location, and services offered."
      />
      
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <SearchBar placeholder="Search by hospital name or specialty..." className="max-w-md" />
        <Button variant="outline">Filters</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <Card key={i} className="hover-elevate transition-all border-muted cursor-pointer">
            <div className="h-32 bg-muted flex items-center justify-center relative">
              <Building2 className="w-8 h-8 text-muted-foreground/30" />
            </div>
            <CardHeader>
              <CardTitle className="text-lg">Placeholder Hospital {i}</CardTitle>
              <CardDescription>General specialty • {i * 1.5} km away</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
      
      <div className="mt-12 text-center">
        <Button variant="outline" className="min-w-48">Load More</Button>
      </div>
    </PageContainer>
  );
}
