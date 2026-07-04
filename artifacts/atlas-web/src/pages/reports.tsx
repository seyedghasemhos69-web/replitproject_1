import { FileText, Upload } from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";

export default function Reports() {
  return (
    <PageContainer>
      <PageHeader 
        title="Understand Medical Reports" 
        description="Upload or enter your medical report details to get a clear, jargon-free explanation."
        action={
          <Button className="gap-2">
            <Upload className="w-4 h-4" /> Upload Report
          </Button>
        }
      />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card className="h-[400px] flex items-center justify-center border-dashed">
            <EmptyState 
              icon={<FileText className="w-12 h-12 text-muted-foreground/50" />}
              title="No reports analyzed yet"
              description="Upload a lab result or medical report to see a simplified explanation here."
              action={<Button variant="secondary">Browse Files</Button>}
            />
          </Card>
        </div>
        
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>How it works</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm text-muted-foreground">
              <div className="flex gap-3">
                <div className="bg-primary/10 text-primary w-6 h-6 rounded-full flex items-center justify-center shrink-0 font-medium text-xs">1</div>
                <p>Upload a clear photo or PDF of your medical report.</p>
              </div>
              <div className="flex gap-3">
                <div className="bg-primary/10 text-primary w-6 h-6 rounded-full flex items-center justify-center shrink-0 font-medium text-xs">2</div>
                <p>Our system analyzes the complex medical jargon.</p>
              </div>
              <div className="flex gap-3">
                <div className="bg-primary/10 text-primary w-6 h-6 rounded-full flex items-center justify-center shrink-0 font-medium text-xs">3</div>
                <p>Get a plain-English explanation of your results.</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-muted/50 border-none">
            <CardHeader>
              <CardTitle className="text-base">Privacy Notice</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">
                Your medical reports are encrypted and processed securely. We do not store your reports permanently unless you choose to save them to your account.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </PageContainer>
  );
}
