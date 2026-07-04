import { PageContainer } from "@/components/layout/PageContainer";
import { PageHeader } from "@/components/ui/page-header";
import { SearchBar } from "@/components/ui/search-bar";
import { EmptyState } from "@/components/ui/empty-state";
import { Search } from "lucide-react";

export default function SearchPage() {
  return (
    <PageContainer>
      <PageHeader 
        title="Search Atlas" 
      />
      
      <div className="max-w-2xl mx-auto mt-8">
        <SearchBar placeholder="Search hospitals, guides, reports, and more..." className="h-14 text-lg" autoFocus />
        
        <div className="mt-16">
          <EmptyState 
            icon={<Search className="w-12 h-12 text-muted-foreground/30" />}
            title="Search for healthcare information"
            description="Type above to find hospitals, read outpatient guides, or learn about medical procedures."
          />
        </div>
      </div>
    </PageContainer>
  );
}
