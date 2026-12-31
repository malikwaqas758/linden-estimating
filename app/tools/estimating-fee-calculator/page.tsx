import type { Metadata } from "next";
import InnerPage from "@/components/InnerPage";
import FeeCalculator from "@/components/FeeCalculator";
import { getPage } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

const page = getPage("/tools/estimating-fee-calculator/");

export const metadata: Metadata = pageMetadata(page);

export default function Page() {
  return (
    <InnerPage page={page} showQuoteForm={true}>
      <FeeCalculator />
    </InnerPage>
  );
}
