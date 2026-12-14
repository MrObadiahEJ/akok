# Design direction

**Status:** applied in Sprint 4, reviewed 2026-12-14.
**Scope:** the group platform as it exists today — typography, rhythm, colour and
entity presentation. It is not a logo or photography brief; both remain pending
(INT-0006, milestone M5).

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

| Role | Utility | Size (mobile → desktop) | Family |
| --- | --- | --- | --- |
| Page title (`h1`) | `text-4xl sm:text-5xl lg:text-6xl` | 36 → 60 px | display serif |
| Hero title | `text-4xl sm:text-6xl lg:text-7xl` | 36 → 72 px | display serif |
| Section (`h2`) | `text-3xl sm:text-4xl` | 30 → 36 px | display serif |
| Card title (`h3`) | `text-[1.7rem]` | 27 px | display serif |
| Eyebrow | `.eyebrow` | 11–12 px, 0.18 em tracking | sans, uppercase |
| Body | `text-base` / `text-lg` | 16 / 18 px | sans |
| Small print | `text-xs` / `text-sm` | 12 / 14 px | sans |

Rules:

1. No component declares an ad-hoc display size outside this table.
2. Display text keeps `tracking-tight`; body text never goes below `text-xs` for
   meaningful content.
3. Measure is capped with `max-w-3xl` / `max-w-2xl`; long copy breaks into
   sections rather than filling the container.

## 5. Colour roles

| Token | Role |
| --- | --- |
| `ink-950` / `ink-900` | Institutional surfaces, footer, hero |
| `paper-50` / `paper-100` | Working surfaces and alternating sections |
| `brass-500` | The only accent: actions, rules, active states |
| Entity accents | Navy (Immobilier), charcoal (Sécurité), forest (Foundation) — provisional until official artwork |

Contrast: small text on paper uses `brass-600` (#7f602a, 5.6:1); the entity
numerals use `ink-500`; the utility bar uses `paper-200` on `ink-950`. The
Lighthouse accessibility score is 100 on the reviewed routes.

## 6. Entity treatment

- Immobilier: navy accent, the wider editorial card, housing initiative in the
  foreground.
- Sécurité: charcoal accent, the shortest copy, the quotation action emphasised.
- Foundation: forest accent, support areas as a plain list, the proposal notice
  adjacent to the initiative rather than buried.

The three cards share structure so the portfolio reads as one group; only the
accent, index and copy differ.

## 7. Open design questions

- Official vector marks and photography (blocked on the client).
- Whether the group wants a French-first or English-first default (currently
  English at `/`, both locales equal).
- Whether a custom domain replaces `mrobadiahej.github.io/akok`.
- Whether the entity accents should be derived from the final logo palette.
