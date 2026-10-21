import { NextResponse } from "next/server";
import { parseQuotePayload } from "@/lib/quote";
import { saveQuote } from "@/lib/save-quote";
import { sendQuoteEmail } from "@/lib/send-quote-email";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = parseQuotePayload(body);
  if (!parsed.ok) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }
  if (parsed.honeypot) {
    return NextResponse.json({ ok: true, saved: true, sent: true });
  }

  let inquiry;
  try {
    inquiry = await saveQuote(parsed.payload);
  } catch (error) {
    console.error("[quote] save failed", error);
    return NextResponse.json(
      { error: "Couldn’t save that just now. Call or text instead." },
      { status: 500 },
    );
  }

  const mail = await sendQuoteEmail(inquiry);
  if (mail.sent) {
    return NextResponse.json({
      ok: true,
      saved: true,
      sent: true,
      id: inquiry.id,
    });
  }

  if (mail.skipped && !process.env.VERCEL) {
    return NextResponse.json({
      ok: true,
      saved: true,
      sent: false,
      id: inquiry.id,
    });
  }

  return NextResponse.json(
    {
      error: mail.error || "Couldn’t email that just now. Call or text instead.",
      saved: true,
      id: inquiry.id,
    },
    { status: 502 },
  );
}
