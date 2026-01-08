import { cn } from "@/lib/utils";
import React from "react";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: "bloated" | "flat" | "frosted";
  hoverEffect?: boolean;
}

export const GlassCard = React.forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className, children, variant = "frosted", hoverEffect = true, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "relative overflow-hidden rounded-3xl", // More rounded for modern feel
          "transition-all duration-500 ease-out", // Smoother transition
          
          // Base styles per variant
          variant === "frosted" && [
            "bg-white/60 backdrop-blur-xl",
            "border border-white/40",
            "shadow-glass-sm"
          ],
          variant === "bloated" && [
             "bg-gradient-to-br from-white/90 to-white/50 backdrop-blur-2xl",
             "border border-white/60",
             "shadow-xl shadow-black/5"
          ],
          variant === "flat" && [
             "bg-white border border-slate-100",
             "shadow-sm"
          ],

          // Inner highlight for glass effect
          variant !== "flat" && "before:pointer-events-none before:absolute before:inset-0 before:rounded-3xl before:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.4)]",
          
          // Hover effects
          hoverEffect && [
            "hover:-translate-y-1 hover:shadow-glass-md",
            "hover:border-kot-orange/20",
            "group"
          ],
          
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);
GlassCard.displayName = "GlassCard";
