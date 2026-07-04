import { PageContainer } from "@/components/layout/PageContainer";
import { PageHeader } from "@/components/ui/page-header";

export default function Terms() {
  return (
    <PageContainer>
      <PageHeader title="Terms of Service" />
      
      <div className="prose prose-slate dark:prose-invert max-w-3xl">
        <p className="lead">Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
        
        <h2>1. Acceptance of Terms</h2>
        <p>
          This is a placeholder terms of service document. By accessing or using the Atlas platform,
          you agree to be bound by these terms.
        </p>

        <h2>2. Medical Disclaimer</h2>
        <p>
          <strong>ATLAS DOES NOT PROVIDE MEDICAL ADVICE.</strong> The content, guides, and report
          explanations provided by Atlas are for informational purposes only and are not intended
          to substitute for professional medical advice, diagnosis, or treatment. Always seek the
          advice of your physician or other qualified health provider with any questions you may have
          regarding a medical condition.
        </p>

        <h2>3. User Responsibilities</h2>
        <p>
          Placeholder text detailing expectations of user behavior, account security, and acceptable
          use of the platform.
        </p>

        <h2>4. Limitation of Liability</h2>
        <p>
          Placeholder text limiting the liability of Atlas for any damages arising from the use or
          inability to use the service.
        </p>
      </div>
    </PageContainer>
  );
}
