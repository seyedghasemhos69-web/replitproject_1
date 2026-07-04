import { PageContainer } from "@/components/layout/PageContainer";
import { PageHeader } from "@/components/ui/page-header";

export default function Privacy() {
  return (
    <PageContainer>
      <PageHeader title="Privacy Policy" />
      
      <div className="prose prose-slate dark:prose-invert max-w-3xl">
        <p className="lead">Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
        
        <h2>1. Introduction</h2>
        <p>
          This is a placeholder privacy policy. In a real application, this document would detail how Atlas
          collects, uses, and protects personal and health data in compliance with relevant healthcare
          data protection regulations (such as HIPAA, GDPR, etc.).
        </p>

        <h2>2. Data Collection</h2>
        <p>
          Placeholder text describing what data is collected. For example: account information, search queries,
          uploaded medical reports, and usage analytics.
        </p>

        <h2>3. Data Usage</h2>
        <p>
          Placeholder text describing how the collected data is used to provide the service, improve the platform,
          and communicate with users.
        </p>

        <h2>4. Data Protection</h2>
        <p>
          Placeholder text detailing security measures, encryption standards, and access controls implemented
          to safeguard sensitive health information.
        </p>

        <h2>5. Your Rights</h2>
        <p>
          Placeholder text explaining user rights regarding data access, modification, deletion, and export.
        </p>
      </div>
    </PageContainer>
  );
}
