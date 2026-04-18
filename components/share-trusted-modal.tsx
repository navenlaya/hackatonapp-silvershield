"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { TrustedContact } from "@/types/contacts";
import type { ScamAnalysisResult } from "@/types/scam";
import { toast } from "sonner";

export function ShareTrustedModal({
  open,
  onOpenChange,
  contacts,
  result,
  messagePreview,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  contacts: TrustedContact[];
  result: ScamAnalysisResult;
  messagePreview: string;
}) {
  const defaultId = useMemo(
    () => contacts.find((c) => c.isDefault)?.id ?? contacts[0]?.id ?? "",
    [contacts]
  );
  const [contactId, setContactId] = useState(defaultId);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    setContactId(defaultId);
  }, [defaultId]);

  const body = useMemo(() => {
    return [
      "Hi, I used SilverShield to check a message.",
      "",
      `Risk score (estimate): ${result.score}/100`,
      `Verdict: ${result.verdictLabel}`,
      "",
      "Summary:",
      result.summary,
      "",
      "Message preview:",
      messagePreview.slice(0, 500),
    ].join("\n");
  }, [messagePreview, result]);

  const selected = contacts.find((c) => c.id === contactId);

  function sendMailto() {
    if (!selected?.email) {
      toast.message("This contact has no email on file. Showing copy instead.");
      setSent(true);
      return;
    }
    const subject = encodeURIComponent("SilverShield — message check");
    const mailBody = encodeURIComponent(body);
    window.location.href = `mailto:${selected.email}?subject=${subject}&body=${mailBody}`;
    setSent(true);
  }

  function fakeSend() {
    setSent(true);
    toast.success("Summary prepared. In a full app, this would message your contact.");
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(v) => {
        onOpenChange(v);
        if (!v) setSent(false);
      }}
    >
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-2xl">Send to a trusted contact</DialogTitle>
          <DialogDescription className="text-base leading-relaxed">
            Share a short summary so someone you trust can help you decide what to do
            next. Nothing leaves this screen until you confirm.
          </DialogDescription>
        </DialogHeader>
        {!sent ? (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="pick-contact" className="text-base">
                Contact
              </Label>
              <Select
                value={contactId}
                onValueChange={(v) => {
                  if (v) setContactId(v);
                }}
              >
                <SelectTrigger id="pick-contact" className="min-h-12 text-base">
                  <SelectValue placeholder="Choose someone" />
                </SelectTrigger>
                <SelectContent>
                  {contacts.map((c) => (
                    <SelectItem key={c.id} value={c.id}>
                      {c.name} ({c.relationship})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="rounded-xl border bg-muted/50 p-4 text-sm leading-relaxed">
              <p className="font-medium text-foreground">Preview</p>
              <pre className="mt-2 max-h-40 overflow-auto whitespace-pre-wrap font-sans text-muted-foreground">
                {body.slice(0, 800)}
                {body.length > 800 ? "…" : ""}
              </pre>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row">
              <Button
                type="button"
                className="min-h-12 flex-1 rounded-xl"
                onClick={fakeSend}
                disabled={!contacts.length}
              >
                Confirm send (demo)
              </Button>
              <Button
                type="button"
                variant="outline"
                className="min-h-12 flex-1 rounded-xl"
                onClick={sendMailto}
                disabled={!contacts.length}
              >
                Open email app
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-4 text-center">
            <p className="text-lg font-medium">
              You are all set. Your summary is ready to share.
            </p>
            <p className="text-muted-foreground">
              In this demo, we do not deliver messages automatically. If you used your
              email app, check your drafts or sent folder.
            </p>
            <Button
              type="button"
              variant="outline"
              className="min-h-12 rounded-xl"
              onClick={() => {
                void navigator.clipboard.writeText(body);
                toast.success("Copied summary to clipboard");
              }}
            >
              Copy summary text
            </Button>
            <Button
              type="button"
              className="min-h-12 w-full rounded-xl"
              onClick={() => {
                setSent(false);
                onOpenChange(false);
              }}
            >
              Close
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
