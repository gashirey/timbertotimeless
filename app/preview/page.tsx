import Link from "next/link";
import { palettes } from "@/lib/palettes";

export const metadata = {
  title: "Palette studies",
};

export default function PreviewIndexPage() {
  return (
    <main className="preview-index">
      <div className="wrap">
        <p className="eyebrow">Studio</p>
        <h1>Homepage palette studies</h1>
        <p className="preview-lede">
          Same page, same type, quieter color. The live site is unchanged. Pick
          a rendering to see the full homepage.
        </p>
        <div className="preview-cards">
          {palettes.map((palette) => (
            <Link
              key={palette.slug}
              href={`/preview/${palette.slug}`}
              className="preview-card"
            >
              <div className="preview-swatches" aria-hidden>
                {palette.swatches.map((color) => (
                  <span key={color} style={{ background: color }} />
                ))}
              </div>
              <h2>{palette.name}</h2>
              <p>{palette.summary}</p>
            </Link>
          ))}
        </div>
        <p className="form-note">
          <Link href="/preview/inquiries">Saved quote requests</Link>
          {" · "}
          <Link href="/">Back to the current live homepage</Link>
        </p>
      </div>
    </main>
  );
}
