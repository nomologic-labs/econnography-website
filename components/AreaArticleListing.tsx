import { ArticleListItemRow } from "@/components/ArticleListItemRow";
import { InternalPageChrome } from "@/components/BreadcrumbsTrail";
import { SortByControl } from "@/components/SortByControl";
import { getArticlesByArea } from "@/lib/articles";
import { areaDescription, areaTitle, type AreaSlug } from "@/lib/areas";
import { getViewCountMap } from "@/lib/views";

type AreaArticleListingProps = {
  area: AreaSlug;
  searchParams?: { sort?: string };
};

function sortArticles(articles: ReturnType<typeof getArticlesByArea>, sort: string) {
  const base = [...articles];
  if (sort === "oldest") {
    return base.sort((a, b) => (a.date > b.date ? 1 : a.date < b.date ? -1 : 0));
  }
  if (sort === "popularity") {
    const views = getViewCountMap();
    return base.sort((a, b) => (views[b.slug] ?? 0) - (views[a.slug] ?? 0));
  }
  return base.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

export function AreaArticleListing({ area, searchParams }: AreaArticleListingProps) {
  const sort = searchParams?.sort ?? "latest";
  const articles = sortArticles(getArticlesByArea(area), sort);
  const title = areaTitle(area);

  return (
    <InternalPageChrome breadcrumbs={[{ label: "Home", href: "/" }, { label: title }]}>
      <div>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-serif text-4xl font-semibold tracking-tight text-zinc-950 dark:text-editorial-ink">
              {title}
            </h1>
            <p className="mt-3 max-w-2xl font-sans leading-relaxed text-zinc-600 dark:text-editorial-muted">
              {areaDescription(area)}
            </p>
          </div>
          <SortByControl current={sort} />
        </div>

        <div className="mt-10 space-y-4">
          {articles.length ? (
            articles.map((article) => <ArticleListItemRow key={article.slug} article={article} />)
          ) : (
            <p className="font-sans text-zinc-600 dark:text-editorial-muted">No articles yet.</p>
          )}
        </div>
      </div>
    </InternalPageChrome>
  );
}
