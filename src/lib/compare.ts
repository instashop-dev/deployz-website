import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import type { FactKey } from '@/lib/compare-facts';

export type Competitor = CollectionEntry<'competitors'>;
export type ComparePage = CollectionEntry<'compare'>;
export type CompareEntry = { page: ComparePage; competitors: Competitor[] };
export type Fact = NonNullable<Competitor['data']['facts'][FactKey]>;

/*
 * The one publication check for compare routes, the sitemap and the llms files. It mirrors
 * src/lib/blog.ts. A page is public when the page is not a draft and none of its competitors is a draft.
 * `npm run compare:lint` reports a published page that names a draft competitor as an error.
 * The dev server (`npm run dev`, local only) also shows drafts, marked "Draft preview" and noindex.
 * Production builds never include them.
 *
 * The hub (/compare/) is different: a draft competitor does not block it. The hub shows only the
 * published competitors (drafts too on the dev server). The hub is not built until its own file in
 * src/content/compare/ has `draft: false`, so there is no empty or placeholder hub in production.
 */
export function isComparePublished({ page, competitors }: CompareEntry): boolean {
  return !page.data.draft && competitors.every((competitor) => !competitor.data.draft);
}

/** The competitors of a page, in the order of the page file. */
export async function pageCompetitors(page: ComparePage): Promise<Competitor[]> {
  return Promise.all(
    page.data.competitors.map(async (ref) => {
      const entry = await getEntry(ref);
      if (!entry) throw new Error(`src/content/compare/${page.id}.yaml names an unknown competitor "${ref.id}".`);
      return entry;
    }),
  );
}

async function allCompareEntries(): Promise<CompareEntry[]> {
  const pages = await getCollection('compare');
  return Promise.all(
    pages.map(async (page) => {
      const competitors = await pageCompetitors(page);
      return { page, competitors: page.data.format === 'hub' ? visibleCompetitors(competitors) : competitors };
    }),
  );
}

/** Pages that get a route: published pages, plus drafts on the dev server. */
export async function getVisibleComparePages(): Promise<CompareEntry[]> {
  const entries = await allCompareEntries();
  return entries.filter((entry) => import.meta.env.DEV || isComparePublished(entry));
}

/** Published pages only (sitemap, llms files, links). The hub first, then by slug. */
export async function getPublishedComparePages(): Promise<CompareEntry[]> {
  const entries = (await allCompareEntries()).filter(isComparePublished);
  return entries.sort((a, b) => Number(b.page.data.format === 'hub') - Number(a.page.data.format === 'hub') || a.page.id.localeCompare(b.page.id));
}

/** Competitors that a page can show: published ones, plus drafts on the dev server. */
export function visibleCompetitors(competitors: Competitor[]): Competitor[] {
  return competitors.filter((competitor) => import.meta.env.DEV || !competitor.data.draft);
}

export function comparePageUrl(page: ComparePage): string {
  return page.data.format === 'hub' ? '/compare/' : `/compare/${page.id}/`;
}

/** The <title>: `seoTitle`, else the heading. The schema keeps it at 60 characters or less. No suffix. */
export function comparePageTitle(page: ComparePage): string {
  return page.data.seoTitle ?? page.data.title;
}

/** A fact shows on a page only when it has a source (plan, section 6). */
export function shownFact(competitor: Competitor, key: FactKey): Fact | undefined {
  const fact = competitor.data.facts[key];
  return fact?.source ? fact : undefined;
}

/*
 * The "Last checked" date of a page: the oldest `lastChecked` of its competitors, because the page is
 * only as current as its oldest fact. A page without competitors (build vs buy) uses `lastReviewed`.
 */
export function pageLastChecked({ page, competitors }: CompareEntry): Date | undefined {
  const dates = competitors.map((competitor) => competitor.data.lastChecked.getTime());
  if (dates.length > 0) return new Date(Math.min(...dates));
  return page.data.lastReviewed;
}

/** The newest change date of the page facts: for `dateModified`. */
export function pageLastModified({ page, competitors }: CompareEntry): Date | undefined {
  const dates = [...competitors.map((competitor) => competitor.data.lastChecked), ...(page.data.lastReviewed ? [page.data.lastReviewed] : [])];
  return dates.length > 0 ? new Date(Math.max(...dates.map((date) => date.getTime()))) : undefined;
}

/** The hub table and product sections: published competitors (drafts in dev), in alphabetical order. */
export function hubCompetitors(competitors: Competitor[]): { listed: Competitor[]; adjacent: Competitor[] } {
  const visible = visibleCompetitors(competitors).sort((a, b) => a.data.name.localeCompare(b.data.name));
  return { listed: visible.filter((competitor) => competitor.data.tier !== 'C'), adjacent: visible.filter((competitor) => competitor.data.tier === 'C') };
}
