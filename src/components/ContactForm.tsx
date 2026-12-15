import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useServerFn } from "@tanstack/react-start";
import { Link, useLocation } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  contactFormSchema,
  type ContactFormInput,
  type ContactFormValues,
  type InquiryType,
  industryOptions,
  interestOptions,
} from "@/lib/contact-schema";
import { submitInquiry } from "@/lib/contact.functions";
import { submitPortalInquiry } from "@/lib/portal.functions";

export const CONTACT_EMAIL = "micah@venusaipros.com";

const copy: Record<InquiryType, { org: string; message: string; hint: string; button: string; success: string }> = {
  consulting: {
    org: "Company",
    message: "What would you like help with?",
    hint: "Briefly describe your workflow, AI initiative, or governance challenge. Please leave out confidential or sensitive information.",
    button: "Send Inquiry",
    success:
      "Thank you—your inquiry has been received. A founder will review it and follow up using the email address you provided.",
  },
  shield_alpha: {
    org: "Organization",
    message: "What AI-agent workflow would you like to explore?",
    hint: "Describe the agent workflow at a high level. Please leave out confidential or sensitive information.",
    button: "Discuss Alpha Partnership",
    success:
      "Thank you—your interest has been received. A founder will review it and follow up using the email address you provided. Participation is subject to fit and availability.",
  },
  partner: {
    org: "Firm",
    message: "Tell us about your practice and clients",
    hint: "Describe your firm, the clients you serve, and how you'd like to work together. Please leave out confidential client information.",
    button: "Become a Partner",
    success:
      "Thank you—your partnership inquiry has been received. A founder will review it and follow up using the email address you provided.",
  },
};

const fieldClass =
  "border-primary-foreground/20 bg-primary-foreground/10 text-primary-foreground placeholder:text-primary-foreground/40";

