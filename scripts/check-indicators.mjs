#!/usr/bin/env node
/**
 * check-indicators.mjs — are an article's indicators in the sources it cites?
 *
 * Run by hand, or by a later gate. Not part of CI: it opens every cited page.
 * Fetched pages are data. They are searched, never printed and never run.
 */

import dns from 'node:dns';
import { existsSync, readFileSync } from 'node:fs';
import http from 'node:http';
import https from 'node:https';
import net from 'node:net';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import zlib from 'node:zlib';
import yaml from 'js-yaml';

import { sourceFixtureName } from './grounded-drafting-lib.mjs';
import { decodeEntities } from './text-safety.mjs';

const MAX_BYTES = 5 * 1024 * 1024;
const TIMEOUT_MS = 20000;
const MAX_REDIRECTS = 5;
/** Less text than this is a bot check, an error page or an empty app shell, not an article. */
const MIN_TEXT_LENGTH = 400;

function usage() {
  console.log(`Usage:
  node scripts/check-indicators.mjs [--fixtures <dir>] <article.md> [<article.md> ...]

Looks for each network and file indicator in an article's Indicators of
Compromise section in the text of the sources that the article cites.

  found        a cited source contains it
  NOT FOUND    every cited source was read and none contains it
  unverified   not found, but some sources could not be read

A match only shows that a cited page contains the text. It is not proof that an
indicator is malicious, or that the source calls it one: read the source.

File names are listed for information and never affect the result, and neither
do private or reserved addresses. PDFs, pages that need JavaScript and pages
that block scripts count as unread.

Options:
  --fixtures <dir>  Offline: read each source from <dir>/<host-and-path>.txt
                    instead of the network. A missing file counts as unread.

Exit codes:
  0  every indicator was found, or there are none
  1  an indicator is in no cited source, and all sources were read
  2  an indicator was not found, and some sources could not be read
  3  wrong usage or an unreadable article`);
}

// ── Indicators ─────────────────────────────────────────────────────────────
const FILE_EXTENSIONS = new Set([
  'asax', 'ashx', 'asmx', 'asp', 'aspx', 'bash', 'bat', 'bin', 'cab', 'cfg', 'cfm', 'class', 'cmd', 'conf', 'config', 'cpl', 'css', 'csv', 'dat',
  'db', 'deb', 'dll', 'dmg', 'doc', 'docm', 'docx', 'dylib', 'elf', 'env', 'exe', 'gif', 'gz', 'hta', 'htm', 'html',
  'ico', 'img', 'ini', 'iso', 'jar', 'jpeg', 'jpg', 'js', 'json', 'jsp', 'jspx', 'key', 'lnk', 'log', 'lua', 'md', 'mjs', 'msi',
  'msix', 'node', 'odt', 'one', 'pdf', 'pem', 'php', 'phtml', 'pkg', 'pl', 'plist', 'png', 'ppt', 'pptx', 'ps1', 'psm1', 'py', 'pyc',
  'rar', 'rb', 'reg', 'rpm', 'rs', 'rtf', 'scr', 'service', 'sh', 'sig', 'so', 'sql', 'svg', 'swf', 'sys', 'tar', 'tgz', 'tmp', 'toml',
  'ts', 'txt', 'vbe', 'vbs', 'vsix', 'war', 'wasm', 'whl', 'wsf', 'xls', 'xlsm', 'xlsx', 'xml', 'yaml', 'yml', 'zip', '7z',
]);

