import type { Article } from "@/lib/articles";
import { areaTitle } from "@/lib/areas";
import { SITE_NAME } from "@/lib/site";

type ArticleStructuredDataProps = {
  article: Article;
  canonicalUrl: string;
  imageUrl: string | null;
};

export function ArticleStructuredData({ article, canonicalUrl, imageUrl }: ArticleStructuredDataProps) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Article",
    mainEntityOfPage: canonicalUrl,
    headline: article.title,
    description: article.description || article.title,
    articleSection: areaTitle(article.area),
    ...(imageUrl ? { image: imageUrl } : {}),
    ...(article.date !== "1970-01-01" ? { datePublished: article.date } : {}),
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
