"use client";

import { motion, useReducedMotion } from "framer-motion";
import Section from "@/components/Section";
import SectionTitle from "@/components/Common/SectionTitle";
import { Button } from "@/components/ui/button";
import {
  sessionDurations,
  sessionModes,
  sessionPrice,
  type SessionDuration,
  type SessionMode,
} from "../data";
import { useBookingSelection } from "../booking-context";

export default function Offerings() {
  const reduceMotion = useReducedMotion();
  const { mode, duration, setSelection } = useBookingSelection();
  const selectedPrice =
    mode && duration ? sessionPrice(mode, duration) : null;

  const selectSession = (nextMode: SessionMode, nextDuration: SessionDuration) => {
    setSelection(nextMode, nextDuration);
  };

  return (
    <Section id="sessions" aria-labelledby="sessions-heading">
      <div id="sessions-heading">
        <SectionTitle
          title="Which College Partners sessions are free?"
          className="mb-4 max-w-2xl"
        />
      </div>
      <p className="mb-8 max-w-2xl text-muted-foreground">
        Digital sessions of 1 hour and 3 hours are free. A 5-hour or full-day
        digital session, and every physical visit, is paid. Select a length to
        fill the booking form.
      </p>

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="overflow-x-auto"
      >
        <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
          <caption className="mb-4 text-left text-sm text-muted-foreground">
            College Partners session lengths, formats, and whether each option is
            free or paid.
          </caption>
          <thead>
            <tr className="border-b border-border">
              <th scope="col" className="py-3 pr-4 font-semibold">
                Length
              </th>
              {sessionModes.map((sessionMode) => (
                <th
                  key={sessionMode.id}
                  scope="col"
                  className="px-4 py-3 font-semibold"
                >
                  {sessionMode.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sessionDurations.map((sessionDuration) => (
              <tr key={sessionDuration.id} className="border-b border-border/60">
                <th scope="row" className="py-4 pr-4 align-top font-medium">
                  <span className="block">{sessionDuration.label}</span>
                  <span className="mt-1 block max-w-xs font-normal text-muted-foreground">
                    {sessionDuration.agenda}
                  </span>
                </th>
                {sessionModes.map((sessionMode) => {
                  const price = sessionPrice(sessionMode.id, sessionDuration.id);
                  const selected =
                    mode === sessionMode.id && duration === sessionDuration.id;
                  const priceLabel = price === "free" ? "Free" : "Paid";

                  return (
                    <td key={sessionMode.id} className="px-4 py-4 align-top">
                      <button
                        type="button"
                        aria-pressed={selected}
                        onClick={() =>
                          selectSession(sessionMode.id, sessionDuration.id)
                        }
                        className={`min-h-11 w-full rounded-md border px-3 py-2 text-left transition-colors focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none ${
                          selected
                            ? "border-primary bg-primary/10"
                            : "border-border hover:border-primary/60"
                        }`}
                      >
                        <span className="block font-medium">
                          {sessionMode.label} · {sessionDuration.label}
                        </span>
                        <span
                          className={
                            price === "free"
                              ? "font-medium text-primary"
                              : "text-muted-foreground"
                          }
                        >
                          {priceLabel}
                          {price === "paid" ? ": contact for pricing" : ""}
                        </span>
                        {selected && (
                          <span className="mt-1 block text-xs font-medium text-foreground">
                            Selected
                          </span>
                        )}
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button asChild className="w-fit cursor-pointer bg-primary px-6 text-white hover:bg-primary/80">
          <a href="#contact">
            {mode && duration ? "Book selected session" : "Book a session"}
          </a>
        </Button>
        <p className="text-sm text-muted-foreground" aria-live="polite">
          {mode && duration
            ? `${sessionModes.find((item) => item.id === mode)?.label} · ${
                sessionDurations.find((item) => item.id === duration)?.label
              } is ${selectedPrice === "free" ? "free" : "paid"}.`
            : "No session selected yet."}
        </p>
      </div>
    </Section>
  );
}
