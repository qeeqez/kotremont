import {ContactButton} from "@/components/ui/ContactButton.tsx";
import {content} from "@/config/content.ts";
import Whatsapp from "@/assets/whatsapp.svg?component";
import Telegram from "@/assets/telegram.svg?component";

export function ContactPill() {
  return (
    <div className="flex gap-2">
      <ContactButton href={`tel:${content.brand.contact.phone}`} label={content.brand.contact.phone} hideLabelOnMobile={false} />
      <ContactButton href={content.brand.contact.whatsapp} variant="whatsapp" icon={<Whatsapp />} />
      <ContactButton href={content.brand.contact.telegram} variant="telegram" icon={<Telegram />} />
    </div>
  );
}
