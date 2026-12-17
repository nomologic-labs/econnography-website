import type { MetadataRoute } from "next";
import { getAllArticles } from "@/lib/articles";
import { AREAS, areaHref } from "@/lib/areas";
import { absoluteUrl, IS_INDEXABLE } from "@/lib/site";

const STATIC_PATHS = ["/", "/about", "/editorial-standards"];

export default function sitemap(): MetadataRoute.Sitemap {
  if (!IS_INDEXABLE) return [];

  const paths = [
    ...STATIC_PATHS,
    ...AREAS.map(areaHref),
    ...getAllArticles().map((article) => `/articles/${encodeURIComponent(article.slug)}`),
  ];

  return paths.map((pathname) => ({ url: absoluteUrl(pathname)! }));
}
