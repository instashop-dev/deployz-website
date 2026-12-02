// Text exports for answer engines: /llms.txt, /llms-full.txt and /blog/<slug>.md.
// Compare pages are in both llms files only when they are published (src/lib/compare.ts).
import { formatDate, isoDate, postUrl, type BlogPost } from '@/lib/blog';
import { comparePageTitle, comparePageUrl, pageLastChecked, shownFact, type CompareEntry } from '@/lib/compare';
import { DEPLOYZ_FACTS, FACT_KEYS, FACT_LABELS, type FactKey } from '@/lib/compare-facts';

/** The post as Markdown: title, metadata, short answer, body, takeaways and sources. Site links become absolute. */
export function postMarkdown(post: BlogPost, site: URL): string {
  const { title, description, author, pubDate, updatedDate, summary, keyTakeaways, sources, category } = post.data;
  const url = new URL(postUrl(post), site).href;
  const body = (post.body ?? '').replace(/\]\((\/[^)]*)\)/g, (_match, path: string) => `](${new URL(path, site).href})`);
  const lines = [
    `# ${title}`,
    '',
    `> ${description}`,
    '',
    `- URL: ${url}`,
    `- Category: ${category}`,
    ...(author ? [`- Author: ${author}`] : []),
    ...(pubDate ? [`- Published: ${isoDate(pubDate)}`] : []),
    ...(updatedDate ? [`- Updated: ${isoDate(updatedDate)}`] : []),
    '',
    ...(summary ? ['## Short answer', '', summary, ''] : []),
    body.trim(),
    '',
    ...(keyTakeaways.length > 0 ? ['## Key takeaways', '', ...keyTakeaways.map((item) => `- ${item}`), ''] : []),
    ...(sources.length > 0 ? ['## Sources', '', ...sources.map((source) => `- [${source.title}](${source.url})`), ''] : []),
  ];
  return `${lines.join('\n').trim()}\n`;
}

/** One line for a post in llms.txt. */
export function postIndexLine(post: BlogPost, site: URL): string {
  const date = post.data.pubDate ? ` (${formatDate(post.data.pubDate)})` : '';
  return `- [${post.data.title}](${new URL(`/blog/${post.id}.md`, site).href})${date}: ${post.data.summary ?? post.data.description}`;
}

/** One line for a published compare page in llms.txt. */
export function compareIndexLine({ page }: CompareEntry, site: URL): string {
  return `- [${comparePageTitle(page)}](${new URL(comparePageUrl(page), site).href}): ${page.data.shortAnswer}`;
}

/*
 * A published compare page as Markdown for /llms-full.txt: the short answer, the at-a-glance facts
 * (Deployz first, then each competitor fact with its source and check date), the copy and the FAQ.
 * The facts come from the same files as the page, so the two never differ.
 */
export function compareMarkdown(entry: CompareEntry, site: URL): string {
  const { page, competitors } = entry;
  const data = page.data;
  const abs = (path: string) => new URL(path, site).href;
  const checked = pageLastChecked(entry);
  const shown = competitors.filter((competitor) => !competitor.data.draft);
  const factLines = (key: FactKey) => [
    `- ${FACT_LABELS[key]}: Deployz: ${DEPLOYZ_FACTS[key].value}.`,
    ...shown.map((competitor) => {
      const fact = shownFact(competitor, key);
      return fact ? `  ${competitor.data.name}: ${fact.value} (source: ${fact.source})` : `  ${competitor.data.name}: Not confirmed`;
    }),
  ];
  const lines = [
    `# ${data.title}`,
    '',
    `> ${data.description}`,
    '',
    `- URL: ${abs(comparePageUrl(page))}`,
    ...(checked ? [`- Last checked: ${isoDate(checked)}`] : []),
    '',
    '## Short answer',
    '',
    data.shortAnswer,
    '',
    ...(data.criteria.length > 0 ? ['## What to look for', '', ...data.criteria.map((criterion) => `- ${criterion.name}: ${criterion.text}`), ''] : []),
    ...(shown.length > 0 ? ['## At a glance', '', ...FACT_KEYS.flatMap(factLines), ''] : []),
    ...shown.flatMap((competitor) => [
      `## ${competitor.data.name}`,
      '',
      competitor.data.summary,
      '',
      ...(competitor.data.bestFor.length > 0 ? ['Best for:', ...competitor.data.bestFor.map((item) => `- ${item}`), ''] : []),
      ...(competitor.data.notIdealFor.length > 0 ? ['Not ideal for:', ...competitor.data.notIdealFor.map((item) => `- ${item}`), ''] : []),
    ]),
    ...data.sections.flatMap((section) => [
      `## ${section.heading}`,
      '',
      ...section.paragraphs.flatMap((paragraph) => [paragraph, '']),
      ...(section.links.length > 0 ? [...section.links.map((link) => `- [${link.text}](${abs(link.href)})`), ''] : []),
      ...(section.chooseDeployz ? [`Choose Deployz if ${section.chooseDeployz}`, ''] : []),
      ...(section.chooseOther ? [`Choose ${shown[0]?.data.name ?? 'the other option'} if ${section.chooseOther}`, ''] : []),
    ]),
    ...(data.whenOtherBetter.length > 0 ? ['## When the other option is the better choice', '', ...data.whenOtherBetter.map((item) => `- ${item}`), ''] : []),
    ...(data.whenDeployzBetter.length > 0 ? ['## When Deployz is the better choice', '', ...data.whenDeployzBetter.map((item) => `- ${item}`), ''] : []),
    ...(data.faq.length > 0 ? ['## Questions', '', ...data.faq.flatMap((item) => [`### ${item.question}`, '', item.answer, '']) ] : []),
  ];
  return `${lines.join('\n').trim()}\n`;
}