export function ContactForm({
  portal = false,
  inquiryType = "consulting",
  context,
  onSubmitted,
}: {
  /** Portal mode ties the inquiry to the signed-in account. */
  portal?: boolean;
  inquiryType?: InquiryType;
  /** Service or industry context of the hosting page, if any. */
  context?: string;
  onSubmitted?: () => void;
} = {}) {
  const sendPublic = useServerFn(submitInquiry);
  const sendPortal = useServerFn(submitPortalInquiry);
  const send = portal ? sendPortal : sendPublic;
  const pathname = useLocation({ select: (location) => location.pathname });
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const inFlight = useRef(false);
  const t = copy[inquiryType];
  const id = (s: string) => `${inquiryType}-${s}`;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormInput, unknown, ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: { inquiryType, name: "", email: "", company: "", role: "", companySite: "", industry: "", interest: "", message: "", website: "" },
  });

  const onSubmit = async (values: ContactFormValues) => {
    if (inFlight.current) return;
    inFlight.current = true;
    setServerError(null);
    try {
      await send({ data: { ...values, inquiryType, sourcePage: pathname, context: context ?? "" } });
      setSubmitted(true);
      reset();
      onSubmitted?.();
    } catch (error) {
      console.error(error);
      setServerError(
        error instanceof Error && error.message
          ? error.message
          : "We could not send your inquiry. Please try again or email us directly.",
      );
    } finally {
      inFlight.current = false;
    }
  };

  if (submitted) {
    return (
      <div
        role="status"
        className="rounded-xl border border-primary-foreground/20 bg-primary-foreground/5 p-10 text-center"
      >
        <CheckCircle2 className="mx-auto h-10 w-10 text-primary-foreground" aria-hidden="true" />
        <p className="mt-4 text-primary-foreground/90">{t.success}</p>
        <Button
          variant="outline"
          className="mt-6 border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
          onClick={() => setSubmitted(false)}
        >
          Send another message
        </Button>
      </div>
    );
  }

  const err = (name: keyof ContactFormValues) =>
    errors[name] ? (
      <p id={id(`${name}-error`)} className="text-sm text-destructive-foreground">
        {errors[name]?.message as string}
      </p>
    ) : null;

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="relative rounded-xl border border-primary-foreground/15 bg-primary-foreground/5 p-6 text-left sm:p-8"
      noValidate
      aria-busy={isSubmitting}
    >
      {/* Honeypot: hidden from users and assistive tech, removed from tab order. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden" inert>
        <label htmlFor={id("website")}>Website</label>
        <input id={id("website")} type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>
      <p className="mb-5 text-xs text-primary-foreground/60">
        Fields marked <span aria-hidden="true">*</span>
        <span className="sr-only">with an asterisk</span> are required.
      </p>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor={id("name")} className="text-primary-foreground/90">
            Name <span aria-hidden="true">*</span>
          </Label>
          <Input
            id={id("name")}
            autoComplete="name"
            aria-required="true"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? id("name-error") : undefined}
            className={fieldClass}
            {...register("name")}
          />
          {err("name")}
        </div>

        <div className="space-y-2">
          <Label htmlFor={id("email")} className="text-primary-foreground/90">
            Business email <span aria-hidden="true">*</span>
          </Label>
          <Input
            id={id("email")}
            type="email"
            autoComplete="email"
            aria-required="true"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? id("email-error") : undefined}
            className={fieldClass}
            {...register("email")}
          />
          {err("email")}
        </div>

        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor={id("company")} className="text-primary-foreground/90">
            {t.org} <span className="text-primary-foreground/60">(optional)</span>
          </Label>
          <Input id={id("company")} autoComplete="organization" className={fieldClass} {...register("company")} />
          {err("company")}
        </div>

        <div className="space-y-2">
          <Label htmlFor={id("role")} className="text-primary-foreground/90">
            Role / title <span className="text-primary-foreground/60">(optional)</span>
          </Label>
          <Input id={id("role")} autoComplete="organization-title" className={fieldClass} {...register("role")} />
          {err("role")}
        </div>

        <div className="space-y-2">
          <Label htmlFor={id("companySite")} className="text-primary-foreground/90">
            Company website <span className="text-primary-foreground/60">(optional)</span>
          </Label>
          <Input id={id("companySite")} type="url" inputMode="url" placeholder="https://" className={fieldClass} {...register("companySite")} />
          {err("companySite")}
        </div>

        <div className="space-y-2">
          <Label htmlFor={id("industry")} className="text-primary-foreground/90">
            Industry <span className="text-primary-foreground/60">(optional)</span>
          </Label>
          <select id={id("industry")} className={"h-10 w-full rounded-md border px-3 text-sm " + fieldClass} {...register("industry")}>
            <option value="" className="text-foreground">Select…</option>
            {industryOptions.map((o) => (
              <option key={o} value={o} className="text-foreground">{o}</option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <Label htmlFor={id("interest")} className="text-primary-foreground/90">
            {inquiryType === "partner" ? "Partnership interest" : "Service interest"}{" "}
            <span className="text-primary-foreground/60">(optional)</span>
          </Label>
          <select id={id("interest")} className={"h-10 w-full rounded-md border px-3 text-sm " + fieldClass} {...register("interest")}>
            <option value="" className="text-foreground">Select…</option>
            {interestOptions[inquiryType].map((o) => (
              <option key={o} value={o} className="text-foreground">{o}</option>
            ))}
          </select>
        </div>

        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor={id("message")} className="text-primary-foreground/90">
            {t.message} <span aria-hidden="true">*</span>
          </Label>
          <p id={id("message-hint")} className="text-sm text-primary-foreground/60">
            {t.hint}
          </p>
          <Textarea
            id={id("message")}
            rows={5}
            aria-required="true"
            aria-invalid={!!errors.message}
            aria-describedby={`${id("message-hint")}${errors.message ? ` ${id("message-error")}` : ""}`}
            className={fieldClass}
            {...register("message")}
          />
          {err("message")}
        </div>
      </div>

      {serverError && (
        <p role="alert" className="mt-5 rounded-md border border-destructive/50 bg-destructive/20 p-3 text-sm text-primary-foreground">
          {serverError}
        </p>
      )}

      <div className="mt-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-primary-foreground/70 sm:max-w-md">
          Please do not submit confidential, privileged, or sensitive information. Submitting this form
          does not create a consulting engagement. See our{" "}
          <Link to="/privacy" className="underline underline-offset-2 hover:text-primary-foreground">
            Privacy Policy
          </Link>
          .
        </p>
        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full shrink-0 bg-primary-foreground text-primary hover:bg-primary-foreground/90 sm:w-auto"
        >
          {isSubmitting ? "Sending..." : t.button}
          <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
        </Button>
      </div>
      <p className="mt-4 text-sm text-primary-foreground/60">
        Prefer email? Write to{" "}
        <a href={`mailto:${CONTACT_EMAIL}`} className="underline underline-offset-2 hover:text-primary-foreground">
          {CONTACT_EMAIL}
        </a>
        .
      </p>
    </form>
  );
}
