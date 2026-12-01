import {ContactButton} from "@/components/ui/ContactButton.tsx";
import {content} from "@/config/content.ts";
import Whatsapp from "@/assets/whatsapp.svg?component";
import Telegram from "@/assets/telegram.svg?component";
import {cn} from "@/lib/utils.ts";

export function ContactPill({className}: {className?: string}) {
  return (
    <div className={cn("flex gap-2", className)}>
      <ContactButton href={`tel:${content.brand.contact.phone}`} label={content.brand.contact.phone} />
      <ContactButton href={content.brand.contact.whatsapp} variant="whatsapp" icon={<Whatsapp />} className="hidden sm:inline-flex" />
      <ContactButton href={content.brand.contact.telegram} variant="telegram" icon={<Telegram />} className="hidden sm:inline-flex" />
    </div>
  );
}
