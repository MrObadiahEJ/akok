import type { EntityId } from "@/content/site";
import type { Localized, LocalizedList } from "@/content/entities";
import { entityPages } from "@/content/entity-pages";

/**
 * A project record. Records are derived from the initiatives the client has
 * already described in the entity content modules, so the project page can
 * never claim more than the entity page does.
 *
 * `status` is deliberately a single literal today: nothing in the brief is an
 * approved programme. Adding `approved` or `in-progress` requires a client
 * confirmation reference first (Book of Intent §6).
 */
export type ProjectStatus = "proposal";

export type Project = {
  id: string;
  entity: EntityId;
  label: Localized;
  title: Localized;
  body: Localized;
  points: LocalizedList;
  pending: LocalizedList;
  status: ProjectStatus;
};

function fromInitiative(entity: EntityId): Project | null {
  const page = entityPages[entity];
  if (!page.initiative) return null;
  return {
    id: `${entity}-initiative`,
    entity,
    label: page.initiative.label,
    title: page.initiative.title,
    body: page.initiative.body,
    points: page.initiative.points,
    pending: page.pending,
    status: "proposal",
  };
}

export const projects: Project[] = (
  ["immobilier", "securite", "foundation"] as EntityId[]
)
  .map(fromInitiative)
  .filter((project): project is Project => project !== null);
