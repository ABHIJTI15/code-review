import { useState } from "react";
import { CodeEditor } from "@/components/CodeEditor";
import { ScanConfigPanel } from "@/components/ScanConfigPanel";
import { VulnerabilityCard } from "@/components/VulnerabilityCard";
import { VulnerabilityDetailModal } from "@/components/VulnerabilityDetailModal";
import { StatsCard } from "@/components/StatsCard";
import { ShieldCheck, AlertTriangle, Clock } from "lucide-react";
import type { Vulnerability } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function Dashboard() {
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState<"python" | "javascript">("python");
  const [isScanning, setIsScanning] = useState(false);
  const [selectedVulnerability, setSelectedVulnerability] = useState<Vulnerability | null>(null);
  const [scanResults, setScanResults] = useState<Vulnerability[]>([]);

  const mockVulnerabilities: Vulnerability[] = [
    {
      id: "1",
      severity: "critical",
      category: "A03:2021 - Injection",
      title: "SQL Injection Vulnerability",
      description: "User input is directly concatenated into SQL query without proper sanitization.",
      filePath: "src/database/users.py",
      lineNumber: 42,
      codeSnippet: `query = "SELECT * FROM users WHERE id = " + user_id\ncursor.execute(query)`,
      suggestedFix: `query = "SELECT * FROM users WHERE id = %s"\ncursor.execute(query, (user_id,))`,
      aiSuggestion: "Always use parameterized queries to prevent SQL injection attacks.",
    },
    {
      id: "2",
      severity: "high",
      category: "A02:2021 - Cryptographic Failures",
      title: "Weak Password Hashing",
      description: "Using MD5 for password hashing is insecure and vulnerable to rainbow table attacks.",
      filePath: "src/auth/password.py",
      lineNumber: 18,
      codeSnippet: `import hashlib\nhashed = hashlib.md5(password.encode()).hexdigest()`,
      suggestedFix: `import bcrypt\nhashed = bcrypt.hashpw(password.encode(), bcrypt.gensalt())`,
      aiSuggestion: "Use bcrypt, scrypt, or Argon2 for password hashing instead of MD5 or SHA.",
    },
    {
      id: "3",
      severity: "medium",
      category: "A05:2021 - Security Misconfiguration",
      title: "Debug Mode Enabled in Production",
      description: "Application is running with debug mode enabled, exposing sensitive information.",
      filePath: "config/settings.py",
      lineNumber: 7,
      codeSnippet: `DEBUG = True\nALLOWED_HOSTS = ['*']`,
      suggestedFix: `DEBUG = os.getenv('DEBUG', 'False') == 'True'\nALLOWED_HOSTS = os.getenv('ALLOWED_HOSTS', '').split(',')`,
      aiSuggestion: "Never enable debug mode in production. Use environment variables for configuration.",
    },
  ];

  const handleScan = () => {
    setIsScanning(true);
    console.log("Starting scan with language:", language);
    
    setTimeout(() => {
      setScanResults(mockVulnerabilities);
      setIsScanning(false);
    }, 2000);
  };

  return (
    <div className="h-full overflow-auto">
      <div className="max-w-7xl mx-auto p-6 space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Security Scanner</h1>
          <p className="text-muted-foreground">
            Analyze your code for OWASP vulnerabilities and get AI-powered security recommendations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <CodeEditor
              value={code}
              onChange={setCode}
              language={language}
              placeholder={`# Paste your ${language} code here for security analysis\n\ndef example_function():\n    pass`}
            />
            
            {scanResults.length > 0 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold">
                    Scan Results ({scanResults.length} {scanResults.length === 1 ? "issue" : "issues"} found)
                  </h2>
                  <Button variant="outline" size="sm" data-testid="button-export-all">
                    Export Report
                  </Button>
                </div>
                <div className="space-y-3">
                  {scanResults.map((vuln) => (
                    <VulnerabilityCard
                      key={vuln.id}
                      vulnerability={vuln}
                      onClick={() => setSelectedVulnerability(vuln)}
                    />
                  ))}
                </div>
              </div>
            )}

            {scanResults.length === 0 && !isScanning && (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                  <ShieldCheck className="h-12 w-12 text-muted-foreground mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No Scan Results Yet</h3>
                  <p className="text-sm text-muted-foreground max-w-md">
                    Paste your code or upload a file, then click "Start Security Scan" to analyze for OWASP vulnerabilities.
                  </p>
                </CardContent>
              </Card>
            )}

            {isScanning && (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mb-4"></div>
                  <p className="text-sm text-muted-foreground">Scanning for vulnerabilities...</p>
                </CardContent>
              </Card>
            )}
          </div>

          <div>
            <ScanConfigPanel
              language={language}
              onLanguageChange={setLanguage}
              onScan={handleScan}
              isScanning={isScanning}
            />
          </div>
        </div>
      </div>

      <VulnerabilityDetailModal
        vulnerability={selectedVulnerability}
        isOpen={!!selectedVulnerability}
        onClose={() => setSelectedVulnerability(null)}
      />
    </div>
  );
}
