import { entityRoutes, routes, type EntityId } from "@/content/site";

/**
 * Homepage initiatives are proposals from the client brief, not approved
 * programmes. Each card links to the entity that would deliver it.
 */
export const featuredInitiatives: Array<{
  key: "housing" | "prison";
  entity: EntityId;
  href: string;
}> = [
  { key: "housing", entity: "immobilier", href: routes.immobilier },
  { key: "prison", entity: "foundation", href: entityRoutes.foundation },
];
