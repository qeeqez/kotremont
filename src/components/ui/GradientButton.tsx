import { cn } from "@/lib/utils";
import React from "react";

interface GradientButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg" | "xl";
}

export const GradientButton = React.forwardRef<HTMLButtonElement, GradientButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "group relative inline-flex items-center justify-center overflow-hidden rounded-full font-medium transition-all duration-300",
          "active:scale-[0.98]", // Subtler click effect
          
          // Focus
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kot-orange/50 focus-visible:ring-offset-2",
          
          // Sizes
          size === "sm" && "h-9 px-4 text-xs tracking-wide uppercase font-semibold",
          size === "md" && "h-11 px-6 text-sm",
          size === "lg" && "h-14 px-8 text-base",
          size === "xl" && "h-16 px-10 text-lg",
          
          // Variants
          variant === "primary" && [
            "bg-kot-navy text-white",
            "hover:bg-kot-navy/90 hover:shadow-glow", // Glow on hover
            "after:absolute after:inset-0 after:bg-gradient-to-r after:from-transparent after:via-white/10 after:to-transparent after:-translate-x-full after:animate-shimmer"
          ],
          variant === "secondary" && [
             "bg-white text-kot-navy border border-slate-200",
             "hover:bg-slate-50 hover:border-slate-300 shadow-sm"
          ],
          variant === "outline" && [
             "bg-transparent text-kot-navy border border-kot-navy/20",
             "hover:border-kot-navy/50 hover:bg-kot-navy/5"
          ],
           variant === "ghost" && [
             "bg-transparent text-slate-600",
             "hover:text-kot-navy hover:bg-slate-100/50"
          ],

          className
        )}
        {...props}
      >
        <span className="relative z-10 flex items-center gap-2">{children}</span>
      </button>
    );
  }
);
GradientButton.displayName = "GradientButton";
