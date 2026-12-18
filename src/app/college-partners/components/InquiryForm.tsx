"use client";

import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Star } from "lucide-react";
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
  collegePartnerTestimonials,
  sessionDurations,
  sessionModes,
  sessionPrice,
} from "../data";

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
  message: z.string().min(10, "Tell us what students want to ask (10+ characters)"),
});

type InquiryValues = z.infer<typeof inquirySchema>;

export default function InquiryForm() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const testimonials = collegePartnerTestimonials;

  const form = useForm<InquiryValues>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      collegeName: "",
      contactPerson: "",
      email: "",
      phone: "",
      mode: "",
      duration: "",
      message: "",
    },
  });

  const selectedMode = form.watch("mode");
  const selectedDuration = form.watch("duration");
  const price =
    selectedMode && selectedDuration ? sessionPrice(selectedMode, selectedDuration) : null;

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const onSubmit = async (data: InquiryValues) => {
    try {
      const res = await fetch("/api/college-connect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        toast.success("Booking received. The team has it on Discord and will connect with you there.");
        form.reset();
      } else {
        toast.error("Something went wrong. Please try again or email info@classyendeavors.com.");
      }
    } catch {
      toast.error("Network error. Please try again or email info@classyendeavors.com.");
    }
  };

  const renderStars = (rating: number) =>
    Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`h-5 w-5 ${
          index < rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
        }`}
        aria-hidden="true"
      />
    ));

  const inputClass =
    "shadow-none rounded-none border-0 border-b border-b-muted-foreground";

  return (
    <Section id="contact" className="pb-20" aria-labelledby="inquiry-heading">
      <div className="grid grid-cols-1 items-center justify-center gap-6 md:grid-cols-2 md:gap-8 lg:gap-16">
        <div>
          <div id="inquiry-heading">
            <SectionTitle title="Book a Session" className="mb-4" />
          </div>
          <p className="mb-6 text-sm text-muted-foreground">
            Colleges reach us here. Share who is booking and what students want
            to ask. We send the details to the team on Discord.
          </p>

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
                      <FormLabel className="sr-only">College name</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="College name"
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
                      <FormLabel className="sr-only">Contact person</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Contact person"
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
                      <FormLabel className="sr-only">Email</FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          placeholder="Email"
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
                      <FormLabel className="sr-only">Phone</FormLabel>
                      <FormControl>
                        <Input
                          type="tel"
                          placeholder="Phone"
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
                            <FormLabel className="sr-only">Digital or physical</FormLabel>
                            <Select
                              onValueChange={field.onChange}
                              value={field.value}
                            >
                              <FormControl>
                                <SelectTrigger className="w-full rounded-none border-0 border-b border-b-muted-foreground shadow-none">
                                  <SelectValue placeholder="Digital or physical" />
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
                            <FormLabel className="sr-only">Session length</FormLabel>
                            <Select
                              onValueChange={field.onChange}
                              value={field.value}
                            >
                              <FormControl>
                                <SelectTrigger className="w-full rounded-none border-0 border-b border-b-muted-foreground shadow-none">
                                  <SelectValue placeholder="Session length" />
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

              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="sr-only">Message</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="What do students want to ask about technology and the future?"
                        className={inputClass}
                        rows={4}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {price && (
                <p className="text-sm text-muted-foreground">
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

        <div className="mt-4 flex flex-col items-center justify-center md:mt-0">
          {/* TODO: Replace placeholder testimonials with verified college partner quotes */}
          <div className="rounded-md border border-dashed border-primary">
            <div className="relative bottom-4 right-4 flex w-[350px] flex-col justify-center rounded-md border border-border/50 bg-neutral-50 p-6 text-sm md:w-[400px] lg:w-[450px]">
              <div className="relative min-h-[400px] p-10" aria-live="polite">
                {testimonials.map((testimonial, index) => (
                  <div
                    key={index}
                    className={`absolute inset-10 flex flex-col justify-center transition-all duration-500 ${
                      index === currentIndex
                        ? "translate-y-0 opacity-100"
                        : "translate-y-5 opacity-0"
                    }`}
                    aria-hidden={index !== currentIndex}
                  >
                    <div className="mb-6 flex" aria-label={`${testimonial.rating} out of 5 stars`}>
                      <div className="flex space-x-1">
                        {renderStars(testimonial.rating)}
                      </div>
                    </div>
                    <blockquote className="mb-8 leading-relaxed text-foreground italic">
                      &quot;{testimonial.text}&quot;
                    </blockquote>
                    <div>
                      <div className="mb-1 text-lg font-semibold text-foreground">
                        {testimonial.author}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {testimonial.position}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
