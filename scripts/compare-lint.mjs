#!/usr/bin/env node
// Compare pages quality gate (docs/COMPETITOR_PAGES_PLAN.md, sections 6, 7 and 8.1, task 2). It checks
// the rules that the content schema in src/content.config.ts cannot express, or must not enforce in
// `astro build`: an old `lastChecked` date must not block an urgent site fix, so the date check is here.
//
// Usage:
//   npm run compare:lint                  all competitors and compare pages
//   npm run compare:lint -- --json        machine-readable result
//   npm run compare:lint -- --now 2027-04-01   check the dates as on another day
//
// Exit code 1 when a file has an error. Warnings do not fail the run.
// Errors apply to published files (`draft: false`). A draft gets the same findings as warnings, so that
// a writer sees them before publication.

import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse as parseYaml } from 'yaml';

import { BANNED_CLAIMS, STYLE_WORDS } from './blog-lint.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const COMPETITORS_DIR = join(ROOT, 'src/content/competitors');
const COMPARE_DIR = join(ROOT, 'src/content/compare');

/** Days after `lastChecked`: warn at 90 (the review is due), fail after 120 (plan, section 8.1, task 2). */
export const WARN_DAYS = 90;
export const FAIL_DAYS = 120;
export const LIMITS = { title: 60, description: 150, faqMin: 3, faqMax: 5 };
const DAY = 24 * 60 * 60 * 1000;

/** Parses a YAML date (a Date from the parser, or a string) into a Date, or undefined. */
function toDate(value) {
  if (value instanceof Date) return value;
  if (typeof value !== 'string' && typeof value !== 'number') return undefined;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date;
}

function isHttpsUrl(value) {
  try {
    return new URL(value).protocol === 'https:';
  } catch {
    return false;
  }
}

/** Age in whole days of a date on `now`. */
export function ageInDays(date, now = new Date()) {
  return Math.floor((now.getTime() - date.getTime()) / DAY);
}

/**
 * Checks one competitor file. Returns { errors, warnings }. A published competitor fails on a fact
 * without an https source, a missing or future `lastChecked`, a `lastChecked` older than FAIL_DAYS, or a
 * missing `checkedBy`. It gets a warning when `lastChecked` is older than WARN_DAYS.
 */
export function lintCompetitor({ file, data }, now = new Date()) {
  const errors = [];
  const warnings = [];
  const published = data.draft === false;
  const problem = (message) => (published ? errors : warnings).push(message);

  if (data.slug && file && basename(file, '.yaml') !== data.slug) problem(`The file name must be "${data.slug}.yaml".`);
  if (!data.name) problem('`name` is missing.');
  if (!isHttpsUrl(data.url)) problem('`url` must be an https URL.');

  const facts = data.facts ?? {};
  for (const [key, fact] of Object.entries(facts)) {
    if (!fact || typeof fact !== 'object') {
      problem(`Fact "${key}" must be an object with a value and a source.`);
      continue;
    }
    if (!fact.source) problem(`Fact "${key}" has no source. A fact without a source does not show on the page.`);
    else if (!isHttpsUrl(fact.source)) problem(`Fact "${key}" source must be an https URL: ${fact.source}`);
    if ((fact.unit === 'deployment' || fact.unit === 'environment') && typeof fact.unitPrice !== 'number') {
      warnings.push(`Fact "${key}" has unit "${fact.unit}" but no unitPrice, so the page cannot show a total.`);
    }
  }
  if (published && Object.keys(facts).length === 0) errors.push('A published competitor needs at least one fact.');

  if (!data.checkedBy || String(data.checkedBy).trim() === '') problem('`checkedBy` is missing: the name of the person who checked the facts.');

  const checked = toDate(data.lastChecked);
  if (!checked) {
    problem('`lastChecked` is missing or is not a date (YYYY-MM-DD).');
  } else {
    const age = ageInDays(checked, now);
    if (age < 0) problem(`\`lastChecked\` (${data.lastChecked}) is in the future.`);
    else if (age > FAIL_DAYS) problem(`\`lastChecked\` is ${age} days old. Check the facts again: the limit is ${FAIL_DAYS} days.`);
    else if (age > WARN_DAYS) warnings.push(`\`lastChecked\` is ${age} days old. The ${WARN_DAYS}-day review is due; the page fails after ${FAIL_DAYS} days.`);
  }

  return { errors, warnings, status: published ? 'published' : 'draft' };
}

