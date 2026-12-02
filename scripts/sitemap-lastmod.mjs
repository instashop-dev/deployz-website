// Truthful <lastmod> dates for the sitemap (the `serialize` option of @astrojs/sitemap).
//
// - A blog post uses its `updatedDate`, else its `pubDate` (from the frontmatter).
// - Another page uses the date of the last git commit that changed its source file, or a legal
//   Markdown file that the page imports. Uncommitted changes do not count.
// - A compare page (/compare/...) uses the newer of two dates: the last git commit that changed the
//   route, the page file in src/content/compare/ or a competitor file that the page reads, and the
//   newest `lastChecked` of those competitor files. A re-check with no text change still counts.
// - If no date is known (for example, git is not available), the URL has no <lastmod>.
// Never use the build time: it is not the date of a change.
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse as parseYaml } from 'yaml';

const BLOG_DIR = 'src/content/blog';
const COMPARE_DIR = 'src/content/compare';
const COMPETITORS_DIR = 'src/content/competitors';
const COMPARE_ROUTE = 'src/pages/compare/[...slug].astro';

function readYamlDir(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((name) => name.endsWith('.yaml'))
    .map((name) => ({ file: `${dir}/${name}`, data: parseYaml(readFileSync(join(dir, name), 'utf8')) ?? {} }));
}

/** Compare URL path → { files, lastChecked } (the files that the page reads, and its newest check date). */
function compareSources() {
  const competitors = new Map(readYamlDir(COMPETITORS_DIR).map((entry) => [entry.data.slug, entry]));
  const pages = new Map();
  for (const { file, data } of readYamlDir(COMPARE_DIR)) {
    const path = data.format === 'hub' ? '/compare/' : `/compare/${data.slug}/`;
    // The hub shows only published competitors (src/lib/compare.ts).
    const used = (data.competitors ?? []).map((slug) => competitors.get(slug)).filter((entry) => entry && !(data.format === 'hub' && entry.data.draft !== false));
    const checked = used.map((entry) => new Date(entry.data.lastChecked).getTime()).filter((time) => !Number.isNaN(time));
    pages.set(path, {
      files: [COMPARE_ROUTE, file, ...used.map((entry) => entry.file)],
      lastChecked: checked.length > 0 ? new Date(Math.max(...checked)).toISOString() : undefined,
    });
  }
  return pages;
}

function newest(...dates) {
  const known = dates.filter(Boolean);
  return known.length > 0 ? known.reduce((a, b) => (new Date(a) >= new Date(b) ? a : b)) : undefined;
}

function frontmatterField(source, name) {
  const frontmatter = source.split('---')[1] ?? '';
  return frontmatter.match(new RegExp(`^${name}:\\s*"?([^"\\n]*)"?`, 'm'))?.[1];
}

/** Blog post slug → ISO date (updatedDate ?? pubDate). */
function blogDates() {
  const dates = new Map();
  for (const file of readdirSync(BLOG_DIR).filter((name) => name.endsWith('.md'))) {
    const source = readFileSync(join(BLOG_DIR, file), 'utf8');
    const slug = frontmatterField(source, 'slug') ?? file.replace(/\.md$/, '');
    const date = frontmatterField(source, 'updatedDate') ?? frontmatterField(source, 'pubDate');
    if (date) dates.set(slug, new Date(date).toISOString());
  }
  return dates;
}

function lastCommitDate(files) {
  try {
    const output = execFileSync('git', ['log', '-1', '--format=%cI', '--', ...files], { encoding: 'utf8' }).trim();
    return output ? new Date(output).toISOString() : undefined;
  } catch {
    return undefined;
  }
}

/** The page source file for a URL path, and the legal Markdown files that the page imports. */
function sourceFiles(pathname) {
  const route = pathname.replace(/^\/|\/$/g, '');
  const candidates = route === '' ? ['src/pages/index.astro'] : [`src/pages/${route}.astro`, `src/pages/${route}/index.astro`];
  const page = candidates.find((file) => existsSync(file));
  if (!page) return [];
  const imports = [...readFileSync(page, 'utf8').matchAll(/legal\/([a-z0-9-]+\.md)/g)].map((match) => `src/legal/${match[1]}`);
  return [page, ...imports.filter((file) => existsSync(file))];
}

export function createLastmodSerializer() {
  const posts = blogDates();
  const compare = compareSources();
  return (item) => {
    const { pathname } = new URL(item.url);
    const comparePage = compare.get(pathname);
    if (comparePage) {
      const lastmod = newest(lastCommitDate(comparePage.files), comparePage.lastChecked);
      return lastmod ? { ...item, lastmod } : item;
    }
    const post = pathname.match(/^\/blog\/([^/]+)\/$/)?.[1];
    const files = post ? [] : sourceFiles(pathname);
    const lastmod = post ? posts.get(post) : files.length > 0 ? lastCommitDate(files) : undefined;
    return lastmod ? { ...item, lastmod } : item;
  };
}
