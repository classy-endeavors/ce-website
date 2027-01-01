import { NextResponse } from "next/server";
import { z } from "zod";
import {
  sessionDurations,
  sessionModes,
  sessionPrice,
} from "@/app/college-partners/data";

const bookingSchema = z.object({
  collegeName: z.string().trim().min(2).max(120),
  contactPerson: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(160),
  phone: z.string().trim().min(7).max(30),
  mode: z.enum(["digital", "physical"]),
  duration: z.enum(["1h", "3h", "5h", "full_day"]),
  audience: z.string().trim().max(80).optional(),
  preferredTiming: z.string().trim().max(120).optional(),
  message: z.string().trim().min(10).max(1500),
});

function plain(value: string) {
  return value
    .replace(/@everyone/gi, "@ everyone")
    .replace(/@here/gi, "@ here")
    .replace(/<@/g, "< @")
    .replace(/```/g, "")
    .trim();
}

export async function POST(req: Request) {
  const webhook = process.env.DISCORD_COLLEGE_WEBHOOK_URL;
  if (!webhook) {
    return NextResponse.json(
      { success: false, error: "Booking inbox is not configured." },
      { status: 503 },
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ success: false, error: "Invalid request." }, { status: 400 });
  }

  const parsed = bookingSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { success: false, error: "Check the form and try again." },
      { status: 400 },
    );
  }

  const data = parsed.data;
  const modeLabel = sessionModes.find((mode) => mode.id === data.mode)?.label ?? data.mode;
  const durationLabel =
    sessionDurations.find((item) => item.id === data.duration)?.label ?? data.duration;
  const price = sessionPrice(data.mode, data.duration);
  const priceLabel = price === "free" ? "Free" : "Paid, contact for pricing";

  const fields = [
    { name: "College", value: plain(data.collegeName), inline: true },
    { name: "Contact", value: plain(data.contactPerson), inline: true },
    { name: "Email", value: plain(data.email), inline: false },
    { name: "Phone", value: plain(data.phone), inline: true },
    { name: "Session", value: `${modeLabel} · ${durationLabel}`, inline: true },
    { name: "Price", value: priceLabel, inline: true },
  ];

  if (data.audience) {
    fields.push({ name: "Students", value: plain(data.audience), inline: true });
  }
  if (data.preferredTiming) {
    fields.push({
      name: "Preferred timing",
      value: plain(data.preferredTiming),
      inline: true,
    });
  }

  fields.push({
    name: "What they want to ask",
    value: plain(data.message).slice(0, 1000),
    inline: false,
  });

  const discordResponse = await fetch(webhook, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      username: "College Partners",
      embeds: [
        {
          title: "New College Partners booking",
          color: 0x0f766e,
          fields,
        },
      ],
    }),
  });

  if (!discordResponse.ok) {
    return NextResponse.json(
      { success: false, error: "Could not send the booking. Try again later." },
      { status: 502 },
    );
  }

  return NextResponse.json({ success: true, price });
}
