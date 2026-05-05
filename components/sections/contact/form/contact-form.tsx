"use client";

import { useState, useTransition } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { FormField } from "./form-field";

const PROJECT_TYPES = [
  "Commercial Tower",
  "Residential Complex",
  "Asphalt Paving",
  "Roadwork & Highways",
  "Industrial / Logistics",
  "Other",
] as const;

type Errors = Partial<{
  firstName: string;
  lastName: string;
  email: string;
  message: string;
}>;

export function ContactForm() {
  const [isPending, startTransition] = useTransition();
  const [errors, setErrors] = useState<Errors>({});

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const firstName = String(data.get("firstName") ?? "").trim();
    const lastName = String(data.get("lastName") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const next: Errors = {};
    if (!firstName) next.firstName = "Required.";
    if (!lastName) next.lastName = "Required.";
    if (!/^\S+@\S+\.\S+$/.test(email)) next.email = "Enter a valid email.";
    if (message.length < 10) next.message = "Add a few more details (10+ characters).";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    startTransition(async () => {
      await new Promise((resolve) => setTimeout(resolve, 800));
      toast.success("Blueprint submitted. Our estimating team will respond within 48 hours.");
      form.reset();
    });
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-brand-border/30 rounded-md p-6 sm:p-8 lg:p-10 shadow-sm flex flex-col gap-6"
    >
      <div className="flex flex-col gap-2">
        <h2 className="font-heading font-black uppercase text-brand-navy text-2xl sm:text-3xl tracking-[-0.025em]">
          Project Inquiry
        </h2>
        <p className="text-brand-body text-sm sm:text-base leading-relaxed max-w-prose">
          Submit your architectural plans or site requirements below. Our estimating team
          will respond within 48 hours.
        </p>
      </div>

      <div className="border-t border-brand-border/40" />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FormField id="firstName" label="First Name" required error={errors.firstName}>
          <Input
            id="firstName"
            name="firstName"
            placeholder="John"
            className="h-11"
            disabled={isPending}
            aria-invalid={Boolean(errors.firstName)}
            aria-describedby={errors.firstName ? "firstName-error" : undefined}
            required
          />
        </FormField>
        <FormField id="lastName" label="Last Name" required error={errors.lastName}>
          <Input
            id="lastName"
            name="lastName"
            placeholder="Doe"
            className="h-11"
            disabled={isPending}
            aria-invalid={Boolean(errors.lastName)}
            aria-describedby={errors.lastName ? "lastName-error" : undefined}
            required
          />
        </FormField>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FormField id="email" label="Email Address" required error={errors.email}>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="john@company.com"
            className="h-11"
            disabled={isPending}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            required
          />
        </FormField>
        <FormField id="phone" label="Contact Number">
          <Input
            id="phone"
            name="phone"
            type="tel"
            placeholder="+92 …"
            className="h-11"
            disabled={isPending}
          />
        </FormField>
      </div>

      <FormField id="projectType" label="Project Classification">
        <select
          id="projectType"
          name="projectType"
          disabled={isPending}
          defaultValue=""
          className="h-11 w-full rounded-lg border border-input bg-transparent px-3 text-sm transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 outline-none disabled:opacity-50"
        >
          <option value="" disabled>
            Select structure type…
          </option>
          {PROJECT_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </FormField>

      <FormField id="message" label="Project Specifications" required error={errors.message}>
        <Textarea
          id="message"
          name="message"
          rows={6}
          placeholder="Provide details regarding scope, timeline, and estimated budget…"
          disabled={isPending}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          required
        />
      </FormField>

      <Button
        type="submit"
        disabled={isPending}
        className="self-start h-12 px-7 bg-brand-navy text-white hover:bg-brand-navy/90 font-heading font-bold uppercase tracking-tight rounded-md disabled:opacity-60"
      >
        {isPending ? "Submitting…" : "Submit Blueprint"}
        <ArrowRight className="size-4" aria-hidden />
      </Button>
    </form>
  );
}
