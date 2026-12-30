export const localeCatalog = ["en", "id"] as const;
export type BlogLocale = (typeof localeCatalog)[number];
