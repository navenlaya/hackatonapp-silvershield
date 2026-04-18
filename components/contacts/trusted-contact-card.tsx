import { Mail, Phone, Star } from "lucide-react";
import type { TrustedContact } from "@/types/contacts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function TrustedContactCard({
  contact,
  onSetDefault,
}: {
  contact: TrustedContact;
  onSetDefault?: (id: string) => void;
}) {
  return (
    <Card className="border-border/80 shadow-sm">
      <CardHeader className="flex flex-row items-start justify-between gap-2 space-y-0">
        <div>
          <CardTitle className="text-xl">{contact.name}</CardTitle>
          <p className="text-base text-muted-foreground">{contact.relationship}</p>
        </div>
        {contact.isDefault ? (
          <Badge className="gap-1">
            <Star className="h-3.5 w-3.5" aria-hidden />
            Default
          </Badge>
        ) : onSetDefault ? (
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="min-h-10"
            onClick={() => onSetDefault(contact.id)}
          >
            Make default
          </Button>
        ) : null}
      </CardHeader>
      <CardContent className="space-y-2 text-base">
        {contact.phone ? (
          <p className="flex items-center gap-2">
            <Phone className="h-5 w-5 text-primary" aria-hidden />
            <span>{contact.phone}</span>
          </p>
        ) : null}
        {contact.email ? (
          <p className="flex items-center gap-2">
            <Mail className="h-5 w-5 text-primary" aria-hidden />
            <span>{contact.email}</span>
          </p>
        ) : null}
      </CardContent>
    </Card>
  );
}
