import { readdirSync, readFileSync } from 'node:fs';
import { access, mkdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

import { AxeBuilder } from '@axe-core/playwright';
import { expect, test, type Page, type TestInfo } from '@playwright/test';
import { parse as parseYaml } from 'yaml';

const baselineOnly = process.env.SITE_CONTRACT_MODE === 'baseline';

const coreRoutes = [
  { path: '/', label: 'home' },
  { path: '/how-it-works', label: 'how-it-works' },
  { path: '/security', label: 'security' },
  { path: '/pricing', label: 'pricing' },
  { path: '/use-cases', label: 'use-cases' },
  { path: '/about', label: 'about' },
  { path: '/llm-info', label: 'llm-info' },
  { path: '/byoc-deployments', label: 'byoc-deployments' },
  { path: '/deploy-saas-to-customer-aws', label: 'deploy-saas-to-customer-aws' },
  { path: '/privacy', label: 'privacy' },
  { path: '/terms', label: 'terms' },
  { path: '/gdpr', label: 'gdpr' },
  { path: '/dpa', label: 'dpa' },
  { path: '/blog', label: 'blog' },
  { path: '/404', label: 'not-found' },
] as const;

// Blog posts from src/content/blog, read from the frontmatter. This mirrors isPublished() in src/lib/blog.ts.
const blogPosts = readdirSync('src/content/blog')
  .filter((file) => file.endsWith('.md'))
  .map((file) => {
    const frontmatter = readFileSync(join('src/content/blog', file), 'utf8').split('---')[1] ?? '';
    const field = (name: string) => frontmatter.match(new RegExp(`^${name}:\\s*"?([^"\\n]*)"?`, 'm'))?.[1];
    const pubDate = field('pubDate');
    return {
      slug: field('slug') ?? file.replace(/\.md$/, ''),
      published: field('draft') !== 'true' && pubDate !== undefined && new Date(pubDate) <= new Date(),
    };
  });
const articleRoutes = blogPosts
  .filter((post) => post.published)
  .map((post) => ({ path: `/blog/${post.slug}/`, label: `blog-${post.slug}` }) as const);

// Compare pages from src/content/compare and src/content/competitors. This mirrors isComparePublished() in
// src/lib/compare.ts: a page is public when it is not a draft and none of its competitors is a draft. The
// hub ignores draft competitors (it hides them).
const readYamlDir = (dir: string) =>
  readdirSync(dir)
    .filter((file) => file.endsWith('.yaml'))
    .map((file) => parseYaml(readFileSync(join(dir, file), 'utf8')) as Record<string, any>);
const competitorDrafts = new Map(readYamlDir('src/content/competitors').map((data) => [data.slug, data.draft !== false]));
const comparePages = readYamlDir('src/content/compare').map((data) => ({
  slug: data.slug as string,
  path: data.format === 'hub' ? '/compare/' : `/compare/${data.slug}/`,
  published:
    data.draft === false &&
    (data.format === 'hub' || ((data.competitors ?? []) as string[]).every((slug) => competitorDrafts.get(slug) === false)),
}));
const compareRoutes = comparePages
  .filter((page) => page.published)
  .map((page) => ({ path: page.path, label: `compare-${page.slug}` }) as const);

const routes = [...coreRoutes, ...articleRoutes, ...compareRoutes];
type Route = (typeof routes)[number];
type EvidenceRoute = Route | { readonly path: '/does-not-exist'; readonly label: 'unknown' };

const SIGNUP_URL = 'https://app.deployz.dev/sign-up';
const LOGIN_URL = 'https://app.deployz.dev/sign-in';
const CTA_LABEL = 'Get Started Free';

const pageTitles = [
  { path: '/', title: 'Deploy Your SaaS Into Customer AWS Accounts | Deployz' },
  { path: '/how-it-works', title: 'How Deployz Works — From GitHub to Customer AWS' },
  { path: '/use-cases', title: 'Deployz Use Cases — Deploying Into Customer AWS' },
  { path: '/about', title: 'About Deployz — Customer-Hosted Deployment for Small Teams' },
  { path: '/byoc-deployments', title: 'BYOC Deployments for SaaS on AWS — Deployz' },
  { path: '/deploy-saas-to-customer-aws', title: "Deploy Your SaaS Into a Customer's AWS Account — Deployz" },
  { path: '/pricing', title: 'Deployz Pricing — $49/month + $19 per Customer Environment' },
  { path: '/security', title: 'Deployz Security & Architecture — Customer AWS' },
  { path: '/blog', title: 'The Deployz Blog — Guides for Customer-Hosted Software' },
] as const;

/*
 * The page text without competitor facts. Elements marked `data-competitor-fact` hold sourced facts
 * about other products, which can use words that a Deployz claim must not use (for example "SOC 2
 * compliant" or "beta"). docs/COMPETITOR_PAGES_PLAN.md, section 8.2. Every other text, including every
 * Deployz claim, keeps the full check.
 */
async function textWithoutCompetitorFacts(page: Page): Promise<string> {
  return page.locator('body').evaluate((body) => {
    body.querySelectorAll<HTMLElement>('[data-competitor-fact]').forEach((element) => {
      element.style.display = 'none';
    });
    return (body as HTMLElement).innerText;
  });
}

async function recordRouteEvidence(
  page: Page,
  testInfo: TestInfo,
  route: EvidenceRoute,
  status: number | undefined,
): Promise<void> {
  const headingCount = await page.locator('h1').count();
  const evidenceDirectory = process.env.SITE_EVIDENCE_DIR;

  if (!evidenceDirectory) {
    console.log(`route=${route.path} status=${status} h1=${headingCount} url=${page.url()}`);
    return;
  }

  await mkdir(evidenceDirectory, { recursive: true });
  const screenshotPath = join(evidenceDirectory, `${testInfo.project.name}-${route.label}.png`);
  await page.screenshot({ path: screenshotPath, fullPage: true });
  console.log(`route=${route.path} status=${status} h1=${headingCount} url=${page.url()} screenshot=${screenshotPath}`);
}

test.describe('baseline route smoke', () => {
  for (const route of routes) {
    test(`${route.label} renders one page heading`, async ({ page }, testInfo) => {
      const response = await page.goto(route.path);

      expect(response).not.toBeNull();
      expect(response?.status()).toBeLessThan(500);
      await expect(page.locator('h1')).toHaveCount(1);
      await recordRouteEvidence(page, testInfo, route, response?.status());
    });
  }

  test('an unknown route returns Astro preview not-found output', async ({ page }, testInfo) => {
    const response = await page.goto('/does-not-exist');

    expect(response).not.toBeNull();
    expect(response?.status()).toBe(404);
    await expect(page.locator('h1')).toHaveCount(1);
    await recordRouteEvidence(page, testInfo, { path: '/does-not-exist', label: 'unknown' }, response?.status());
  });
});

test.describe('public design-system contract', () => {
  test.skip(baselineOnly, 'The baseline run isolates current route behavior.');

  test('keeps heading levels in a logical order', async ({ page }) => {
    for (const route of routes) {
      await page.goto(route.path);
      const levels = await page.locator('h1, h2, h3, h4, h5, h6').evaluateAll((headings) =>
        headings.map((heading) => Number(heading.tagName.slice(1))),
      );

      expect(levels.length).toBeGreaterThan(0);
      expect(levels[0]).toBe(1);
      for (let index = 1; index < levels.length; index += 1) {
        expect(levels[index]).toBeLessThanOrEqual(levels[index - 1] + 1);
      }
    }
  });

  test('provides named landmarks and a keyboard skip link', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('header')).toHaveCount(1);
    await expect(page.getByRole('navigation', { name: /primary/i })).toHaveCount(1);
    await expect(page.locator('main#main-content')).toHaveCount(1);
    await expect(page.locator('footer')).toHaveCount(1);

    const skipLink = page.locator('a[href="#main-content"]');
    await page.keyboard.press('Tab');
    await expect(skipLink).toBeFocused();
    await expect(skipLink).toBeVisible();
  });

  test('marks the current primary navigation link', async ({ page }) => {
    for (const route of ['/how-it-works/', '/pricing/'] as const) {
      await page.goto(route);
      const navigation = page.getByRole('navigation', { name: /primary/i });
      await expect(navigation.locator(`a[href="${route}"]`)).toHaveAttribute('aria-current', 'page');
    }
  });

  test('uses the product authentication destinations', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('header a', { hasText: 'Log In' })).toHaveAttribute('href', LOGIN_URL);
    await expect(page.locator('footer').getByRole('link', { name: 'Log In' })).toHaveAttribute('href', LOGIN_URL);
    // Security, Use Cases, About, and Blog are footer-only links.
    for (const href of ['/security/', '/use-cases/', '/about/', '/blog/']) {
      await expect(page.getByRole('navigation', { name: /primary/i }).locator(`a[href="${href}"]`)).toHaveCount(0);
      await expect(page.locator(`footer a[href="${href}"]`)).toHaveCount(1);
    }
    for (const href of ['/privacy/', '/terms/', '/gdpr/', '/dpa/']) {
      await expect(page.locator(`footer a[href="${href}"]`)).toHaveCount(1);
    }
  });

  test('sets the approved title, description, and canonical URL on each core page', async ({ page }) => {
    for (const { path, title } of pageTitles) {
      await page.goto(path);

      await expect(page).toHaveTitle(title);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /\S/);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', new URL(path === '/' ? path : `${path}/`, 'https://deployz.dev').href);
    }
  });

  test('sends every Get Started Free call to action to the sign-up page', async ({ page }) => {
    for (const { path } of pageTitles) {
      await page.goto(path);
      const actions = page.locator(`a:text-is("${CTA_LABEL}")`);

      expect(await actions.count(), path).toBeGreaterThan(1);
      for (const action of await actions.all()) {
        await expect(action).toHaveAttribute('href', SIGNUP_URL);
      }
      await expect(page.getByRole('link', { name: /check my application/i })).toHaveCount(0);
    }
  });

  test('keeps ad and campaign parameters for the sign-up links without loading Google tags', async ({ page }) => {
    const query = 'gclid=test-gclid&utm_source=google&utm_campaign=byoc&other=ignored';
    await page.goto(`/deploy-saas-to-customer-aws/?${query}`);

    const expected = `${SIGNUP_URL}?gclid=test-gclid&utm_source=google&utm_campaign=byoc`;
    const actions = page.locator(`a:text-is("${CTA_LABEL}")`);
    expect(await actions.count()).toBeGreaterThan(1);
    for (const action of await actions.all()) {
      await expect(action).toHaveAttribute('href', expected);
    }

    // The parameters stay for the rest of the session, also on pages without them in the URL.
    await page.goto('/pricing/');
    await expect(page.locator(`a:text-is("${CTA_LABEL}")`).first()).toHaveAttribute('href', expected);

    // Consent Mode defaults to denied, and no Google tag loads before Accept.
    const consent = await page.evaluate(() =>
      (window as unknown as { dataLayer: unknown[][] }).dataLayer.map((entry) => Array.from(entry)),
    );
    expect(consent[0]).toEqual([
      'consent',
      'default',
      { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied' },
    ]);
    await expect(page.locator('script[src*="googletagmanager.com"]')).toHaveCount(0);
  });

  test('keeps the approved homepage heading and section count', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('h1')).toHaveText('Deploy into customer AWS');
    await expect(page.locator('main > section')).toHaveCount(7);
    // No pricing preview on the homepage.
    await expect(page.locator('main')).not.toContainText('$49');
  });

  test('has no editorial markers or unverified claims', async ({ page }) => {
    for (const route of routes) {
      await page.goto(route.path);
      const text = await textWithoutCompetitorFacts(page);

      expect(text, route.path).not.toMatch(/\[(VERIFY|CONDITIONAL)\]|one-click|zero access|least privilege|works with any app|unlimited free/i);
      // Never claim a completed Deployz SOC 2 audit.
      expect(text, route.path).not.toMatch(/Deployz is SOC 2|SOC 2 (certified|compliant)\b(?!\?)|Deployz (is|has been) audited/i);
    }
  });

  test('switches product preview tabs with the mouse and the keyboard', async ({ page }) => {
    await page.goto('/');
    const tabs = page.getByRole('tab');
    await expect(tabs).toHaveCount(3);
    await expect(page.getByRole('tabpanel')).toHaveCount(1);
    await expect(page.getByRole('tabpanel')).toContainText('See what passed');

    await page.getByRole('tab', { name: 'Manage' }).click();
    await expect(page.getByRole('tab', { name: 'Manage' })).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByRole('tabpanel')).toContainText('release updates');

    await page.getByRole('tab', { name: 'Manage' }).focus();
    await page.keyboard.press('ArrowLeft');
    await expect(page.getByRole('tab', { name: 'Deploy' })).toBeFocused();
    await expect(page.getByRole('tabpanel')).toContainText('deployment progress');
    await page.keyboard.press('Home');
    await expect(page.getByRole('tab', { name: 'Configure' })).toHaveAttribute('aria-selected', 'true');
  });

  test('opens and closes FAQ answers', async ({ page }) => {
    await page.goto('/');
    const question = page.locator('details').filter({ hasText: 'Does my customer need an AWS account?' });

    await expect(question).not.toHaveAttribute('open', '');
    await question.locator('summary').click();
    await expect(question).toHaveAttribute('open', '');
    await expect(question).toContainText('They do not need a Deployz account.');
    await question.locator('summary').click();
    await expect(question).not.toHaveAttribute('open', '');
  });

  test('estimates the monthly Deployz charge', async ({ page }) => {
    await page.goto('/pricing');
    const slider = page.getByLabel('Billable customer environments');
    const total = page.locator('[data-estimator-total]');

    await expect(slider).toHaveValue('3');
    await expect(total).toHaveText('$106');
    // A subscription always bills at least one environment, so the slider starts at one.
    await expect(slider).toHaveAttribute('min', '1');
    for (const [value, expected] of [['1', '$68'], ['10', '$239'], ['30', '$619']] as const) {
      await slider.fill(value);
      await expect(total).toHaveText(expected);
    }
    await slider.fill('3');
    await slider.focus();
    await page.keyboard.press('End');
    await expect(total).toHaveText('$619');
  });

  test('opens the mobile menu with the same destinations', async ({ page }) => {
    const viewport = page.viewportSize();
    test.skip(!viewport || viewport.width >= 1024, 'The menu button shows below 1024px.');
    await page.goto('/');
    const button = page.getByRole('button', { name: 'Menu' });

    await button.click();
    await expect(button).toHaveAttribute('aria-expanded', 'true');
    for (const name of ['How It Works', 'Pricing', 'Docs', 'Log In']) {
      await expect(page.locator('#site-menu').getByRole('link', { name, exact: true })).toBeVisible();
    }
    await page.keyboard.press('Escape');
    await expect(button).toHaveAttribute('aria-expanded', 'false');
  });

  test('ships redirects, security headers, and robots rules', async () => {
    const [redirects, headers, robots] = await Promise.all(
      ['dist/_redirects', 'dist/_headers', 'dist/robots.txt'].map((file) => readFile(file, 'utf8')),
    );

    expect(redirects).toContain(`/get-started ${SIGNUP_URL} 301`);
    expect(redirects).toContain('/case-studies /use-cases/ 301');
    expect(redirects).toContain('/case-studies/ /use-cases/ 301');
    expect(redirects).toContain('/who-its-for /use-cases/ 301');
    expect(redirects).toContain('/who-its-for/ /use-cases/ 301');
    expect(redirects).toContain('/features /how-it-works/ 301');
    expect(redirects).toContain('/features/ /how-it-works/ 301');
    expect(headers).toMatch(/Content-Security-Policy:.*frame-ancestors 'none'/);
    expect(headers).toContain('X-Content-Type-Options: nosniff');
    // Cloudflare Web Analytics injects its beacon at the edge; the CSP must allow it.
    expect(headers).toMatch(/script-src[^;]*https:\/\/static\.cloudflareinsights\.com/);
    expect(headers).toMatch(/connect-src[^;]*https:\/\/cloudflareinsights\.com/);
    // The Google tag loads from googletagmanager.com and sends hits to google-analytics.com.
    expect(headers).toMatch(/script-src[^;]*https:\/\/\*\.googletagmanager\.com/);
    expect(headers).toMatch(/connect-src[^;]*https:\/\/\*\.google-analytics\.com/);
    // Google Ads conversion measurement loads from googleadservices.com and sends hits to google.com and doubleclick.net.
    expect(headers).toMatch(/script-src[^;]*https:\/\/www\.googleadservices\.com/);
    expect(headers).toMatch(/connect-src[^;]*https:\/\/www\.google\.com/);
    expect(headers).toMatch(/connect-src[^;]*https:\/\/\*\.g\.doubleclick\.net/);
    // GA4 sends hits to analytics.google.com. Google Ads conversion measurement also uses ad.doubleclick.net.
    expect(headers).toMatch(/connect-src[^;]*https:\/\/analytics\.google\.com/);
    expect(headers).toMatch(/connect-src[^;]*https:\/\/ad\.doubleclick\.net/);
    expect(headers).toMatch(/img-src[^;]*https:\/\/ad\.doubleclick\.net/);
    expect(headers).toMatch(/img-src[^;]*https:\/\/\*\.g\.doubleclick\.net/);
    expect(robots).toContain('Sitemap: https://deployz.dev/sitemap-index.xml');
  });

  test('keeps drafts and future posts out of the build, the sitemap, and the feed', async () => {
    const [sitemap, feed] = await Promise.all([readFile('dist/sitemap-0.xml', 'utf8'), readFile('dist/blog/rss.xml', 'utf8')]);

    for (const post of blogPosts) {
      const built = await access(`dist/blog/${post.slug}/index.html`).then(() => true, () => false);
      expect(built, post.slug).toBe(post.published);
      expect(sitemap.includes(`/blog/${post.slug}/`), post.slug).toBe(post.published);
      expect(feed.includes(`/blog/${post.slug}/`), post.slug).toBe(post.published);
    }
  });

  test('lists every published article on the blog index and nothing else', async ({ page }) => {
    await page.goto('/blog/');
    await expect(page.locator('h1')).toHaveText('The Deployz Blog');
    const cards = page.getByRole('region', { name: 'Latest articles' }).getByRole('listitem');

    await expect(cards).toHaveCount(articleRoutes.length);
    const hrefs = await cards.getByRole('link', { name: /^Read article: / }).evaluateAll((links) =>
      links.map((link) => link.getAttribute('href')),
    );
    expect(hrefs.sort()).toEqual(articleRoutes.map((route) => route.path).sort());
    await expect(cards.filter({ hasText: /\d+ min read/ })).toHaveCount(articleRoutes.length);
    await expect(page.locator('main')).not.toContainText('Draft');
    await expect(page.getByRole('link', { name: 'See how Deployz works' })).toHaveAttribute('href', '/how-it-works/');
  });

  test('has no placeholder links or internal product-stage words', async ({ page }) => {
    for (const route of routes) {
      await page.goto(route.path);

      await expect(page.locator('a[href="#"], a[href=""], a:not([href])')).toHaveCount(0);
      expect(await textWithoutCompetitorFacts(page), route.path).not.toMatch(/\b(MVP|beta|early access|experimental|work in progress)\b/i);
    }
  });

  test('gives each competitor fact a source link', async ({ page }) => {
    for (const route of routes) {
      await page.goto(route.path);
      const facts = await page.locator('[data-competitor-fact]').evaluateAll((elements) =>
        elements.map((element) => ({
          text: element.textContent?.trim().slice(0, 60),
          sources: [...element.querySelectorAll('a[href]')]
            .map((link) => (link as HTMLAnchorElement).href)
            .filter((href) => href.startsWith('https://')),
        })),
      );
      for (const fact of facts) {
        expect(fact.sources.length, `${route.path}: "${fact.text}"`).toBeGreaterThan(0);
      }
    }
  });

  test('gives each compare page its tracked calls to action and accessible tables', async ({ page }) => {
    for (const route of compareRoutes) {
      await page.goto(route.path);
      const slug = route.path === '/compare/' ? 'hub' : route.path.split('/')[2];

      await expect(page.locator(`a[data-cta="compare-${slug}-signup"]`), route.path).toHaveAttribute('href', SIGNUP_URL);
      await expect(page.locator(`a[data-cta="compare-${slug}-readiness"]`), route.path).toHaveAttribute('href', '/docs/prepare/requirements');
      await expect(page.locator('[data-draft-notice]'), route.path).toHaveCount(0);
      for (const table of await page.locator('main table').all()) {
        await expect(table.locator('caption'), route.path).toHaveCount(1);
        expect(await table.locator('th:not([scope])').count(), `${route.path} th without scope`).toBe(0);
      }
    }
  });

  test('keeps draft compare pages out of the build, the sitemap, and the llms files', async () => {
    const [sitemap, llms, llmsFullText] = await Promise.all(
      ['dist/sitemap-0.xml', 'dist/llms.txt', 'dist/llms-full.txt'].map((file) => readFile(file, 'utf8')),
    );
    expect(comparePages.length).toBeGreaterThan(0);
    // Match complete lines: "- URL: https://deployz.dev/compare/" is also the start of every other compare URL.
    const llmsFull = new Set(llmsFullText.split(/\r?\n/).map((line) => line.trimEnd()));

    for (const comparePage of comparePages) {
      const file = comparePage.path === '/compare/' ? 'dist/compare/index.html' : `dist${comparePage.path}index.html`;
      const built = await access(file).then(() => true, () => false);
      const url = `https://deployz.dev${comparePage.path}`;
      expect(built, comparePage.path).toBe(comparePage.published);
      expect(sitemap.includes(`<loc>${url}</loc>`), comparePage.path).toBe(comparePage.published);
      expect(llms.includes(`(${url})`), comparePage.path).toBe(comparePage.published);
      expect(llmsFull.has(`- URL: ${url}`), comparePage.path).toBe(comparePage.published);
    }
    if (compareRoutes.length === 0) {
      expect(await access('dist/compare').then(() => true, () => false)).toBe(false);
      expect(sitemap).not.toContain('https://deployz.dev/compare/');
      expect(llms).not.toContain('## Comparisons');
    }
  });

  test('serves every brand icon that the page head and the web manifest reference', async ({ page, request }) => {
    await page.goto('/');
    const paths = await page
      .locator('link[rel~="icon"], link[rel="apple-touch-icon"], link[rel="mask-icon"], link[rel="manifest"]')
      .evaluateAll((links) => links.map((link) => new URL((link as HTMLLinkElement).href).pathname));
    const manifest = await (await request.get('/site.webmanifest')).json();
    paths.push(...manifest.icons.map((icon: { src: string }) => icon.src));

    expect(paths.length).toBeGreaterThan(0);
    for (const path of paths) {
      expect((await request.get(path)).status(), path).toBe(200);
    }
  });

  test('resolves every internal link', async ({ page, request }) => {
    const paths = new Set<string>();
    for (const route of routes) {
      await page.goto(route.path);
      const hrefs = await page.locator('a[href^="/"]').evaluateAll((links) =>
        links.map((link) => new URL((link as HTMLAnchorElement).href).pathname),
      );
      hrefs.forEach((href) => paths.add(href));
    }

    for (const path of paths) {
      // The Mintlify docs site serves /docs on production. This build has no /docs pages.
      if (path === '/docs' || path.startsWith('/docs/')) continue;
      expect((await request.get(path)).status(), path).toBe(200);
    }
  });

  test('links to the Mintlify docs with their canonical URLs and keeps /docs out of this build', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('navigation', { name: /primary/i }).locator('a[href="/docs"]')).toHaveCount(1);
    await expect(page.locator('footer a[href="/docs"]')).toHaveCount(1);
    await page.goto('/how-it-works/');
    await expect(page.getByRole('link', { name: 'Technical requirements' })).toHaveAttribute('href', '/docs/prepare/requirements');

    for (const route of routes) {
      await page.goto(route.path);
      // Mintlify uses no trailing slash and has no anchors from the old single docs page.
      await expect(page.locator('a[href^="/docs/"][href$="/"], a[href^="/docs/#"], a[href^="/docs#"]'), route.path).toHaveCount(0);
    }

    const [sitemap, robots] = await Promise.all([readFile('dist/sitemap-0.xml', 'utf8'), readFile('dist/robots.txt', 'utf8')]);
    expect(sitemap).not.toContain('https://deployz.dev/docs');
    expect(robots).toContain('Sitemap: https://deployz.dev/docs/sitemap.xml');
    expect(await access('dist/docs').then(() => true, () => false)).toBe(false);
  });

  test('shows a keyboard focus indicator on an auth action', async ({ page }) => {
    await page.goto('/');
    const primaryAction = page.getByRole('navigation', { name: /primary/i }).getByRole('link', { name: CTA_LABEL }).last();

    for (let index = 0; index < 12; index += 1) {
      await page.keyboard.press('Tab');
      if (await primaryAction.evaluate((element) => element === document.activeElement)) {
        break;
      }
    }

    await expect(primaryAction).toBeFocused();
    const hasVisibleFocus = await primaryAction.evaluate((element) => {
      const styles = getComputedStyle(element);
      return styles.outlineStyle !== 'none' || styles.boxShadow !== 'none';
    });
    expect(hasVisibleFocus).toBe(true);
  });

  test('uses the local Inter font stack', async ({ page }) => {
    await page.goto('/');
    const fontFamily = await page.locator('html').evaluate((element) => getComputedStyle(element).fontFamily);

    expect(fontFamily).toMatch(/inter/i);
  });

  // One test for each route, so that the time limit does not grow with the number of pages.
  for (const route of routes) {
    test(`has no serious or critical axe violations on ${route.path}`, async ({ page }) => {
      // One axe scan (a few seconds on a busy machine); parallel projects can need more than the default 30s.
      test.setTimeout(60_000);
      await page.goto(route.path);
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
        .analyze();
      const blockingViolations = results.violations.filter(
        (violation) => violation.impact === 'serious' || violation.impact === 'critical',
      );

      expect(blockingViolations, route.path).toEqual([]);
    });
  }

  test('does not overflow required responsive and zoom-equivalent widths', async ({ page }) => {
    const viewport = page.viewportSize();
    expect(viewport).not.toBeNull();

    for (const width of [viewport!.width, Math.ceil(viewport!.width / 2)]) {
      await page.setViewportSize({ width, height: Math.ceil(viewport!.height / 2) });
      for (const route of routes) {
        await page.goto(route.path);
        const overflow = await page.locator('body *').evaluateAll((elements) =>
          elements.flatMap((element) => {
            // Tables scroll inside their own container (DESIGN.md, section 9). The container itself is still checked.
            if (element.parentElement?.closest('[data-scroll-container]')) {
              return [];
            }
            const bounds = element.getBoundingClientRect();
            if (bounds.left >= -1 && bounds.right <= window.innerWidth + 1) {
              return [];
            }

            return [{
              element: element.tagName.toLowerCase(),
              text: element.textContent?.trim().slice(0, 60),
              left: Math.round(bounds.left),
              right: Math.round(bounds.right),
              viewport: window.innerWidth,
            }];
          }),
        );
        expect(overflow, `${route.path} at ${width}px`).toEqual([]);
        await expect(page.getByRole('main')).toBeVisible();
      }
    }
  });

  test('keeps visible interactive targets at least 44 pixels high', async ({ page }) => {
    for (const route of routes) {
      await page.goto(route.path);
      const undersized = await page.locator('body a, body button').evaluateAll((elements) =>
        elements.flatMap((element) => {
          const bounds = element.getBoundingClientRect();
          const rendered = bounds.width > 0 || bounds.height > 0;
          if (!rendered || bounds.height >= 44) {
            return [];
          }

          return [{ text: element.textContent?.trim(), height: Math.round(bounds.height) }];
        }),
      );

      expect(undersized, route.path).toEqual([]);
    }
  });

  test('respects reduced-motion preferences', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');

    await expect
      .poll(() => page.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches))
      .toBe(true);
    const longestTransition = await page.evaluate(() => {
      const durations = [...document.querySelectorAll('*')].flatMap((element) =>
        getComputedStyle(element).transitionDuration.split(',').map((duration) => duration.trim()),
      );
      return Math.max(
        0,
        ...durations.map((duration) =>
          duration.endsWith('ms') ? Number.parseFloat(duration) : Number.parseFloat(duration) * 1_000,
        ),
      );
    });

    expect(longestTransition).toBeLessThanOrEqual(10);
  });

  test('has no browser console or page errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (message) => {
      if (message.type() === 'error') {
        errors.push(message.text());
      }
    });
    page.on('pageerror', (error) => errors.push(error.message));

    for (const route of routes) {
      await page.goto(route.path);
    }

    expect(errors).toEqual([]);
  });

  test('ships static HTML without hydrated Astro or React output', async () => {
    const files = [
      'dist/index.html',
      'dist/how-it-works/index.html',
      'dist/security/index.html',
      'dist/pricing/index.html',
      'dist/use-cases/index.html',
      'dist/about/index.html',
      'dist/llm-info/index.html',
      'dist/byoc-deployments/index.html',
      'dist/deploy-saas-to-customer-aws/index.html',
      'dist/privacy/index.html',
      'dist/terms/index.html',
      'dist/gdpr/index.html',
      'dist/dpa/index.html',
      'dist/blog/index.html',
      'dist/404.html',
      ...articleRoutes.map((route) => `dist${route.path}index.html`),
      ...compareRoutes.map((route) => `dist${route.path}index.html`),
    ];
    const output = await Promise.all(files.map(async (file) => readFile(file, 'utf8')));

    for (const html of output) {
      expect(html).not.toMatch(/<astro-island\b/i);
      expect(html).not.toMatch(/(?:@astrojs\/react|react-dom|client:(?:load|idle|visible|media|only))/i);
      expect(html).not.toMatch(/<script\b[^>]*(?:type=["']module["']|data-astro-(?:rerun|exec))/i);
    }
  });
});

// SEO checks for each URL in the built sitemap (docs/SEO_PLAN.md, task 11). Run them before each release.
test.describe('SEO contract', () => {
  test.skip(baselineOnly, 'The baseline run isolates current route behavior.');

  const SITE = 'https://deployz.dev';
  const landingPages = ['/byoc-deployments/', '/deploy-saas-to-customer-aws/'];

  async function sitemapPaths(): Promise<string[]> {
    const sitemap = await readFile('dist/sitemap-0.xml', 'utf8');
    return [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1]).pathname);
  }

  test('gives each sitemap page one h1, a short unique title and description, a canonical URL, and valid JSON-LD', async ({ page, request }) => {
    const paths = await sitemapPaths();
    const titles = new Map<string, string>();
    const imagePaths = new Set<string>();
    expect(paths.length).toBeGreaterThan(10);

    for (const path of paths) {
      const response = await page.goto(path);
      expect(response?.status(), path).toBe(200);

      await expect(page.locator('h1'), path).toHaveCount(1);

      const title = await page.title();
      expect(title.length, `${path} title "${title}"`).toBeLessThanOrEqual(60);
      expect(titles.get(title), `${path} has the same title as ${titles.get(title)}`).toBeUndefined();
      titles.set(title, path);

      const description = (await page.locator('meta[name="description"]').getAttribute('content')) ?? '';
      expect(description.length, `${path} description`).toBeGreaterThan(50);
      expect(description.length, `${path} description`).toBeLessThanOrEqual(160);

      await expect(page.locator('link[rel="canonical"]'), path).toHaveAttribute('href', `${SITE}${path}`);
      await expect(page.locator('meta[property="og:url"]'), path).toHaveAttribute('content', `${SITE}${path}`);
      await expect(page.locator('meta[name="robots"][content*="noindex" i]'), path).toHaveCount(0);

      // Social preview: a large card with a 1200 × 630 image and page-specific alt text.
      await expect(page.locator('meta[name="twitter:card"]'), path).toHaveAttribute('content', 'summary_large_image');
      await expect(page.locator('meta[property="og:image:width"]'), path).toHaveAttribute('content', '1200');
      await expect(page.locator('meta[property="og:image:height"]'), path).toHaveAttribute('content', '630');
      await expect(page.locator('meta[property="og:image:alt"]'), path).toHaveAttribute('content', /\S/);
      const image = (await page.locator('meta[property="og:image"]').getAttribute('content')) ?? '';
      expect(image.startsWith(`${SITE}/og/`), `${path} og:image ${image}`).toBe(true);
      imagePaths.add(new URL(image).pathname);

      const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
      expect(blocks.length, `${path} JSON-LD`).toBeGreaterThan(0);
      const types: string[] = [];
      for (const block of blocks) {
        const data = JSON.parse(block);
        expect(data['@context'], path).toBe('https://schema.org');
        expect(typeof data['@type'], path).toBe('string');
        types.push(data['@type']);
      }
      if (path === '/') {
        expect(types, path).toEqual(expect.arrayContaining(['Organization', 'WebSite']));
      } else {
        expect(types, path).toContain('BreadcrumbList');
      }
      // FAQPage only on compare pages (docs/COMPETITOR_PAGES_PLAN.md, section 8.1, task 4), and only with
      // the questions that show on the page. No page has Review or AggregateRating data.
      if (path.startsWith('/compare/')) {
        const parsed = blocks.map((block) => JSON.parse(block));
        const faq = parsed.find((data) => data['@type'] === 'FAQPage');
        const shown = (await page.locator('main details summary').allInnerTexts()).map((text) => text.trim());
        if (faq) {
          expect(faq.mainEntity.map((item: { name: string }) => item.name), path).toEqual(shown);
        } else {
          expect(shown.length, path).toBe(0);
        }
        expect(parsed.find((data) => data['@type'] === 'WebPage')?.about?.['@type'], path).toBe('SoftwareApplication');
      } else {
        expect(types, path).not.toContain('FAQPage');
      }
      for (const block of blocks) {
        expect(block, path).not.toMatch(/"(aggregateRating|review|Review|AggregateRating)"/);
      }
    }

    for (const image of imagePaths) {
      const response = await request.get(image);
      expect(response.status(), image).toBe(200);
      expect(response.headers()['content-type'], image).toContain('image/png');
    }
  });

  test('describes the published price in the pricing structured data', async ({ page }) => {
    await page.goto('/pricing/');
    const blocks = (await page.locator('script[type="application/ld+json"]').allTextContents()).map((block) => JSON.parse(block));
    const app = blocks.find((data) => data['@type'] === 'SoftwareApplication');
    const pageText = await page.locator('main').innerText();

    expect(app.applicationCategory).toBe('DeveloperApplication');
    expect(app.operatingSystem).toBe('Web');
    expect(app.offers.priceCurrency).toBe('USD');
    expect(pageText).toContain(`$${app.offers.price}`);
    for (const spec of app.offers.priceSpecification) {
      expect(pageText).toContain(`$${spec.price}`);
    }
    expect(app.aggregateRating).toBeUndefined();
    expect(app.review).toBeUndefined();
  });

  test('gives each blog post a truthful BlogPosting with an image', async ({ page, request }) => {
    for (const route of articleRoutes) {
      await page.goto(route.path);
      const blocks = (await page.locator('script[type="application/ld+json"]').allTextContents()).map((block) => JSON.parse(block));
      const post = blocks.find((data) => data['@type'] === 'BlogPosting');

      expect(post.headline, route.path).toBe(await page.locator('h1').innerText());
      expect(post.url, route.path).toBe(`${SITE}${route.path}`);
      expect(post.datePublished, route.path).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(post.image.length, route.path).toBeGreaterThan(0);
      for (const image of post.image) {
        expect((await request.get(new URL(image).pathname)).status(), image).toBe(200);
      }
    }
  });

  test('links to each landing page from the body of another page', async ({ page }) => {
    const paths = await sitemapPaths();
    const linkedFrom = new Map(landingPages.map((path) => [path, [] as string[]]));

    for (const path of paths) {
      await page.goto(path);
      for (const landing of landingPages) {
        if (landing !== path && (await page.locator(`main a[href="${landing}"]`).count()) > 0) {
          linkedFrom.get(landing)?.push(path);
        }
      }
    }

    for (const [landing, sources] of linkedFrom) {
      expect(sources.length, `${landing} body links`).toBeGreaterThan(0);
    }
  });

  test('sets a truthful lastmod on sitemap URLs', async () => {
    const sitemap = await readFile('dist/sitemap-0.xml', 'utf8');
    const entries = [...sitemap.matchAll(/<url><loc>([^<]+)<\/loc>(?:<lastmod>([^<]+)<\/lastmod>)?/g)];
    const lastmods = entries.map((entry) => entry[2]).filter(Boolean);

    expect(entries.length).toBeGreaterThan(10);
    for (const lastmod of lastmods) {
      expect(new Date(lastmod).getTime(), lastmod).toBeLessThanOrEqual(Date.now());
    }
    // The build time is not a change date, so the URLs must not all share one timestamp.
    expect(new Set(lastmods).size).toBeGreaterThan(1);
    for (const route of articleRoutes) {
      const entry = entries.find((match) => new URL(match[1]).pathname === route.path);
      expect(entry?.[2], route.path).toBeTruthy();
    }
  });
});

