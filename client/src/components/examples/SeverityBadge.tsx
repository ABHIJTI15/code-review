import { SeverityBadge } from "../SeverityBadge";

export default function SeverityBadgeExample() {
  return (
    <div className="flex gap-2 p-4">
      <SeverityBadge severity="critical" />
      <SeverityBadge severity="high" />
      <SeverityBadge severity="medium" />
      <SeverityBadge severity="low" />
    </div>
  );
}
