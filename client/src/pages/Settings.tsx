import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Key, Github, Zap } from "lucide-react";

export default function Settings() {
  return (
    <div className="h-full overflow-auto">
      <div className="max-w-4xl mx-auto p-6 space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Settings</h1>
          <p className="text-muted-foreground">
            Configure your API keys and integration settings.
          </p>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Key className="h-5 w-5" />
              <CardTitle>API Keys</CardTitle>
            </div>
            <CardDescription>
              Manage your integration API keys for enhanced functionality.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="openai-key">OpenAI API Key</Label>
              <div className="flex gap-2">
                <Input
                  id="openai-key"
                  type="password"
                  placeholder="sk-..."
                  data-testid="input-openai-key"
                />
                <Button variant="outline" data-testid="button-save-openai-key">
                  Save
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                Required for AI-powered security suggestions and code fixes.
              </p>
            </div>

            <Separator />

            <div className="space-y-2">
              <Label htmlFor="github-token">GitHub Personal Access Token</Label>
              <div className="flex gap-2">
                <Input
                  id="github-token"
                  type="password"
                  placeholder="ghp_..."
                  data-testid="input-github-token-settings"
                />
                <Button variant="outline" data-testid="button-save-github-token">
                  Save
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                Optional. Enables scanning private GitHub repositories and pull requests.
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Zap className="h-5 w-5" />
              <CardTitle>Scan Settings</CardTitle>
            </div>
            <CardDescription>
              Configure how security scans are performed.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="auto-ai">Auto-generate AI suggestions</Label>
                <p className="text-xs text-muted-foreground">
                  Automatically generate AI-powered fix suggestions for each vulnerability
                </p>
              </div>
              <Switch id="auto-ai" defaultChecked data-testid="switch-auto-ai" />
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="strict-mode">Strict mode</Label>
                <p className="text-xs text-muted-foreground">
                  Enable stricter security checks and lower severity threshold
                </p>
              </div>
              <Switch id="strict-mode" data-testid="switch-strict-mode" />
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="save-history">Save scan history</Label>
                <p className="text-xs text-muted-foreground">
                  Keep a record of all scans for future reference
                </p>
              </div>
              <Switch id="save-history" defaultChecked data-testid="switch-save-history" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Github className="h-5 w-5" />
              <CardTitle>CI/CD Integration</CardTitle>
            </div>
            <CardDescription>
              Integrate CodeBuddy with your CI/CD pipeline.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-muted rounded-md p-4">
              <p className="text-sm mb-2 font-medium">Webhook URL</p>
              <code className="text-xs bg-background px-2 py-1 rounded block overflow-x-auto">
                https://api.codebuddy.app/webhook/scan
              </code>
            </div>
            <p className="text-xs text-muted-foreground">
              Use this webhook in your GitHub Actions, GitLab CI, or Jenkins pipeline to automatically scan code on every commit.
            </p>
            <Button variant="outline" className="w-full" data-testid="button-view-docs">
              View Integration Documentation
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