test.describe('Answer-engine contract', () => {
  test.skip(baselineOnly, 'The baseline run isolates current route behavior.');

  test('gives each blog post a visible short answer that matches its abstract, and a Markdown copy', async ({ page, request }) => {
    for (const route of articleRoutes) {
      await page.goto(route.path);
      const blocks = (await page.locator('script[type="application/ld+json"]').allTextContents()).map((block) => JSON.parse(block));
      const post = blocks.find((data) => data['@type'] === 'BlogPosting');
      const summary = page.locator('[data-summary]');
      if (post.abstract) {
        await expect(summary, route.path).toHaveText(post.abstract);
      } else {
        await expect(summary, route.path).toHaveCount(0);
      }

      const markdownPath = route.path.replace(/\/$/, '.md');
      await expect(page.locator('link[rel="alternate"][type="text/markdown"]'), route.path).toHaveAttribute('href', markdownPath);
      const markdown = await request.get(markdownPath);
      expect(markdown.status(), markdownPath).toBe(200);
      expect(await markdown.text(), markdownPath).toContain(`# ${post.headline}`);
    }
  });

  test('lists each published post in llms.txt and in the Blog structured data', async ({ page, request }) => {
    const llms = await request.get('/llms.txt');
    expect(llms.status()).toBe(200);
    const text = await llms.text();
    expect(text.startsWith('# Deployz')).toBe(true);
    expect((await request.get('/llms-full.txt')).status()).toBe(200);

    await page.goto('/blog/');
    const blocks = (await page.locator('script[type="application/ld+json"]').allTextContents()).map((block) => JSON.parse(block));
    const blog = blocks.find((data) => data['@type'] === 'Blog');
    expect(blog.blogPost.length).toBe(articleRoutes.length);

    for (const route of articleRoutes) {
      expect(text, route.path).toContain(`https://deployz.dev${route.path.replace(/\/$/, '.md')}`);
      expect(blog.blogPost.map((item: { url: string }) => new URL(item.url).pathname), route.path).toContain(route.path);
    }
  });

  test('publishes the information page for AI assistants with the current facts', async ({ page, request }) => {
    const llms = await (await request.get('/llms.txt')).text();
    expect(llms).toContain('https://deployz.dev/llm-info/');

    await page.goto('/llm-info/');
    await expect(page).toHaveTitle('Deployz Facts for AI Assistants and LLMs');
    await expect(page.locator('footer a[href="/llm-info/"]')).toHaveCount(1);
    await expect(page.locator('main time[datetime]').first()).toHaveAttribute('datetime', /^\d{4}-\d{2}-\d{2}$/);

    // The prices come from src/lib/site.ts, the same constants that the pricing page uses.
    const siteSource = await readFile('src/lib/site.ts', 'utf8');
    const price = (name: string) => siteSource.match(new RegExp(`export const ${name} = ([0-9]+);`))![1];
    const info = await page.locator('main').innerText();
    expect(info).toContain(`$${price('BASE_PRICE')} a month plus $${price('ENVIRONMENT_PRICE')} a month`);

    const blocks = (await page.locator('script[type="application/ld+json"]').allTextContents()).map((block) => JSON.parse(block));
    expect(blocks.map((data) => data['@type'])).toEqual(expect.arrayContaining(['AboutPage', 'BreadcrumbList']));
  });
});
