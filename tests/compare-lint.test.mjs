// Unit tests for scripts/compare-lint.mjs. Run: npm run test:compare
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { FAIL_DAYS, WARN_DAYS, lintAll, lintComparePage, lintCompetitor } from '../scripts/compare-lint.mjs';

const NOW = new Date('2026-12-02T12:00:00Z');
const daysAgo = (days) => new Date(NOW.getTime() - days * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);

const competitorData = {
  slug: 'example-platform',
  name: 'Example Platform',
  url: 'https://example.com',
  tier: 'A',
  draft: false,
  lastChecked: daysAgo(10),
  checkedBy: 'Reviewer',
  summary: 'A fictional platform.',
  facts: {
    clouds: { value: 'AWS', source: 'https://example.com/docs' },
    priceFrom: { value: '$100 a month for each deployment', unitPrice: 100, unit: 'deployment', source: 'https://example.com/pricing' },
  },
};
const competitor = (data) => ({ file: `src/content/competitors/${data.slug}.yaml`, data });

const pageData = {
  slug: 'deployz-vs-example-platform',
  format: 'vs',
  draft: false,
  title: 'Deployz vs Example Platform: one container on AWS vs Kubernetes',
  seoTitle: 'Deployz vs Example Platform',
  description: 'Deployz is for one container on AWS. Example Platform is for Helm apps on many clouds. See which one fits your team.',
  shortAnswer: 'Choose Deployz for one container on AWS. Choose Example Platform for Helm apps on many clouds.',
  competitors: ['example-platform'],
  sections: [{ heading: 'Do I need Kubernetes?', paragraphs: ['Text.'], chooseDeployz: 'one container.', chooseOther: 'Helm.' }],
  whenOtherBetter: ['Your customers use Azure.'],
  faq: [
    { question: 'A?', answer: 'A.' },
    { question: 'B?', answer: 'B.' },
    { question: 'C?', answer: 'C.' },
  ],
};
const page = (data) => ({ file: `src/content/compare/${data.slug}.yaml`, data });
const competitorsMap = (...entries) => new Map(entries.map((entry) => [entry.slug, entry]));

test('a complete published competitor has no errors or warnings', () => {
  const result = lintCompetitor(competitor(competitorData), NOW);
  assert.deepEqual(result.errors, []);
  assert.deepEqual(result.warnings, []);
  assert.equal(result.status, 'published');
});

test('a published competitor fails on a fact without a source', () => {
  const data = { ...competitorData, facts: { ...competitorData.facts, runtime: { value: 'Helm' } } };
  const result = lintCompetitor(competitor(data), NOW);
  assert.ok(result.errors.some((error) => error.includes('"runtime" has no source')));
});

test('a published competitor fails on a source that is not an https URL', () => {
  const data = { ...competitorData, facts: { runtime: { value: 'Helm', source: 'http://example.com' } } };
  assert.ok(lintCompetitor(competitor(data), NOW).errors.some((error) => error.includes('https')));
});

test('a published competitor fails without checkedBy', () => {
  const result = lintCompetitor(competitor({ ...competitorData, checkedBy: undefined }), NOW);
  assert.ok(result.errors.some((error) => error.includes('checkedBy')));
});

test('lastChecked warns after 90 days and fails after 120 days', () => {
  const at = (days) => lintCompetitor(competitor({ ...competitorData, lastChecked: daysAgo(days) }), NOW);
  assert.deepEqual(at(WARN_DAYS).warnings, []);
  assert.deepEqual(at(WARN_DAYS).errors, []);
  assert.ok(at(WARN_DAYS + 1).warnings.some((warning) => warning.includes('days old')));
  assert.deepEqual(at(WARN_DAYS + 1).errors, []);
  assert.deepEqual(at(FAIL_DAYS).errors, []);
  assert.ok(at(FAIL_DAYS + 1).errors.some((error) => error.includes(`limit is ${FAIL_DAYS} days`)));
});

test('a YAML date object counts the same as a date string', () => {
  const result = lintCompetitor(competitor({ ...competitorData, lastChecked: new Date(daysAgo(FAIL_DAYS + 5)) }), NOW);
  assert.ok(result.errors.some((error) => error.includes('days old')));
});

