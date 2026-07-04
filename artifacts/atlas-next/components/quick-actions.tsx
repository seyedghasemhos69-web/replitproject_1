import { ActionCard } from "./action-card";
import { HospitalIcon, ClipboardIcon, BookOpenIcon, FileTextIcon } from "./icons";

// Placeholder quick-action links. Each destination is a stub page (see
// app/find-hospital, app/opd-information, app/hospital-guides,
// app/understand-medical-reports) rendered via the shared PlaceholderPage
// component — no real content or business logic lives behind them yet.
const quickActions = [
  {
    href: "/find-hospital",
    title: "Find Hospital",
    description: "Search and compare hospitals near you.",
    icon: <HospitalIcon className="size-5" />,
  },
  {
    href: "/opd-information",
    title: "OPD Information",
    description: "Learn how outpatient visits and registration work.",
    icon: <ClipboardIcon className="size-5" />,
  },
  {
    href: "/hospital-guides",
    title: "Hospital Guides",
    description: "Step-by-step guides for common hospital visits.",
    icon: <BookOpenIcon className="size-5" />,
  },
  {
    href: "/understand-medical-reports",
    title: "Understand Medical Reports",
    description: "Plain-language explanations of common test reports.",
    icon: <FileTextIcon className="size-5" />,
  },
] as const;

export function QuickActions() {
  return (
    <section aria-labelledby="quick-actions-heading">
      <h2 id="quick-actions-heading" className="text-xl font-semibold">
        Quick actions
      </h2>
      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {quickActions.map((action) => (
          <ActionCard key={action.href} {...action} />
        ))}
      </div>
    </section>
  );
}
