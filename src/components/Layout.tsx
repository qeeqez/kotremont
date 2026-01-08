import { content } from "@/config/content";
import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import { Sun, Moon, Menu, X, Hammer, Phone } from "lucide-react";
import { useEffect, useState } from "react";
import WhatsappIcon from "../assets/whatsapp.svg";
import TelegramIcon from "../assets/telegram.svg";

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Scroll Handler
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);



  const navLinks = [
    { label: "Услуги", to: "#services" },
    { label: "Портфолио", to: "#portfolio" },
    { label: "Отзывы", to: "#reviews" },
    { label: "Контакты", to: "#contact" },
  ];

  return (
    <div className="relative min-h-screen overflow-x-hidden font-sans text-gray-900 dark:text-gray-100 transition-colors duration-300">
      {/* Background Orbs */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px] mix-blend-multiply dark:mix-blend-screen animate-pulse" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[120px] mix-blend-multiply dark:mix-blend-screen" />
      </div>

      {/* --- HEADER V3 (Scroll Aware) --- */}
      <header 
        className={cn(
            "fixed top-0 w-full z-50 transition-all duration-300 border-b",
            isScrolled 
                ? "bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border-border-light dark:border-border-dark py-2 shadow-sm" 
                : "bg-transparent border-transparent py-4"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-3 group">
                   <div className="h-10 w-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary group-hover:scale-105 transition-transform">
                        <Hammer className="h-6 w-6" />
                   </div>
                   <span className="text-xl font-bold tracking-tight text-gray-900 dark:text-white hidden sm:block">
                        Kot <span className="text-primary">Remont</span>
                   </span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex space-x-8">
                    {navLinks.map((link) => (
                        <a 
                            key={link.label}
                            href={link.to} 
                            className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors"
                        >
                            {link.label}
                        </a>
                    ))}
                </nav>

                {/* Actions */}
                <div className="flex items-center gap-2">
                    {/* Phone Button */}
                    <a 
                        href={`tel:${content.brand.contact.phone}`}
                        className="hidden lg:flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-900 dark:text-white font-bold transition-all"
                    >
                        <Phone className="w-4 h-4" />
                        <span>{content.brand.contact.phone}</span>
                    </a>
                    <a 
                        href={`tel:${content.brand.contact.phone}`}
                        className="lg:hidden p-2.5 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white"
                        aria-label="Call us"
                    >
                        <Phone className="w-5 h-5" />
                    </a>
                    
                    {/* WhatsApp Button */}
                    <a 
                        href={content.brand.contact.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-3 py-2 lg:px-4 lg:py-2 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold transition-all shadow-sm hover:shadow-md"
                        aria-label="WhatsApp"
                    >
                        <img src={WhatsappIcon} alt="WhatsApp" className="w-5 h-5" />
                        <span className="hidden lg:inline">WhatsApp</span>
                    </a>

                    {/* Telegram Button */}
                    <a 
                        href={content.brand.contact.telegram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-3 py-2 lg:px-4 lg:py-2 rounded-full bg-[#0088cc] hover:bg-[#0077b5] text-white font-bold transition-all shadow-sm hover:shadow-md"
                        aria-label="Telegram"
                    >
                        <img src={TelegramIcon} alt="Telegram" className="w-5 h-5" />
                        <span className="hidden lg:inline">Telegram</span>
                    </a>

                     {/* Mobile Menu Toggle */}
                    <button
                        className="md:hidden p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </div>
        </div>
        
        {/* Mobile Menu */}
        {isMobileMenuOpen && (
            <div className="md:hidden bg-white dark:bg-gray-900 border-t border-border-light dark:border-border-dark absolute w-full top-[100%] left-0 p-4 flex flex-col gap-4 shadow-xl animate-in slide-in-from-top-2">
                {navLinks.map((link) => (
                    <a 
                        key={link.label}
                        href={link.to} 
                        className="text-lg font-medium text-gray-800 dark:text-gray-200 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800"
                        onClick={() => setIsMobileMenuOpen(false)}
                    >
                        {link.label}
                    </a>
                ))}
            </div>
        )}
      </header>

      <main className="relative z-10 pt-0">
          {children}
      </main>

      {/* --- FOOTER V3 --- */}
      <footer className="bg-white dark:bg-surface-dark border-t border-border-light dark:border-border-dark pt-16 pb-8 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                <div className="col-span-1">
                     <div className="flex items-center gap-2 mb-4">
                        <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center text-white">
                             <Hammer className="h-5 w-5" />
                        </div>
                        <span className="text-lg font-bold text-gray-900 dark:text-white">Kot Remont</span>
                     </div>
                     <p className="text-sm text-gray-500 dark:text-gray-400 mb-6 leading-relaxed">
                        Профессиональный ремонт квартир и домов в Анталии. Качество, которому доверяют.
                     </p>
                     
                     {/* Social Icons Placeholder */}
                     <div className="flex space-x-4">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="h-8 w-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-500 hover:bg-primary hover:text-white transition-colors cursor-pointer">
                                <span className="text-xs">soc</span>
                            </div>
                        ))}
                     </div>
                </div>
                
                <div>
                     <h4 className="font-bold text-gray-900 dark:text-white mb-6 uppercase text-xs tracking-wider">Компания</h4>
                     <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
                         <li><a href="#" className="hover:text-primary transition-colors">О нас</a></li>
                         <li><a href="#" className="hover:text-primary transition-colors">Команда</a></li>
                         <li><a href="#" className="hover:text-primary transition-colors">Отзывы</a></li>
                         <li><a href="#" className="hover:text-primary transition-colors">Блог</a></li>
                     </ul>
                </div>
                
                <div>
                    <h4 className="font-bold text-gray-900 dark:text-white mb-6 uppercase text-xs tracking-wider">Услуги</h4>
                    <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
                         <li><a href="#" className="hover:text-primary transition-colors">Ремонт под ключ</a></li>
                         <li><a href="#" className="hover:text-primary transition-colors">Дизайн интерьера</a></li>
                         <li><a href="#" className="hover:text-primary transition-colors">Мебель на заказ</a></li>
                         <li><a href="#" className="hover:text-primary transition-colors">Приемка квартир</a></li>
                    </ul>
                </div>
                
                <div>
                    <h4 className="font-bold text-gray-900 dark:text-white mb-6 uppercase text-xs tracking-wider">Контакты</h4>
                    <ul className="space-y-4 text-sm text-gray-600 dark:text-gray-400">
                         <li className="flex items-start gap-3">
                             <div className="mt-1 min-w-[16px]"><div className="w-2 h-2 rounded-full bg-primary" /></div>
                             <span>Antalya, Konyaaltı<br/>Liman Mah. 123 Sok.</span>
                         </li>
                         <li className="flex items-center gap-3">
                             <Phone className="w-4 h-4 text-primary" />
                             <span className="font-medium text-gray-900 dark:text-white">{content.brand.contact.phone}</span>
                         </li>
                    </ul>
                </div>
            </div>
            
             <div className="border-t border-gray-100 dark:border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                 <p className="text-xs text-gray-400">© 2026 Kot Remont. Все права защищены.</p>
                 <div className="flex gap-6 text-xs text-gray-400">
                     <a href="#" className="hover:text-gray-900 dark:hover:text-white">Политика конфиденциальности</a>
                     <a href="#" className="hover:text-gray-900 dark:hover:text-white">Условия использования</a>
                 </div>
             </div>
        </div>
      </footer>
    </div>
  );
};
