import { cn } from "@/lib/utils";

interface SectionContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  containerClass?: string;
}

export function SectionContainer({ className, containerClass, children, ...props }: SectionContainerProps) {
  return (
    <section className={cn("py-12 md:py-20 w-full", className)} {...props}>
      <div className={cn("container", containerClass)}>
        {children}
      </div>
    </section>
  );
}
