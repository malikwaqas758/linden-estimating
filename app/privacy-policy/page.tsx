import type { Metadata } from "next";
import InnerPage from "@/components/InnerPage";
import { getPage } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

const page = getPage("/privacy-policy/");

export const metadata: Metadata = pageMetadata(page);

export default function Page() {
  return <InnerPage page={page} showQuoteForm={false} />;
}
