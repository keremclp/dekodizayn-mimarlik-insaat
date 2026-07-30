import type { Project, ProjectCategory } from "@/types/content";

export const projectCategories = [
  "mimari-tasarim",
  "dekorasyon",
  "tadilat",
  "cephe-insaat",
] as const satisfies readonly ProjectCategory[];

export const projects = [] as const satisfies readonly Project[];
