import { notFound } from "next/navigation";
import Link from "next/link";
import { listQuotes } from "@/lib/save-quote";

export const metadata = {
  title: "Saved inquiries",
};

export default async function InquiriesPreviewPage() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  const inquiries = await listQuotes();

  return (
    <main className="preview-index">
      <div className="wrap">
        <p className="eyebrow">Studio</p>
        <h1>Saved quote requests</h1>
        <p className="preview-lede">
          Local copies only. Not shown on the live site.
        </p>
        {inquiries.length === 0 ? (
          <p className="form-note">None saved yet.</p>
        ) : (
          <div className="quote-grid">
            {inquiries.map((inquiry) => (
              <article key={inquiry.id} className="quote-card">
                <p>
                  {inquiry.name}
                  {inquiry.project ? ` · ${inquiry.project}` : ""}
                </p>
                <p>
                  {[inquiry.phone, inquiry.email].filter(Boolean).join(" · ")}
                </p>
                {inquiry.message ? <p>{inquiry.message}</p> : null}
                <cite>{new Date(inquiry.createdAt).toLocaleString()}</cite>
              </article>
            ))}
          </div>
        )}
        <p className="form-note">
          <Link href="/preview">Palette studies</Link>
          {" · "}
          <Link href="/">Homepage</Link>
        </p>
      </div>
    </main>
  );
}
