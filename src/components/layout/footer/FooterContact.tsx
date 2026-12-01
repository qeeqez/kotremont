import {Mail, MapPin, Phone} from "lucide-react";
import {content} from "@/config/content";

export const FooterContact = () => {
  return (
    <div>
      <h4 className="font-bold text-surface-dark dark:text-white mb-6 text-lg">Контакты</h4>
      <ul className="space-y-4 text-sm text-muted-foreground dark:text-muted">
        <li className="flex items-start gap-3">
          <MapPin className="w-5 h-5 text-primary shrink-0" />
          <span>Antalya, Konyaaltı</span>
        </li>
        <li className="flex items-center gap-3">
          <Phone className="w-5 h-5 text-primary shrink-0" />
          <a href={`tel:${content.brand.contact.phone}`} className="hover:text-surface-dark dark:hover:text-white transition-colors">
            {content.brand.contact.phone}
          </a>
        </li>
        <li className="flex items-center gap-3">
          <Mail className="w-5 h-5 text-primary shrink-0" />
          <a href={`mailto:${content.brand.contact.email}`} className="hover:text-surface-dark dark:hover:text-white transition-colors">
            {content.brand.contact.email}
          </a>
        </li>
      </ul>
    </div>
  );
};
