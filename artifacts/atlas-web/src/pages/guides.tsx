import { BookOpen } from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { PageHeader } from "@/components/ui/page-header";
import { SearchBar } from "@/components/ui/search-bar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Guides() {
  return (
    <PageContainer>
      <PageHeader 
        title="Healthcare Guides & OPD Information" 
        description="Clear, accessible information on medical procedures, outpatient departments, and how to prepare."
      />
      
      <div className="max-w-xl mb-12">
        <SearchBar placeholder="Search for a procedure, department, or guide..." />
      </div>

      <div className="space-y-12">
        <section>
          <h2 className="text-2xl font-semibold mb-6 border-b pb-2">Preparation Guides</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <Card key={i} className="hover-elevate transition-all border-muted cursor-pointer">
                <CardHeader>
                  <CardTitle className="text-lg">Preparation Guide Placeholder {i}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm">Brief description of the guide contents and what the patient will learn from reading it.</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-6 border-b pb-2">OPD Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <Card key={`opd-${i}`} className="hover-elevate transition-all border-muted cursor-pointer">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-primary/10 text-primary rounded-lg">
                      <BookOpen className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-medium text-muted-foreground">Department Info</span>
                  </div>
                  <CardTitle className="text-lg">OPD Guide Placeholder {i}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm">Information about registration, waiting times, and what to bring for this specific outpatient department.</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </PageContainer>
  );
}
