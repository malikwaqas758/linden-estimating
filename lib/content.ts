import { servicePages } from "./content-services";
import { countryPages } from "./content-countries";
import { restPages } from "./content-rest";
import type { PageContent } from "./types";

export const allPages: PageContent[] = [...servicePages, ...countryPages, ...restPages];

export function getPage(slug: string): PageContent {
  const page = allPages.find((p) => p.slug === slug);
  if (!page) throw new Error(`Missing content for ${slug}`);
  return page;
}
