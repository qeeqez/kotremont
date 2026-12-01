import {content} from "@/config/content";
import {ContactButton} from "@/components/ui/ContactButton";
import Whatsapp from "@/assets/whatsapp.svg?component";
import Telegram from "@/assets/telegram.svg?component";
import Instagram from "@/assets/instagram.svg?component";

export const FooterSocials = () => {
  return (
    <div className="flex items-center gap-3">
      <ContactButton
        href={content.brand.contact.instagram}
        variant="instagram"
        icon={<Instagram className="w-5 h-5" />}
        target="_blank"
        rel="noopener noreferrer"
      />
      <ContactButton
        href={content.brand.contact.whatsapp}
        variant="whatsapp"
        icon={<Whatsapp className="w-5 h-5" />}
        target="_blank"
        rel="noopener noreferrer"
      />
      <ContactButton
        href={content.brand.contact.telegram}
        variant="telegram"
        icon={<Telegram className="w-5 h-5" />}
        target="_blank"
        rel="noopener noreferrer"
      />
    </div>
  );
};
