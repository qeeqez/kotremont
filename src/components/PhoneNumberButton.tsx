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
        "space-x-2",
        "h-14 xxs:h-16 p-4 xs:p-6",
        "text-base xxs:text-xl",
        "font-black text-nowrap",
        "hover:underline",
        className
      )}>
      {icon === "whatsapp" && <WhatsappIcon className="h-5 w-5 xxs:h-6 xxs:w-6"/>}
      {icon === "telegram" && <TelegramIcon className="h-5 w-5 xxs:h-6 xxs:w-6"/>}
      {text &&
          <div className={classNames(
            !forceText && "hidden md:block"
          )}>{text}</div>
      }
    </a>
  )
}
