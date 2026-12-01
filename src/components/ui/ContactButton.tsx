import React from "react";
import {Button} from "@/components/ui/button";

interface ContactButtonProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: "whatsapp" | "telegram" | "instagram";
  icon?: React.ReactNode;
  label?: string;
}

export function ContactButton({variant, icon, label, ...props}: ContactButtonProps) {
  return (
    <Button asChild variant={variant ?? "contact"} size={label ? "default" : "icon"}>
      <a target="_blank" rel="noopener noreferrer" {...props}>
        {icon}
        {label}
      </a>
    </Button>
  );
}
