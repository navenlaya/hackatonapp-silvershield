"use client";

import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ButtonLink } from "@/components/button-link";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { getOnboardingDone, setOnboardingDone } from "@/lib/persistence";
import { useSettings } from "@/hooks/use-settings";
import type { TextSize } from "@/types/settings";

export function OnboardingModal() {
  const { settings, updateSettings } = useSettings();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(!getOnboardingDone());
  }, []);

  function finish() {
    setOnboardingDone(true);
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={(v) => !v && finish()}>
      <DialogContent className="max-w-lg border-primary/20 bg-card sm:max-w-xl">
        <DialogHeader>
          <div className="mb-2 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <Sparkles className="h-7 w-7" aria-hidden />
          </div>
          <DialogTitle className="text-2xl">Welcome to SilverShield</DialogTitle>
          <DialogDescription className="text-base leading-relaxed">
            We help you use technology with calm, clear steps—and spot tricky messages
            before they cause stress.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-6 py-2">
          <div className="space-y-2">
            <Label htmlFor="text-size" className="text-base">
              Text size
            </Label>
            <Select
              value={settings.textSize}
              onValueChange={(v) => {
                if (v) updateSettings({ textSize: v as TextSize });
              }}
            >
              <SelectTrigger id="text-size" className="min-h-12 text-base">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="large">Large</SelectItem>
                <SelectItem value="extra_large">Extra large</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center justify-between gap-4 rounded-xl border bg-muted/40 px-4 py-3">
            <div>
              <p className="text-base font-medium">Read pages aloud</p>
              <p className="text-sm text-muted-foreground">
                You can turn this on for any screen later.
              </p>
            </div>
            <Switch
              checked={settings.readAloudDefault}
              onCheckedChange={(v) => updateSettings({ readAloudDefault: v })}
              aria-label="Enable read aloud by default"
            />
          </div>
          <p className="text-sm text-muted-foreground">
            You can add a trusted contact anytime under Trusted contacts. We keep that
            information on this device unless you choose to share.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
          <ButtonLink
            href="/contacts"
            variant="outline"
            className="min-h-12 rounded-xl text-base"
            onClick={() => finish()}
          >
            Add a trusted contact
          </ButtonLink>
          <ButtonLink
            href="/detector"
            className="min-h-12 rounded-xl text-base"
            onClick={() => finish()}
          >
            Check a message
          </ButtonLink>
          <Button
            type="button"
            variant="secondary"
            className="min-h-12 rounded-xl text-base"
            onClick={finish}
          >
            Go to home
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
