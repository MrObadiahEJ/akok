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
