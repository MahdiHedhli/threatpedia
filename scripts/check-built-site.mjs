#!/usr/bin/env node

// Checks that built pages only run the site's own script files. Runs at the end of
// `npm run build`, so a page that fails here is never deployed. Usage: node scripts/check-built-site.mjs [dist directory]

import { readdirSync, readFileSync } from 'fs';
import { dirname, join, relative, resolve } from 'path';
import { fileURLToPath } from 'url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
// One pass in document order: comments, tags (attribute-aware), then the text of
// script and style elements. Stripping comments first would misread attributes.
const TOKEN_RE = /<!--(?:-?>|[\s\S]*?(?:--!?>|$))|<([a-z][^\s/>]*)((?:"[^"]*"|'[^']*'|[^'">])*)>/gi;
const ATTR_RE = /([^\s"'=<>/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
const DATA_SCRIPT_TYPES = new Set(['application/json', 'application/ld+json']);
const URL_ATTRS = new Set(['href', 'src', 'action', 'formaction', 'xlink:href', 'data', 'poster']);
const BANNED_TAGS = new Set(['iframe', 'object', 'embed', 'base', 'frame', 'applet']);
const SCRIPT_ORIGINS = ['https://plausible.io/'];
const SCRIPT_POLICY = "script-src 'self' https://plausible.io";

function decode(value) {
  return value
    .replace(/&#x([0-9a-f]{1,6});?/gi, (_, hex) => String.fromCodePoint(Math.min(Number.parseInt(hex, 16), 0x10FFFF)))
    .replace(/&#(\d{1,7});?/g, (_, dec) => String.fromCodePoint(Math.min(Number(dec), 0x10FFFF)))
    .replace(/&colon;/gi, ':')
    .replace(/&(tab|newline);/gi, '')
    .replace(/&quot;/gi, '"')
    .replace(/&amp;/gi, '&');
}

/** Calls onTag(name, attributes, text) for every element; text is only given for script. */
function scanHtml(html, onTag) {
  const token = new RegExp(TOKEN_RE);
  for (let match = token.exec(html); match; match = token.exec(html)) {
    if (!match[1]) continue;
    const tag = match[1].toLowerCase();
    const attrs = new Map();
    for (const [, name, a, b, c] of match[2].matchAll(ATTR_RE)) {
      // As in a browser, the first of two equal attributes wins.
      if (!attrs.has(name.toLowerCase())) attrs.set(name.toLowerCase(), decode(a ?? b ?? c ?? ''));
    }
    let text = '';
    if (tag === 'script' || tag === 'style') {
      const close = new RegExp(`</${tag}[\\s/>]`, 'gi');
      close.lastIndex = token.lastIndex;
      const end = close.exec(html)?.index ?? html.length;
      if (tag === 'script') text = html.slice(token.lastIndex, end);
      token.lastIndex = end;
    }
    onTag(tag, attrs, text);
  }
}

export function getBuiltPageIssues(html) {
  const issues = [];
  let policySeen = false;
  let scripts = 0;
  let isArticle = false;

  scanHtml(html, (tag, attrs, text) => {
    if (BANNED_TAGS.has(tag)) issues.push(`<${tag}> is not allowed`);
    if ((attrs.get('class') || '').split(/\s+/).includes('content')) isArticle = true;

    if (tag === 'meta' && attrs.get('http-equiv')?.toLowerCase() === 'content-security-policy') {
      const directives = (attrs.get('content') || '').split(';').map((part) => part.trim());
      const scriptRules = directives.filter((part) => /^script-src/i.test(part));
      if (scriptRules.length !== 1 || scriptRules[0] !== SCRIPT_POLICY) issues.push(`unexpected policy: ${scriptRules.join('; ') || 'no script-src'}`);
      if (scripts > 0) issues.push('the policy comes after a script');
      policySeen = true;
    }

    if (tag === 'script') {
      const type = (attrs.get('type') || '').toLowerCase();
      if (!DATA_SCRIPT_TYPES.has(type)) {
        scripts += 1;
        if (text.trim() !== '') issues.push(`inline script: ${text.trim().slice(0, 60)}`);
        const src = attrs.get('src');
        if (src !== undefined && !/^\/(?![/\\])/.test(src) && !SCRIPT_ORIGINS.some((origin) => src.startsWith(origin))) {
          issues.push(`script from ${src}`);
        }
      }
    }

    for (const [name, value] of attrs) {
      if (/^on[a-z]/.test(name)) issues.push(`${name} handler on <${tag}>`);
      if (name === 'srcdoc') issues.push(`srcdoc on <${tag}>`);
      if (URL_ATTRS.has(name) && /^(javascript|vbscript|data):/i.test(value.replace(/[\u0000-\u0020]/g, ''))) {
        issues.push(`${name}="${value.slice(0, 40)}" on <${tag}>`);
      }
    }
  });

  // Redirect stubs carry no scripts, so they need no policy.
  if (!policySeen && (scripts > 0 || isArticle)) issues.push('no Content-Security-Policy');
  return issues;
}

function listHtml(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return listHtml(path);
    return entry.name.endsWith('.html') ? [path] : [];
  });
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const dist = resolve(process.argv[2] || join(ROOT, 'site', 'dist'));
  const pages = listHtml(dist);
  let failed = 0;
  for (const page of pages) {
    const issues = getBuiltPageIssues(readFileSync(page, 'utf8'));
    if (issues.length === 0) continue;
    failed += 1;
    console.error(`${relative(dist, page)}: ${[...new Set(issues)].slice(0, 5).join(' | ')}`);
  }
  if (pages.length === 0 || failed > 0) {
    console.error(pages.length === 0 ? `No pages found in ${dist}` : `${failed} of ${pages.length} pages failed.`);
    process.exit(1);
  }
  console.log(`Built site check passed: ${pages.length} pages.`);
}
