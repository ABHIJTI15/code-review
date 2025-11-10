import { StatsCard } from "../StatsCard";
import { ShieldCheck, AlertTriangle, Clock } from "lucide-react";

export default function StatsCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4">
      <StatsCard
        title="Total Scans"
        value={124}
        icon={ShieldCheck}
        description="Completed successfully"
      />
      <StatsCard
        title="Vulnerabilities Found"
        value={42}
        icon={AlertTriangle}
        description="Across all scans"
      />
      <StatsCard
        title="Avg Scan Time"
        value="2.4s"
        icon={Clock}
        description="Per scan"
      />
    </div>
  );
}
