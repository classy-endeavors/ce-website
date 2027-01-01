"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import Section from "@/components/Section";
import SectionTitle from "@/components/Common/SectionTitle";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  sessionDurations,
  sessionModes,
  sessionPrice,
} from "../data";
import { useBookingSelection } from "../booking-context";

const inquirySchema = z.object({
  collegeName: z.string().min(2, "College name is required"),
  contactPerson: z.string().min(2, "Contact person is required"),
  email: z.string().email("Enter a valid email address"),
  phone: z
    .string()
    .min(7, "Phone number is required")
    .regex(/^[+\d][\d\s()-]{6,}$/, "Enter a valid phone number"),
  mode: z.string().min(1, "Select digital or physical"),
  duration: z.string().min(1, "Select a session length"),
  audience: z.string().max(80, "Keep the student count short").optional(),
  preferredTiming: z.string().max(120, "Keep the preferred timing short").optional(),
  message: z.string().min(10, "Tell us what students want to ask (10+ characters)"),
});

type InquiryValues = z.infer<typeof inquirySchema>;

export default function InquiryForm() {
  const { mode, duration } = useBookingSelection();
  const [submitted, setSubmitted] = useState(false);

  const form = useForm<InquiryValues>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      collegeName: "",
      contactPerson: "",
      email: "",
      phone: "",
      mode: "",
      duration: "",
      audience: "",
      preferredTiming: "",
      message: "",
    },
  });

  useEffect(() => {
    if (mode) form.setValue("mode", mode, { shouldValidate: true });
    if (duration) form.setValue("duration", duration, { shouldValidate: true });
  }, [mode, duration, form]);

  const selectedMode = form.watch("mode");
  const selectedDuration = form.watch("duration");
  const price =
    selectedMode && selectedDuration
      ? sessionPrice(selectedMode, selectedDuration)
      : null;

  const onSubmit = async (data: InquiryValues) => {
    try {
      const res = await fetch("/api/college-connect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        toast.success(
          "Booking received. The team has it on Discord and will connect with you there.",
        );
        form.reset();
        setSubmitted(true);
      } else {
        toast.error(
          "Something went wrong. Please try again or email info@classyendeavors.com.",
        );
      }
    } catch {
      toast.error(
        "Network error. Please try again or email info@classyendeavors.com.",
      );
    }
  };

  const inputClass =
    "shadow-none rounded-md border border-border bg-transparent";

  return (
    <Section id="contact" className="pb-20" aria-labelledby="inquiry-heading">
      <div className="mx-auto max-w-3xl">
        <div id="inquiry-heading">
          <SectionTitle title="Book a Session" className="mb-4" />
        </div>
        <p className="mb-6 text-sm text-muted-foreground">
          Share who is booking and what students want to ask. We send the
          details to the team on Discord.
        </p>

        {submitted ? (
          <div
            role="status"
            className="rounded-lg border border-primary/40 bg-primary/5 p-6"
          >
            <h3 className="mb-2 text-lg font-semibold text-foreground">
              Booking received
            </h3>
            <p className="text-sm text-muted-foreground">
              The team has the details on Discord and will connect with your
              college there to confirm the session.
            </p>
            <Button
              type="button"
              className="mt-4 cursor-pointer"
              onClick={() => setSubmitted(false)}
            >
              Book another session
            </Button>
          </div>
        ) : (
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="space-y-4"
              noValidate
            >
              <div className="flex flex-col gap-4 md:flex-row">
                <FormField
                  control={form.control}
                  name="collegeName"
                  render={({ field }) => (
                    <FormItem className="w-full">
                      <FormLabel>College name</FormLabel>
                      <FormControl>
                        <Input
                          autoComplete="organization"
                          className={inputClass}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="contactPerson"
                  render={({ field }) => (
                    <FormItem className="w-full">
                      <FormLabel>Contact person</FormLabel>
                      <FormControl>
                        <Input
                          autoComplete="name"
                          className={inputClass}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          autoComplete="email"
                          className={inputClass}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Phone</FormLabel>
                      <FormControl>
                        <Input
                          type="tel"
                          autoComplete="tel"
                          className={inputClass}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="mode"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Digital or physical</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        value={field.value}
                      >
                        <FormControl>
                          <SelectTrigger className="w-full rounded-md border border-border">
                            <SelectValue placeholder="Select a format" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {sessionModes.map((option) => (
                            <SelectItem key={option.id} value={option.id}>
                              {option.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="duration"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Session length</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        value={field.value}
                      >
                        <FormControl>
                          <SelectTrigger className="w-full rounded-md border border-border">
                            <SelectValue placeholder="Select a length" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {sessionDurations.map((option) => (
                            <SelectItem key={option.id} value={option.id}>
                              {option.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="audience"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Approximate student count (optional)</FormLabel>
                      <FormControl>
                        <Input className={inputClass} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="preferredTiming"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Preferred date or time (optional)</FormLabel>
                      <FormControl>
                        <Input className={inputClass} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      What do students want to ask about technology and the
                      future?
                    </FormLabel>
                    <FormControl>
                      <Textarea className={inputClass} rows={4} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {price && (
                <p className="text-sm text-muted-foreground" aria-live="polite">
                  {price === "free"
                    ? "This digital session is free."
                    : "This session is paid. We will contact you with pricing."}
                </p>
              )}

              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                <p className="text-xs text-muted-foreground">
                  By submitting, you agree we may contact you about this
                  inquiry. See our{" "}
                  <a
                    href="/privacy-policy"
                    className="font-medium text-primary underline-offset-2 hover:underline"
                  >
                    Privacy Policy
                  </a>
                  .
                </p>
                <Button
                  type="submit"
                  className="w-fit cursor-pointer bg-primary px-6 text-white hover:bg-primary/80"
                  disabled={form.formState.isSubmitting}
                >
                  {form.formState.isSubmitting ? "Sending…" : "Book a session"}
                </Button>
              </div>
            </form>
          </Form>
        )}

        <p className="mt-4 text-sm text-muted-foreground">
          After you book, the team connects with you on Discord.
        </p>

        <p className="mt-4 text-sm">
          Prefer email?{" "}
          <a
            href="mailto:info@classyendeavors.com"
            className="font-medium text-primary"
          >
            info@classyendeavors.com
          </a>
        </p>
      </div>
    </Section>
  );
}
