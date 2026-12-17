import type { Metadata } from "next";
import { AreaArticleListing } from "@/components/AreaArticleListing";
import { areaDescription, areaHref, areaTitle } from "@/lib/areas";
import { createPageMetadata } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: areaTitle("economics-reviews"),
  description: areaDescription("economics-reviews"),
  pathname: areaHref("economics-reviews"),
});

export default function EconomicsReviewsPage({
  searchParams,
}: {
  searchParams?: { sort?: string };
}) {
  return <AreaArticleListing area="economics-reviews" searchParams={searchParams} />;
}
