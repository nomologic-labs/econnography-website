import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "About Us",
  description: "Learn about Econography's editorial approach to economics and finance analysis.",
  pathname: "/about",
});

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
