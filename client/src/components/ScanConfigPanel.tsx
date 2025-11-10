import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Upload, Github, Play } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface ScanConfigPanelProps {
  language: "python" | "javascript";
  onLanguageChange: (language: "python" | "javascript") => void;
  onScan: () => void;
  isScanning?: boolean;
}

export function ScanConfigPanel({
  language,
  onLanguageChange,
  onScan,
  isScanning = false,
}: ScanConfigPanelProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Scan Configuration</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="language-select">Programming Language</Label>
          <Select value={language} onValueChange={(val) => onLanguageChange(val as "python" | "javascript")}>
            <SelectTrigger id="language-select" data-testid="select-language">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="python">Python</SelectItem>
              <SelectItem value="javascript">JavaScript</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Tabs defaultValue="manual" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="manual" data-testid="tab-manual-input">
              Manual Input
            </TabsTrigger>
            <TabsTrigger value="github" data-testid="tab-github-pr">
              GitHub PR
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="manual" className="space-y-3">
            <div className="space-y-2">
              <Label htmlFor="file-upload">Upload File (Optional)</Label>
              <div className="flex gap-2">
                <Input
                  id="file-upload"
                  type="file"
                  accept=".py,.js,.jsx,.ts,.tsx"
                  className="flex-1"
                  data-testid="input-file-upload"
                />
                <Button variant="outline" size="icon">
                  <Upload className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="github" className="space-y-3">
            <div className="space-y-2">
              <Label htmlFor="github-url">GitHub PR URL</Label>
              <Input
                id="github-url"
                placeholder="https://github.com/owner/repo/pull/123"
                data-testid="input-github-url"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="github-token">GitHub Token (Optional)</Label>
              <Input
                id="github-token"
                type="password"
                placeholder="ghp_xxxxxxxxxxxx"
                data-testid="input-github-token"
              />
            </div>
            <Button variant="outline" className="w-full" data-testid="button-fetch-pr">
              <Github className="h-4 w-4 mr-2" />
              Fetch Pull Request
            </Button>
          </TabsContent>
        </Tabs>

        <Button 
          className="w-full" 
          onClick={onScan} 
          disabled={isScanning}
          data-testid="button-start-scan"
        >
          <Play className="h-4 w-4 mr-2" />
          {isScanning ? "Scanning..." : "Start Security Scan"}
        </Button>
      </CardContent>
    </Card>
  );
}
