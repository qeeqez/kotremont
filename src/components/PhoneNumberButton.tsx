import classNames from "classnames";

import WhatsappIcon from "../assets/whatsapp.svg?react";
import TelegramIcon from "../assets/telegram.svg?react";

interface PhoneNumberButtonProps {
  href: string;
  text?: string;
  forceText?: boolean;
  icon?: "whatsapp" | "telegram" | "phone";
  className?: string;
}

export function PhoneNumberButton({href, text, forceText = false, icon, className}: PhoneNumberButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      aria-label={icon ?? "phone number"}
      className={classNames(
        "flex flex-row items-center justify-center w-full",
        "h-16 p-6 space-x-2",
        "font-black text-xl text-nowrap",
        "hover:underline",
        className
      )}>
      {icon === "whatsapp" && <WhatsappIcon className="h-6 w-6"/>}
      {icon === "telegram" && <TelegramIcon className="h-6 w-6"/>}
      {text &&
          <div className={classNames(
            !forceText && "hidden md:block"
          )}>{text}</div>
      }
    </a>
  )
}
