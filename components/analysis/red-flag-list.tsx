import { ListChecks } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function RedFlagList({ items }: { items: string[] }) {
  if (!items.length) return null;
  return (
    <div className="space-y-3">
      <h3 className="flex items-center gap-2 text-lg font-semibold">
        <ListChecks className="h-5 w-5 text-primary" aria-hidden />
        Things to notice
      </h3>
      <ul className="space-y-2">
        {items.map((item) => (
          <li
            key={item}
            className="flex gap-3 rounded-xl border border-border/80 bg-muted/40 px-4 py-3 text-base leading-relaxed"
          >
            <Badge variant="secondary" className="mt-0.5 shrink-0">
              Note
            </Badge>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
