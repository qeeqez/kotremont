import { Hammer } from "lucide-react";

export const Logo = () => {
  return (
    <div className="flex items-center gap-3 group">
      <div className="h-10 w-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary group-hover:scale-105 transition-transform">
        <Hammer className="h-6 w-6" />
      </div>
      <span className="text-xl font-bold tracking-tight text-gray-900 dark:text-white hidden sm:block">
        Kot <span className="text-primary">Remont</span>
      </span>
    </div>
  );
};
