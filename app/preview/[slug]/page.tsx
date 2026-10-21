import type { CSSProperties } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import HomePage from "@/components/HomePage";
import { getPalette, palettes } from "@/lib/palettes";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return palettes.map((palette) => ({ slug: palette.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const palette = getPalette(slug);
  return {
    title: palette ? `${palette.name} study` : "Palette study",
  };
}

export default async function PaletteStudyPage({ params }: Props) {
  const { slug } = await params;
  const palette = getPalette(slug);
  if (!palette) notFound();

  const theme = [
    `theme-${palette.slug}`,
    "quietBand" in palette && palette.quietBand ? "theme-quiet-band" : "",
    "charcoalBand" in palette && palette.charcoalBand ? "theme-charcoal-band" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={theme}
      style={
        {
          "--rust": palette.rust,
          "--rust-dark": palette.rustDark,
        } as CSSProperties
      }
    >
      <div className="study-bar">
        <div className="wrap study-bar-inner">
          <p>
            Study · <strong>{palette.name}</strong> — {palette.summary}
          </p>
          <nav>
            {palettes.map((item) => (
              <Link
                key={item.slug}
                href={`/preview/${item.slug}`}
                aria-current={item.slug === palette.slug ? "page" : undefined}
              >
                {item.name}
              </Link>
            ))}
            <Link href="/preview">All studies</Link>
            <Link href="/">Live site</Link>
          </nav>
        </div>
      </div>
      <HomePage />
    </div>
  );
}
