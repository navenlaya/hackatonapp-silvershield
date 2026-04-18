"use client";

import { Phone } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export function EmergencyHelp() {
  return (
    <Sheet>
      <SheetTrigger
        type="button"
        className={cn(
          buttonVariants({ variant: "outline" }),
          "min-h-11 gap-2 rounded-xl border-destructive/40 text-destructive hover:bg-destructive/10"
        )}
        aria-label="Open emergency and help resources"
      >
        <Phone className="h-5 w-5" aria-hidden />
        <span className="hidden sm:inline">Help</span>
      </SheetTrigger>
      <SheetContent
        side="right"
        className="w-full max-w-md border-l bg-card"
        aria-describedby="emergency-desc"
      >
        <SheetHeader>
          <SheetTitle className="text-2xl">If you are in danger</SheetTitle>
          <SheetDescription id="emergency-desc" className="text-base leading-relaxed">
            If this is a life-threatening emergency, call{" "}
            <strong className="text-foreground">911</strong> (U.S.) or your local
            emergency number.
          </SheetDescription>
        </SheetHeader>
        <div className="mt-6 space-y-4 text-base leading-relaxed">
          <p>
            If someone is pressuring you for money or information, it is okay to hang
            up, close the message, and talk with someone you trust in person.
          </p>
          <p>
            You can report scams to the{" "}
            <a
              className="font-medium text-primary underline underline-offset-4"
              href="https://reportfraud.ftc.gov/"
              target="_blank"
              rel="noopener noreferrer"
            >
              FTC Report Fraud website
            </a>{" "}
            when you are ready.
          </p>
          <p className="text-muted-foreground">
            SilverShield does not replace emergency services or professional advice.
          </p>
        </div>
      </SheetContent>
    </Sheet>
  );
}
