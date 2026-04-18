import { Shield } from "lucide-react";
import Link from "next/link";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`flex items-center gap-2 font-semibold tracking-tight text-primary ${className ?? ""}`}
      aria-label="SilverShield home"
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/20">
        <Shield className="h-6 w-6" aria-hidden />
      </span>
      <span className="text-xl">SilverShield</span>
    </Link>
  );
}
