import { cn } from "@/lib/utils";
import { Hammer, Wrench } from "lucide-react";
// Removed unused React import

export const Logo = ({ className }: { className?: string }) => {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-kot-orange to-orange-600 shadow-lg shadow-orange-500/25">
        <Hammer className="h-5 w-5 text-white" strokeWidth={2.5} />
        <div className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-kot-navy ring-2 ring-white">
            <Wrench className="h-2.5 w-2.5 text-white" />
        </div>
      </div>
      
      <div className="flex flex-col leading-none">
        <span className="text-lg font-bold tracking-tight text-kot-navy">
            Кот<span className="text-kot-orange">Ремонт</span>
        </span>
        <span className="text-[10px] uppercase tracking-widest font-bold text-slate-400">
            Анталия
        </span>
      </div>
    </div>
  );
};
