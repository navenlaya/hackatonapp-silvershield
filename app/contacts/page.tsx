"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { AppShell } from "@/components/layout/app-shell";
import { TrustedContactCard } from "@/components/contacts/trusted-contact-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { TrustedContact } from "@/types/contacts";
import { loadContacts, saveContacts } from "@/lib/persistence";
import { DEMO_CONTACTS } from "@/data/demo-contacts";
import { toast } from "sonner";
import { Users } from "lucide-react";

const contactSchema = z.object({
  name: z.string().min(1, "Please add a name."),
  relationship: z.string().min(1, "Please add how you know each other."),
  email: z.union([z.literal(""), z.string().email("Please check the email format.")]),
  phone: z.string().optional(),
});

type ContactForm = z.infer<typeof contactSchema>;

export default function ContactsPage() {
  const [contacts, setContacts] = useState<TrustedContact[]>([]);

  const form = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      relationship: "",
      email: "",
      phone: "",
    },
  });

  useEffect(() => {
    const list = loadContacts();
    setContacts(list.length ? list : DEMO_CONTACTS);
    if (!list.length) {
      saveContacts(DEMO_CONTACTS);
    }
  }, []);

  function persist(next: TrustedContact[]) {
    setContacts(next);
    saveContacts(next);
  }

  function setDefault(id: string) {
    const next = contacts.map((c) => ({
      ...c,
      isDefault: c.id === id,
    }));
    persist(next);
    toast.success("Default contact updated.");
  }

  function onSubmit(values: ContactForm) {
    const id =
      typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : String(Date.now());
    const next: TrustedContact = {
      id,
      name: values.name.trim(),
      relationship: values.relationship.trim(),
      email: values.email?.trim() || undefined,
      phone: values.phone?.trim() || undefined,
      isDefault: contacts.length === 0,
    };
    persist([...contacts, next]);
    form.reset();
    toast.success("Contact saved on this device.");
  }

  const readAloud = `Trusted contacts. You have ${contacts.length} contacts saved.`;

  return (
    <AppShell pageTitle="Trusted contacts" readAloudText={readAloud}>
      <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
        <div className="space-y-4">
          {contacts.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center gap-4 py-12 text-center">
                <Users className="h-12 w-12 text-muted-foreground" aria-hidden />
                <p className="text-lg text-muted-foreground">
                  Add someone you trust—like a family member or caregiver.
                </p>
              </CardContent>
            </Card>
          ) : (
            <ul className="space-y-4">
              {contacts.map((c) => (
                <li key={c.id}>
                  <TrustedContactCard contact={c} onSetDefault={setDefault} />
                </li>
              ))}
            </ul>
          )}
        </div>

        <Card className="h-fit border-primary/15 shadow-md lg:sticky lg:top-28">
          <CardHeader>
            <CardTitle className="text-xl">Add a contact</CardTitle>
            <p className="text-sm text-muted-foreground">
              We keep this list on your device. You choose when to share a summary.
            </p>
          </CardHeader>
          <CardContent>
            <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
              <div className="space-y-2">
                <Label htmlFor="name" className="text-base">
                  Name
                </Label>
                <Input
                  id="name"
                  className="min-h-12 text-base"
                  {...form.register("name")}
                />
                {form.formState.errors.name ? (
                  <p className="text-sm text-destructive">
                    {form.formState.errors.name.message}
                  </p>
                ) : null}
              </div>
              <div className="space-y-2">
                <Label htmlFor="rel" className="text-base">
                  Relationship
                </Label>
                <Input
                  id="rel"
                  placeholder="Daughter, neighbor, friend…"
                  className="min-h-12 text-base"
                  {...form.register("relationship")}
                />
                {form.formState.errors.relationship ? (
                  <p className="text-sm text-destructive">
                    {form.formState.errors.relationship.message}
                  </p>
                ) : null}
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="text-base">
                  Email (optional)
                </Label>
                <Input
                  id="email"
                  type="email"
                  className="min-h-12 text-base"
                  {...form.register("email")}
                />
                {form.formState.errors.email ? (
                  <p className="text-sm text-destructive">
                    {form.formState.errors.email.message}
                  </p>
                ) : null}
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone" className="text-base">
                  Phone (optional)
                </Label>
                <Input
                  id="phone"
                  className="min-h-12 text-base"
                  {...form.register("phone")}
                />
              </div>
              <Button type="submit" className="min-h-12 w-full rounded-xl text-base">
                Save contact
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
