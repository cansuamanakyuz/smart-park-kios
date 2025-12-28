import * as React from "react";

import { cn } from "@/lib/utils";

export interface InputProps extends React.ComponentProps<"input"> {
  variant?: 'default' | 'plate';
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, variant = 'default', ...props }, ref) => {
    const variants = {
      default: "h-12 bg-input text-foreground",
      plate: "h-20 bg-secondary text-foreground text-3xl font-mono font-bold text-center tracking-[0.2em] uppercase placeholder:text-muted-foreground/50 placeholder:tracking-[0.1em]"
    };

    return (
      <input
        type={type}
        className={cn(
          "flex w-full rounded-lg border-2 border-border px-4 py-3 ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:border-primary disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200",
          variants[variant],
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export { Input };
