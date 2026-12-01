import {navigation} from "@/config/navigation";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileNav = ({isOpen, onClose}: MobileNavProps) => {
  if (!isOpen) return null;

  return (
    <div className="md:hidden bg-white dark:bg-surface-dark border-t border-border-light dark:border-border-dark absolute w-full top-[100%] left-0 p-4 flex flex-col gap-4 shadow-xl animate-in slide-in-from-top-2">
      {navigation.header.map((link) => (
        <a
          key={link.label}
          href={link.href}
          className="text-lg font-medium text-foreground dark:text-border p-3 rounded-xl hover:bg-background dark:hover:bg-surface-dark"
          onClick={onClose}
        >
          {link.label}
        </a>
      ))}
    </div>
  );
};
