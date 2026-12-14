/**
 * The approved-claims registry.
 *
 * Every factual statement the site is allowed to make is listed here with the
 * brief as its source. The guard test proves two mechanical properties:
 *
 * 1. each registered claim still appears in the published copy (nothing was
 *    silently deleted or reworded past the approval), and
 * 2. no number, entity name or institution appears in the copy without a
 *    registry entry (the positive direction the Sprint 0 denylist lacked).
 *
 * This is still not a proof of truth: it proves derivation and coverage, not
 * correctness. Editorial approval remains a human control (Book of Intent §6).
 */

export type ApprovedClaim = {
  id: string;
  en: string;
  fr: string;
  source: string;
};

export const approvedClaims: ApprovedClaim[] = [
  {
    id: "group-positioning",
    en: "real estate development, security services and social-impact initiatives",
    fr: "le développement immobilier, les services de sécurité et des initiatives à impact social",
    source: "Vision §2 — group positioning",
  },
  {
    id: "immobilier-field",
    en: "Real estate development",
    fr: "Développement immobilier",
    source: "Vision §3.1 — Immobilier activity",
  },
  {
    id: "securite-field",
    en: "Security and guarding services",
    fr: "Services de sécurité et de gardiennage",
    source: "Vision §3.2 — Sécurité activity",
  },
  {
    id: "foundation-support-legal",
    en: "Legal assistance",
    fr: "Assistance juridique",
    source: "Vision §3.3 — foundation support areas",
  },
  {
    id: "foundation-support-medical",
    en: "Medical support coordinated with qualified providers",
    fr: "Soutien médical coordonné avec des prestataires qualifiés",
    source: "Vision §3.3 — foundation support areas",
  },
  {
    id: "foundation-support-psychological",
    en: "Psychological accompaniment",
    fr: "Accompagnement psychologique",
    source: "Vision §3.3 — foundation support areas",
  },
  {
    id: "foundation-support-material",
    en: "Material and humanitarian assistance",
    fr: "Assistance matérielle et humanitaire",
    source: "Vision §3.3 — foundation support areas",
  },
  {
    id: "housing-objective",
    en: "100,000 housing units across Cameroon",
    fr: "100 000 logements à travers le Cameroun",
    source: "Vision §3.1 — stated housing objective (proposal)",
  },
  {
    id: "housing-first-units",
    en: "first five units",
    fr: "cinq premiers logements",
    source: "Vision §3.1 — first units in Soa (proposal)",
  },
  {
    id: "prison-agriculture",
    en: "agricultural initiative intended to improve food support",
    fr: "initiative d'approvisionnement agricole destinée à améliorer l'appui alimentaire",
    source: "Vision §3.3 — agricultural initiative (proposal)",
  },
];

/**
 * Numeric tokens allowed in public copy. Any other number in the dictionaries
 * or content modules fails the guard: capacities, budgets, dates and
 * registration numbers are exactly the facts this project must not invent.
 */
export const approvedNumbers: Array<{ value: string; reason: string }> = [
  { value: "100000", reason: "client-stated housing target (proposal)" },
  { value: "5", reason: "first units in Soa, spelled out in FR" },
  { value: "237", reason: "Cameroon dialling code in a phone placeholder" },
  { value: "20", reason: "minimum message length enforced by the contact form" },
  { value: "404", reason: "HTTP status code on the not-found page" },
  {
    value: "237696220316",
    reason: "client-confirmed group WhatsApp and telephone number (2026-12-14)",
  },
  { value: "2026", reason: "content version year on the legal pages" },
];

/** Entity names that may appear in copy, in every spelling the site uses. */
export const approvedEntityNames = [
  "AKOK GROUP",
  "AKOK Immobilier & Investissement",
  "AKOK Sécurité",
  "Love and Justice Foundation",
];

const numberPattern = /\d[\d\s.,]*/g;

/** Extract numeric tokens, normalised to digits only. */
export function numericTokens(text: string): string[] {
  return (text.match(numberPattern) ?? [])
    .map((token) => token.replace(/[\s.,]/g, ""))
    .filter((token) => token.length > 0);
}

export function unapprovedNumbers(text: string): string[] {
  const allowed = new Set(approvedNumbers.map((entry) => entry.value));
  return [...new Set(numericTokens(text))].filter((token) => !allowed.has(token));
}

/** Every `AKOK …` / `Love and Justice …` token must be a registered name. */
export function unapprovedEntityNames(text: string): string[] {
  // Only horizontal whitespace joins words: the corpus is newline-joined, and
  // "AKOK Immobilier\nExplore…" is two adjacent copy strings, not a name.
  const candidates = [
    ...(text.match(/\bAKOK(?:[^\S\r\n]+[A-ZÉ][\wé&]*){0,2}/g) ?? []),
    ...(text.match(/\bLove and Justice(?:[^\S\r\n]+[A-Z][\w]*){0,1}/g) ?? []),
  ];
  return [
    ...new Set(
      candidates
        .map((candidate) => candidate.trim())
        .filter(
          (candidate) =>
            candidate.length > 4 &&
            !approvedEntityNames.some(
              (name) =>
                candidate.startsWith(name) || name.startsWith(candidate),
            ),
        ),
    ),
  ];
}

function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

/** Claims whose text no longer appears in the corpus. */
export function missingClaims(corpus: string, locale: "en" | "fr"): string[] {
  const haystack = normalize(corpus);
  return approvedClaims
    .filter((claim) => !haystack.includes(normalize(claim[locale])))
    .map((claim) => claim.id);
}
