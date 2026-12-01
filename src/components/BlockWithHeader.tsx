import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";

interface Props {
  header: string;
  data: string[];
  showDash?: boolean;
  className?: string;
}

export default function BlockWithHeader({header, data, showDash = true, className}: Props) {
  return (
    <div className={className}>
      <Card variant="flat">
        <CardHeader variant="highlight">
          <CardTitle variant="strong">{header}</CardTitle>
        </CardHeader>
        <CardContent variant="padded">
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
    </div>
  );
}