/** Undoes the usual ways of making an indicator unclickable. */
export function refang(text) {
  return text
    .replace(/\bh(?:xx|\*\*|tt)p(s?)(?=\s?(?:\[?:|:\/\/))/gi, 'http$1')
    .replace(/\[:\/\/\]/g, '://')
    .replace(/ (?:\[|\()dot(?:\]|\)) /gi, '.')
    .replace(/(?:\[|\(|\{)(?:\.|dot)(?:\]|\)|\})/gi, '.')
    .replace(/(?<=[a-z0-9])\[\.(?=[a-z0-9])|(?<=[a-z0-9])\.\](?=[a-z0-9])/gi, '.')
    .replace(/\[:\]/g, ':')
    .replace(/\[\/\]/g, '/')
    .replace(/\[(?:@|at)\]/gi, '@');
}

function canonicalIpv6(value) {
  if (net.isIPv6(value) !== true) return null;
  return new URL(`http://[${value}]`).hostname.slice(1, -1);
}

export function getIndicatorSection(body) {
  const match = /^## Indicators of Compromise[ \t]*$/m.exec(body);
  if (!match) return '';
  const rest = body.slice(match.index + match[0].length);
  const next = rest.search(/^## /m);
  return next === -1 ? rest : rest.slice(0, next);
}

/** Returns Map of value -> { value, kind, informational }. */
export function extractIndicators(section, citedUrls = []) {
  const found = new Map();
  const add = (kind, value, informational = false) => {
    if (!found.has(value)) found.set(value, { kind, value, informational });
  };
  const cited = new Set(citedUrls.map((url) => url.replace(/\/$/, '')));
  const citedHosts = new Set(citedUrls.map((url) => URL.parse(url)?.hostname.replace(/^www\./, '')));
  // A Markdown link is a reference to a page, not an indicator. Its text may still hold one.
  let text = section.replace(/\]\((?:https?:\/\/|\/)[^\s)]*\)/g, '] ');
  const defanged = new Set([...text.matchAll(/[a-z0-9_-]+(?:(?:\[\.\]|\(\.\)|\[dot\]|\.)[a-z0-9_-]+)+/gi)]
    .filter((match) => /[[(]/.test(match[0]))
    .map((match) => refang(match[0]).toLowerCase()));
  text = refang(text);

  const take = (regex, handle) => {
    text = text.replace(regex, (...args) => {
      const taken = handle(...args);
      return taken ? ' '.repeat(args[0].length) : args[0];
    });
  };

  take(/\b[a-f0-9]{32,128}\b/gi, (value) => {
    const kind = { 32: 'MD5', 40: 'SHA-1', 64: 'SHA-256', 96: 'SHA-384', 128: 'SHA-512' }[value.length];
    if (kind) add(kind, value.toLowerCase());
    return Boolean(kind);
  });
  take(/\b(?:https?|ftp|wss?|tcp):\/\/[^\s<>"'`|)\]]+/gi, (value) => {
    const url = value.replace(/[.,;:!?*_]+$/, '');
    if (cited.has(url.replace(/\/$/, ''))) return true;
    add('URL', url);
    return true;
  });
  take(/[a-z0-9._%+-]+@(?:[a-z0-9-]+\.)+[a-z]{2,63}(?![\w-])/gi, (value) => {
    add('email', value.toLowerCase());
    return true;
  });
  take(/(?<![\w:.])(?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}(?![\w:])/gi, (value) => {
    const address = canonicalIpv6(value);
    if (!address) return false;
    add('IPv6', address, !isPublicAddress(address));
    return true;
  });
  take(/(?<![\w.])(?:\d{1,3}\.){3}\d{1,3}(?![\w]|\.\d)/g, (value, offset, whole) => {
    if (net.isIPv4(value) !== true) return false;
    const isVersion = /\b(?:versions?|builds?|releases?|firmware|before|v)\s*$/i.test(whole.slice(Math.max(0, offset - 20), offset));
    if (!isVersion) add('IPv4', value, !isPublicAddress(value));
    return true;
  });
  take(/(?<![\w@./\\-])(?:[a-z0-9_](?:[a-z0-9_-]{0,61}[a-z0-9_])?\.)+[a-z][a-z0-9-]{1,62}(?![\w-]|\.[a-z0-9])/gi, (value) => {
    const domain = value.toLowerCase();
    if (!defanged.has(domain)) {
      const last = domain.split('.').pop();
      if (FILE_EXTENSIONS.has(last)) return false;
      // Prose names products, code and the sources themselves without defanging them.
      if (domain === 'asp.net' || last.length > 13 || citedHosts.has(domain)) return true;
    }
    add('domain', domain);
    return true;
  });
  take(/[\w@%+~-][\w.@%+~-]*\.([a-z0-9]{1,8})(?![\w])/gi, (value, extension) => {
    if (!FILE_EXTENSIONS.has(extension.toLowerCase())) return false;
    add('file name', value, true);
    return true;
  });
  // Say so when something still looks like an indicator: a half-defanged address, or a long ID such as a wallet.
  take(/(?<![\w/\\.-])(?:hxxps?\S*|[\w.-]*[a-z0-9]\[[.@:]\S*|(?=[a-z]*\d)(?=\d*[a-z])[a-z0-9]{26,})(?![\w/\\-])/gi, (value) => {
    add('unknown', value);
    return true;
  });
  return found;
}

// ── Searching a source ─────────────────────────────────────────────────────
/** Text of an HTML page. Written as a scan because a hostile page can make a regex crawl. */
export function htmlToText(html) {
  const lower = html.toLowerCase();
  let out = '';
  let i = 0;
  while (i < html.length) {
    const open = html.indexOf('<', i);
    if (open === -1) return out + html.slice(i);
    out += html.slice(i, open);
    const hidden = ['script', 'style'].find((name) => lower.startsWith(name, open + 1));
    const end = hidden ? lower.indexOf(`</${hidden}`, open) : -1;
    const close = html.indexOf('>', end === -1 ? open : end);
    if (close === -1) return out;
    // Inline tags such as <wbr> can split an indicator, so only block tags add a space.
    if (/^<\/?(?:p|div|li|ul|ol|t[dhr]|table|br|h[1-6]|pre|section|article|script|style)\b/.test(lower.slice(open, open + 12))) out += ' ';
    i = close + 1;
  }
  return out;
}

function prepareSource(raw) {
  const html = /<(?:html|body|div|p|!doctype)\b/i.test(raw.slice(0, 20000));
  const visible = decodeEntities(html ? htmlToText(raw) : raw);
  const textOf = (value) => refang(value.replace(/[\u00AD\u200B-\u200D\u2060\uFEFF]/g, '')).toLowerCase();
  // The raw page is searched too: some sites keep their text in script data.
  const texts = [textOf(visible), ...(html ? [textOf(decodeEntities(raw).replaceAll('\\/', '/'))] : [])];
  const ipv6 = new Set(texts.flatMap((text) =>
    [...text.matchAll(/[a-f0-9:]{3,45}/g)].map((match) => (match[0].includes('::') || match[0].split(':').length === 8 ? canonicalIpv6(match[0]) : null)).filter(Boolean)));
  return { texts, ipv6, length: visible.replace(/\s+/g, ' ').trim().length };
}

const BOUNDARY = {
  IPv4: { before: /[\d.]/, after: /^(?:\d|\.\d)/ },
  domain: { before: /[a-z0-9_.-]/, after: /^(?:[a-z0-9_-]|\.[a-z0-9])/ },
  URL: { before: /[a-z0-9_.-]/, after: /^[a-z0-9_-]/ },
  email: { before: /[a-z0-9._%+-]/, after: /^(?:[a-z0-9_-]|\.[a-z0-9])/ },
  hash: { before: /[a-f0-9]/, after: /^[a-f0-9]/ },
};

/** True when the source holds the whole indicator, not a longer value that contains it. */
export function sourceContains(source, { kind, value }) {
  if (kind === 'IPv6') return source.ipv6.has(value);
  const needle = value.toLowerCase().replace(/^[a-z]+:\/\//, '').replace(/\/$/, '');
  const { before, after } = BOUNDARY[kind] || BOUNDARY.hash;
  return source.texts.some((text) => {
    for (let at = text.indexOf(needle); at !== -1; at = text.indexOf(needle, at + 1)) {
      const end = at + needle.length;
      if (!(at > 0 && before.test(text[at - 1])) && !after.test(text.slice(end, end + 2))) return true;
    }
    return false;
  });
}

// ── Fetching ───────────────────────────────────────────────────────────────
const RESERVED = new net.BlockList();
for (const [address, prefix] of [
  ['0.0.0.0', 8], ['10.0.0.0', 8], ['100.64.0.0', 10], ['127.0.0.0', 8], ['169.254.0.0', 16], ['172.16.0.0', 12],
  ['192.0.0.0', 24], ['192.0.2.0', 24], ['192.88.99.0', 24], ['192.168.0.0', 16], ['198.18.0.0', 15],
  ['198.51.100.0', 24], ['203.0.113.0', 24], ['224.0.0.0', 4], ['240.0.0.0', 4],
]) RESERVED.addSubnet(address, prefix, 'ipv4');
for (const [address, prefix] of [['2001::', 23], ['2001:db8::', 32], ['2002::', 16], ['3fff::', 20]]) {
  RESERVED.addSubnet(address, prefix, 'ipv6');
}
const GLOBAL_IPV6 = new net.BlockList();
GLOBAL_IPV6.addSubnet('2000::', 3, 'ipv6');

export function isPublicAddress(address) {
  if (net.isIPv4(address)) return !RESERVED.check(address, 'ipv4');
  if (net.isIPv6(address)) return GLOBAL_IPV6.check(address, 'ipv6') && !RESERVED.check(address, 'ipv6');
  return false;
}

const PUBLIC_WEB = {
  isAllowedAddress: isPublicAddress,
  isAllowedPort: (port) => port === '',
};

class Unread extends Error {}

function requestOnce(url, policy, signal) {
  const host = url.hostname.replace(/^\[|\]$/g, '');
  if (!['http:', 'https:'].includes(url.protocol)) throw new Unread('not an http(s) address');
  if (url.username || url.password) throw new Unread('address holds a user name or password');
  if (!policy.isAllowedPort(url.port)) throw new Unread('address uses an unusual port');
  if (net.isIP(host) && !policy.isAllowedAddress(host)) throw new Unread('address is not public');

  return new Promise((done, fail) => {
    const request = (url.protocol === 'https:' ? https : http).get(url, {
      agent: false,
      signal,
      headers: { 'user-agent': 'indicator-check/1.0', accept: 'text/html, text/plain, application/json', 'accept-encoding': 'gzip, br' },
      // The connection uses exactly the addresses checked here, so a second DNS answer can't slip in.
      lookup(hostname, options, callback) {
        dns.lookup(hostname, { all: true }, (error, addresses) => {
          if (error) return callback(new Unread('host name does not resolve'));
          if (addresses.length === 0 || !addresses.every(({ address }) => policy.isAllowedAddress(address))) {
            return callback(new Unread('host is not on the public internet'));
          }
          return options.all ? callback(null, addresses) : callback(null, addresses[0].address, addresses[0].family);
        });
      },
    }, done);
    request.on('error', fail);
  });
}

async function readBody(response) {
  const encoding = (response.headers['content-encoding'] || 'identity').toLowerCase();
  const decoder = { gzip: zlib.createGunzip, br: zlib.createBrotliDecompress }[encoding];
  if (!decoder && encoding !== 'identity') throw new Unread('unknown content encoding');
  const stream = decoder ? response.pipe(decoder()) : response;
  if (decoder) response.on('error', (error) => stream.destroy(error));
  const chunks = [];
  let size = 0;
  for await (const chunk of stream) {
    size += chunk.length;
    if (size > MAX_BYTES) {
      response.destroy();
      throw new Unread('page is too large');
    }
    chunks.push(chunk);
  }
  return Buffer.concat(chunks).toString('utf8');
}

/** Fetches one page. Error messages are fixed strings: nothing the server sends is repeated. */
export async function fetchSource(address, policy = PUBLIC_WEB) {
  const signal = AbortSignal.timeout(TIMEOUT_MS);
  try {
    let url = new URL(address);
    for (let hop = 0; hop <= MAX_REDIRECTS; hop += 1) {
      const response = await requestOnce(url, policy, signal);
      const status = response.statusCode;
      if ([301, 302, 303, 307, 308].includes(status) && response.headers.location) {
        response.destroy();
        url = new URL(response.headers.location, url);
        continue;
      }
      if (status !== 200) {
        response.destroy();
        throw new Unread(`HTTP ${status}`);
      }
      const type = (response.headers['content-type'] || '').toLowerCase();
      if (!/^(?:text\/(?:html|plain|markdown|csv|xml)|application\/(?:json|xml|xhtml\+xml|[\w.-]+\+(?:json|xml)))/.test(type)) {
        response.destroy();
        throw new Unread(type.includes('pdf') ? 'PDF' : 'not a text page');
      }
      return await readBody(response);
    }
    throw new Unread('too many redirects');
  } catch (error) {
    if (error instanceof Unread) throw error;
    if (signal.aborted) throw new Unread('timed out');
    if (error instanceof TypeError && error.code === 'ERR_INVALID_URL') throw new Unread('invalid address');
    throw new Unread('connection failed');
  }
}

function readFixture(dir, address) {
  const path = resolve(dir, sourceFixtureName(address));
  if (!existsSync(path)) throw new Unread('no fixture');
  const text = readFileSync(path, 'utf8');
  if (text.startsWith('%PDF-')) throw new Unread('PDF');
  return text;
}

// ── Report ─────────────────────────────────────────────────────────────────
/** Shows an indicator so that nothing links to it, and hides control characters. */
function display(value) {
  return value.replace(/[^\x20-\x7E]/g, '?').replace(/^http/i, 'hxxp').replace(/\.(?=[^.]*$)/, '[.]');
}

export async function checkArticle(content, { read }) {
  const match = content.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!match) throw new Error('no YAML frontmatter');
  const frontmatter = yaml.load(match[1]) || {};
  const urls = [...new Set((Array.isArray(frontmatter.sources) ? frontmatter.sources : [])
    .map((source) => source?.url).filter((url) => typeof url === 'string'))];
  const all = [...extractIndicators(getIndicatorSection(content.slice(match[0].length)), urls).values()];
  const indicators = all.filter((indicator) => !indicator.informational);

  const sources = indicators.length === 0 ? [] : await Promise.all(urls.map(async (url, index) => {
    try {
      const source = prepareSource(await read(url));
      // A nearly empty page can still prove a match, but not a miss.
      return { number: index + 1, url, source, problem: source.length < MIN_TEXT_LENGTH ? 'almost no text' : null };
    } catch (error) {
      return { number: index + 1, url, source: null, problem: error instanceof Unread ? error.message : 'could not be processed' };
    }
  }));
  const unread = sources.filter((source) => source.problem);

  const results = indicators.map((indicator) => {
    if (indicator.kind === 'unknown') return { ...indicator, foundIn: [], status: 'unrecognized' };
    const foundIn = sources.filter(({ source }) => source && sourceContains(source, indicator)).map(({ number }) => number);
    return { ...indicator, foundIn, status: foundIn.length > 0 ? 'found' : unread.length > 0 ? 'unverified' : 'not found' };
  });
  return { sources, unread, results, informational: all.filter((indicator) => indicator.informational) };
}

function printReport(file, { sources, unread, results, informational }) {
  console.log(`\n${file}`);
  if (results.length === 0) console.log('  No network or file indicators in an Indicators of Compromise section.');
  for (const result of results) {
    const outcome = {
      found: `found in source ${result.foundIn.join(', ')}`,
      'not found': 'NOT FOUND in any cited source',
      unverified: `unverified: ${unread.length} source(s) could not be read`,
      unrecognized: 'not recognized: check this one by hand',
    }[result.status];
    console.log(`  ${result.kind.padEnd(8)} ${display(result.value)}  ${outcome}`);
  }
  if (informational.length > 0) {
    console.log(`  Not checked: ${informational.map(({ value }) => display(value)).join(', ')}`);
  }
  for (const { number, url, problem } of sources) {
    console.log(`  source ${number}: ${url.replace(/[^\x21-\x7E]/g, '?')}${problem ? `  (not read: ${problem})` : ''}`);
  }
}

async function main(argv) {
  if (argv.includes('--help') || argv.includes('-h')) {
    usage();
    return 0;
  }
  let fixtures = null;
  const files = [];
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === '--fixtures') {
      fixtures = argv[++i];
      if (!fixtures || !existsSync(fixtures)) {
        console.error('ERROR: --fixtures needs an existing folder');
        return 3;
      }
    } else if (argv[i].startsWith('--')) {
      console.error(`Unknown argument: ${argv[i]}`);
      return 3;
    } else files.push(argv[i]);
  }
  if (files.length === 0) {
    usage();
    return 3;
  }

  const read = fixtures ? async (url) => readFixture(fixtures, url) : (url) => fetchSource(url);
  const statuses = new Set();
  let broken = false;
  for (const file of files) {
    try {
      const report = await checkArticle(readFileSync(file, 'utf8'), { read });
      printReport(file, report);
      report.results.forEach((result) => statuses.add(result.status));
    } catch (error) {
      console.error(`\n${file}\n  ERROR: ${error.message.split('\n')[0]}`);
      broken = true;
    }
  }
  console.log('\nFound means the text is on a cited page. It does not prove that an indicator is malicious.');
  if (statuses.has('not found')) return 1;
  if (broken) return 3;
  return statuses.has('unverified') || statuses.has('unrecognized') ? 2 : 0;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  process.exitCode = await main(process.argv.slice(2));
}
