import { TrustBadge } from "./trust-badge";
import { ShieldCheckIcon, LockIcon, HeartHandshakeIcon } from "./icons";

const trustPrinciples = [
  {
    title: "Verified Information",
    description: "Guidance is reviewed for accuracy before it reaches you.",
    icon: <ShieldCheckIcon className="size-5" />,
  },
  {
    title: "Privacy First",
    description: "Your health information stays yours — always.",
    icon: <LockIcon className="size-5" />,
  },
  {
    title: "Patient Focused",
    description: "Every decision starts with what's best for the patient.",
    icon: <HeartHandshakeIcon className="size-5" />,
  },
] as const;

export function TrustSection() {
  return (
    <section aria-labelledby="trust-heading">
      <h2 id="trust-heading" className="text-xl font-semibold">
        Why people trust Atlas
      </h2>
      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {trustPrinciples.map((principle) => (
          <TrustBadge key={principle.title} {...principle} />
        ))}
      </div>
    </section>
  );
}
