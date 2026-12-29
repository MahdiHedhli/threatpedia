/**
 * validation-report.mjs — text that goes from an article into a report.
 *
 * The validator's report is posted as a PR comment and a job summary, so
 * anything quoted from a pull request is escaped before it gets there.
 */

import { getAuthoredBodyWithoutSources } from './public-prose-guardrails.mjs';

const ZWSP = '\u200B';

/** GitHub rejects a comment or issue body over 65,536 characters. */
export const COMMENT_LIMIT = 60000;
/** GitHub rejects a step summary over 1 MiB. */
export const SUMMARY_LIMIT = 900000;

/** Makes untrusted text show as plain text in GitHub Markdown, table cells included. */
export function escapeMarkdown(value) {
  return String(value ?? '')
    .replace(/[\u0000-\u001F\u007F-\u009F\u200B-\u200F\u2028-\u202E\u2060-\u206F\uFEFF]+/g, ' ')
    .replace(/[\\`*_{}[\]()<>|~!&]/g, '\\$&')
    .replace(/^(\s*)([-+=]|\d+(?=[.)]))/, `$1${ZWSP}$2`)
    .replace(/[@#]/g, (char) => `${char === '#' ? '\\' : ''}${char}${ZWSP}`)
    .replace(/:\/\//g, `:${ZWSP}//`)
    .replace(/\bwww\./gi, `$&${ZWSP}`);
}

/** A file path as inline code. Backticks can't be escaped inside code, so they are replaced. */
export function codePath(path) {
  return `\`${path.replace(/[\u0000-\u001F\u007F]/g, '?').replaceAll('`', "'").replaceAll('|', '\\|')}\``;
}

export function truncateReport(markdown, limit) {
  if (markdown.length <= limit) return markdown;
  const cut = markdown.slice(0, markdown.lastIndexOf('\n', limit));
  return `${cut}\n\n_Report shortened to fit. The job summary or log has the rest._\n`;
}

// ── Read these yourself ────────────────────────────────────────────────────
const ZERO_DAY_CLAIM_RE = /\b(?:zero|0)[- ]?days?\b|\bin the wild\b|\bpre-(?:patch|disclosure)\b|\b(?:exploit\w*|attack\w*|abus\w*|used)\b[^.]*\b(?:before|prior to|ahead of)\b|\b(?:before|prior to|ahead of)\b[^.]*\b(?:patch\w*|fix\w*|updates?|disclos\w*|advisory|public)\b/i;
const FIX_WORD_RE = /\b(?:fix\w*|patch\w*|upgrad\w*|updat\w*|address\w*|resolv\w*|remediat\w*|correct\w*|install\w*|or (?:later|newer|above|higher)|and (?:later|newer|above|higher)|hotfix\w*|build)\b/i;
const VERSION_RE = /\b(?:v?\d+(?:\.\d+)+[\w.-]*|KB\d{6,}|(?:versions?|builds?|releases?)\s+v?\d+\w*)/i;
const NOT_A_VERSION_RE = /\b\d+(?:\.\d+)?\s*\/\s*10\b|\bT\d{4}(?:\.\d{3})?\b|\b(?:CVSS|score[sd]?)\b[^.;,]{0,30}?\d+\.\d+/gi;

function sentences(text) {
  return text
    .split('\n')
    .filter((line) => line.trim() && !line.startsWith('#'))
    .flatMap((line) => line.trim().replace(/^(?:[-*+]|\d+\.)\s+/, '').split(/(?<=[.!?][*_"'”)]*)\s+(?=[A-Z0-9`*_"'“([])/))
    .map((sentence) => sentence.trim())
    .filter(Boolean);
}

/**
 * Statements that code can't judge, listed so a person checks them against the sources.
 * Never affects pass or fail.
 */
export function getReadYourself({ type, frontmatter, body }) {
  const all = [...new Set(sentences(getAuthoredBodyWithoutSources(body)))];
  const items = all.filter((sentence) =>
    FIX_WORD_RE.test(sentence) && VERSION_RE.test(sentence.replace(NOT_A_VERSION_RE, ' ')));
  const groups = [];
  if (type === 'zero-day') {
    groups.push({
      title: `isZeroDay is ${frontmatter.isZeroDay === undefined ? 'not set' : escapeMarkdown(frontmatter.isZeroDay)}. Does a cited source support that?`,
      sentences: all.filter((sentence) => ZERO_DAY_CLAIM_RE.test(sentence)),
    });
    if (typeof frontmatter.platform === 'string') items.unshift(`platform field: ${frontmatter.platform}`);
  }
  if (items.length > 0) {
    groups.push({ title: 'Fixed and affected versions. Do they match the vendor advisory?', sentences: items });
  }
  return groups;
}

export function renderReadYourself(results) {
  const withItems = results.filter((result) => result.readYourself?.length > 0);
  if (withItems.length === 0) return '';
  let markdown = '\n## Read these yourself\n\nNo script can judge these. Compare each one with the cited sources. Nothing here affects the result above.\n\n';
  for (const result of withItems) {
    markdown += `### ${codePath(result.file)}\n\n`;
    for (const group of result.readYourself) {
      markdown += `**${group.title}**\n\n`;
      markdown += group.sentences.length === 0 ? '- _No sentence in the article mentions it._\n' : '';
      for (const sentence of group.sentences) {
        markdown += `- ${escapeMarkdown(sentence.length > 500 ? `${sentence.slice(0, 500)}…` : sentence)}\n`;
      }
      markdown += '\n';
    }
  }
  return markdown;
}
