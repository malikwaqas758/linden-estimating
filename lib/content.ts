import { servicePages } from "./content-services";
import { countryPages } from "./content-countries";
import { restPages } from "./content-rest";
import { extraPages } from "./content-extra";
import { p23aPages } from "./content-p23-a";
import { p23bPages } from "./content-p23-b";
import { p23cPages } from "./content-p23-c";
import { p23dPages } from "./content-p23-d";
import { p4aPages } from "./content-p4-a";
import { p4bPages } from "./content-p4-b";
import { p4cPages } from "./content-p4-c";
import { p4dPages } from "./content-p4-d";
import { p4ePages } from "./content-p4-e";
import type { PageContent } from "./types";

export const allPages: PageContent[] = [...servicePages, ...countryPages, ...restPages, ...extraPages, ...p23aPages, ...p23bPages, ...p23cPages, ...p23dPages, ...p4aPages, ...p4bPages, ...p4cPages, ...p4dPages, ...p4ePages];

export function getPage(slug: string): PageContent {
  const page = allPages.find((p) => p.slug === slug);
  if (!page) throw new Error(`Missing content for ${slug}`);
  return page;
}
