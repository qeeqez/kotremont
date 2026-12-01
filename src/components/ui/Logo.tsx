import {Link} from "@tanstack/react-router";

export const Logo = () => {
  return (
    <Link to="/" className="flex items-center gap-3 group">
      <div className="size-12 relative flex items-center justify-center group-hover:scale-105 transition-transform">
        <img src="/logo.svg" alt="Kot Remont Logo" className="h-full w-full object-contain" />
      </div>
      <span className="text-xl font-bold tracking-tight text-surface-dark dark:text-white hidden sm:block">
        Kot <span className="text-primary">Remont</span>
      </span>
    </Link>
  );
};