test('lastChecked in the future or missing fails', () => {
  assert.ok(lintCompetitor(competitor({ ...competitorData, lastChecked: '2027-01-01' }), NOW).errors.some((error) => error.includes('future')));
  assert.ok(lintCompetitor(competitor({ ...competitorData, lastChecked: undefined }), NOW).errors.some((error) => error.includes('lastChecked')));
});

test('a draft competitor gets warnings, not errors', () => {
  const data = { ...competitorData, draft: true, checkedBy: undefined, lastChecked: daysAgo(400), facts: { runtime: { value: 'Helm' } } };
  const result = lintCompetitor(competitor(data), NOW);
  assert.deepEqual(result.errors, []);
  assert.ok(result.warnings.length >= 3);
  assert.equal(result.status, 'draft');
});

test('a competitor with a missing draft field counts as a draft (the schema default)', () => {
  const { draft, ...data } = competitorData;
  assert.equal(lintCompetitor(competitor({ ...data, checkedBy: undefined }), NOW).status, 'draft');
});

test('a complete published page has no errors', () => {
  const result = lintComparePage(page(pageData), competitorsMap(competitorData), NOW);
  assert.deepEqual(result.errors, []);
  assert.deepEqual(result.warnings, []);
});

test('a published page fails when it names a draft or unknown competitor', () => {
  const draft = lintComparePage(page(pageData), competitorsMap({ ...competitorData, draft: true }), NOW);
  assert.ok(draft.errors.some((error) => error.includes('is a draft')));
  const unknown = lintComparePage(page(pageData), competitorsMap(), NOW);
  assert.ok(unknown.errors.some((error) => error.includes('has no file')));
});

test('a published hub only warns about a draft competitor', () => {
  const hub = { ...pageData, slug: 'hub', format: 'hub', whenOtherBetter: [] };
  const result = lintComparePage(page(hub), competitorsMap({ ...competitorData, draft: true }), NOW);
  assert.deepEqual(result.errors, []);
  assert.ok(result.warnings.some((warning) => warning.includes('does not show it')));
});

test('a published page fails on a long title or description', () => {
  const result = lintComparePage(page({ ...pageData, seoTitle: 'x'.repeat(61), description: 'y'.repeat(151) }), competitorsMap(competitorData), NOW);
  assert.equal(result.errors.length, 2);
});

test('a published page fails on a banned Deployz claim and without a fair "better choice" list', () => {
  const data = { ...pageData, whenOtherBetter: [], whenDeployzBetter: ['Deployz works with any app.'] };
  const result = lintComparePage(page(data), competitorsMap(competitorData), NOW);
  assert.ok(result.errors.some((error) => error.includes('works with any app')));
  assert.ok(result.errors.some((error) => error.includes('whenOtherBetter')));
});

test('a build vs buy page needs its own review date and reviewer', () => {
  const data = { ...pageData, slug: 'build-vs-buy-byoc', format: 'build-vs-buy', competitors: [] };
  assert.ok(lintComparePage(page(data), competitorsMap(), NOW).errors.some((error) => error.includes('lastReviewed')));
  const reviewed = lintComparePage(page({ ...data, reviewedBy: 'Reviewer', lastReviewed: daysAgo(5) }), competitorsMap(), NOW);
  assert.deepEqual(reviewed.errors, []);
  const old = lintComparePage(page({ ...data, reviewedBy: 'Reviewer', lastReviewed: daysAgo(FAIL_DAYS + 1) }), competitorsMap(), NOW);
  assert.ok(old.errors.some((error) => error.includes('days old')));
});

test('the file name must match the slug', () => {
  const result = lintCompetitor({ file: 'src/content/competitors/other.yaml', data: competitorData }, NOW);
  assert.ok(result.errors.some((error) => error.includes('file name')));
});

test('lintAll rejects a second hub and duplicate slugs', () => {
  const hub = (slug) => page({ ...pageData, slug, format: 'hub', competitors: [] });
  const results = lintAll([competitor(competitorData), competitor(competitorData)], [hub('hub'), hub('hub-2')], NOW);
  assert.ok(results.some((result) => result.errors.some((error) => error.includes('Duplicate competitor slug'))));
  assert.ok(results.some((result) => result.errors.some((error) => error.includes('more than one hub'))));
});
