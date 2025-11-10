import { Badge } from "@/components/ui/badge";
import { AlertCircle, AlertTriangle, Info, ShieldAlert } from "lucide-react";
import type { SeverityLevel } from "@shared/schema";

interface SeverityBadgeProps {
  severity: SeverityLevel;
}

const severityConfig = {
  critical: {
    icon: ShieldAlert,
    className: "bg-destructive text-destructive-foreground border-destructive-border",
    label: "Critical",
  },
  high: {
    icon: AlertCircle,
    className: "bg-orange-500 text-white border-orange-600",
    label: "High",
  },
  medium: {
    icon: AlertTriangle,
    className: "bg-yellow-500 text-yellow-950 border-yellow-600",
    label: "Medium",
  },
  low: {
    icon: Info,
    className: "bg-blue-500 text-white border-blue-600",
    label: "Low",
  },
};

export function SeverityBadge({ severity }: SeverityBadgeProps) {
  const config = severityConfig[severity];
  const Icon = config.icon;

  return (
    <Badge className={config.className} data-testid={`badge-severity-${severity}`}>
      <Icon className="h-3 w-3 mr-1" />
      {config.label}
    </Badge>
  );
}
