import type { Metadata } from "next";
import { AreaArticleListing } from "@/components/AreaArticleListing";
import { areaDescription, areaHref, areaTitle } from "@/lib/areas";
import { createPageMetadata } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: areaTitle("student-analysis"),
  description: areaDescription("student-analysis"),
  pathname: areaHref("student-analysis"),
});

export default function StudentAnalysisPage({
  searchParams,
}: {
  searchParams?: { sort?: string };
}) {
  return <AreaArticleListing area="student-analysis" searchParams={searchParams} />;
}
