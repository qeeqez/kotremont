import { Phone, Mail, MapPin } from "lucide-react";
import { content } from "@/config/content";
import { navigation } from "@/config/navigation";
import { Logo } from "@/components/ui/Logo";
import { ContactButton } from "@/components/ui/ContactButton";
import Whatsapp from "@/assets/whatsapp.svg?component";
import Telegram from "@/assets/telegram.svg?component";
import Instagram from "@/assets/instagram.svg?component";

export const Footer = () => {
  return (
    <footer className="bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 pt-16 pb-8 relative z-10 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                
                {/* Column 1: Brand & Socials */}
                <div className="col-span-1 flex flex-col items-start gap-6">
                     <Logo />
                     <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed max-w-xs">
                        Профессиональный ремонт квартир и домов в Анталии. Качество, которому доверяют.
                     </p>
                     
                     <div className="flex items-center gap-3">
                        <ContactButton 
                            href={content.brand.contact.instagram}
                            variant="instagram"
                            size="icon"
                            icon={<Instagram />}
                            target="_blank"
                            rel="noopener noreferrer"
                        />
                         <ContactButton 
                            href={content.brand.contact.telegram}
                            variant="telegram"
                            size="icon"
                            icon={<Telegram />}
                            target="_blank"
                            rel="noopener noreferrer"
                        />
                         <ContactButton 
                            href={content.brand.contact.whatsapp}
                            variant="whatsapp"
                            size="icon"
                            icon={<Whatsapp />}
                            target="_blank"
                            rel="noopener noreferrer"
                        />
                     </div>
                </div>
                
                {/* Column 2: Company */}
                <div>
                     <h4 className="font-bold text-gray-900 dark:text-white mb-6 text-lg">Компания</h4>
                     <ul className="space-y-4">
                         {navigation.footer.company.map((link) => (
                             <li key={link.label}>
                                 <a href={link.href} className="text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors text-sm font-medium">
                                     {link.label}
                                 </a>
                             </li>
                         ))}
                     </ul>
                </div>
                
                {/* Column 3: Services */}
                <div>
                    <h4 className="font-bold text-gray-900 dark:text-white mb-6 text-lg">Услуги</h4>
                    <ul className="space-y-4">
                        {navigation.footer.services.map((link) => (
                             <li key={link.label}>
                                 <a href={link.href} className="text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors text-sm font-medium">
                                     {link.label}
                                 </a>
                             </li>
                         ))}
                    </ul>
                </div>
                
                {/* Column 4: Contacts */}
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
            </div>
            
             <div className="border-t border-gray-100 dark:border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                 <p className="text-sm text-gray-400">© 2026 Kot Remont. Все права защищены.</p>
                 <div className="flex gap-6 text-sm text-gray-400">
                      {navigation.footer.legal.map((link) => (
                         <a key={link.label} href={link.href} className="hover:text-gray-900 dark:hover:text-white transition-colors">
                             {link.label}
                         </a>
                      ))}
                 </div>
             </div>
        </div>
      </footer>
  );
};
