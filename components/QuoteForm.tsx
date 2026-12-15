"use client";

import { FormEvent, useState } from "react";
import { projectTypes, site } from "@/lib/site";

type FormStatus = "idle" | "sending" | "sent" | "saved" | "error";

export default function QuoteForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    setStatus("sending");
    setError("");

    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: String(data.get("name") || ""),
          phone: String(data.get("phone") || ""),
          email: String(data.get("email") || ""),
          project: String(data.get("project") || ""),
          message: String(data.get("message") || ""),
          website: String(data.get("website") || ""),
        }),
      });
      const result = (await res.json()) as {
        error?: string;
        sent?: boolean;
        saved?: boolean;
      };

      if (!res.ok) {
        setError(result.error || "Couldn’t send that just now.");
        setStatus("error");
        return;
      }

      form.reset();
      setStatus(result.sent ? "sent" : "saved");
    } catch {
      setError("Couldn’t send that just now. Call or text instead.");
      setStatus("error");
    }
  }

  if (status === "sent" || status === "saved") {
    return (
      <div className="form-done">
        <p>
          {status === "sent"
            ? "Sent. Will will be in touch."
            : "Saved here. Email sending isn’t set up yet — add a Resend key when you’re ready."}
        </p>
        <button
          type="button"
          className="btn btn-ghost"
          onClick={() => setStatus("idle")}
        >
          Send another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit}>
      <div className="form-hp" aria-hidden>
        <label htmlFor="website">Company</label>
        <input
          id="website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
      <div className="form-field">
        <label htmlFor="name">Name</label>
        <input id="name" name="name" required />
      </div>
      <div className="form-row">
        <div className="form-field">
          <label htmlFor="phone">Phone</label>
          <input id="phone" name="phone" type="tel" />
        </div>
        <div className="form-field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" />
        </div>
      </div>
      <div className="form-field">
        <label htmlFor="project">Project type</label>
        <select id="project" name="project" defaultValue="Finish Carpentry">
          {projectTypes.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
      </div>
      <div className="form-field">
        <label htmlFor="message">Tell us about it</label>
        <textarea id="message" name="message" rows={5} />
      </div>
      <button
        type="submit"
        className="btn btn-primary"
        disabled={status === "sending"}
      >
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
      {status === "error" ? <p className="form-status err">{error}</p> : null}
      <p className="form-note">
        Sends to Will at {site.quoteEmail}. Include a phone or email so he can
        reply.
      </p>
    </form>
  );
}
