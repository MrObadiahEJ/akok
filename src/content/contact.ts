import type { Localized } from "@/content/entities";
import type { EntityId } from "@/content/site";

export type RecipientId = EntityId | "group";

export type EnquiryCategory = {
  id:
    | "general-group"
    | "real-estate"
    | "construction-project"
    | "security-service"
    | "foundation-partnership"
    | "foundation-support";
  recipient: RecipientId;
  label: Localized;
  description: Localized;
};

/**
 * The six enquiry routes named in the brief. Each one names the entity that
 * receives it, so the form can address the right mailbox instead of asking the
 * visitor to guess.
 */
export const enquiryCategories: EnquiryCategory[] = [
  {
    id: "general-group",
    recipient: "group",
    label: {
      en: "General group enquiry",
      fr: "Demande générale au groupe",
    },
    description: {
      en: "Questions about AKOK GROUP, its entities or this website.",
      fr: "Questions sur AKOK GROUP, ses entités ou ce site.",
    },
  },
  {
    id: "real-estate",
    recipient: "immobilier",
    label: {
      en: "Real estate enquiry",
      fr: "Demande immobilière",
    },
    description: {
      en: "Property, housing and individual real estate services.",
      fr: "Biens, logements et services immobiliers aux particuliers.",
    },
  },
  {
    id: "construction-project",
    recipient: "immobilier",
    label: {
      en: "Construction or property project",
      fr: "Projet de construction ou immobilier",
    },
    description: {
      en: "Project presentation, coordination and partnership requests.",
      fr: "Présentation de projet, coordination et demandes de partenariat.",
    },
  },
  {
    id: "security-service",
    recipient: "securite",
    label: {
      en: "Security service or quotation",
      fr: "Service de sécurité ou devis",
    },
    description: {
      en: "Guarding services and service or quotation requests.",
      fr: "Services de gardiennage et demandes de service ou de devis.",
    },
  },
  {
    id: "foundation-partnership",
    recipient: "foundation",
    label: {
      en: "Foundation partnership",
      fr: "Partenariat avec la fondation",
    },
    description: {
      en: "Institutional, technical or development partnerships.",
      fr: "Partenariats institutionnels, techniques ou de développement.",
    },
  },
  {
    id: "foundation-support",
    recipient: "foundation",
    label: {
      en: "Foundation support or social assistance",
      fr: "Soutien à la fondation ou assistance sociale",
    },
    description: {
      en: "Support for the foundation's mission and social initiatives.",
      fr: "Soutien à la mission et aux initiatives sociales de la fondation.",
    },
  },
];

export const defaultCategoryId = "general-group";

export function findCategory(id: string): EnquiryCategory {
  return (
    enquiryCategories.find((category) => category.id === id) ?? enquiryCategories[0]!
  );
}
