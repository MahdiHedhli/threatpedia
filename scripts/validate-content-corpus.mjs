#!/usr/bin/env node

import { existsSync, lstatSync, readFileSync, writeFileSync } from 'fs';
import { dirname, resolve } from 'path';
import { fileURLToPath } from 'url';
import yaml from 'js-yaml';

import {
  SCHEMA_CANONICAL_PUBLISHER_ALIASES,
  SCHEMA_GENERATION_METADATA_FIELDS,
  SCHEMA_GENERATION_METADATA_OPTIONAL_FIELDS,
  SCHEMA_GENERATION_METADATA_REQUIRED_FIELDS,
  SCHEMA_GENERATED_BY_VALUES,
  SCHEMA_MITRE_TACTICS,
  SCHEMA_REVIEW_STATUSES,
} from './pipeline-schema.mjs';
import {
  COLLECTION_BY_TYPE,
  buildIdIndex,
  getContentStandardResults,
  getH2HeadingIssues,
  listArticles,
  readBaseline,
} from './content-standards.mjs';
import {
  getAtlasMappingValidationIssues,
  getFrameworkMappingValidationIssues,
  getMitreMappingValidationIssues,
} from './framework-mapping-validation.mjs';
import {
  getPublicProseGuardrailIssues,
  maskTextPreservingNewlines,
} from './public-prose-guardrails.mjs';
import {
  COMMENT_LIMIT,
  SUMMARY_LIMIT,
  codePath,
  escapeMarkdown,
  getReadYourself,
  renderReadYourself,
  truncateReport,
} from './validation-report.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');

const SOURCE_BODY_LINE_RE = /^\s*-\s+\[(.+?):\s+(.+)\]\((https?:\/\/[^\s)]+)\)\s+([—–-])\s+(.+?),\s+(\d{4}-\d{2}-\d{2})\s*$/;
const ZERO_DAY_SEVERITY_METRICS = [
  'Exploitability',
  'Impact',
  'Weaponization Risk',
  'Patch Urgency',
  'Detection Coverage',
];
const ZERO_DAY_US_SPELLING_MAP = new Map([
  ['authorised', 'authorized'],
  ['unauthorised', 'unauthorized'],
  ['behaviour', 'behavior'],
  ['behaviours', 'behaviors'],
  ['catalogue', 'catalog'],
  ['colour', 'color'],
  ['colours', 'colors'],
  ['defence', 'defense'],
  ['defences', 'defenses'],
  ['organisation', 'organization'],
  ['organisations', 'organizations'],
  ['sanitisation', 'sanitization'],
  ['weaponisation', 'weaponization'],
  ['weaponised', 'weaponized'],
]);
const FULL_TABLE_LIMIT = 20;

function usage() {
  console.log(`Usage:
  node scripts/validate-content-corpus.mjs --files-file <path> [--new-files-file <path>] [options]
  node scripts/validate-content-corpus.mjs --all [options]

Options:
  --files-file      File listing changed article paths, separated by newlines or NULs (git diff -z)
  --new-files-file  Optional file, same format, listing newly added article paths
  --all             Check every article, and fail on baseline entries that no longer apply
  --root            Repository tree to check (default: the one this script is in)
  --baseline        Known failures (default: content-baseline.json next to this script)
  --baseline-base   Earlier copy of the baseline; fail if an entry was added since then
  --json-out        Optional path to write machine-readable results
  --markdown-out    Optional path to write the report, sized for a job summary
`);
}

function parseArgs(argv) {
  const args = {
    filesFile: null,
    newFilesFile: null,
    jsonOut: null,
    markdownOut: null,
    root: ROOT,
    baseline: resolve(__dirname, 'content-baseline.json'),
    baselineBase: null,
    all: false,
  };
  const valueFlags = {
    '--files-file': 'filesFile',
    '--new-files-file': 'newFilesFile',
    '--json-out': 'jsonOut',
    '--markdown-out': 'markdownOut',
    '--root': 'root',
    '--baseline': 'baseline',
    '--baseline-base': 'baselineBase',
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (Object.hasOwn(valueFlags, arg)) {
      args[valueFlags[arg]] = argv[++i] || null;
    } else if (arg === '--all') {
      args.all = true;
    } else if (arg === '--help' || arg === '-h') {
      usage();
      process.exit(0);
    } else {
      console.error(`Unknown argument: ${arg}`);
      usage();
      process.exit(1);
    }
  }

  if (Boolean(args.filesFile) === args.all || !args.root || !args.baseline) {
    console.error('ERROR: pass either --files-file <path> or --all');
    usage();
    process.exit(1);
  }

  return args;
}

