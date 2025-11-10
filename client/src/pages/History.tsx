import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, FileCode, AlertTriangle, Eye } from "lucide-react";
import type { ScanResult } from "@shared/schema";

export default function History() {
  const mockHistory: ScanResult[] = [
    {
      id: "1",
      timestamp: "2024-01-15T10:30:00Z",
      language: "python",
      fileName: "users.py",
      vulnerabilities: [],
      scanDuration: 2.3,
    },
    {
      id: "2",
      timestamp: "2024-01-14T15:45:00Z",
      language: "javascript",
      fileName: "api.js",
      vulnerabilities: [],
      scanDuration: 1.8,
    },
    {
      id: "3",
      timestamp: "2024-01-13T09:15:00Z",
      language: "python",
      fileName: "auth.py",
      vulnerabilities: [],
      scanDuration: 3.1,
    },
  ];

  const formatDate = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="h-full overflow-auto">
      <div className="max-w-7xl mx-auto p-6 space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Scan History</h1>
          <p className="text-muted-foreground">
            View your previous security scans and their results.
          </p>
        </div>

        <div className="space-y-3">
          {mockHistory.map((scan) => (
            <Card key={scan.id} className="hover-elevate" data-testid={`card-scan-${scan.id}`}>
              <CardHeader>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <FileCode className="h-4 w-4 text-muted-foreground" />
                      <span className="font-semibold">{scan.fileName || "Manual Code"}</span>
                      <Badge variant="outline" className="text-xs">
                        {scan.language}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground flex-wrap">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        <span>{formatDate(scan.timestamp)}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <AlertTriangle className="h-3 w-3" />
                        <span>{scan.vulnerabilities.length} issues found</span>
                      </div>
                      <span>Scan time: {scan.scanDuration}s</span>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" data-testid={`button-view-scan-${scan.id}`}>
                    <Eye className="h-4 w-4 mr-2" />
                    View Details
                  </Button>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>

        {mockHistory.length === 0 && (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12 text-center">
              <Calendar className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No Scan History</h3>
              <p className="text-sm text-muted-foreground max-w-md">
                Your completed scans will appear here. Start a new scan to get started.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
