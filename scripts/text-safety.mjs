/**
 * text-safety.mjs — keeps article text to plain Markdown.
 *
 * An article can come from anyone, and its Markdown becomes a public page. These
 * checks reject text that would render as something other than what a reviewer
 * reads in the diff: raw HTML, hidden characters, and links that go elsewhere.
 *
 * There is no Markdown parser here. Code is recognised only where every parser
 * would agree that it is code; anything ambiguous is reported, not guessed at.
 */

const ASCII_PUNCTUATION = '[!-\\/:-@\\[-`{-~]';
const ASCII_PUNCTUATION_RE = new RegExp(ASCII_PUNCTUATION);
const ESCAPE_RE = new RegExp(`\\\\(${ASCII_PUNCTUATION})`, 'g');

/** Zero-width, bidirectional, control, tag and other characters that render as nothing. */
const INVISIBLE_RE = /[\u0000-\u0008\u000B-\u001F\u007F-\u009F\u00AD\u034F\u061C\u115F\u1160\u17B4\u17B5\u180B-\u180F\u200B\u200C\u200E\u200F\u2028-\u202E\u2060-\u206F\u3164\uFE00-\uFE0E\uFEFF\uFFA0\uFFF9-\uFFFB]|(?<![\p{Extended_Pictographic}#*0-9])\uFE0F|(?<![\p{Extended_Pictographic}\uFE0F\u{1F3FB}-\u{1F3FF}])\u200D|\u200D(?!\p{Extended_Pictographic})|[\u{1D173}-\u{1D17A}\u{E0000}-\u{E0FFF}]/gu;

/** HTML elements a reader could mistake for a placeholder are left out (path, name, version). */
const HTML_ELEMENT_RE = /<\/?(?:a|applet|audio|b|base|body|br|button|details|div|embed|em|font|form|frame|frameset|h[1-6]|head|hr|html|i|iframe|img|input|link|marquee|math|meta|noscript|object|p|pre|script|section|select|span|strong|style|svg|table|template|textarea|u|video)(?=[\s/>])/i;

/** Last labels that mean a file name or product, not a domain, when the text has no scheme. */
const NOT_A_TLD = new Set([
  'asp', 'aspx', 'bat', 'bin', 'cfg', 'cfm', 'class', 'cmd', 'conf', 'config', 'css', 'csv', 'dat', 'dll', 'dmg',
  'doc', 'docx', 'elf', 'env', 'exe', 'gif', 'gz', 'hta', 'htm', 'html', 'ini', 'iso', 'jar', 'jpg', 'js', 'json',
  'jsp', 'jspx', 'lnk', 'log', 'lua', 'mjs', 'msi', 'pdf', 'php', 'pkg', 'pl', 'plist', 'png', 'ps1', 'py', 'pyc',
  'rar', 'rb', 'rs', 'rtf', 'sh', 'so', 'sql', 'svg', 'sys', 'tar', 'tgz', 'tmp', 'toml', 'ts', 'txt', 'vbs',
  'war', 'whl', 'xls', 'xlsx', 'xml', 'yaml', 'yml', 'zip', 'md',
]);

const NAMED_ENTITIES = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: '\u00A0', colon: ':', sol: '/', bsol: '\\', period: '.',
  commat: '@', num: '#', Tab: '\t', NewLine: '\n', shy: '\u00AD', lrm: '\u200E', rlm: '\u200F', zwj: '\u200D',
  zwnj: '\u200C', ZeroWidthSpace: '\u200B', NoBreak: '\u2060', ApplyFunction: '\u2061', InvisibleTimes: '\u2062',
  InvisibleComma: '\u2063',
};

export function decodeEntities(text) {
  return text.replace(/&(?:#x([0-9a-f]{1,6})|#([0-9]{1,7})|([A-Za-z]+));/gi, (whole, hex, dec, name) => {
    if (name) return Object.hasOwn(NAMED_ENTITIES, name) ? NAMED_ENTITIES[name] : whole;
    const code = hex ? parseInt(hex, 16) : parseInt(dec, 10);
    return code > 0 && code <= 0x10FFFF ? String.fromCodePoint(code) : whole;
  });
}

function blank(text) {
  return text.replace(/[^\n]/g, ' ');
}

function excerpt(text) {
  const clean = text.replace(INVISIBLE_RE, '?').replace(/\s+/g, ' ').trim();
  return clean.length > 60 ? `${clean.slice(0, 60)}…` : clean;
}

function codePoint(char) {
  return `U+${char.codePointAt(0).toString(16).toUpperCase().padStart(4, '0')}`;
}

/** Blanks inline code spans in one line. A table row splits cells before spans, so spans with a bare | stay visible there. */
function maskInlineCode(line, inTable) {
  let out = '';
  let problem = null;
  let i = 0;
  while (i < line.length) {
    // A bare web address swallows a backslash or backtick, which then no longer escapes or quotes what follows.
    if (/[hw]/i.test(line[i]) && /^(?:https?:\/\/|www\.)[^\s<]*[`\\]/i.test(line.slice(i))) {
      problem = 'a web address runs into a backtick or backslash; put a space between them';
    }
    if (line[i] === '\\' && ASCII_PUNCTUATION_RE.test(line[i + 1] || '')) {
      out += line.slice(i, i + 2);
      i += 2;
      continue;
    }
    if (line[i] !== '`') {
      out += line[i];
      i += 1;
      continue;
    }
    const run = line.slice(i).match(/^`+/)[0];
    const closer = new RegExp(`(?<!\`)\`{${run.length}}(?!\`)`, 'g');
    closer.lastIndex = i + run.length;
    const close = closer.exec(line);
    if (!close) {
      problem = 'a backtick has no partner on the same line';
      out += run;
      i += run.length;
      continue;
    }
    const span = line.slice(i, close.index + run.length);
    out += inTable && /(?<!\\)\|/.test(span) ? span.replaceAll('`', ' ') : blank(span);
    i += span.length;
  }
  return { text: out, problem };
}

/**
 * Blanks code, keeping every offset and newline.
 * Returns the masked text and the lines where code can't be told from text.
 */
export function maskCode(body) {
  const lines = body.split('\n');
  const problems = [];
  const out = [];
  let fence = null;

  // A table row is any line in a block that holds a |---|---| delimiter row.
  const inTable = new Array(lines.length).fill(false);
  for (let start = 0; start < lines.length;) {
    let end = start;
    while (end < lines.length && lines[end].trim() !== '') end += 1;
    if (lines.slice(start, end).some((line) => /^[\s>|:*+-]*$/.test(line) && line.includes('-'))) {
      inTable.fill(true, start, end);
    }
    start = end + 1;
  }

  lines.forEach((line, index) => {
    if (fence) {
      if (line.trim() !== '' && line.match(/^ */)[0].length < fence.indent) {
        // A less-indented line can end the list item that holds the fence, and the fence with it.
        problems.push({ line: index + 1, message: 'text inside a code block must be indented at least as far as its opening line' });
        out.push(line);
        return;
      }
      if (fence.close.test(line)) fence = null;
      out.push(blank(line));
      return;
    }

    const open = line.match(/^( {0,3})(`{3,}(?=[^`]*$)|~{3,})/);
    if (open) {
      fence = {
        line: index + 1,
        indent: open[1].length,
        close: new RegExp(`^ {0,3}${open[2][0]}{${open[2].length},}[ \\t]*$`),
      };
      out.push(blank(line));
      return;
    }
    if (/^[\s>*+\-\d.)]*(?:`{3,}[^`]*$|~{3,})/.test(line)) {
      problems.push({ line: index + 1, message: 'start a code block on its own line, indented by at most 3 spaces' });
    }

    const { text, problem } = maskInlineCode(line, inTable[index]);
    if (problem) problems.push({ line: index + 1, message: problem });
    out.push(text);
  });

  if (fence) problems.push({ line: fence.line, message: 'code block is never closed' });
  return { text: out.join('\n'), problems };
}

