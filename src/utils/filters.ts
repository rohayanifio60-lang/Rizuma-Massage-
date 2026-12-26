import type { RegionArticle, RegionSlug } from '../data/site';

export type RegionFilterValue = 'semua' | RegionSlug;

/**
 * Filters Jakarta regional articles by selected slug, or returns all articles for 'semua'.
 */
export function filterArticlesByRegion(
  articles: RegionArticle[],
  filter: RegionFilterValue,
): RegionArticle[] {
  if (filter === 'semua') {
    return articles;
  }
  return articles.filter((article) => article.slug === filter);
}

/**
 * Finds a single regional article by its slug.
 */
export function findArticleByRegion(
  articles: RegionArticle[],
  slug: RegionSlug,
): RegionArticle | undefined {
  return articles.find((article) => article.slug === slug);
}
