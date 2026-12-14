# Design direction

**Status:** retuned to the client's interface reference, 2026-12-14.
**Scope:** the group platform as it exists today — typography, rhythm, colour and
entity presentation. The header monogram follows the reference; the client's
traced entity emblems remain the artwork masters (INT-0006, milestone M5).

## 1. Reference set

The client supplied international references and named four priorities. They
are a register to reach, not a layout to copy.

| Priority | Reference used | Why it was chosen |
| --- | --- | --- |
| Group | [Tata Group](https://www.tata.com/) | A parent that presents a portfolio of named companies without competing with them |
| Real estate | [Emaar Properties](https://www.emaar.com/) | Editorial scale, deep navy with a warm metallic accent, calm property presentation |
| Security | [Securitas](https://www.securitas.com/) | Direct, high-contrast service blocks and unambiguous calls to action |
| Foundation | [Televerde Foundation](https://www.televerdefoundation.org/) | A human, non-institutional tone for social impact |

Secondary references were consulted for breadth: Knight Frank and Sotheby's
(property), G4S and GardaWorld (security), Prison Fellowship International and
Penal Reform International (social impact), Berkshire Hathaway and Mitsubishi
Corporation (parent identity).

## 2. What was adopted

| Dimension | Decision | Reference |
| --- | --- | --- |
| Hierarchy | One display family for headlines, sans for everything operational; large, quiet headlines with generous leading | Emaar, Tata |
| Rhythm | A hairline rule and a wide margin introduce every section; no equal-weight grid of boxes | Tata |
| Palette | Ink navy as the institutional base, paper as the working surface, brass as the single accent | Emaar |
| Entities | A numbered portfolio (01–03) with the entity name dominant and one action per card | Tata |
| Contact | A slim utility bar exposes the confirmed group number (+237 696 220 316) above the header; WhatsApp is a first-class action, not a footnote | Securitas (directness) |
| Tone | The foundation keeps warmer, plainer language than the commercial entities | Televerde |
| Motion | Colour and height transitions only, 200 ms, disabled under `prefers-reduced-motion` | — |

## 3. What was deliberately not adopted

- **Photography.** The references are photo-led; the project has no authorised
  photographs. A photo-led layout would force stock imagery and invent a reality.
- **Reference layouts, navigation and colour schemes.** Copying them would be
  derivative and would fight the existing accessibility and export constraints.
- **Statistics bands, awards, certifications.** Institutional sites advertise
  numbers; this group has none confirmed.
- **Testimonials and beneficiary stories.** Prohibited without consent and
  institutional authorisation (INT-0002).

## 4. Type scale

Both families are self-hosted variable fonts (`src/lib/fonts.ts`) so the static
export makes no third-party request.

| Role | Utility | Size (mobile → desktop) | Family |
| --- | --- | --- | --- |
| Page title (`h1`) | `text-4xl sm:text-5xl lg:text-6xl` | 36 → 60 px | Playfair Display |
| Hero title | `text-[2.6rem] sm:text-6xl lg:text-7xl` | 42 → 72 px | Playfair Display |
| Section (`h2`) | `text-[2rem] sm:text-4xl lg:text-[2.75rem]` | 32 → 44 px | Playfair Display |
| Card title (`h3`) | `text-[1.75rem]` | 28 px | Playfair Display |
| Eyebrow | `.eyebrow` | 11 px, 0.22 em tracking | Inter, uppercase |
| Body | `text-base` / `text-lg` | 16 / 18 px | Inter |
| Small print | `text-xs` / `text-sm` | 12 / 14 px | Inter |

Rules:

1. No component declares an ad-hoc display size outside this table.
2. Display text keeps `tracking-tight`; body text never goes below `text-xs` for
   meaningful content.
3. Measure is capped with `max-w-3xl` / `max-w-2xl`; long copy breaks into
   sections rather than filling the container.

## 5. Colour roles

| Token | Role |
| --- | --- |
| `ink-950` (#091726) / `ink-900` (#122437) | Institutional surfaces, header band, footer, hero |
| `paper-50` (#fbf9f4) / `paper-100` (#f4f0e6) | Near-white cards and the cream canvas |
| `brass-500` (#d5a64d) | The single accent: primary actions, rules, active states |
| `brass-600` (#8a631d) | Small gold text on paper (eyebrows, numerals) |
| Entity accents | Terracotta `#a2503a` (Immobilier), slate `#3c5a76` (Sécurité), sage `#487051` (Foundation) — provisional until official artwork |

Contrast: small text on paper uses `brass-600` (4.8:1) or `ink-500` (#566b80,
4.8:1); secondary copy on navy uses `paper-200` at 55% or higher (≥4.7:1); the
utility bar uses `paper-200` on `ink-950`. The Lighthouse accessibility score is
100 on the reviewed routes.

Dark theme: `paper-50` cards become `#10243a`, the `paper-100` canvas becomes
`#0a1727`, and ink text flips to the paper scale. Navy sections keep their
`ink` surfaces, so the bands keep their hierarchy; hover, border and notice
variants are remapped in the unlayered tail of `globals.css`.

## 6. Entity treatment

- Immobilier: terracotta accent and the supplied emblem, the housing initiative
  in the foreground.
- Sécurité: slate accent and the supplied badge, the shortest copy, the
  quotation action emphasised.
- Foundation: sage accent and the supplied circular badge, support areas as a
  plain list, the proposal notice adjacent to the initiative rather than buried.

The three cards share structure so the portfolio reads as one group; only the
accent, mark, chip and copy differ.

## 7. Open design questions

- Official vector marks and photography (blocked on the client).
- Whether the group wants a French-first or English-first default (currently
  English at `/`, both locales equal).
- Whether a custom domain replaces `mrobadiahej.github.io/akok`.
- Whether the entity accents should be derived from the final logo palette.
