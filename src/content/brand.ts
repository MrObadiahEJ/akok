import type { EntityId } from "@/content/site";

/**
 * Shipped brand derivatives.
 *
 * These are optimised WebP crops of the client's traced SVGs in `public/logo/`.
 * The sources stay in the repository as masters; the interface ships the small
 * derivatives because the foundation trace alone is 2.4 MB of paths and the
 * audience is mobile-first.
 *
 * All three entity marks now ship, including AKOK Sécurité: the client asked
 * for its supplied badge to be used in the interface.
 */
export type BrandArtwork = {
  src: string;
  width: number;
  height: number;
  /** Rendered size hint for layout; the file is 2× for retina. */
  displaySize: number;
  /** Circular source: the reference trace has black corners. */
  circular?: boolean;
};

export const groupMark: BrandArtwork = {
  src: "/brand/akok-group-mark-128.webp",
  width: 128,
  height: 106,
  displaySize: 44,
};

export const entityArtwork: Partial<Record<EntityId, BrandArtwork>> = {
  immobilier: {
    src: "/brand/akok-immobilier-192.webp",
    width: 192,
    height: 182,
    displaySize: 48,
  },
  securite: {
    src: "/brand/akok-securite-192.webp",
    width: 192,
    height: 192,
    displaySize: 48,
  },
  foundation: {
    src: "/brand/akok-fondation-192.webp",
    width: 192,
    height: 192,
    displaySize: 48,
    circular: true,
  },
};
