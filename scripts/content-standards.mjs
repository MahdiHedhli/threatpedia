/**
 * content-standards.mjs — the one rule set for article content.
 *
 * Used by both scripts/validate-content-corpus.mjs (CI) and
 * scripts/pipeline-run-task.mjs --validate (the author's own check), so a rule
 * can't hold in one place and be skipped in the other.
 */

import { existsSync, readFileSync, readdirSync } from 'fs';
import { join, relative, resolve } from 'path';
import yaml from 'js-yaml';

import { SCHEMA_MIN_SOURCES, SCHEMA_OPTIONAL_H2_BY_TYPE, SCHEMA_REQUIRED_H2_BY_TYPE } from './pipeline-schema.mjs';
import { getTextSafetyIssues } from './text-safety.mjs';

export const COLLECTION_BY_TYPE = Object.freeze({
  incident: 'incidents',
  campaign: 'campaigns',
  'threat-actor': 'threat-actors',
  'zero-day': 'zero-days',
});

/** Frontmatter ID field per type. aptId is optional (ADR 0007) but must be unique when set. */
export const ID_FIELD_BY_TYPE = Object.freeze({
  incident: 'eventId',
  campaign: 'campaignId',
  'threat-actor': 'aptId',
  'zero-day': 'exploitId',
});

// ── Sources ────────────────────────────────────────────────────────────────
const SOURCE_AUTHORITY_TYPES = new Set(['government', 'vendor', 'research', 'community']);

/** A task may ask for more than the standard, never for less. */
export function getMinSources(taskMinimum) {
  return Number.isInteger(taskMinimum) ? Math.max(SCHEMA_MIN_SOURCES, taskMinimum) : SCHEMA_MIN_SOURCES;
}

export function getSourceCountIssues(sources, taskMinimum) {
  const count = Array.isArray(sources) ? sources.length : 0;
  const minimum = getMinSources(taskMinimum);
  return count >= minimum
    ? []
    : [`Only ${count} structured source(s) in frontmatter (need ${minimum}+). Sources must be YAML objects with url, publisher, publisherType, reliability — not just prose in the body.`];
}

export function formatSourceAuthorityRule(type) {
  if (type === 'campaign') {
    return 'campaigns require at least 1 government source';
  }
  return 'non-campaign articles require at least 2 non-media sources unless 1 government source is present';
}

export function getSourceAuthorityIssues(type, sources) {
  if (!Array.isArray(sources) || sources.length === 0) return [];

  const governmentCount = sources.filter(
    (source) => String(source?.publisherType || '').trim() === 'government'
  ).length;
  const nonMediaCount = sources.filter((source) =>
    SOURCE_AUTHORITY_TYPES.has(String(source?.publisherType || '').trim())
  ).length;

  if (type === 'campaign') {
    return governmentCount > 0
      ? []
      : ['Campaign source policy: at least 1 source must have publisherType: "government".'];
  }

  if (governmentCount === 0 && nonMediaCount < 2) {
    return ['Source authority policy: non-campaign articles need at least 2 non-media sources unless 1 government source is present.'];
  }

  return [];
}

// ── MITRE mappings ─────────────────────────────────────────────────────────
export function getMinMitreMappings(type, taskMinimum) {
  const standard = type === 'threat-actor' ? 3 : 1;
  return Number.isInteger(taskMinimum) ? Math.max(standard, taskMinimum) : standard;
}

export function getMitreCountIssues(type, mappings, taskMinimum) {
  const count = Array.isArray(mappings) ? mappings.length : 0;
  const minimum = getMinMitreMappings(type, taskMinimum);
  return count >= minimum
    ? []
    : [`Only ${count} MITRE mapping(s) in frontmatter (need ${minimum}+). Add mitreMappings array with techniqueId, techniqueName fields.`];
}

