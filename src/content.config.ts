import { file, glob } from 'astro/loaders';
import { defineCollection, reference, z } from 'astro:content';
import { FACT_KEYS, PRICE_UNITS, type FactKey } from './lib/compare-facts';

/*
 * Blog articles (src/content/blog/*.md). The rules for topics, metadata, and publication are in
 * docs/DEPLOYZ_BLOG_MASTER_GUIDELINES.md. The `slug` field sets the entry ID and the URL.
 * A draft can omit the author and the publication date. A published post must have both.
 *
 * The content engine in the deployz-marketing repository (content/README.md) writes drafts in this
 * format. It never sets `draft: false`; a person does that at publication. `npm run blog:lint` checks
 * the SEO and answer-engine rules that the schema cannot express.
 */
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string().min(1),
        // Optional shorter title for the <title> tag and social cards. The page heading keeps `title`.
        seoTitle: z.string().min(1).max(60).optional(),
        description: z.string().min(1),
        slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
        category: z.enum(['Guides', 'Decisions', 'Engineering']),
        author: z.string().min(1).optional(),
        pubDate: z.coerce.date().optional(),
        updatedDate: z.coerce.date().optional(),
        draft: z.boolean().default(false),
        featured: z.boolean().default(false),
        cover: image().optional(),
        coverAlt: z.string().optional(),
        related: z.array(reference('blog')).max(2).default([]),
        // Answer-first summary: the direct answer to the post's central question, shown as "Short answer"
        // above the body and used in llms.txt and the BlogPosting `abstract`. Plain text, 1–3 sentences.
        summary: z.string().min(40).max(320).optional(),
        // Up to five self-contained statements that a reader (or an answer engine) can quote.
        keyTakeaways: z.array(z.string().min(1).max(200)).max(5).default([]),
        // External or product sources that support the claims. Rendered as a "Sources" list and as
        // BlogPosting `citation`. Use primary sources (AWS documentation, the Deployz docs).
        sources: z
          .array(z.object({ title: z.string().min(1), url: z.string().url(), publisher: z.string().min(1).optional() }))
          .max(12)
          .default([]),
        // The person who checked the facts against the product, and the date of that check.
        reviewedBy: z.string().min(1).optional(),
        lastReviewed: z.coerce.date().optional(),
        // The one contextual next step at the end of the article (guidelines, section 8).
        cta: z.enum(['how-it-works', 'signup', 'pricing', 'docs', 'security']).default('how-it-works'),
        // Table of contents. By default a post with four or more h2 headings gets one.
        toc: z.boolean().optional(),
      })
      .superRefine((post, ctx) => {
        if (!post.draft && !post.author) {
          ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['author'], message: 'A published post needs a real author.' });
        }
        if (!post.draft && !post.pubDate) {
          ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['pubDate'], message: 'A published post needs a publication date.' });
        }
        if (post.cover && !post.coverAlt) {
          ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['coverAlt'], message: 'A cover image needs alt text.' });
        }
        if (post.pubDate && post.updatedDate && post.updatedDate < post.pubDate) {
          ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['updatedDate'], message: 'The update date is before the publication date.' });
        }
        if (post.lastReviewed && !post.reviewedBy) {
          ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['reviewedBy'], message: 'A review date needs the name of the reviewer.' });
        }
      }),
});

/*
 * Authors (src/content/authors.json). Each entry is a real person or the team byline. A post's
 * `author` matches an entry `name`. The post page shows the bio and links, and the BlogPosting data
 * gets the author URL and profiles. Add only real profiles to `sameAs`.
 */
const authors = defineCollection({
  loader: file('src/content/authors.json'),
  schema: z.object({
    name: z.string().min(1),
    type: z.enum(['Person', 'Organization']).default('Person'),
    role: z.string().min(1).optional(),
    bio: z.string().min(1).max(300),
    url: z.string().url().optional(),
    sameAs: z.array(z.string().url()).default([]),
  }),
});

/*
 * Competitor facts (src/content/competitors/*.yaml). The one source of truth for each competitor
 * (docs/COMPETITOR_PAGES_PLAN.md, section 6). Compare pages, the hub table, /llms-full.txt and the
 * sales battle cards read these files. Do not copy a fact by hand to a second place.
 *
 * Deployz facts do not go here. They come from src/lib/site.ts and src/lib/compare.ts.
 * `npm run compare:lint` checks the sources and the dates. The schema does not check dates, because an
 * old `lastChecked` must not block an urgent site fix.
 */
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** One competitor fact. A published competitor needs a source for each fact (compare:lint). */
const fact = z.object({
  value: z.string().min(1),
  source: z.string().url().optional(),
  // A total is calculated only when `unit` is `deployment` or `environment` (plan, section 5.4).
  unitPrice: z.number().nonnegative().optional(),
  unit: z.enum(PRICE_UNITS).optional(),
  // true when `unitPrice` is a starting price ("starts at $100"). The page then prints "From $500 a month".
  priceIsMinimum: z.boolean().optional(),
});

