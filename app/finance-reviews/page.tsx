import type { Metadata } from "next";
import { AreaArticleListing } from "@/components/AreaArticleListing";
import { areaDescription, areaHref, areaTitle } from "@/lib/areas";
import { createPageMetadata } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: areaTitle("finance-reviews"),
  description: areaDescription("finance-reviews"),
  pathname: areaHref("finance-reviews"),
});

export default function FinanceReviewsPage({
  searchParams,
}: {
  searchParams?: { sort?: string };
}) {
  return <AreaArticleListing area="finance-reviews" searchParams={searchParams} />;
}
