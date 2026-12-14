import type { EntityId } from "@/content/site";
import type { Localized } from "@/content/entities";

/**
 * A published update. Empty today: nothing has been approved for publication.
 * The shape is stable so a first record can be added without touching the page,
 * and `date` is an ISO calendar date (`YYYY-MM-DD`) so the export stays
 * deterministic.
 */
export type Update = {
  id: string;
  date: string;
  title: Localized;
  summary: Localized;
  entity?: EntityId;
};

export const updates: Update[] = [];
