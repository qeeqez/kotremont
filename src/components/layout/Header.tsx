import {useEffect, useState} from "react";
import {cn} from "@/lib/utils";
import {Logo} from "@/components/ui/Logo";
import {DesktopNav} from "@/components/layout/header/DesktopNav";
import {MobileNav} from "@/components/layout/header/MobileNav";
import {ContactPill} from "@/components/ui/ContactPill.tsx";
import {Button} from "@/components/ui/button.tsx";
import {Menu, X} from "lucide-react";

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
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
          <Logo />
          <DesktopNav className="hidden md:flex" />
          <div className="flex items-center gap-2">
            <ContactPill />
            <div className="md:hidden">
              <Button variant="ghost" className="rounded-full hover:shadow-md" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                {isMobileMenuOpen ? <X /> : <Menu />}
              </Button>
            </div>
          </div>
        </div>
      </div>
      <MobileNav isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
    </header>
  );
};
