import {cn} from "@/lib/utils";
import React from "react";
import {Button} from "@/components/ui/button";

interface ContactButtonProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: "whatsapp" | "telegram" | "instagram";
  icon?: React.ReactNode;
  label?: string;
}

export function ContactButton({className, variant, icon, label, ...props}: ContactButtonProps) {
  const variantStyles = {
    whatsapp: "hover:bg-[#25D366]",
    telegram: "hover:bg-[#0088cc]",
    instagram: "hover:bg-gradient-to-tr from-[#ffd600] via-[#ff0069] to-[#7638fa]",
  };

  return (
    <Button
      asChild
      variant="ghost"
      size={label ? "default" : "icon"}
      className={cn("rounded-full font-bold", "hover:shadow-md", variant && variantStyles[variant], className)}
    >
      <a target="_blank" rel="noopener noreferrer" {...props}>
        {icon}
        {label}
      </a>
    </Button>
  );
}
