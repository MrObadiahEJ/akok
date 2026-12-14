import localFont from "next/font/local";

/**
 * Self-hosted typefaces, loaded through `next/font/local` so the static export
 * stays self-contained and the font URLs pick up the GitHub Pages base path.
 *
 * Both families are variable fonts on the SIL Open Font License:
 * - Playfair Display: the high-contrast serif that carries the display voice.
 * - Inter: the neutral sans used for body copy and interface labels.
 *
 * The shipped latin slice covers the full French and English copy on the site
 * (accents included). Non-latin glyphs fall through to the system fallback
 * stack, which keeps the download at roughly 90 KB for both families.
 */
export const playfair = localFont({
  src: "../fonts/playfair-display-latin.woff2",
  weight: "400 900",
  style: "normal",
  variable: "--font-playfair",
  display: "swap",
  fallback: [
    "Iowan Old Style",
    "Palatino Linotype",
    "Palatino",
    "Book Antiqua",
    "Georgia",
    "serif",
  ],
  adjustFontFallback: false,
});

export const inter = localFont({
  src: "../fonts/inter-latin.woff2",
  weight: "400 700",
  style: "normal",
  variable: "--font-inter",
  display: "swap",
  fallback: [
    "ui-sans-serif",
    "system-ui",
    "-apple-system",
    "Segoe UI",
    "Roboto",
    "Helvetica Neue",
    "Arial",
    "sans-serif",
  ],
  adjustFontFallback: false,
});
