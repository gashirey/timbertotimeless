import { site } from "@/lib/site";
import type { QuoteInquiry } from "@/lib/quote";

export function quoteMailCopy(inquiry: QuoteInquiry) {
  const lines = [
    "New quote request from timbertotimeless.com",
    "",
    `Name: ${inquiry.name}`,
    inquiry.phone ? `Phone: ${inquiry.phone}` : null,
    inquiry.email ? `Email: ${inquiry.email}` : null,
    `Project type: ${inquiry.project}`,
    "",
    inquiry.message || "(No note included.)",
    "",
    `Saved as ${inquiry.id}`,
  ].filter((line) => line !== null);

  return {
    subject: `Quote request — ${inquiry.project}`,
    text: lines.join("\n"),
  };
}

export async function sendQuoteEmail(inquiry: QuoteInquiry): Promise<{
  sent: boolean;
  skipped?: boolean;
  error?: string;
}> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return { sent: false, skipped: true };
  }

  const from =
    process.env.RESEND_FROM?.trim() ||
    `${site.name} <quotes@${site.domain}>`;
  const to = process.env.QUOTE_TO?.trim() || site.quoteEmail;
  const { subject, text } = quoteMailCopy(inquiry);

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to,
      reply_to: inquiry.email || undefined,
      subject,
      text,
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    console.error("[quote] Resend error", res.status, body);
    return { sent: false, error: "Email service rejected the message." };
  }

  return { sent: true };
}
