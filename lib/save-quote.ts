import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import type { QuoteInquiry, QuotePayload } from "@/lib/quote";

const inquiriesDir = path.join(process.cwd(), "data", "inquiries");

function inquiryId() {
  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  const suffix = Math.random().toString(36).slice(2, 8);
  return `${stamp}-${suffix}`;
}

export async function saveQuote(payload: QuotePayload): Promise<QuoteInquiry> {
  const inquiry: QuoteInquiry = {
    id: inquiryId(),
    createdAt: new Date().toISOString(),
    ...payload,
  };

  await mkdir(inquiriesDir, { recursive: true });
  await writeFile(
    path.join(inquiriesDir, `${inquiry.id}.json`),
    `${JSON.stringify(inquiry, null, 2)}\n`,
    "utf8",
  );

  return inquiry;
}

export async function listQuotes(): Promise<QuoteInquiry[]> {
  try {
    const files = (await readdir(inquiriesDir))
      .filter((file) => file.endsWith(".json"))
      .sort()
      .reverse();

    const inquiries = await Promise.all(
      files.map(async (file) => {
        const raw = await readFile(path.join(inquiriesDir, file), "utf8");
        return JSON.parse(raw) as QuoteInquiry;
      }),
    );

    return inquiries;
  } catch {
    return [];
  }
}
