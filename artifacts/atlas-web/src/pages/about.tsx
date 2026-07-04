import { PageContainer } from "@/components/layout/PageContainer";
import { PageHeader } from "@/components/ui/page-header";
import { ShieldCheck, HeartPulse, Building2 } from "lucide-react";

export default function About() {
  return (
    <PageContainer>
      <PageHeader 
        title="About Atlas" 
        description="Our mission is to make healthcare navigation clear, calm, and accessible to everyone."
      />
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 mb-16">
        <div className="space-y-4">
          <div className="bg-primary/10 text-primary w-12 h-12 rounded-xl flex items-center justify-center">
            <HeartPulse className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-semibold">Patient First</h3>
          <p className="text-muted-foreground">We design everything around the patient experience, minimizing anxiety and maximizing clarity.</p>
        </div>
        
        <div className="space-y-4">
          <div className="bg-primary/10 text-primary w-12 h-12 rounded-xl flex items-center justify-center">
            <Building2 className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-semibold">System Wide</h3>
          <p className="text-muted-foreground">We connect the dots between fragmented healthcare systems to provide a unified experience.</p>
        </div>
        
        <div className="space-y-4">
          <div className="bg-primary/10 text-primary w-12 h-12 rounded-xl flex items-center justify-center">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-semibold">Secure by Design</h3>
          <p className="text-muted-foreground">Privacy and security are not afterthoughts. They are the foundation of everything we build.</p>
        </div>
      </div>

      <div className="prose prose-slate dark:prose-invert max-w-3xl">
        <h2>The Atlas Platform</h2>
        <p>
          This is a placeholder for the company description. Atlas is envisioned as a front door to healthcare.
          The platform will integrate with various medical APIs to provide real-time hospital data, guide navigation,
          and secure report parsing.
        </p>
        <p>
          Currently, this is a demonstration shell. No real medical data is being processed, and all information shown
          is for illustrative purposes only.
        </p>
      </div>
    </PageContainer>
  );
}