/** All page copy as one lowercase string, for the Deployz claim rules. */
export function pageProse(data) {
  return [
    data.title,
    data.seoTitle,
    data.description,
    data.shortAnswer,
    ...(data.criteria ?? []).flatMap((item) => [item?.name, item?.text]),
    ...(data.sections ?? []).flatMap((section) => [section?.heading, ...(section?.paragraphs ?? []), section?.chooseDeployz, section?.chooseOther]),
    ...(data.whenOtherBetter ?? []),
    ...(data.whenDeployzBetter ?? []),
    ...(data.moving ?? []),
    ...(data.faq ?? []).flatMap((item) => [item?.question, item?.answer]),
    data.ctaTitle,
    data.ctaText,
  ]
    .filter((text) => typeof text === 'string')
    .join('\n')
    .toLowerCase();
}

/**
 * Checks one compare page file against the competitors. A published page fails when it names an
 * unknown or draft competitor (a hub only gets a warning: it hides drafts), when its title or
 * description is too long, or when its copy makes a banned Deployz claim.
 */
export function lintComparePage({ file, data }, competitors, now = new Date()) {
  const errors = [];
  const warnings = [];
  const published = data.draft === false;
  const problem = (message) => (published ? errors : warnings).push(message);
  const isHub = data.format === 'hub';

  if (data.slug && file && basename(file, '.yaml') !== data.slug) problem(`The file name must be "${data.slug}.yaml".`);

  const title = data.seoTitle ?? data.title ?? '';
  if (title.length > LIMITS.title) problem(`The <title> has ${title.length} characters. The limit is ${LIMITS.title}. Add a shorter \`seoTitle\`.`);
  const description = data.description ?? '';
  if (description.length > LIMITS.description) problem(`The description has ${description.length} characters. The limit is ${LIMITS.description}.`);

  for (const slug of data.competitors ?? []) {
    const competitor = competitors.get(slug);
    if (!competitor) errors.push(`Competitor "${slug}" has no file in src/content/competitors/.`);
    else if (competitor.draft !== false) {
      if (isHub) warnings.push(`Competitor "${slug}" is a draft. The hub does not show it until it is published.`);
      else problem(`Competitor "${slug}" is a draft. Publish the competitor facts before this page.`);
    }
  }

  const faqCount = (data.faq ?? []).length;
  if (faqCount > 0 && (faqCount < LIMITS.faqMin || faqCount > LIMITS.faqMax)) {
    warnings.push(`The page has ${faqCount} FAQ items. The plan asks for ${LIMITS.faqMin} to ${LIMITS.faqMax}.`);
  }

  if (data.format === 'vs' && (data.sections ?? []).some((section) => !section?.chooseDeployz || !section?.chooseOther)) {
    warnings.push('Each difference section of a "vs" page ends with "Choose Deployz if" and "Choose X if".');
  }
  if ((data.format === 'vs' || data.format === 'alternatives' || data.format === 'build-vs-buy') && (data.whenOtherBetter ?? []).length === 0) {
    problem('The page must say when the other option is the better choice (`whenOtherBetter`). Claim rule 4: be fair.');
  }

  // A page without competitors (build vs buy) has no competitor date, so it needs its own review date.
  if ((data.competitors ?? []).length === 0) {
    const reviewed = toDate(data.lastReviewed);
    if (!reviewed || !data.reviewedBy) problem('A page without competitors needs `lastReviewed` and `reviewedBy`.');
    else {
      const age = ageInDays(reviewed, now);
      if (age < 0) problem(`\`lastReviewed\` (${data.lastReviewed}) is in the future.`);
      else if (age > FAIL_DAYS) problem(`\`lastReviewed\` is ${age} days old. Check the page again: the limit is ${FAIL_DAYS} days.`);
      else if (age > WARN_DAYS) warnings.push(`\`lastReviewed\` is ${age} days old. The ${WARN_DAYS}-day review is due.`);
    }
  }

  // The Deployz claim rules of the blog (docs/DEPLOYZ_BLOG_MASTER_GUIDELINES.md) apply to the page copy.
  const prose = pageProse(data);
  for (const { pattern, reason } of BANNED_CLAIMS) {
    const match = prose.match(pattern);
    if (match) problem(`Banned claim "${match[0]}": ${reason}`);
  }
  for (const pattern of STYLE_WORDS) {
    const match = prose.match(pattern);
    if (match) warnings.push(`Style word "${match[0]}". Use a plain, specific word.`);
  }

  return { errors, warnings, status: published ? 'published' : 'draft' };
}

