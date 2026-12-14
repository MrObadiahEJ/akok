import { en } from "./dictionaries/en";

/**
 * The French dictionary is typed against the English one, so adding a key to
 * English without translating it is a compile error, not a runtime surprise.
 */
export type Dictionary = typeof en;
