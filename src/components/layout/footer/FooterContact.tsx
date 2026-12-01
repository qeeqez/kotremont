import { Mail, MapPin, Phone } from "lucide-react";
import { content } from "@/config/content";

export const FooterContact = () => {
    return (
        <div>
             <h4 className="font-bold text-gray-900 dark:text-white mb-6 text-lg">Контакты</h4>
             <ul className="space-y-4 text-sm text-gray-500 dark:text-gray-400">
                 <li className="flex items-start gap-3">
                     <MapPin className="w-5 h-5 text-primary shrink-0" />
                     <span>Antalya, Konyaaltı</span>
                 </li>
                 <li className="flex items-center gap-3">
                     <Phone className="w-5 h-5 text-primary shrink-0" />
                     <a href={`tel:${content.brand.contact.phone}`} className="hover:text-gray-900 dark:hover:text-white transition-colors">
                        {content.brand.contact.phone}
                     </a>
                 </li>
                 <li className="flex items-center gap-3">
                     <Mail className="w-5 h-5 text-primary shrink-0" />
                     <a href={`mailto:${content.brand.contact.email}`} className="hover:text-gray-900 dark:hover:text-white transition-colors">
                        {content.brand.contact.email}
                     </a>
                 </li>
            </ul>
        </div>
    );
};
