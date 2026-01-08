import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface Props {
  header: string;
  data: string[];
  showDash?: boolean;
  className?: string;
}

export default function BlockWithHeader({header, data, showDash = true, className}: Props) {
  return (
    <Card className={cn("rounded-none border-none shadow-sm overflow-hidden py-0 gap-0", className)}>
      <CardHeader className="bg-[#f9e11b] px-4 py-2">
        <CardTitle className="text-xl font-bold">{header}</CardTitle>
      </CardHeader>
      <CardContent className="p-4 pt-4">
        <ul className="space-y-1">
          {data.map((item, i) => (
            <li key={i} className="text-base">
              {showDash && <span className="mr-2">-</span>}
              {item}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
