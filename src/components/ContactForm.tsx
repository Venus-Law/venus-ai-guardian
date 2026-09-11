import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { ArrowRight, CheckCircle2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  aiCompetencyOptions,
  contactFormSchema,
  practiceAreaOptions,
  roleOptions,
  timelineOptions,
  type ContactFormValues,
} from "@/lib/contact-schema";
import { submitInquiry } from "@/lib/contact.functions";
import { submitPortalInquiry } from "@/lib/portal.functions";

export function ContactForm({
  portal = false,
  onSubmitted,
}: {
  /** Portal mode ties the inquiry to the signed-in account. */
  portal?: boolean;
  onSubmitted?: () => void;
} = {}) {
  const sendPublic = useServerFn(submitInquiry);
  const sendPortal = useServerFn(submitPortalInquiry);
  const send = portal ? sendPortal : sendPublic;
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: { name: "", email: "", company: "", message: "", website: "" },
  });

  const practiceArea = watch("practiceArea");
  const aiCompetency = watch("aiCompetency");
  const role = watch("role");
  const timeline = watch("timeline");

  const onSubmit = async (values: ContactFormValues) => {
    try {
      await send({ data: values });
      setSubmitted(true);
      reset();
      onSubmitted?.();
      toast.success("Inquiry sent. We'll be in touch shortly.");
    } catch (error) {
      console.error(error);
      toast.error(
        error instanceof Error ? error.message : "Something went wrong. Please try again.",
      );
    }
  };

  if (submitted) {
    return (
      <div className="rounded-xl border border-primary-foreground/20 bg-primary-foreground/5 p-10 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-primary-foreground" />
        <h3 className="mt-4 font-display text-xl font-semibold text-primary-foreground">
          Thank you for reaching out.
        </h3>
        <p className="mt-2 text-primary-foreground/80">
          We have received your inquiry and will respond within one business day.
        </p>
        <Button
          variant="outline"
          className="mt-6 border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
          onClick={() => setSubmitted(false)}
        >
          Send another inquiry
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-xl border border-primary-foreground/15 bg-primary-foreground/5 p-6 text-left sm:p-8"
      noValidate
    >
      {/* Honeypot: hidden from users, catches automated submissions. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">

        <div className="space-y-2">
          <Label htmlFor="name" className="text-primary-foreground/90">
            Name
          </Label>
          <Input
            id="name"
            autoComplete="name"
            placeholder="Jane Mitchell"
            className="border-primary-foreground/20 bg-primary-foreground/10 text-primary-foreground placeholder:text-primary-foreground/40"
            {...register("name")}
          />
          {errors.name && <p className="text-sm text-destructive-foreground">{errors.name.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="email" className="text-primary-foreground/90">
            Email
          </Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="jane@company.com"
            className="border-primary-foreground/20 bg-primary-foreground/10 text-primary-foreground placeholder:text-primary-foreground/40"
            {...register("email")}
          />
          {errors.email && (
            <p className="text-sm text-destructive-foreground">{errors.email.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="company" className="text-primary-foreground/90">
            Company <span className="text-primary-foreground/50">(optional)</span>
          </Label>
          <Input
            id="company"
            autoComplete="organization"
            placeholder="Company name"
            className="border-primary-foreground/20 bg-primary-foreground/10 text-primary-foreground placeholder:text-primary-foreground/40"
            {...register("company")}
          />
          {errors.company && (
            <p className="text-sm text-destructive-foreground">{errors.company.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="practiceArea" className="text-primary-foreground/90">
            Primary area of interest
          </Label>
          <Select
            value={practiceArea}
            onValueChange={(value) =>
              setValue("practiceArea", value as ContactFormValues["practiceArea"], {
                shouldValidate: true,
              })
            }
          >
            <SelectTrigger
              id="practiceArea"
              className="border-primary-foreground/20 bg-primary-foreground/10 text-primary-foreground data-[placeholder]:text-primary-foreground/40"
            >
              <SelectValue placeholder="Select an area" />
            </SelectTrigger>
            <SelectContent>
              {practiceAreaOptions.map((option) => (
                <SelectItem key={option} value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.practiceArea && (
            <p className="text-sm text-destructive-foreground">{errors.practiceArea.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="aiCompetency" className="text-primary-foreground/90">
            Where is your team with AI today?
          </Label>
          <Select
            value={aiCompetency}
            onValueChange={(value) =>
              setValue("aiCompetency", value as ContactFormValues["aiCompetency"], {
                shouldValidate: true,
              })
            }
          >
            <SelectTrigger
              id="aiCompetency"
              className="border-primary-foreground/20 bg-primary-foreground/10 text-primary-foreground data-[placeholder]:text-primary-foreground/40"
            >
              <SelectValue placeholder="Select your current level" />
            </SelectTrigger>
            <SelectContent>
              {aiCompetencyOptions.map((option) => (
                <SelectItem key={option} value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.aiCompetency && (
            <p className="text-sm text-destructive-foreground">{errors.aiCompetency.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="role" className="text-primary-foreground/90">
            Your role
          </Label>
          <Select
            value={role}
            onValueChange={(value) =>
              setValue("role", value as ContactFormValues["role"], { shouldValidate: true })
            }
          >
            <SelectTrigger
              id="role"
              className="border-primary-foreground/20 bg-primary-foreground/10 text-primary-foreground data-[placeholder]:text-primary-foreground/40"
            >
              <SelectValue placeholder="Select your role" />
            </SelectTrigger>
            <SelectContent>
              {roleOptions.map((option) => (
                <SelectItem key={option} value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.role && <p className="text-sm text-destructive-foreground">{errors.role.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="timeline" className="text-primary-foreground/90">
            Timeline <span className="text-primary-foreground/50">(optional)</span>
          </Label>
          <Select
            value={timeline ?? ""}
            onValueChange={(value) =>
              setValue("timeline", value as ContactFormValues["timeline"], { shouldValidate: true })
            }
          >
            <SelectTrigger
              id="timeline"
              className="border-primary-foreground/20 bg-primary-foreground/10 text-primary-foreground data-[placeholder]:text-primary-foreground/40"
            >
              <SelectValue placeholder="Select a timeline" />
            </SelectTrigger>
            <SelectContent>
              {timelineOptions.map((option) => (
                <SelectItem key={option} value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.timeline && (
            <p className="text-sm text-destructive-foreground">{errors.timeline.message}</p>
          )}
        </div>

        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="message" className="text-primary-foreground/90">
            What are you looking to accomplish?
          </Label>
          <Textarea
            id="message"
            rows={5}
            placeholder="Tell us briefly what you are trying to achieve."
            className="border-primary-foreground/20 bg-primary-foreground/10 text-primary-foreground placeholder:text-primary-foreground/40"
            {...register("message")}
          />
          {errors.message && (
            <p className="text-sm text-destructive-foreground">{errors.message.message}</p>
          )}
        </div>
      </div>

      <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-primary-foreground/60">
          Submitting an inquiry does not create a consulting engagement.
        </p>
        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-primary-foreground text-primary hover:bg-primary-foreground/90 sm:w-auto"
        >
           {isSubmitting ? "Sending..." : "Talk With a Founder"}
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </form>
  );
}
