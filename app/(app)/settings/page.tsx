import { Bot, Database, LogOut, Palette } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ThemeSelect } from "@/components/features/settings/theme-select";
import { signOutAction } from "@/lib/actions/auth";
import { appMode, defaultAIProviderName, isSupabaseConfigured } from "@/lib/env";

export const metadata = { title: "Settings" };

export default function SettingsPage() {
  const mode = appMode();
  const aiProvider = defaultAIProviderName();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>
        <p className="mt-1 text-sm text-muted-foreground">Appearance, account, and system status.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-sm">
            <Palette className="size-4 text-primary" /> Appearance
          </CardTitle>
          <CardDescription>Choose how IELTS Writing 8.0 looks on this device.</CardDescription>
        </CardHeader>
        <CardContent>
          <ThemeSelect />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-sm">
            <Database className="size-4 text-primary" /> Data Mode
          </CardTitle>
          <CardDescription>
            {mode === "demo"
              ? "Running in demo mode with a seeded local dataset — no Supabase project is configured yet."
              : "Connected to a live Supabase project. Your data is private to your account and protected by row-level security."}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Badge variant={mode === "demo" ? "secondary" : "default"} className="capitalize">
            {mode} mode
          </Badge>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-sm">
            <Bot className="size-4 text-primary" /> AI Examiner
          </CardTitle>
          <CardDescription>
            {aiProvider === "mock"
              ? "No OpenAI or Anthropic API key is configured, so essay evaluation runs on a deterministic heuristic mock examiner. This is clearly labelled in feedback and is not a substitute for a real AI grader."
              : `Essay evaluation is powered by ${aiProvider === "openai" ? "OpenAI" : "Anthropic"}. All AI band estimates are shown as estimates, never official IELTS scores.`}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Badge variant="outline" className="capitalize">
            {aiProvider} provider
          </Badge>
        </CardContent>
      </Card>

      <Card className="border-destructive/30">
        <CardHeader>
          <CardTitle className="text-sm">Account</CardTitle>
          <CardDescription>
            {isSupabaseConfigured()
              ? "Sign out of your account on this device."
              : "Demo mode has no real accounts — this returns you to the landing page."}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form action={signOutAction}>
            <Button type="submit" variant="outline" className="gap-1.5">
              <LogOut className="size-4" /> Sign Out
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
