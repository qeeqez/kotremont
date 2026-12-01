import {navigation} from "@/config/navigation";
import {cn} from "@/lib/utils.ts";

export function DesktopNav({className}: {className?: string}) {
  return (
    <nav className={cn("space-x-8", className)}>
      {navigation.header.map((link) => (
        <a
          key={link.label}
          href={link.href}
          className="text-sm font-medium text-border-dark dark:text-muted hover:text-primary dark:hover:text-primary transition-colors"
        >
          {link.label}
        </a>
      ))}
    </nav>
  );
}
