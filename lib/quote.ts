import { projectTypes } from "@/lib/site";

export type QuotePayload = {
  name: string;
  phone: string;
  email: string;
  project: string;
  message: string;
};

export type QuoteInquiry = QuotePayload & {
  id: string;
  createdAt: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function parseQuotePayload(input: unknown):
  | { ok: true; payload: QuotePayload; honeypot: boolean }
  | { ok: false; error: string } {
  if (!input || typeof input !== "object") {
    return { ok: false, error: "Invalid request." };
  }

  const data = input as Record<string, unknown>;
  if (typeof data.website === "string" && data.website.trim()) {
    return {
      ok: true,
      honeypot: true,
      payload: {
        name: "",
        phone: "",
        email: "",
        project: projectTypes[0],
        message: "",
      },
    };
  }

  const name = typeof data.name === "string" ? data.name.trim() : "";
  const phone = typeof data.phone === "string" ? data.phone.trim() : "";
  const email = typeof data.email === "string" ? data.email.trim() : "";
  const project = typeof data.project === "string" ? data.project.trim() : "";
  const message = typeof data.message === "string" ? data.message.trim() : "";

  if (!name || name.length > 120) {
    return { ok: false, error: "Please add your name." };
  }
  if (!phone && !email) {
    return { ok: false, error: "Please add a phone number or email." };
  }
  if (email && !EMAIL_RE.test(email)) {
    return { ok: false, error: "That email doesn’t look right." };
  }
  if (phone.length > 40) {
    return { ok: false, error: "That phone number is too long." };
  }
  if (!projectTypes.includes(project as (typeof projectTypes)[number])) {
    return { ok: false, error: "Please choose a project type." };
  }
  if (message.length > 4000) {
    return { ok: false, error: "Please keep the note a bit shorter." };
  }

  return {
    ok: true,
    honeypot: false,
    payload: { name, phone, email, project, message },
  };
}