const competitors = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/competitors' }),
  schema: z
    .object({
      slug: z.string().regex(SLUG),
      name: z.string().min(1),
      url: z.string().url(),
      // A: direct BYOC platform. B: Kubernetes distribution. C: adjacent platform. D: do it yourself.
      tier: z.enum(['A', 'B', 'C', 'D']),
      // A draft shows on no page in production. Only the person who publishes sets `draft: false`.
      draft: z.boolean().default(true),
      lastChecked: z.coerce.date(),
      checkedBy: z.string().min(1).optional(),
      // One sentence in our words. Not a fact with a source, so it must follow the Deployz claim rules.
      summary: z.string().min(1).max(300),
      bestFor: z.array(z.string().min(1)).default([]),
      notIdealFor: z.array(z.string().min(1)).default([]),
      facts: z.object(Object.fromEntries(FACT_KEYS.map((key) => [key, fact.optional()])) as Record<FactKey, z.ZodOptional<typeof fact>>),
    })
    .superRefine((entry, ctx) => {
      if (!entry.draft && !entry.checkedBy) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['checkedBy'], message: 'A published competitor needs the name of the person who checked the facts.' });
      }
    }),
});

/*
 * Compare pages (src/content/compare/*.yaml). One file holds the copy of one page. The facts about
 * each competitor stay in the `competitors` collection; the page refers to them by slug.
 *
 * Formats (plan, sections 5.1 and 5.2):
 *   vs            /compare/<slug>/  "Deployz vs X". Exactly one competitor.
 *   alternatives  /compare/<slug>/  "X alternatives". The first competitor is X.
 *   build-vs-buy  /compare/<slug>/  Deployz vs do it yourself. No competitors needed.
 *   hub           /compare/         The category page. At most one hub file.
 */
const compare = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/compare' }),
  schema: z
    .object({
      slug: z.string().regex(SLUG),
      format: z.enum(['vs', 'alternatives', 'build-vs-buy', 'hub']),
      draft: z.boolean().default(true),
      // The page heading. For a "vs" page: "Deployz vs X: <one-line difference>".
      title: z.string().min(1).max(110),
      // The <title> tag, if `title` is longer than 60 characters. No brand suffix is added.
      seoTitle: z.string().min(1).max(60).optional(),
      description: z.string().min(50).max(150),
      // Two or three sentences that say who each option is for. AI assistants quote this paragraph.
      shortAnswer: z.string().min(40).max(500),
      // Competitors on this page, by slug. The order is kept, except in the hub table (alphabetical).
      competitors: z.array(reference('competitors')).default([]),
      // The person who checked the page claims, and the date. A page without competitors (build vs buy)
      // shows this date as "Last checked".
      reviewedBy: z.string().min(1).optional(),
      lastReviewed: z.coerce.date().optional(),
      // "What to look for" criteria (hub and alternatives pages).
      criteria: z.array(z.object({ name: z.string().min(1), text: z.string().min(1) })).default([]),
      // One section for each difference that changes a decision. Plain-text paragraphs.
      sections: z
        .array(
          z.object({
            heading: z.string().min(1),
            paragraphs: z.array(z.string().min(1)).min(1),
            chooseDeployz: z.string().min(1).optional(),
            chooseOther: z.string().min(1).optional(),
            // Optional links under the section, for example to /byoc-deployments/. A site path or an https URL.
            links: z
              .array(z.object({ text: z.string().min(1), href: z.string().regex(/^(\/|https:\/\/)/, 'A link is a site path ("/...") or an https URL.') }))
              .default([]),
          }),
        )
        .default([]),
      whenOtherBetter: z.array(z.string().min(1)).default([]),
      whenDeployzBetter: z.array(z.string().min(1)).default([]),
      // "Moving to Deployz": what the vendor needs. The page adds the link to the docs requirements.
      moving: z.array(z.string().min(1)).default([]),
      faq: z.array(z.object({ question: z.string().min(1), answer: z.string().min(1) })).max(8).default([]),
      // The closing call to action.
      ctaTitle: z.string().min(1).default('Check if Deployz fits your app'),
      ctaText: z
        .string()
        .min(1)
        .default('Connect GitHub and get a readiness report. The evaluation is free; AWS charges still apply.'),
    })
    .superRefine((page, ctx) => {
      if ((page.seoTitle ?? page.title).length > 60) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['seoTitle'], message: 'The <title> must be 60 characters or less. Add a shorter `seoTitle`.' });
      }
      if (page.format === 'vs' && page.competitors.length !== 1) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['competitors'], message: 'A "vs" page compares Deployz with exactly one competitor.' });
      }
      if (page.format === 'alternatives' && page.competitors.length === 0) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['competitors'], message: 'An "alternatives" page needs the product to replace as its first competitor.' });
      }
      if (page.format === 'vs' && !page.title.startsWith('Deployz vs ')) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['title'], message: 'A "vs" page title starts with "Deployz vs ".' });
      }
      if (page.lastReviewed && !page.reviewedBy) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['reviewedBy'], message: 'A review date needs the name of the reviewer.' });
      }
    }),
});

export const collections = { blog, authors, competitors, compare };