// ── Editorial commentary words (EDIT-RULE-030) ─────────────────────────────
export const EDITORIAL_WORDS = Object.freeze([
  'notably', 'significantly', 'interestingly', 'importantly',
  'remarkably', 'unfortunately', 'surprisingly', 'crucially',
  'strikingly', 'alarmingly', 'disturbingly', 'fascinatingly',
  'sophisticated', 'unprecedented', 'exceptionally',
]);
const EDITORIAL_RE = new RegExp(`\\b(${EDITORIAL_WORDS.join('|')})\\b`, 'gi');

/** A short direct quote is the source's wording, not commentary. */
const SHORT_QUOTE_RE = /"[^"\n]{1,120}"|“[^”\n]{1,120}”/g;

export function getEditorialWordIssues(body, lineOffset = 0) {
  const issues = [];
  body.split('\n').forEach((line, index) => {
    if (line.startsWith('#') || line.startsWith('```')) return;
    if (/^\s*-\s*\[.*\]\(https?:\/\//.test(line)) return;
    for (const word of line.replace(SHORT_QUOTE_RE, ' ').match(EDITORIAL_RE) || []) {
      issues.push(`line ${index + 1 + lineOffset}: "${word}"`);
    }
  });
  return issues;
}

// ── Address ────────────────────────────────────────────────────────────────
const ARTICLE_PATH_RE = /^site\/src\/content\/(?:incidents|campaigns|threat-actors|zero-days)\/[a-z0-9]+(?:-+[a-z0-9]+)*\.mdx?$/;

/** The file name is the page address, so it must be plain and nothing may override it. */
export function getAddressIssues(file, frontmatter) {
  const issues = [];
  if (!ARTICLE_PATH_RE.test(file)) {
    issues.push('must sit directly in its collection folder, named with lowercase letters, digits and hyphens');
  }
  if (frontmatter && Object.hasOwn(frontmatter, 'slug')) issues.push('remove "slug": the file name sets the page address');
  return issues;
}

// ── Zero-day flag ──────────────────────────────────────────────────────────
export function getZeroDayFlagIssues(type, frontmatter) {
  if (type !== 'zero-day' || typeof frontmatter?.isZeroDay === 'boolean') return [];
  return ['isZeroDay must be set to true or false. Use true only when a cited source says the flaw was exploited before a fix or disclosure.'];
}

// ── H2 headings ────────────────────────────────────────────────────────────
/** Older zero-day tasks ask for 7 sections, from when Indicators of Compromise was required. */
export function getMinH2Sections(type, taskMinimum) {
  const required = (SCHEMA_REQUIRED_H2_BY_TYPE[type] || []).length;
  return Number.isInteger(taskMinimum) ? Math.min(required, taskMinimum) : required;
}

export function getH2HeadingIssues(type, actualH2) {
  const required = SCHEMA_REQUIRED_H2_BY_TYPE[type] || [];
  const optional = SCHEMA_OPTIONAL_H2_BY_TYPE[type] || {};
  return {
    missing: required.filter((heading) => !actualH2.includes(heading)),
    unexpected: actualH2.filter((heading) => !required.includes(heading) && !Object.hasOwn(optional, heading)),
    duplicate: [...new Set(actualH2.filter((heading, index) => actualH2.indexOf(heading) !== index))],
    misplaced: Object.entries(optional)
      .filter(([heading, next]) => actualH2.includes(heading) && actualH2[actualH2.indexOf(heading) + 1] !== next)
      .map(([heading, next]) => `${heading} (goes right before ${next})`),
  };
}

// ── The shared rule list ───────────────────────────────────────────────────
/**
 * Runs every rule that CI and the author's check share.
 * Returns [{ rule, name, issues: string[], known: boolean }]; no issues is a pass.
 * `rule` is the stable ID used in scripts/content-baseline.json. `known` marks a
 * failure listed there: report it as a warning, so that an old problem doesn't
 * block an unrelated edit.
 */
export function getContentStandardResults({
  type, file, frontmatter, body, content, idIndex, baseline = new Map(), acceptance = {},
}) {
  const lineOffset = content.slice(0, content.length - body.length).split('\n').length - 1;
  const { id, holders } = getDuplicateIdHolders(idIndex, type, file, frontmatter);
  const listed = (rule, path) => baseline.get(rule)?.has(path) === true;
  const results = [
    {
      rule: 'address',
      name: 'File name sets the page address',
      issues: getAddressIssues(file, frontmatter),
    },
    {
      rule: 'min-sources',
      name: `Sources >= ${getMinSources(acceptance.min_sources)}`,
      issues: getSourceCountIssues(frontmatter.sources, acceptance.min_sources),
    },
    {
      rule: 'source-authority',
      name: 'Source authority',
      issues: getSourceAuthorityIssues(type, frontmatter.sources),
    },
    {
      rule: 'min-mitre-mappings',
      name: `MITRE mappings >= ${getMinMitreMappings(type, acceptance.min_mitre_mappings)}`,
      issues: getMitreCountIssues(type, frontmatter.mitreMappings, acceptance.min_mitre_mappings),
    },
    {
      rule: 'editorial-words',
      name: 'EDIT-RULE-030: no editorial commentary words',
      issues: getEditorialWordIssues(body, lineOffset),
    },
    ...(type === 'zero-day' ? [{
      rule: 'zero-day-flag',
      name: 'isZeroDay set explicitly',
      issues: getZeroDayFlagIssues(type, frontmatter),
    }] : []),
    ...getTextSafetyIssues({ file, frontmatter, body, content, lineOffset }),
    {
      rule: 'unique-id',
      name: 'ID used by one article only',
      issues: holders.length > 0 ? [`${id} is also used by ${holders.join(', ')}`] : [],
    },
  ];
  return results.map((result) => ({
    ...result,
    // A listed duplicate is only known while every article that shares the ID is listed.
    known: result.issues.length > 0
      && [file, ...(result.rule === 'unique-id' ? holders : [])].every((path) => listed(result.rule, path)),
  }));
}

// ── Baseline ───────────────────────────────────────────────────────────────
/** { rule: [article path, ...] }: articles that already broke a rule when CI began to enforce it. */
export function readBaseline(filePath) {
  if (!existsSync(filePath)) return new Map();
  return new Map(Object.entries(JSON.parse(readFileSync(filePath, 'utf8'))).map(([rule, files]) => [rule, new Set(files)]));
}

// ── Unique IDs ─────────────────────────────────────────────────────────────
/** Every article path under root, relative to it, across the four collections. */
export function listArticles(root) {
  return Object.values(COLLECTION_BY_TYPE).flatMap((collection) => {
    const dir = resolve(root, 'site/src/content', collection);
    if (!existsSync(dir)) return [];
    return readdirSync(dir, { recursive: true, withFileTypes: true })
      .filter((entry) => entry.isFile() && /\.mdx?$/i.test(entry.name))
      .map((entry) => relative(root, join(entry.parentPath, entry.name)).split('\\').join('/'))
      .sort();
  });
}

/** Map of ID -> [files] over the whole corpus. Unparseable files are skipped; they fail on their own. */
export function buildIdIndex(root) {
  const index = new Map();
  for (const file of listArticles(root)) {
    const match = readFileSync(resolve(root, file), 'utf8').match(/^---\n([\s\S]*?)\n---\n?/);
    if (!match) continue;
    let data;
    try { data = yaml.load(match[1]) || {}; } catch { continue; }
    for (const field of Object.values(ID_FIELD_BY_TYPE)) {
      const id = typeof data[field] === 'string' ? data[field].trim() : '';
      if (id) index.set(id, [...(index.get(id) || []), file]);
    }
  }
  return index;
}

/** Other files that use this article's ID. */
function getDuplicateIdHolders(idIndex, type, file, frontmatter) {
  const id = String(frontmatter?.[ID_FIELD_BY_TYPE[type]] ?? '').trim();
  return id ? { id, holders: (idIndex.get(id) || []).filter((holder) => holder !== file) } : { id, holders: [] };
}
