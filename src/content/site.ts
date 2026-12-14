export const routes = {
  home: "/",
  about: "/about/",
  projects: "/projects/",
  news: "/news/",
  immobilier: "/immobilier/",
  securite: "/securite/",
  foundation: "/foundation/",
  contact: "/contact/",
  privacy: "/privacy/",
  legal: "/legal/",
} as const;

export type EntityId = "immobilier" | "securite" | "foundation";

export const entityIds: EntityId[] = ["immobilier", "securite", "foundation"];

export const entityRoutes: Record<EntityId, string> = {
  immobilier: routes.immobilier,
  securite: routes.securite,
  foundation: routes.foundation,
};

/**
 * Provisional mailboxes on the reserved `.example` domain. They are honest
 * placeholders: the brief does not provide official addresses, and a
 * plausible-looking real domain would be an invented fact. Replace these
 * before publication.
 */
export const mailboxes: Record<EntityId | "group", string> = {
  group: "contact@akokgroup.example",
  immobilier: "immobilier@akokgroup.example",
  securite: "securite@akokgroup.example",
  foundation: "foundation@akokgroup.example",
};

export const groupName = "AKOK GROUP";

/**
 * The group's confirmed public contact number, supplied by the client on
 * 2026-12-14. One source for every surface: the readable form, the `tel:`
 * target and the WhatsApp deep link are derived from it, so they cannot drift.
 *
 * Publishing a number is irreversible once indexed: this is the number the
 * group is prepared to answer.
 */
export const groupPhone = {
  dial: "+237696220316",
  whatsapp: "237696220316",
} as const;

/** `+237696220316` → `+237 696 220 316`; leaves anything unexpected alone. */
export function formatPhone(dial: string): string {
  const match = dial.match(/^\+(\d{3})(\d{3})(\d{3})(\d{3})$/);
  if (!match) return dial;
  return `+${match[1]} ${match[2]} ${match[3]} ${match[4]}`;
}

export const groupPhoneDisplay = formatPhone(groupPhone.dial);
export const groupPhoneHref = `tel:${groupPhone.dial}`;
export const groupWhatsAppHref = `https://wa.me/${groupPhone.whatsapp}`;
