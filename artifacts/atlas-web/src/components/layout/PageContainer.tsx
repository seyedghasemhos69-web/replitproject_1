import { cn } from "@/lib/utils";

interface PageContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function PageContainer({ className, children, ...props }: PageContainerProps) {
  return (
    <div className={cn("container py-8 md:py-12 animate-in fade-in duration-500", className)} {...props}>
      {children}
    </div>
  );
}
