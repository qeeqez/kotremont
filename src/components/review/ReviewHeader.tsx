import { cn } from "@/lib/utils";

export default function ReviewHeader() {
  return (
    <div className={cn("relative", "snap-center shrink-0 first:pl-8 last:pr-8", "bg-[#f9e11b] shadow-xl")}>
      <div
        className={cn(
          "absolute",
          "bottom-0 left-0 origin-top-left",
          "-rotate-90",
          "-mb-5 ml-1",
          "rounded-lg",
          "font-bold text-xl bg-[#f9e11b]"
        )}
      >
        Отзывы
      </div>
    </div>
  );
}