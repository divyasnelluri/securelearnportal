import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { LucideIcon } from "lucide-react";

interface ProgressCardProps {
  title: string;
  value: number;
  total: number;
  icon: LucideIcon;
  description?: string;
}

export function ProgressCard({
  title,
  value,
  total,
  icon: Icon,
  description,
}: ProgressCardProps) {
  const percentage = Math.round((value / total) * 100);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 gap-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className="flex items-baseline gap-2">
            <div className="text-3xl font-bold" data-testid={`text-value-${title.toLowerCase().replace(/\s+/g, '-')}`}>
              {value}
            </div>
            <div className="text-sm text-muted-foreground">/ {total}</div>
          </div>
          {description && (
            <p className="text-xs text-muted-foreground">{description}</p>
          )}
          <Progress value={percentage} className="h-2" />
          <p className="text-xs text-muted-foreground text-right">
            {percentage}% complete
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
