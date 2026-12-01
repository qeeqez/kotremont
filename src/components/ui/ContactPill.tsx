import {ContactButton} from "@/components/ui/ContactButton.tsx";
import {content} from "@/config/content.ts";
import Whatsapp from "@/assets/whatsapp.svg?component";
import Telegram from "@/assets/telegram.svg?component";
import {cn} from "@/lib/utils.ts";

export function ContactPill({className}: {className?: string}) {
  return (
    <div className={cn("flex gap-2", className)}>
      <ContactButton href={`tel:${content.brand.contact.phone}`} label={content.brand.contact.phone} />
      <div className="hidden gap-2 sm:flex">
        <ContactButton href={content.brand.contact.whatsapp} variant="whatsapp" icon={<Whatsapp />} />
        <ContactButton href={content.brand.contact.telegram} variant="telegram" icon={<Telegram />} />
      </div>
    </div>
  );
}
