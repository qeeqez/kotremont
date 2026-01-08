import { cn } from "@/lib/utils";
import React from "react";

interface SectionWrapperProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  container?: boolean;
  padded?: boolean;
}

export const SectionWrapper = React.forwardRef<HTMLDivElement, SectionWrapperProps>(
  ({ className, children, container = true, padded = true, ...props }, ref) => {
    return (
      <section
        ref={ref}
        className={cn(
          "relative",
          padded && "py-24 lg:py-32", // Luxury spacing
          className
        )}
        {...props}
      >
        {container ? (
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
            {children}
          </div>
        ) : (
          children
        )}
      </section>
    );
  }
);
SectionWrapper.displayName = "SectionWrapper";