function readListFile(filePath) {
  if (!filePath) return [];
  const text = readFileSync(filePath, 'utf8');
  if (text.includes('\0')) return text.split('\0').filter(Boolean);
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
}

function normalizePublisherAlias(value) {
  if (typeof value !== 'string') return value;
  const trimmed = value.trim();
  return SCHEMA_CANONICAL_PUBLISHER_ALIASES[trimmed.toLowerCase()] || trimmed;
}

function normalizeSourceDateValue(value) {
  if (value instanceof Date) {
    return value.toISOString().split('T')[0];
  }
  return typeof value === 'string' ? value.trim() : String(value || '');
}

function parseFrontmatter(content) {
  const match = content.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!match) return { error: 'No YAML frontmatter found', data: null, body: content };
  try {
    return {
      error: null,
      data: yaml.load(match[1]) || {},
      body: content.slice(match[0].length),
    };
  } catch (error) {
    return {
      error: `YAML parse error: ${error.message}`,
      data: null,
      body: content.slice(match[0].length),
    };
  }
}

function getGenerationMetadataIssues(value) {
  if (value === undefined || value === null) return [];
  const issues = [];

  if (typeof value !== 'object' || Array.isArray(value)) {
    return ['generation must be an object when present'];
  }

  const allowedFields = new Set(SCHEMA_GENERATION_METADATA_FIELDS);
  for (const field of Object.keys(value)) {
    if (!allowedFields.has(field)) {
      issues.push(`generation.${field} is not allowed`);
    }
  }

  for (const field of SCHEMA_GENERATION_METADATA_REQUIRED_FIELDS) {
    if (typeof value[field] !== 'string' || value[field].trim() === '') {
      issues.push(`generation.${field} is required when generation is present`);
    }
  }

  for (const field of SCHEMA_GENERATION_METADATA_OPTIONAL_FIELDS) {
    if (value[field] !== undefined && (typeof value[field] !== 'string' || value[field].trim() === '')) {
      issues.push(`generation.${field} must be a non-empty string when present`);
    }
  }

  if (typeof value.agent === 'string' && !SCHEMA_GENERATED_BY_VALUES.includes(value.agent.trim())) {
    issues.push(`generation.agent "${value.agent}" is not in the allowed generatedBy set`);
  }

  return issues;
}