/** Rules across files: unique slugs and at most one hub. */
export function lintAll(competitorFiles, pageFiles, now = new Date()) {
  const results = [];
  const competitors = new Map();
  for (const entry of competitorFiles) {
    if (competitors.has(entry.data.slug)) results.push({ file: entry.file, errors: [`Duplicate competitor slug "${entry.data.slug}".`], warnings: [], status: 'error' });
    competitors.set(entry.data.slug, entry.data);
    results.push({ file: entry.file, ...lintCompetitor(entry, now) });
  }
  const hubs = pageFiles.filter((entry) => entry.data.format === 'hub');
  const slugs = new Set();
  for (const entry of pageFiles) {
    const result = { file: entry.file, ...lintComparePage(entry, competitors, now) };
    if (slugs.has(entry.data.slug)) result.errors.push(`Duplicate page slug "${entry.data.slug}".`);
    slugs.add(entry.data.slug);
    if (entry.data.format === 'hub' && hubs.length > 1) result.errors.push('There is more than one hub file. Keep one.');
    results.push(result);
  }
  return results;
}

function readYamlFiles(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((name) => name.endsWith('.yaml'))
    .map((name) => ({ file: `${dir.slice(ROOT.length + 1).replace(/\\/g, '/')}/${name}`, data: parseYaml(readFileSync(join(dir, name), 'utf8')) ?? {} }));
}

function main(argv) {
  const json = argv.includes('--json');
  const nowIndex = argv.indexOf('--now');
  const now = nowIndex >= 0 ? new Date(argv[nowIndex + 1]) : new Date();
  if (Number.isNaN(now.getTime())) {
    console.error('--now needs a date, for example --now 2027-04-01');
    process.exit(2);
  }

  const results = lintAll(readYamlFiles(COMPETITORS_DIR), readYamlFiles(COMPARE_DIR), now);
  const errorCount = results.reduce((sum, result) => sum + result.errors.length, 0);
  const warningCount = results.reduce((sum, result) => sum + result.warnings.length, 0);

  if (json) {
    console.log(JSON.stringify({ errorCount, warningCount, results }, null, 2));
  } else {
    for (const result of results) {
      const mark = result.errors.length ? 'FAIL' : result.warnings.length ? 'WARN' : 'OK  ';
      console.log(`${mark} ${result.file} (${result.status})`);
      for (const error of result.errors) console.log(`  error: ${error}`);
      for (const warning of result.warnings) console.log(`  warning: ${warning}`);
    }
    console.log(`\n${results.length} files, ${errorCount} errors, ${warningCount} warnings.`);
  }
  process.exit(errorCount ? 1 : 0);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main(process.argv.slice(2));
