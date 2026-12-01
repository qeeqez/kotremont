import {cn} from "@/lib/utils";
import React from "react";

interface GradientButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg" | "xl";
}

export const GradientButton = React.forwardRef<HTMLButtonElement, GradientButtonProps>(
  ({className, variant = "primary", size = "md", children, ...props}, ref) => {
    const sizeStyles = {
      sm: "h-9 px-4 text-xs tracking-wide uppercase font-semibold",
      md: "h-11 px-6 text-sm",
      lg: "h-14 px-8 text-base",
      xl: "h-16 px-10 text-lg",
    };
    const variantStyles = {
      primary: [
        "bg-brand-navy text-white hover:bg-brand-navy/90 hover:shadow-glow",
        "after:absolute after:inset-0 after:bg-gradient-to-r after:from-transparent after:via-white/10 after:to-transparent after:-translate-x-full after:animate-shimmer",
      ],
      secondary: "bg-white text-brand-navy border border-border hover:bg-background hover:border-border shadow-sm",
      outline: "bg-transparent text-brand-navy border border-brand-navy/20 hover:border-brand-navy/50 hover:bg-brand-navy/5",
      ghost: "bg-transparent text-border-dark hover:text-brand-navy hover:bg-muted/50",
    };
    return (
      <button
        ref={ref}
        className={cn(
          "group relative inline-flex items-center justify-center overflow-hidden rounded-full font-medium transition-all duration-300",
          "active:scale-[0.98]", // Subtler click effect

          // Focus
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange/50 focus-visible:ring-offset-2",

          sizeStyles[size],
          variantStyles[variant],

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
