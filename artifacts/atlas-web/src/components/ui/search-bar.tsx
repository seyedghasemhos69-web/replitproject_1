import { Input, InputProps } from "@/components/ui/input";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

interface SearchBarProps extends InputProps {
  wrapperClassName?: string;
}

export function SearchBar({ className, wrapperClassName, ...props }: SearchBarProps) {
  // TODO: Add search functionality when hooked up to a real module
  return (
    <div className={cn("relative w-full group", wrapperClassName)}>
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
      <Input
        type="search"
        className={cn("pl-9 bg-muted/50 border-transparent focus-visible:bg-background focus-visible:ring-primary focus-visible:border-primary transition-all", className)}
        {...props}
      />
    </div>
  );
}
