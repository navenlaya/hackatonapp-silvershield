"use client";

import { AppShell } from "@/components/layout/app-shell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { useSettings } from "@/hooks/use-settings";
import type { TextSize } from "@/types/settings";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function SettingsPage() {
  const { settings, updateSettings } = useSettings();

  const readAloud = `Settings. Text size ${settings.textSize}. High contrast ${settings.highContrast ? "on" : "off"}.`;

  return (
    <AppShell pageTitle="Accessibility & settings" readAloudText={readAloud}>
      <div className="mx-auto max-w-2xl space-y-8">
        <Card className="shadow-md">
          <CardHeader>
            <CardTitle className="text-2xl">Text & display</CardTitle>
            <CardDescription className="text-base">
              Changes apply right away on this device.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="ts" className="text-base">
                Text size
              </Label>
              <Select
                value={settings.textSize}
                onValueChange={(v) => {
                  if (v) updateSettings({ textSize: v as TextSize });
                }}
              >
                <SelectTrigger id="ts" className="min-h-12 text-base">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="large">Large</SelectItem>
                  <SelectItem value="extra_large">Extra large</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center justify-between gap-4 rounded-xl border bg-muted/40 px-4 py-4">
              <div>
                <p className="text-base font-medium">High contrast</p>
                <p className="text-sm text-muted-foreground">
                  Stronger text and borders for easier reading.
                </p>
              </div>
              <Switch
                checked={settings.highContrast}
                onCheckedChange={(v) => updateSettings({ highContrast: v })}
                aria-label="High contrast mode"
              />
            </div>
            <div className="flex items-center justify-between gap-4 rounded-xl border bg-muted/40 px-4 py-4">
              <div>
                <p className="text-base font-medium">Reduce motion</p>
                <p className="text-sm text-muted-foreground">
                  Limits animations for comfort.
                </p>
              </div>
              <Switch
                checked={settings.reduceMotion}
                onCheckedChange={(v) => updateSettings({ reduceMotion: v })}
                aria-label="Reduce motion"
              />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-md">
          <CardHeader>
            <CardTitle className="text-2xl">Reading & sound</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between gap-4 rounded-xl border px-4 py-4">
              <div>
                <p className="text-base font-medium">Read aloud (default)</p>
                <p className="text-sm text-muted-foreground">
                  You can still turn read-aloud on per screen.
                </p>
              </div>
              <Switch
                checked={settings.readAloudDefault}
                onCheckedChange={(v) => updateSettings({ readAloudDefault: v })}
                aria-label="Read aloud default"
              />
            </div>
            <div className="flex items-center justify-between gap-4 rounded-xl border px-4 py-4">
              <div>
                <p className="text-base font-medium">Simplified language</p>
                <p className="text-sm text-muted-foreground">
                  Shorter sentences where we can across the app.
                </p>
              </div>
              <Switch
                checked={settings.simplifiedLanguage}
                onCheckedChange={(v) => updateSettings({ simplifiedLanguage: v })}
                aria-label="Simplified language"
              />
            </div>
            <div className="flex items-center justify-between gap-4 rounded-xl border px-4 py-4">
              <div>
                <p className="text-base font-medium">Sound feedback</p>
                <p className="text-sm text-muted-foreground">
                  Gentle confirmation sounds for buttons (where supported).
                </p>
              </div>
              <Switch
                checked={settings.soundFeedback}
                onCheckedChange={(v) => updateSettings({ soundFeedback: v })}
                aria-label="Sound feedback"
              />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-md">
          <CardHeader>
            <CardTitle className="text-2xl">Caregiver & language</CardTitle>
            <CardDescription className="text-base">
              Optional tools for people helping a loved one use SilverShield.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between gap-4 rounded-xl border px-4 py-4">
              <div>
                <p className="text-base font-medium">Caregiver mode</p>
                <p className="text-sm text-muted-foreground">
                  Slightly denser summaries in a few places (demo toggle).
                </p>
              </div>
              <Switch
                checked={settings.caregiverMode}
                onCheckedChange={(v) => updateSettings({ caregiverMode: v })}
                aria-label="Caregiver mode"
              />
            </div>
            <Separator />
            <div className="space-y-2">
              <Label className="text-base">Language</Label>
              <p className="text-sm text-muted-foreground">
                English today. More languages may come in a future version.
              </p>
              <Select value={settings.language} disabled>
                <SelectTrigger className="min-h-12 text-base">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <Card className="border-dashed">
          <CardHeader>
            <CardTitle className="text-xl">Nice extras (demo)</CardTitle>
            <CardDescription>
              Print and notifications are not wired up in this build, but the app is
              ready for them later.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            <Button
              type="button"
              variant="secondary"
              className="min-h-11 rounded-xl"
              onClick={() =>
                toast.message("Print: use your browser’s print option on any guide page.")
              }
            >
              Print this idea
            </Button>
            <Button
              type="button"
              variant="outline"
              className="min-h-11 rounded-xl"
              onClick={() =>
                toast.message("Notifications are not enabled in this demo build.")
              }
            >
              Safety tip reminder
            </Button>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
