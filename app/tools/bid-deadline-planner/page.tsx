import type { Metadata } from "next";
import InnerPage from "@/components/InnerPage";
import BidDeadlinePlanner from "@/components/BidDeadlinePlanner";
import { getPage } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

const page = getPage("/tools/bid-deadline-planner/");

export const metadata: Metadata = pageMetadata(page);

export default function Page() {
  return <InnerPage page={page} showQuoteForm={true}>
      <BidDeadlinePlanner />
    </InnerPage>;
}
