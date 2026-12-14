# Typefaces

Self-hosted variable fonts, loaded through `next/font/local` in
`src/lib/fonts.ts` so the static export makes no third-party request.

| File | Family | Axis | Source |
| --- | --- | --- | --- |
| `playfair-display-latin.woff2` | Playfair Display | weight 400–900 | `google/fonts` — `ofl/playfairdisplay` |
| `inter-latin.woff2` | Inter | weight 400–700 | `google/fonts` — `ofl/inter` |

Both families are licensed under the SIL Open Font License 1.1; the licence
texts sit beside the files (`OFL-PlayfairDisplay.txt`, `OFL-Inter.txt`). Only the
`latin` subset is shipped: it covers the accented characters used by the French
and English copy. Characters outside that subset fall back to the system stack.

To refresh a font, download the current `latin` `.woff2` from Google Fonts and
replace the file without renaming it; no other change is needed.
