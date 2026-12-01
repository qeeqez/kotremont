import { navigation } from "@/config/navigation";
import { FooterColumn } from "@/components/layout/footer/FooterColumn";
import { FooterContact } from "@/components/layout/footer/FooterContact";
import { FooterBrand } from "@/components/layout/footer/FooterBrand";

export const Footer = () => {
  return (
    <footer className="bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 pt-16 pb-8 relative z-10 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                <FooterBrand />
                <FooterColumn title="Компания" links={navigation.footer.company} />
                <FooterColumn title="Услуги" links={navigation.footer.services} />
                <FooterContact />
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