function authorityProblem(authority, { strict }) {
  if (authority.includes('@')) return 'has a user name or password in the address';
  if (/(?:^|\.)xn--/i.test(authority)) return 'uses a punycode host';
  if (/[^\x00-\x7F]/.test(authority)) return 'uses non-ASCII letters in the host';
  if (strict && !/^(?:(?:[a-z0-9_](?:[a-z0-9_-]*[a-z0-9_])?\.)+[a-z][a-z0-9-]*|\d{1,3}(?:\.\d{1,3}){3})\.?(?::\d+)?$/i.test(authority)) {
    return 'has a malformed host';
  }
  return null;
}

/** Why a link target is not allowed, or null. The target is already unescaped and decoded. */
export function getTargetProblem(target, { image = false, webOnly = false } = {}) {
  if (/[\u0000-\u0020\\]/.test(target)) return 'has a space, control character or backslash';
  const web = target.match(/^https?:\/\/([^/?#]*)/i);
  if (image) return /^\/(?!\/)/.test(target) ? null : 'images must be served from this site (/path)';
  if (web) return authorityProblem(web[1], { strict: true });
  if (!webOnly && (/^\/(?!\/)/.test(target) || target.startsWith('#') || /^mailto:[^@]+@[^@]+$/i.test(target))) return null;
  return webOnly ? 'must be an http(s) URL' : 'must be http(s), mailto, a site path (/path) or a #fragment';
}

function hostOf(url) {
  return url.replace(/^https?:\/\//i, '').replace(/[/?#].*$/s, '').replace(/^www\./i, '').replace(/\.?(?::\d+)?$/, '').toLowerCase();
}

/** Link text that names a site must name the site the link opens. */
export function getLinkTextProblem(label, target) {
  const plain = decodeEntities(label.replace(ESCAPE_RE, '$1')).replace(/[*_`~<>"“”]/g, '').replace(/[。．｡]/g, '.');
  const targetHost = hostOf(target);
  const opens = (host) => targetHost === host || targetHost.endsWith(`.${host}`);
  if (/^https?:\/\//i.test(target)) {
    // An address anywhere in the text counts, whatever stands around it.
    for (const [address] of plain.matchAll(/(?:https?:\/\/|(?<![\p{L}\p{N}.-])www\.)[\p{L}\p{N}._-]+/giu)) {
      const host = hostOf(address.replace(/[._-]+$/, ''));
      if (!opens(host)) return `the text says ${excerpt(host)} but the link opens ${excerpt(targetHost)}`;
    }
  }
  const text = plain.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}/]+$/gu, '');
  const match = text.match(/^(https?:\/\/)?(?:[\p{L}\p{N}_-]+\.)+([\p{L}][\p{L}\p{N}-]+)(?::\d+)?(?:[/?#]\S*)?$/iu);
  if (!match) return null;
  if (!match[1] && (NOT_A_TLD.has(match[2].toLowerCase()) || /^ASP\.NET$/i.test(text))) return null;
  if (!/^https?:\/\//i.test(target)) return match[1] ? 'the text is a web address but the link is not' : null;
  const textHost = hostOf(text);
  if (opens(textHost)) return null;
  return `the text says ${excerpt(textHost)} but the link opens ${excerpt(targetHost)}`;
}

function cleanDestination(raw) {
  return decodeEntities(raw.replace(ESCAPE_RE, '$1'));
}

/** Reads a link destination that starts at `at`; returns the raw text. */
function readDestination(text, at) {
  let i = at;
  while (i < text.length && /\s/.test(text[i])) i += 1;
  const start = i;
  if (text[i] === '<') {
    const end = text.slice(i).search(/[>\n]/);
    return end === -1 ? text.slice(i + 1, i + 200) : text.slice(i + 1, i + end);
  }
  for (let depth = 0; i < text.length && !/\s/.test(text[i]); i += 1) {
    if (text[i] === '\\') i += 1;
    else if (text[i] === '(') depth += 1;
    else if (text[i] === ')' && depth-- === 0) break;
  }
  return text.slice(start, i);
}

/** Finds the [ that matches the ] at `close`; returns -1 when there is none in the same block. */
function findLabelStart(text, close) {
  let depth = 0;
  for (let i = close; i >= 0; i -= 1) {
    if (text[i] === '\n' && text[i - 1] === '\n') return -1;
    if (text[i - 1] === '\\') continue;
    if (text[i] === ']') depth += 1;
    else if (text[i] === '[' && (depth -= 1) === 0) return i;
  }
  return -1;
}

function checkLinks(body, masked, report) {
  const definitions = new Map();
  const labelKey = (label) => label.trim().replace(/\s+/g, ' ').toLowerCase();

  const check = (offset, rawTarget, { image, label }) => {
    const target = cleanDestination(rawTarget);
    const problem = getTargetProblem(target, { image });
    if (problem) report(image ? 'remote-image' : 'link-target', offset, `"${excerpt(target)}" ${problem}`);
    else if (!image && label !== undefined) {
      const mismatch = getLinkTextProblem(label, target);
      if (mismatch) report('link-text', offset, mismatch);
    }
  };

  for (const match of masked.matchAll(/^[ \t>*+\-\d.)]*\[(?!\^)((?:\\.|[^[\]\\])+)\]:[ \t]*\n?[ \t]*(<[^>\n]*>|\S+)/gm)) {
    const rawTarget = match[2].replace(/^<|>$/g, '');
    definitions.set(labelKey(match[1]), rawTarget);
    check(match.index, rawTarget, { image: false });
  }

  for (const match of masked.matchAll(/\]\(/g)) {
    const start = findLabelStart(masked, match.index);
    check(match.index, readDestination(masked, match.index + 2), {
      image: start > 0 && masked[start - 1] === '!',
      label: start === -1 ? undefined : body.slice(start + 1, match.index),
    });
  }

  if (definitions.size === 0) return;
  for (const match of masked.matchAll(/(!?)\[((?:\\.|[^[\]\\])+)\](?:\[([^[\]]*)\])?(?![(:])/g)) {
    const rawTarget = definitions.get(labelKey(match[3] || match[2]));
    if (rawTarget === undefined) continue;
    const start = match.index + match[1].length + 1;
    check(match.index, rawTarget, { image: match[1] === '!', label: body.slice(start, start + match[2].length) });
  }
}

/** Addresses that become links without any link syntax. */
function checkBareUrls(text, reportUrl) {
  for (const match of text.matchAll(/(?:\bhttps?:\/\/|(?<![\w./@-])www\.)[^\s<>"'`)]+/gi)) {
    const authority = match[0].replace(/^https?:\/\//i, '').replace(/[/?#].*$/s, '');
    const problem = authorityProblem(authority, { strict: false });
    if (problem) reportUrl(match.index, `"${excerpt(match[0])}" ${problem}`);
  }
}

function checkHtml(masked, report) {
  for (const match of masked.matchAll(new RegExp(`\\\\${ASCII_PUNCTUATION}|<(?=[A-Za-z/!?])`, 'g'))) {
    if (match[0] !== '<') continue;
    const rest = masked.slice(match.index, match.index + 2100);
    if (rest.startsWith('<!--')) {
      report('html-comment', match.index, 'HTML comment: readers never see it, so remove it');
      continue;
    }
    const autolink = rest.match(/^<([A-Za-z][A-Za-z0-9+.-]{1,31}):([^\s<>]*)>/);
    if (autolink) {
      const problem = getTargetProblem(`${autolink[1]}:${autolink[2]}`);
      if (problem) report('link-target', match.index, `"${excerpt(autolink[0])}" ${problem}`);
      continue;
    }
    if (/^<[^\s<>@()[\]\\,;:"]+@[A-Za-z0-9.-]+>/.test(rest)) continue;
    const tag = rest.match(/^<[^>\n]{0,59}>?/)[0];
    report('raw-html', match.index, `"${excerpt(tag)}" reads as an HTML tag; wrap it in backticks`);
  }
}

function checkFrontmatter(value, path, add) {
  if (Array.isArray(value)) {
    value.forEach((item, index) => checkFrontmatter(item, `${path}[${index}]`, add));
    return;
  }
  if (value && typeof value === 'object' && !(value instanceof Date)) {
    for (const [key, item] of Object.entries(value)) {
      checkFrontmatter(key, `${path} key`, add);
      checkFrontmatter(item, path ? `${path}.${key}` : key, add);
    }
    return;
  }
  if (typeof value !== 'string') return;

  for (const char of new Set(value.match(INVISIBLE_RE) || [])) {
    add('invisible-characters', path, `hidden character ${codePoint(char)}`);
  }
  if (value.includes('<!--')) add('html-comment', path, 'HTML comment');
  const tag = value.match(HTML_ELEMENT_RE);
  if (tag) add('raw-html', path, `HTML tag "${excerpt(tag[0])}"`);

  if (/(?:^|\.)(?:url|archiveUrl)$/.test(path)) {
    const problem = getTargetProblem(value, { webOnly: true });
    if (problem) add('link-target', path, `"${excerpt(value)}" ${problem}`);
    return;
  }
  if (path === 'logo') {
    const problem = getTargetProblem(value, { image: true });
    if (problem) add('remote-image', path, `"${excerpt(value)}" ${problem}`);
    return;
  }
  if (/^\s*(?:javascript|vbscript|data):/i.test(value)) add('link-target', path, `"${excerpt(value)}" is a script or data address`);
  checkBareUrls(value, (_, message) => add('link-target', path, message));
}

const TEXT_SAFETY_RULES = [
  ['mdx', 'Plain .md file, not .mdx'],
  ['code-markers', 'Code markers are paired'],
  ['raw-html', 'No raw HTML outside code'],
  ['html-comment', 'No HTML comments'],
  ['invisible-characters', 'No hidden or bidirectional characters'],
  ['link-target', 'Link targets are safe'],
  ['link-text', 'Link text matches its target'],
  ['remote-image', 'No remote images'],
];

/** Returns [{ rule, name, issues }] for every text rule. */
export function getTextSafetyIssues({ file = '', frontmatter = {}, body, content, lineOffset = 0 }) {
  const found = new Map(TEXT_SAFETY_RULES.map(([rule]) => [rule, new Set()]));
  const add = (rule, where, message) => found.get(rule).add(`${where}: ${message}`);

  if (/\.mdx$/i.test(file)) add('mdx', 'file', '.mdx can run code at build time; rename it to .md');

  const { text: masked, problems } = maskCode(body);
  for (const problem of problems) add('code-markers', `line ${problem.line + lineOffset}`, problem.message);

  const lineAt = (offset) => `line ${body.slice(0, offset).split('\n').length + lineOffset}`;
  const report = (rule, offset, message) => add(rule, lineAt(offset), message);
  checkHtml(masked, report);
  checkLinks(body, masked, report);
  checkBareUrls(masked, (offset, message) => report('link-target', offset, message));

  // Hidden characters are rejected everywhere, code included.
  for (const match of content.matchAll(INVISIBLE_RE)) {
    add('invisible-characters', `line ${content.slice(0, match.index).split('\n').length}`, `hidden character ${codePoint(match[0])}`);
  }
  for (const match of masked.matchAll(/&(?:#x[0-9a-f]+|#\d+|[A-Za-z]+);/gi)) {
    for (const char of decodeEntities(match[0]).match(INVISIBLE_RE) || []) {
      report('invisible-characters', match.index, `hidden character ${codePoint(char)} written as ${match[0]}`);
    }
  }
  checkFrontmatter(frontmatter, '', add);

  return TEXT_SAFETY_RULES.map(([rule, name]) => ({ rule, name, issues: [...found.get(rule)] }));
}
