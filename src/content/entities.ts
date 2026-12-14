import type { Locale } from "@/i18n/config";
import type { EntityId } from "@/content/site";

export type Localized = Record<Locale, string>;
export type LocalizedList = Record<Locale, string[]>;

export type Entity = {
  id: EntityId;
  name: Localized;
  shortName: Localized;
  tagline: Localized;
  /** Editorial identity cue shown as a chip on the entity card. */
  chip: Localized;
  /** Card action label, kept next to the entity's editorial voice. */
  ctaLabel: Localized;
  summary: Localized;
  initials: string;
  /** Provisional accent until the official entity artwork is supplied. */
  accent: string;
  accentSoft: string;
};

export const entities: Record<EntityId, Entity> = {
  immobilier: {
    id: "immobilier",
    name: {
      en: "AKOK Immobilier & Investissement",
      fr: "AKOK Immobilier & Investissement",
    },
    shortName: {
      en: "Immobilier & Investissement",
      fr: "Immobilier & Investissement",
    },
    tagline: {
      en: "Real estate development and projects for individuals",
      fr: "Développement immobilier et projets pour les particuliers",
    },
    chip: {
      en: "Terracotta & heritage",
      fr: "Terre cuite & patrimoine",
    },
    ctaLabel: {
      en: "Open AKOK Immobilier",
      fr: "Ouvrir AKOK Immobilier",
    },
    summary: {
      en: "Property development, housing projects, construction coordination and real estate services for private clients.",
      fr: "Développement de projets immobiliers, programmes de logements, coordination de chantiers et services aux particuliers.",
    },
    initials: "IM",
    accent: "#a2503a",
    accentSoft: "#f7e7e0",
  },
  securite: {
    id: "securite",
    name: { en: "AKOK Sécurité", fr: "AKOK Sécurité" },
    shortName: { en: "Sécurité", fr: "Sécurité" },
    tagline: {
      en: "Security and guarding services",
      fr: "Services de sécurité et de gardiennage",
    },
    chip: {
      en: "Steel & vigilance",
      fr: "Acier & vigilance",
    },
    ctaLabel: {
      en: "Open AKOK Sécurité",
      fr: "Ouvrir AKOK Sécurité",
    },
    summary: {
      en: "Security and guarding services for businesses, institutions and individuals, with a direct quotation channel.",
      fr: "Services de sécurité et de gardiennage pour les entreprises, les institutions et les particuliers, avec un canal direct de devis.",
    },
    initials: "SE",
    accent: "#3c5a76",
    accentSoft: "#e8eef5",
  },
  foundation: {
    id: "foundation",
    name: {
      en: "Love and Justice Foundation",
      fr: "Love and Justice Foundation",
    },
    shortName: { en: "Foundation", fr: "Fondation" },
    tagline: {
      en: "Support for people held in prison",
      fr: "Accompagnement des personnes incarcérées",
    },
    chip: {
      en: "Sage green & solidarity",
      fr: "Vert sauge & solidarité",
    },
    ctaLabel: {
      en: "Open the Foundation",
      fr: "Ouvrir la Fondation",
    },
    summary: {
      en: "Legal, medical, psychological and material support for incarcerated people, with a developing agricultural initiative.",
      fr: "Accompagnement juridique, médical, psychologique et matériel des personnes incarcérées, avec une initiative agricole en développement.",
    },
    initials: "LJ",
    accent: "#487051",
    accentSoft: "#e8f0e9",
  },
};

export function entityName(entity: Entity, locale: Locale): string {
  return entity.name[locale];
}
