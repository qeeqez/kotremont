import { Logo } from "@/components/ui/Logo";
import { FooterSocials } from "@/components/layout/footer/FooterSocials";

export const FooterBrand = () => {
    return (
        <div className="col-span-1 flex flex-col items-start gap-6">
             <Logo />
             <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed max-w-xs">
                Профессиональный ремонт квартир и домов в Анталии. Качество, которому доверяют.
             </p>
             <FooterSocials />
        </div>
    );
};
