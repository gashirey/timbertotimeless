export const palettes = [
  {
    slug: "clay",
    name: "Clay",
    summary: "Same layout. Rust pulled back to a muted clay so the band is warm, not loud.",
    rust: "#8A5A3F",
    rustDark: "#6C4530",
    swatches: ["#FBF6EE", "#F6EFE4", "#8A5A3F", "#2A1D14"],
  },
  {
    slug: "copper",
    name: "Copper",
    summary: "Lighter, dustier copper. Keeps the wood warmth without the deep fire-rust.",
    rust: "#B07A58",
    rustDark: "#8C5E42",
    swatches: ["#FBF6EE", "#F6EFE4", "#B07A58", "#2A1D14"],
  },
  {
    slug: "quiet",
    name: "Quiet rust",
    summary: "Cream services band. Rust only on type, buttons, and hairlines.",
    rust: "#8A5A3F",
    rustDark: "#6C4530",
    quietBand: true,
    swatches: ["#FBF6EE", "#EAE0CE", "#8A5A3F", "#2A1D14"],
  },
  {
    slug: "walnut",
    name: "Walnut",
    summary: "No rust. Walnut accent, charcoal services band. The calmest of the four.",
    rust: "#6B5540",
    rustDark: "#4E3D2E",
    charcoalBand: true,
    swatches: ["#FBF6EE", "#EAE0CE", "#6B5540", "#2A1D14"],
  },
] as const;

export type PaletteSlug = (typeof palettes)[number]["slug"];

export function getPalette(slug: string) {
  return palettes.find((palette) => palette.slug === slug) ?? null;
}
