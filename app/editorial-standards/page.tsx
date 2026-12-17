import type { Metadata } from "next";
import { InternalPageChrome } from "@/components/BreadcrumbsTrail";
import { createPageMetadata } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "Editorial standards",
  description: "Econography's editorial standards for accuracy, corrections, and independence.",
  pathname: "/editorial-standards",
});

export default function EditorialStandardsPage() {
  return (
    <InternalPageChrome breadcrumbs={[{ label: "Home", href: "/" }, { label: "Editorial standards" }]}>
      <article className="mx-auto max-w-3xl">
        <h1 className="font-serif text-4xl font-semibold tracking-tight text-zinc-950 dark:text-editorial-ink">
          Editorial standards
        </h1>
        <p className="mt-6 font-sans text-lg leading-relaxed text-zinc-600 dark:text-editorial-muted">
          This is a placeholder page for Econography&apos;s editorial standards: sourcing, corrections policy, conflicts
          of interest, and independence. Replace this copy with your newsroom guidelines when ready.
        </p>
        <ul className="mt-6 list-disc space-y-2 pl-6 font-sans text-zinc-600 dark:text-editorial-muted">
          <li>Accuracy and proportion in headlines and summaries</li>
          <li>Transparent updates and correction notes</li>
          <li>Clear distinction between analysis, reporting, and opinion</li>
        </ul>
      </article>
    </InternalPageChrome>
  );
}
