import { Link } from "wouter";
import { Globe } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-muted py-12 mt-auto border-t">
      <div className="container grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="flex flex-col gap-4">
          <Link href="/" className="flex items-center gap-2 text-foreground">
            <div className="bg-primary text-primary-foreground p-1.5 rounded-md">
              <Globe className="h-5 w-5" />
            </div>
            <span className="font-bold text-xl tracking-tight">Atlas</span>
          </Link>
          <p className="text-sm text-muted-foreground">
            A calm, trustworthy front door to the healthcare system. Helping you find hospitals, understand outpatient information, and make sense of medical reports.
          </p>
        </div>
        
        <div>
          <h3 className="font-semibold text-foreground mb-4">Services</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link href="/hospitals" className="hover:text-primary transition-colors">Find a Hospital</Link></li>
            <li><Link href="/guides" className="hover:text-primary transition-colors">OPD Information</Link></li>
            <li><Link href="/reports" className="hover:text-primary transition-colors">Medical Reports</Link></li>
            <li><Link href="/search" className="hover:text-primary transition-colors">Search All</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-foreground mb-4">Resources</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link href="/guides" className="hover:text-primary transition-colors">Healthcare Guides</Link></li>
            <li><Link href="/about" className="hover:text-primary transition-colors">About Atlas</Link></li>
            <li><a href="#" className="hover:text-primary transition-colors">Help Center</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Contact Support</a></li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-foreground mb-4">Legal</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-primary transition-colors">Terms of Service</Link></li>
            <li><a href="#" className="hover:text-primary transition-colors">Data Processing</a></li>
          </ul>
        </div>
      </div>
      
      <div className="container mt-12 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} Atlas Healthcare Navigation. All rights reserved.
        </p>
        <p className="text-xs text-muted-foreground">
          Placeholder data only. Not real medical advice.
        </p>
      </div>
    </footer>
  );
}
