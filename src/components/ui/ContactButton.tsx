import {cn} from "@/lib/utils";
import React from "react";
import {Button} from "@/components/ui/button";

interface ContactButtonProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: "default" | "whatsapp" | "telegram" | "instagram";
  size?: "default" | "icon" | "sm" | "lg";
  icon?: React.ReactNode;
  label?: string;
  hideLabelOnMobile?: boolean;
}

export function ContactButton({
  className,
  variant = "default",
  size = "default",
  icon,
  label,
  hideLabelOnMobile = true,
  ...props
}: ContactButtonProps) {
  const variantStyles = {
    default: "",
    whatsapp: "hover:bg-[#25D366]",
    telegram: "hover:bg-[#0088cc]",
    instagram: "hover:bg-gradient-to-tr from-[#ffd600] via-[#ff0069] to-[#7638fa]",
  };

  const isIconOnly = size === "icon" || !label;

  return (
    <Button
      asChild
      variant="ghost"
      size={size === "default" && !isIconOnly ? "default" : "icon"}
      className={cn(
        "rounded-full font-bold transition-none",
        "hover:shadow-md",
        variantStyles[variant],
      )}
    >
      <a target="_blank" rel="noopener noreferrer" className={className} {...props}>
        {icon}
        {label && <span className={cn(hideLabelOnMobile && "hidden lg:block")}>{label}</span>}
      </a>
    </Button>
  );
}