function getBodyH2Headings(body) {
  const codeBlockRegex = /```[\s\S]*?```/g;
  const bodyWithoutCodeBlocks = body.replace(codeBlockRegex, '');
  return [...bodyWithoutCodeBlocks.matchAll(/^## (.+)$/gm)].map(([, heading]) => heading.trim());
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function stripCodeBlocks(body) {
  const codeBlockRegex = /```[\s\S]*?```/g;
  return body.replace(codeBlockRegex, maskTextPreservingNewlines);
}

function findH2Section(body, heading) {
  const bodyWithoutCodeBlocks = stripCodeBlocks(body);
  const headingRegex = new RegExp(`^## ${escapeRegex(heading)}\\s*$`, 'm');
  const headingMatch = headingRegex.exec(bodyWithoutCodeBlocks);
  if (!headingMatch) return null;

  const start = headingMatch.index;
  const contentStart = start + headingMatch[0].length;
  const afterHeading = body.slice(contentStart);
  const afterHeadingNoCode = bodyWithoutCodeBlocks.slice(contentStart);
  const nextH2 = afterHeadingNoCode.search(/^## /m);
  const end = nextH2 === -1 ? body.length : contentStart + nextH2;

  return {
    start,
    end,
    content: nextH2 === -1 ? afterHeading : afterHeading.slice(0, nextH2),
  };
}

function getSourcesSection(body) {
  return findH2Section(body, 'Sources & References')?.content || null;
}

function getZeroDaySeverityIssues(body) {
  const section = findH2Section(body, 'Severity Assessment');
  if (!section) return ['Missing Severity Assessment section'];

  const issues = [];
  for (const metric of ZERO_DAY_SEVERITY_METRICS) {
    const metricRegex = new RegExp(
      `^-\\s+(?:\\*\\*)?${escapeRegex(metric)}(?:\\*\\*)?:\\s*([0-9]+(?:\\.[0-9]+)?)\\s*\\/\\s*([0-9]+)\\b`,
      'mi',
    );
    const match = metricRegex.exec(section.content);
    if (!match) {
      issues.push(`${metric} missing numeric X/10 score`);
      continue;
    }

    const score = Number(match[1]);
    const denominator = Number(match[2]);
    if (denominator !== 10 || Number.isNaN(score) || score < 0 || score > 10) {
      issues.push(`${metric} uses ${match[1]}/${match[2]}, expected 0-10/10`);
    }
  }

  return issues;
}

function getZeroDayBritishSpellingIssues(body) {
  let authoredBody = body;
  const sourcesSection = findH2Section(body, 'Sources & References');
  if (sourcesSection) {
    authoredBody = `${body.slice(0, sourcesSection.start)}${' '.repeat(sourcesSection.end - sourcesSection.start)}${body.slice(sourcesSection.end)}`;
  }
  authoredBody = stripCodeBlocks(authoredBody);

  const issues = [];
  for (const [british, american] of ZERO_DAY_US_SPELLING_MAP.entries()) {
    const matches = authoredBody.match(new RegExp(`\\b${escapeRegex(british)}\\b`, 'gi')) || [];
    if (matches.length > 0) {
      issues.push(`${british} -> ${american} (${matches.length})`);
    }
  }

  return issues;
}

function parseBodySourceEntries(sourcesBody) {
  const lines = sourcesBody
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.startsWith('- '));

  const valid = [];
  const invalid = [];

  for (const line of lines) {
    const match = line.match(SOURCE_BODY_LINE_RE);
    if (!match) {
      invalid.push(line);
      continue;
    }

    const [, linkPublisher, linkTitle, url, separator, trailingPublisher, publicationDate] = match;
    valid.push({
      raw: line,
      linkPublisher: linkPublisher.trim(),
      linkTitle: linkTitle.trim(),
      url: url.trim(),
      separator,
      trailingPublisher: trailingPublisher.trim(),
      publicationDate,
    });
  }

  return { lines, valid, invalid };
}

function detectType(file) {
  const collection = /^(?:.*\/)?site\/src\/content\/([^/]+)\//.exec(file)?.[1];
  return Object.keys(COLLECTION_BY_TYPE).find((type) => COLLECTION_BY_TYPE[type] === collection) || 'unknown';
}

function validateFile(file, { root, newFiles, baseline, idIndex }) {
  const path = resolve(root, file);
  if (existsSync(path) && !lstatSync(path).isFile()) {
    return {
      file,
      type: detectType(file),
      pass: false,
      checks: [{ name: 'Regular file', pass: false, detail: 'An article must be a plain file, not a link or folder.' }],
    };
  }
  if (!existsSync(path)) {
    return {
      file,
      type: detectType(file),
      pass: false,
      checks: [
        {
          name: 'File exists in checkout',
          pass: false,
          detail: 'Changed file was not present in the checked-out tree. Exclude deleted files before validation.',
        },
      ],
    };
  }

  const content = readFileSync(path, 'utf8');
  const checks = [];
  let pass = true;

  const parsed = parseFrontmatter(content);
  if (parsed.error) {
    checks.push({ name: 'Frontmatter exists', pass: false, detail: parsed.error });
    return { file, type: detectType(file), checks, pass: false };
  }
  checks.push({ name: 'Frontmatter exists', pass: true });

  const fm = parsed.data;
  const body = parsed.body;
  const type = detectType(file);
  const reviewStatus = typeof fm.reviewStatus === 'string' ? fm.reviewStatus : null;
  const isNewArticle = newFiles.has(file);

  if (isNewArticle) {
    checks.push({
      name: 'reviewStatus (new article → draft_ai)',
      pass: reviewStatus === 'draft_ai',
      detail: `${reviewStatus || 'not found'} · new articles must start as draft_ai`,
    });
    if (reviewStatus !== 'draft_ai') pass = false;
  } else {
    const inEnum = SCHEMA_REVIEW_STATUSES.includes(reviewStatus);
    checks.push({
      name: 'reviewStatus (edit → any schema value)',
      pass: inEnum,
      detail: `${reviewStatus || 'not found'} · must be one of ${SCHEMA_REVIEW_STATUSES.join(' | ')}`,
    });
    if (!inEnum) pass = false;
  }

  const requiredFields = {
    incident: ['eventId', 'title', 'date', 'attackType', 'severity', 'sector', 'geography'],
    campaign: ['title', 'startDate', 'attackType', 'severity', 'sector', 'geography'],
    'threat-actor': ['name', 'affiliation', 'motivation', 'status'],
    'zero-day': ['title', 'cve', 'type', 'platform', 'severity', 'status'],
  };

  const fields = requiredFields[type] || [];
  for (const field of fields) {
    const has = fm[field] !== undefined && fm[field] !== null && fm[field] !== '';
    checks.push({ name: `Field: ${field}`, pass: has });
    if (!has) pass = false;
  }

  const generatedBy = typeof fm.generatedBy === 'string' ? fm.generatedBy.trim() : '';
  checks.push({
    name: 'generatedBy canonical value',
    pass: SCHEMA_GENERATED_BY_VALUES.includes(generatedBy),
    detail: generatedBy || 'not found',
  });
  if (!SCHEMA_GENERATED_BY_VALUES.includes(generatedBy)) pass = false;

  const generationIssues = getGenerationMetadataIssues(fm.generation);
  checks.push({
    name: 'generation model provenance',
    pass: generationIssues.length === 0,
    detail: fm.generation === undefined
      ? 'not present (optional)'
      : generationIssues.length
        ? generationIssues.join(' · ')
        : `${fm.generation.provider}/${fm.generation.model}`,
  });
  if (generationIssues.length) pass = false;

  const actualH2 = getBodyH2Headings(body);
  const h2Issues = Object.entries(getH2HeadingIssues(type, actualH2)).filter(([, headings]) => headings.length > 0);
  const h2Pass = h2Issues.length === 0;
  checks.push({
    name: 'Canonical H2 headings',
    pass: h2Pass,
    detail: h2Pass
      ? `${actualH2.length} canonical headings present`
      : h2Issues.map(([problem, headings]) => `${problem}: ${headings.join(', ')}`).join(' · '),
  });
  if (!h2Pass) pass = false;

  const lines = content.split('\n');
  let blankLineIssues = 0;
  let inCodeBlock = false;
  for (let i = 1; i < lines.length; i += 1) {
    if (lines[i].startsWith('```')) inCodeBlock = !inCodeBlock;
    if (inCodeBlock) continue;
    if (lines[i].match(/^#{2,3} /) && lines[i - 1].trim() !== '' && !lines[i - 1].startsWith('---')) {
      blankLineIssues += 1;
    }
  }
  checks.push({
    name: 'EDIT-RULE-030: blank lines around headings',
    pass: blankLineIssues === 0,
    detail: blankLineIssues > 0 ? `${blankLineIssues} issue(s)` : undefined,
  });
  if (blankLineIssues > 0) pass = false;

  const publicProseIssues = getPublicProseGuardrailIssues(body);
  checks.push({
    name: 'Public prose guardrails',
    pass: publicProseIssues.length === 0,
    detail: publicProseIssues.length === 0
      ? 'No internal process, scoring, or content-model language detected'
      : publicProseIssues
        .slice(0, 3)
        .map((issue) => `line ${issue.line}: ${issue.label} (${issue.phrase})`)
        .join(' | '),
  });
  if (publicProseIssues.length > 0) pass = false;

  if (type === 'zero-day') {
    const severityIssues = getZeroDaySeverityIssues(body);
    checks.push({
      name: 'Zero-day Severity Assessment uses X/10 scale',
      pass: severityIssues.length === 0,
      detail: severityIssues.length === 0 ? 'All five severity metrics use 0-10/10' : severityIssues.join(' | '),
    });
    if (severityIssues.length > 0) pass = false;

    const spellingIssues = getZeroDayBritishSpellingIssues(body);
    checks.push({
      name: 'Zero-day authored text uses US spelling',
      pass: spellingIssues.length === 0,
      detail: spellingIssues.length === 0 ? 'No en-GB spellings detected in authored prose' : spellingIssues.join(' | '),
    });
    if (spellingIssues.length > 0) pass = false;
  }

  const mitreMappings = Array.isArray(fm.mitreMappings) ? fm.mitreMappings : [];
  const invalidTactics = mitreMappings
    .map((mapping) => typeof mapping?.tactic === 'string' ? mapping.tactic.trim() : null)
    .filter(Boolean)
    .filter((tactic) => !SCHEMA_MITRE_TACTICS.includes(tactic));
  checks.push({
    name: 'MITRE tactic vocabulary',
    pass: invalidTactics.length === 0,
    detail: invalidTactics.length === 0 ? 'Canonical ATT&CK tactic casing' : invalidTactics.join(', '),
  });
  if (invalidTactics.length > 0) pass = false;

  const mitreMetadataIssues = getMitreMappingValidationIssues(mitreMappings, {
    labelPrefix: 'mapping',
  });
  checks.push({
    name: 'MITRE mapping fields and metadata',
    pass: mitreMetadataIssues.length === 0,
    detail: mitreMetadataIssues.length === 0
      ? 'Required fields and optional metadata are valid'
      : mitreMetadataIssues.join(' | '),
  });
  if (mitreMetadataIssues.length > 0) pass = false;

  const atlasMappings = fm.atlasMappings;
  const atlasIssues = getAtlasMappingValidationIssues(atlasMappings, {
    labelPrefix: 'mapping',
  });
  checks.push({
    name: 'ATLAS mappings',
    pass: atlasIssues.length === 0,
    detail: atlasIssues.length === 0
      ? `${Array.isArray(atlasMappings) ? atlasMappings.length : 0} optional mapping(s)`
      : atlasIssues.join(' | '),
  });
  if (atlasIssues.length > 0) pass = false;

  const frameworkMappings = fm['framework-mappings'] ?? fm.frameworkMappings;
  const frameworkIssues = getFrameworkMappingValidationIssues(frameworkMappings, {
    labelPrefix: 'mapping',
  });
  checks.push({
    name: 'Generic framework mappings',
    pass: frameworkIssues.length === 0,
    detail: frameworkIssues.length === 0
      ? `${Array.isArray(frameworkMappings) ? frameworkMappings.length : 0} optional mapping(s)`
      : frameworkIssues.join(' | '),
  });
  if (frameworkIssues.length > 0) pass = false;

  const sources = Array.isArray(fm.sources) ? fm.sources : [];
  const publisherAliasViolations = [];
  for (const source of sources) {
    if (!source?.publisher) continue;
    const canonical = normalizePublisherAlias(source.publisher);
    if (canonical !== String(source.publisher).trim()) {
      publisherAliasViolations.push(`${source.publisher} -> ${canonical}`);
    }
  }
  checks.push({
    name: 'Canonical publisher names',
    pass: publisherAliasViolations.length === 0,
    detail: publisherAliasViolations.length === 0 ? 'Canonical' : publisherAliasViolations.join(' | '),
  });
  if (publisherAliasViolations.length > 0) pass = false;

  const sourcesSection = getSourcesSection(body);
  if (!sourcesSection) {
    checks.push({
      name: 'Sources & References section',
      pass: false,
      detail: 'Missing exact "Sources & References" H2 heading',
    });
    pass = false;
  } else {
    const parsedBodySources = parseBodySourceEntries(sourcesSection);
    checks.push({
      name: 'Sources body line format',
      pass: parsedBodySources.invalid.length === 0 && parsedBodySources.lines.length > 0,
      detail: parsedBodySources.invalid.length === 0
        ? `${parsedBodySources.valid.length} formatted source line(s)`
        : parsedBodySources.invalid.slice(0, 2).join(' | '),
    });
    if (parsedBodySources.invalid.length > 0 || parsedBodySources.lines.length === 0) pass = false;

    const frontmatterUrls = sources.map((source) => source?.url).filter(Boolean);
    const bodyUrls = parsedBodySources.valid.map((source) => source.url);
    const frontmatterUrlSet = new Set(frontmatterUrls);
    const bodyUrlSet = new Set(bodyUrls);

    const missingBodyUrls = [...frontmatterUrlSet].filter((url) => !bodyUrlSet.has(url));
    const orphanBodyUrls = [...bodyUrlSet].filter((url) => !frontmatterUrlSet.has(url));
    const hasDuplicates = frontmatterUrls.length !== frontmatterUrlSet.size || bodyUrls.length !== bodyUrlSet.size;

    checks.push({
      name: 'Frontmatter/body source URL parity',
      pass: missingBodyUrls.length === 0 && orphanBodyUrls.length === 0 && !hasDuplicates,
      detail: [
        missingBodyUrls.length ? `missing in body: ${missingBodyUrls.join(', ')}` : null,
        orphanBodyUrls.length ? `missing in frontmatter: ${orphanBodyUrls.join(', ')}` : null,
        hasDuplicates ? 'duplicate URLs detected' : null,
      ].filter(Boolean).join(' · ') || `${frontmatterUrls.length}:${bodyUrls.length} matched`,
    });
    if (missingBodyUrls.length > 0 || orphanBodyUrls.length > 0 || hasDuplicates) pass = false;

    const sourceMetadataMismatches = [];
    for (const bodySource of parsedBodySources.valid) {
      const frontmatterSource = sources.find((source) => source?.url === bodySource.url);
      if (!frontmatterSource) continue;
      const canonicalPublisher = normalizePublisherAlias(frontmatterSource.publisher || '');
      const canonicalDate = normalizeSourceDateValue(frontmatterSource.publicationDate);
      if (bodySource.linkPublisher !== canonicalPublisher) {
        sourceMetadataMismatches.push(`${bodySource.url} link publisher ${bodySource.linkPublisher} != ${canonicalPublisher}`);
      }
      if (bodySource.separator !== '—') {
        sourceMetadataMismatches.push(`${bodySource.url} separator ${bodySource.separator} != —`);
      }
      if (bodySource.trailingPublisher !== canonicalPublisher) {
        sourceMetadataMismatches.push(`${bodySource.url} publisher ${bodySource.trailingPublisher} != ${canonicalPublisher}`);
      }
      if (bodySource.publicationDate !== canonicalDate) {
        sourceMetadataMismatches.push(`${bodySource.url} date ${bodySource.publicationDate} != ${canonicalDate}`);
      }
    }
    checks.push({
      name: 'Source metadata matches frontmatter',
      pass: sourceMetadataMismatches.length === 0,
      detail: sourceMetadataMismatches.length === 0 ? 'Publisher/date parity confirmed' : sourceMetadataMismatches.slice(0, 3).join(' | '),
    });
    if (sourceMetadataMismatches.length > 0) pass = false;
  }

  // Rules shared with pipeline-run-task.mjs --validate.
  for (const { rule, name, issues, known } of getContentStandardResults({ type, file, frontmatter: fm, body, content, idIndex, baseline })) {
    const failed = issues.length > 0;
    checks.push({
      name,
      rule,
      pass: !failed || known,
      ...(known ? { warning: true } : {}),
      detail: failed
        ? `${known ? 'known issue, please fix when you can: ' : ''}${issues.slice(0, 5).join(' | ')}${issues.length > 5 ? ` | and ${issues.length - 5} more` : ''}`
        : undefined,
    });
    if (failed && !known) pass = false;
  }

  return { file, type, checks, pass, readYourself: getReadYourself({ type, frontmatter: fm, body }) };
}

/** Baseline entries whose article is gone or no longer breaks the rule. */
function getStaleBaselineEntries(baseline, results) {
  const warned = new Set(results.flatMap((result) =>
    result.checks.filter((check) => check.warning).map((check) => `${check.rule}\0${result.file}`)));
  return [...baseline].flatMap(([rule, files]) =>
    [...files].filter((file) => !warned.has(`${rule}\0${file}`)).map((file) => `${rule}: ${file}`));
}

/** The baseline can only shrink. A rule that is new to it may bring its own first list. */
function getAddedBaselineEntries(baseline, earlier) {
  return [...baseline].flatMap(([rule, files]) =>
    [...files].filter((file) => !earlier.get(rule)?.has(file)).map((file) => `${rule}: ${file}`));
}

function getExistingDuplicateIds(idIndex, files) {
  const checked = new Set(files);
  return [...idIndex]
    .filter(([, holders]) => holders.length > 1 && !holders.some((holder) => checked.has(holder)))
    .map(([id, holders]) => `${id}: ${holders.join(', ')}`);
}

function buildMarkdown(results, { baselineProblems, staleEntries, duplicateIds, all }) {
  let markdown = '## Pipeline Validation Report\n\n';

  if (results.length === 0) {
    markdown += '_No article files detected in this run._\n';
    return markdown;
  }

  const allPass = results.every((result) => result.pass) && baselineProblems.length === 0;
  const failed = results.filter((result) => !result.pass).length;
  markdown += `${results.length} article(s) checked, ${failed} failed.\n\n`;

  // Failures first, so that a shortened report still shows them.
  const ordered = [...results].sort((a, b) => Number(a.pass) - Number(b.pass));
  for (const result of ordered) {
    const checks = results.length > FULL_TABLE_LIMIT
      ? result.checks.filter((check) => !check.pass || check.warning)
      : result.checks;
    if (checks.length === 0) continue;
    const icon = result.pass ? ':white_check_mark:' : ':x:';
    markdown += `### ${icon} ${codePath(result.file)} (${result.type || 'unknown'})\n\n`;
    markdown += '| Check | Result | Detail |\n|---|---|---|\n';
    for (const check of checks) {
      const mark = check.warning ? ':warning:' : check.pass ? ':heavy_check_mark:' : ':x:';
      markdown += `| ${escapeMarkdown(check.name)} | ${mark} | ${escapeMarkdown(check.detail) || '-'} |\n`;
    }
    markdown += '\n';
  }
  if (results.length > FULL_TABLE_LIMIT) {
    markdown += '_Only checks that failed or need attention are listed._\n\n';
  }

  for (const [title, entries] of [
    ['Baseline problems', baselineProblems],
    ['Fixed since: these baseline lines can go', staleEntries],
    ['Duplicate IDs already in the corpus, not from this change', duplicateIds],
  ]) {
    if (entries.length === 0) continue;
    markdown += `### ${title}\n\n${entries.map((entry) => `- ${escapeMarkdown(entry)}`).join('\n')}\n\n`;
  }

  markdown += allPass
    ? '\n**All validation checks passed.** :rocket:\n'
    : '\n**Some checks failed.** Please fix the issues above before merge.\n';

  return all ? markdown : markdown + renderReadYourself(ordered);
}

function countByRule(results, matches) {
  const counts = {};
  for (const check of results.flatMap((result) => result.checks)) {
    if (matches(check)) counts[check.rule || check.name] = (counts[check.rule || check.name] || 0) + 1;
  }
  return counts;
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  const root = resolve(args.root);
  const files = args.all ? listArticles(root) : [...new Set(readListFile(args.filesFile))];
  const newFiles = new Set(readListFile(args.newFilesFile));
  const baseline = readBaseline(resolve(args.baseline));
  const idIndex = buildIdIndex(root);
  const results = files.map((file) => validateFile(file, { root, newFiles, baseline, idIndex }));

  const baselineProblems = args.baselineBase
    ? getAddedBaselineEntries(baseline, readBaseline(resolve(args.baselineBase))).map((entry) => `added, but the baseline can only shrink: ${entry}`)
    : [];
  // A fixed article must not block unrelated work, so this only asks for a cleanup.
  const staleEntries = args.all ? getStaleBaselineEntries(baseline, results) : [];
  const duplicateIds = getExistingDuplicateIds(idIndex, files);

  const allPass = results.every((result) => result.pass) && baselineProblems.length === 0;
  const markdown = buildMarkdown(results, { baselineProblems, staleEntries, duplicateIds, all: args.all });
  const payload = {
    allPass,
    summary: {
      totalFiles: results.length,
      passedFiles: results.filter((result) => result.pass).length,
      failedFiles: results.filter((result) => !result.pass).length,
      failuresByRule: countByRule(results, (check) => !check.pass),
      warningsByRule: countByRule(results, (check) => check.warning),
    },
    baselineProblems,
    staleEntries,
    duplicateIds,
    results,
    markdown,
    comment: truncateReport(markdown, COMMENT_LIMIT),
  };

  if (args.jsonOut) {
    writeFileSync(resolve(ROOT, args.jsonOut), JSON.stringify(payload, null, 2));
  }
  if (args.markdownOut) {
    writeFileSync(resolve(ROOT, args.markdownOut), truncateReport(markdown, SUMMARY_LIMIT));
  }

  console.log(payload.markdown);
  if (args.all) console.log(JSON.stringify(payload.summary, null, 2));

  if (!allPass) {
    process.exitCode = 1;
  }
}

main();
