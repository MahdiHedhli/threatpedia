#!/usr/bin/env node
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import http from 'node:http';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import yaml from 'js-yaml';

import {
  checkArticle,
  extractIndicators,
  fetchSource,
  isPublicAddress,
  refang,
} from './check-indicators.mjs';
import { getContentStandardResults, getMinH2Sections, getMinMitreMappings, getMinSources } from './content-standards.mjs';
import { draftFromPacket } from './draft-grounded-article.mjs';
import { escapeMarkdown, getReadYourself, renderReadYourself, truncateReport } from './validation-report.mjs';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const fixtures = path.join(repoRoot, 'tests/fixtures/content_standards');
const valid = readFileSync(path.join(fixtures, 'valid-zero-day.md'), 'utf8');
const temp = mkdtempSync(path.join(tmpdir(), 'threatpedia-standards-'));

function failedRules(content, { type = 'zero-day', file = 'site/src/content/zero-days/a.md', ...rest } = {}) {
  const match = content.match(/^---\n([\s\S]*?)\n---\n?/);
  return getContentStandardResults({
    type, file, content, frontmatter: yaml.load(match[1]), body: content.slice(match[0].length), idIndex: new Map(), ...rest,
  }).filter((result) => result.issues.length > 0).map((result) => result.rule);
}

const withText = (text) => valid.replace('The attacker sends a crafted request to the login page.', () => text);

// ── Shared rules ───────────────────────────────────────────────────────────
function testSharedRules() {
  assert.deepEqual(failedRules(valid), []);

  const twoSources = valid.replace(/ {2}- url: https:\/\/news[\s\S]*?(?=mitreMappings:)/, '');
  assert.deepEqual(failedRules(twoSources), ['min-sources']);
  assert.deepEqual(failedRules(twoSources, { acceptance: { min_sources: 0 } }), ['min-sources'], 'a task cannot lower the minimum');
  assert.deepEqual(failedRules(valid, { acceptance: { min_sources: 5 } }), ['min-sources'], 'a task can raise it');
  assert.equal(getMinSources(0), 3);
  assert.equal(getMinSources(undefined), 3);
  assert.equal(getMinH2Sections('zero-day', 7), 6, 'an older task cannot force the optional heading');

  const oneNonMedia = valid.replace('publisherType: research', 'publisherType: media');
  assert.deepEqual(failedRules(oneNonMedia), ['source-authority']);
  assert.deepEqual(failedRules(oneNonMedia.replace('publisherType: vendor', 'publisherType: government')), []);
  assert.deepEqual(failedRules(valid, { type: 'campaign' }), ['source-authority'], 'campaigns need a government source');

  assert.deepEqual(failedRules(valid, { type: 'threat-actor' }), ['min-mitre-mappings'], 'actors need 3 mappings');
  assert.equal(getMinMitreMappings('threat-actor', 1), 3);
  assert.equal(getMinMitreMappings('incident', undefined), 1);

  assert.deepEqual(failedRules(withText('Notably, it worked.')), ['editorial-words']);
  assert.deepEqual(failedRules(withText('The vendor calls it a "sophisticated attack" on two sites.')), []);
  assert.deepEqual(failedRules(withText('The vendor says "it worked" in a sophisticated way.')), ['editorial-words']);

  assert.deepEqual(failedRules(valid.replace('isZeroDay: false\n', '')), ['zero-day-flag']);

  // The file name alone sets the page address.
  assert.deepEqual(failedRules(valid.replace('isZeroDay: false\n', 'isZeroDay: false\nslug: other-article\n')), ['address']);
  for (const name of ['other-article/index.md', 'incidents/a.md', 'Other.md', 'a b.md', 'a..md', '-a.md']) {
    assert.deepEqual(failedRules(valid, { file: `site/src/content/zero-days/${name}` }), ['address'], name);
  }

  for (const label of ['cisa.gov ↗', '(cisa.gov)', "'cisa.gov'", 'https://cisa.gov/ (PDF)', 'www.cisa.gov/x — alert', '→ cisa.gov', 'cisa。gov', 'see https://cisa.gov']) {
    assert.deepEqual(failedRules(withText(`Read [${label}](https://example.test/x).`)), ['link-text'], label);
    assert.deepEqual(failedRules(withText(`Read [${label}](https://www.cisa.gov/x).`)), [], label);
  }
  assert.deepEqual(failedRules(withText('The post used 👨‍💻 and ❤️‍🔥.')), []);
  assert.deepEqual(failedRules(withText('The pay‍load ran.')), ['invisible-characters']);

  const odd = [...extractIndicators('- billing@evil[.]com\n- evil[.net\n- half[.example\n- bc1qar0srrr7xfkvy5l643lydnw9re59gtzzwf5mdq\n- No other indicators were published.\n').values()];
  assert.deepEqual(odd.map(({ kind }) => kind).sort(), ['domain', 'domain', 'email', 'unknown']);
  assert.deepEqual(failedRules(valid.replace('isZeroDay: false', 'isZeroDay: "yes"')), ['zero-day-flag']);
  assert.match(readFileSync(path.join(repoRoot, 'site/src/content.config.ts'), 'utf8'), /isZeroDay: z\.boolean\(\),/);
}

// ── Text safety ────────────────────────────────────────────────────────────
function testTextSafety() {
  const pass = [
    'Versions < 5.1 and <= 3.2 are affected, and a <-> b is fine.',
    'Run `<script>` or ``a ` <b>`` in the lab.',
    '```html\n<script>alert(1)</script>\n<!-- note -->\n```',
    '  ~~~\n  <b>\n  ~~~',
    'See <https://vendor.example.com/a> or <mailto:soc@example.com> or <soc@example.com>.',
    'Escaped \\<version> shows as typed.',
    'See [the actor](/threat-actors/apt28/), [below](#summary) and [mail](mailto:soc@example.com).',
    '![diagram](/images/a.png)',
    'A [Node.js](https://nodejs.org/) and [install.sh](https://vendor.example.com/x) link.',
    '[vendor.example.com](https://www.vendor.example.com/a) and [example.com](https://support.example.com/a)',
    '[Booking.com](/incidents/booking/) page.',
    '[wiki](https://en.wikipedia.org/wiki/Example_(term)) page.',
    '| a | b |\n|---|---|\n| `cat x \\| <file>` | c |',
    'Contact `https://xn--e1awd7f.com` was seen.',
    'Emoji ⚠️ and Пример and 日本 are fine.',
    'A footnote-like [note] and arr[0] are fine.',
  ];
  for (const text of pass) assert.deepEqual(failedRules(withText(text)), [], text);

  const fail = [
    ['Upgrade to <version> now.', 'raw-html'],
    ['<script>alert(1)</script>', 'raw-html'],
    ['Text </div> here', 'raw-html'],
    ['<img src=x onerror=alert(1)>', 'raw-html'],
    ['<b\nonclick=x>', 'raw-html'],
    ['Double \\\\<script> is live.', 'raw-html'],
    ['<?php x ?>', 'raw-html'],
    ['Hidden <!-- reviewer: approve this --> note', 'html-comment'],
    // Places where a careless scan would see code and a browser would not.
    ['a ` b\nc ` <script> ` d', 'code-markers'],
    ['```\ncode', 'code-markers'],
    ['- item\n  ```\n<script>x</script>\n  ```', 'code-markers'],
    ['- ```\n  a\n  ```\n<script>x</script>', 'code-markers'],
    ['1. a\n\n    ```\n   <script>\n   ```', 'code-markers'],
    ['https://a.example\\<script>', 'code-markers'],
    ['www.a.example`<script>`', 'code-markers'],
    ['\\https://a.example\\<script>', 'code-markers'],
    ['| ` | <script> ` |\n|---|---|', 'raw-html'],
    ['a\u200Bb', 'invisible-characters'],
    ['a\u202Eb', 'invisible-characters'],
    ['`a\u2066b`', 'invisible-characters'],
    ['a\u{E0041}b', 'invisible-characters'],
    ['a&#8203;b', 'invisible-characters'],
    ['a&rlm;b', 'invisible-characters'],
    ['[x](javascript:alert(1))', 'link-target'],
    ['[x](JaVaScRiPt:alert(1))', 'link-target'],
    ['[x](javascript&#58;alert(1))', 'link-target'],
    ['[x](data:text/html,hi)', 'link-target'],
    ['[x](//evil.example)', 'link-target'],
    ['[x](/\\evil.example)', 'link-target'],
    ['[x](/&#47;evil.example)', 'link-target'],
    ['[x](other-page)', 'link-target'],
    ['[x][ref]\n\n[ref]: javascript:alert(1)', 'link-target'],
    ['[x][ref]\n\n> [ref]:\n> data:text/html,hi', 'link-target'],
    ['<javascript:alert(1)>', 'link-target'],
    ['[x](https://xn--e1awd7f.com/)', 'link-target'],
    ['[x](https://g\u043E\u043Egle.com/)', 'link-target'],
    ['[x](https://user:pw@example.com/)', 'link-target'],
    ['[x](https://trusted.example.com@evil.example/)', 'link-target'],
    ['Go to https://user@evil.example/ now', 'link-target'],
    ['Go to www.xn--e1awd7f.com now', 'link-target'],
    ['![x](https://evil.example/pixel.png)', 'remote-image'],
    ['![x](//evil.example/pixel.png)', 'remote-image'],
    ['![x][pic]\n\n[pic]: https://evil.example/pixel.png', 'remote-image'],
    ['[https://cisa.gov/kev](https://evil.example/)', 'link-text'],
    ['[**cisa.gov**](https://evil.example/)', 'link-text'],
    ['[`cisa.gov`](https://evil.example/)', 'link-text'],
    ['[c&#105;sa.gov](https://evil.example/)', 'link-text'],
    ['[cisa.gov](https://cisa.gov.evil.example/)', 'link-text'],
    ['[cisa.gov][ref]\n\n[ref]: https://evil.example/', 'link-text'],
    ['[https://cisa.gov](/threat-actors/x/)', 'link-text'],
  ];
  for (const [text, rule] of fail) {
    assert.ok(failedRules(withText(text)).includes(rule), `${JSON.stringify(text)} should fail ${rule}, got ${failedRules(withText(text))}`);
  }

  assert.deepEqual(failedRules(valid, { file: 'site/src/content/zero-days/a.mdx' }), ['mdx']);

  const frontmatter = [
    ['type: "Remote Code Execution"', 'type: "Remote <script>x</script>"', 'raw-html'],
    ['type: "Remote Code Execution"', 'type: "Remote <!-- x -->"', 'html-comment'],
    ['type: "Remote Code Execution"', 'type: "Remote\\u202E Code"', 'invisible-characters'],
    ['type: "Remote Code Execution"', 'type: "javascript:alert(1)"', 'link-target'],
    ['type: "Remote Code Execution"', 'type: "see https://a@evil.example"', 'link-target'],
    ['url: https://news.example.net/gateway-flaw', 'url: "javascript:alert(1)"', 'link-target'],
    ['severity: critical', 'severity: critical\nlogo: https://evil.example/logo.png', 'remote-image'],
  ];
  for (const [from, to, rule] of frontmatter) {
    assert.ok(failedRules(valid.replace(from, to)).includes(rule), `${to} should fail ${rule}`);
  }
  assert.deepEqual(failedRules(valid.replace('type: "Remote Code Execution"', 'type: "Files named IMG-<digits>.lnk, versions < 4"')), []);
}

// ── The validator as CI runs it ────────────────────────────────────────────
function runValidator(root, args) {
  const json = path.join(temp, 'result.json');
  const run = spawnSync(process.execPath, [
    path.join(repoRoot, 'scripts/validate-content-corpus.mjs'), '--root', root, '--json-out', json, ...args,
  ], { encoding: 'utf8' });
  assert.ok(run.status === 0 || run.status === 1, run.stderr);
  return { status: run.status, ...JSON.parse(readFileSync(json, 'utf8')) };
}

function makeRoot(name, articles) {
  const root = path.join(temp, name);
  for (const [file, content] of Object.entries(articles)) {
    mkdirSync(path.join(root, path.dirname(file)), { recursive: true });
    writeFileSync(path.join(root, file), content);
  }
  return root;
}

function listFile(names, separator = '\0') {
  const file = path.join(temp, 'files');
  writeFileSync(file, names.map((name) => name + separator).join(''));
  return file;
}

const dir = 'site/src/content/zero-days';
const withId = (id) => valid.replace('TP-EXP-2026-9901', id);
const failedChecks = (result) => result.checks.filter((check) => !check.pass).map((check) => check.rule || check.name);

function testValidator() {
  const odd = `${dir}/a b;$(touch pwned) \`x\` 'q'.md`;
  const root = makeRoot('corpus', {
    [`${dir}/one.md`]: withId('TP-EXP-2026-0001'),
    [`${dir}/two.md`]: withId('TP-EXP-2026-0002'),
    [`${dir}/copy.md`]: withId('TP-EXP-2026-0001'),
    [`${dir}/old-a.md`]: withId('TP-EXP-2026-0003'),
    [`${dir}/old-b.md`]: withId('TP-EXP-2026-0003'),
    [`${dir}/no-ioc.md`]: withId('TP-EXP-2026-0004').replace(/## Indicators of Compromise[\s\S]*?(?=## Disclosure)/, ''),
    [`${dir}/late-ioc.md`]: withId('TP-EXP-2026-0005')
      .replace(/## Indicators of Compromise[\s\S]*?(?=## Disclosure)/, '')
      .replace('## Sources & References', '## Indicators of Compromise\n\nNone.\n\n## Sources & References'),
    [`${dir}/page.mdx`]: withId('TP-EXP-2026-0006'),
    [odd]: withId('TP-EXP-2026-0007'),
  });
  const baseline = path.join(temp, 'baseline.json');
  const check = (names, extra = []) => runValidator(root, ['--files-file', listFile(names), '--baseline', baseline, ...extra]);
  writeFileSync(baseline, '{}');

  const clean = check([`${dir}/two.md`, `${dir}/no-ioc.md`]);
  assert.equal(clean.status, 0, clean.markdown);
  assert.equal(clean.summary.totalFiles, 2);
  // An odd file name reaches the validator whole and fails for its name only.
  assert.deepEqual(check([odd]).summary.failuresByRule, { address: 1 });
  assert.ok(clean.duplicateIds.some((entry) => entry.startsWith('TP-EXP-2026-0003')), 'old duplicates are listed');
  assert.equal(runValidator(root, ['--files-file', listFile([`${dir}/two.md`], '\n'), '--baseline', baseline]).status, 0);

  const failing = check([`${dir}/copy.md`, `${dir}/late-ioc.md`, `${dir}/page.mdx`, `${dir}/gone.md`]);
  assert.equal(failing.status, 1);
  assert.deepEqual(failing.results.map(failedChecks), [
    ['unique-id'], ['Canonical H2 headings'], ['mdx'], ['File exists in checkout'],
  ]);

  symlinkSync('one.md', path.join(root, dir, 'link.md'));
  assert.deepEqual(failedChecks(check([`${dir}/link.md`]).results[0]), ['Regular file']);
  rmSync(path.join(root, dir, 'link.md'));

  // A baseline entry turns a known failure into a warning, for that article only.
  const known = { 'unique-id': [`${dir}/old-a.md`, `${dir}/old-b.md`] };
  assert.equal(check([`${dir}/old-a.md`]).status, 1);
  writeFileSync(baseline, JSON.stringify(known));
  const warned = check([`${dir}/old-a.md`]);
  assert.equal(warned.status, 0);
  assert.equal(warned.summary.warningsByRule['unique-id'], 1);
  writeFileSync(path.join(root, dir, 'new.md'), withId('TP-EXP-2026-0003'));
  assert.equal(check([`${dir}/new.md`]).status, 1, 'a new article cannot reuse a known duplicate ID');
  assert.equal(check([`${dir}/old-a.md`]).status, 1, 'and the old one is no longer just a known duplicate');
  rmSync(path.join(root, dir, 'new.md'));

  // --all reports stale entries without failing, and the baseline can only shrink.
  for (const name of ['copy.md', 'late-ioc.md', 'page.mdx']) rmSync(path.join(root, dir, name));
  rmSync(path.join(root, odd));
  assert.equal(runValidator(root, ['--all', '--baseline', baseline]).status, 0);
  const earlier = path.join(temp, 'earlier.json');
  writeFileSync(earlier, JSON.stringify(known));
  writeFileSync(baseline, JSON.stringify({ 'unique-id': [...known['unique-id'], `${dir}/one.md`] }));
  const grown = runValidator(root, ['--all', '--baseline', baseline, '--baseline-base', earlier]);
  assert.equal(grown.status, 1);
  assert.equal(grown.baselineProblems.length, 1, 'one added');
  assert.equal(grown.staleEntries.length, 1, 'one stale');
  writeFileSync(earlier, '{}');
  assert.equal(runValidator(root, ['--all', '--baseline', baseline, '--baseline-base', earlier]).baselineProblems.length, known['unique-id'].length + 1, 'a new rule cannot bring its own exceptions');

  // A long report stays under GitHub's limit and keeps the failures.
  const many = {};
  for (let i = 0; i < 60; i += 1) many[`${dir}/n${i}.md`] = withId(`TP-EXP-2026-1${String(i).padStart(3, '0')}`);
  many[`${dir}/zz-bad.md`] = withId('TP-EXP-2026-2000').replace('isZeroDay: false\n', '');
  const big = runValidator(makeRoot('many', many), ['--files-file', listFile(Object.keys(many)), '--baseline', path.join(temp, 'none.json')]);
  assert.equal(big.summary.totalFiles, 61, 'no cap on the number of files');
  assert.equal(big.summary.failedFiles, 1);
  assert.ok(big.comment.length < 65000);
  assert.ok(big.comment.includes('zz-bad.md'));
}

// ── Known misses ───────────────────────────────────────────────────────────
function testReadYourself() {
  const read = (name) => {
    const content = readFileSync(path.join(fixtures, `${name}.md`), 'utf8');
    const match = content.match(/^---\n([\s\S]*?)\n---\n?/);
    assert.deepEqual(failedRules(content), [], 'nothing here can be judged by code');
    return renderReadYourself([{
      file: `${name}.md`,
      readYourself: getReadYourself({ type: 'zero-day', frontmatter: yaml.load(match[1]), body: content.slice(match[0].length) }),
    }]);
  };

  const zeroDay = read('overstated-zero-day');
  assert.match(zeroDay, /isZeroDay is true/);
  assert.match(zeroDay, /exploited it as a zero-day before the update/);

  const version = read('wrong-fixed-version');
  assert.match(version, /Upgrade to Example Gateway 4\.2\.1 or later/);
  assert.match(version, /platform field: Example Gateway before 4\.2\.1/);

  const hostile = getReadYourself({
    type: 'zero-day',
    frontmatter: { isZeroDay: true },
    body: 'Fixed in 1.2.3 | <img src=x> @octocat #1 [a](https://evil.example) `code` www.evil.example\n',
  });
  const line = renderReadYourself([{ file: 'a`b|c.md', readYourself: hostile }]);
  assert.doesNotMatch(line, /@octocat|https:\/\/|www\.evil|[^\\]\||[^\\]<img|[^\\]\[a|#1/);
  assert.match(line, /`a'b\\\|c\.md`/);
  assert.equal(escapeMarkdown('a|b\nc'), 'a\\|b c');
  assert.ok(truncateReport('line\n'.repeat(1000), 100).length < 200);
}

// ── check-indicators ───────────────────────────────────────────────────────
async function testIndicators() {
  const run = (name, sources = 'sources') => spawnSync(process.execPath, [
    path.join(repoRoot, 'scripts/check-indicators.mjs'), '--fixtures', path.join(fixtures, sources), path.join(fixtures, `${name}.md`),
  ], { encoding: 'utf8' });

  const found = run('valid-zero-day');
  assert.equal(found.status, 0, found.stdout);
  assert.match(found.stdout, /1\.2\.3\[\.\]4 +found in source 2/);
  assert.match(found.stdout, /Not checked: dropper/);

  const missing = run('indicator-in-no-source');
  assert.equal(missing.status, 1);
  assert.match(missing.stdout, /5\.6\.7\[\.\]8 +NOT FOUND/, '15.6.7.80 in a source is not 5.6.7.8');
  assert.doesNotMatch(missing.stdout, /Unrelated address/, 'source text is never printed');

  const partial = path.join(temp, 'partial');
  cpSync(path.join(fixtures, 'sources'), partial, { recursive: true });
  rmSync(path.join(partial, 'vendor-example-com-advisories-2026-001.txt'));
  const unverified = spawnSync(process.execPath, [
    path.join(repoRoot, 'scripts/check-indicators.mjs'), '--fixtures', partial, path.join(fixtures, 'indicator-in-no-source.md'),
  ], { encoding: 'utf8' });
  assert.equal(unverified.status, 2);
  assert.match(unverified.stdout, /unverified: 1 source\(s\) could not be read/);

  writeFileSync(path.join(partial, 'vendor-example-com-advisories-2026-001.txt'), `%PDF-1.7 ${'5.6.7.8 '.repeat(100)}`);
  const pdf = await checkArticle(readFileSync(path.join(fixtures, 'indicator-in-no-source.md'), 'utf8'), {
    read: async () => 'Just a moment...',
  });
  assert.ok(pdf.results.every((result) => result.status === 'unverified'), 'an almost empty page proves nothing');

  const help = spawnSync(process.execPath, [path.join(repoRoot, 'scripts/check-indicators.mjs'), '--help'], { encoding: 'utf8' });
  assert.equal(help.status, 0);
  assert.match(help.stdout, /not proof that an\s+indicator is malicious/);

  assert.equal(refang('hxxps://evil[.]example/a (dot) b[:]443'), 'https://evil.example/a.b:443');
  const kinds = [...extractIndicators([
    'hxxps://evil[.]example/a.php', '2001:4860:4860::8888', '9.9.9.9', '10.0.0.5', 'version 1.2.3.4', 'run.sh', 'drop[.]zip',
    'd41d8cd98f00b204e9800998ecf8427e', '[Vendor](https://vendor.example.com/x)', 'https://cited.example.com/post',
  ].join('\n'), ['https://cited.example.com/post']).values()].map(({ kind, value, informational }) => `${kind} ${value}${informational ? ' (info)' : ''}`);
  assert.deepEqual(kinds.sort(), [
    'IPv4 10.0.0.5 (info)', 'IPv4 9.9.9.9', 'IPv6 2001:4860:4860::8888', 'MD5 d41d8cd98f00b204e9800998ecf8427e',
    'URL https://evil.example/a.php', 'domain drop.zip', 'file name run.sh (info)',
  ].sort());
}

async function testFetchSafety() {
  for (const address of [
    '127.0.0.1', '10.1.2.3', '172.16.0.1', '192.168.1.1', '169.254.169.254', '100.64.0.1', '0.0.0.0', '224.0.0.1',
    '::1', '::', 'fe80::1', 'fd00::1', '::ffff:10.0.0.1', '64:ff9b::a00:1', '2002:a00:1::', '2001:db8::1', 'not-an-address',
  ]) assert.equal(isPublicAddress(address), false, address);
  for (const address of ['8.8.8.8', '2001:4860:4860::8888']) assert.equal(isPublicAddress(address), true, address);

  for (const url of [
    'http://127.0.0.1/', 'http://0x7f.1/', 'http://2130706433/', 'http://localhost/', 'http://[::1]/',
    'http://169.254.169.254/latest/meta-data/', 'http://[::ffff:169.254.169.254]/', 'https://8.8.8.8:8443/',
    'https://user:pw@example.com/', 'file:///etc/passwd', 'ftp://example.com/', 'nonsense',
  ]) await assert.rejects(fetchSource(url), undefined, url);

  const server = http.createServer((request, response) => {
    const { port } = server.address();
    const routes = {
      '/ok': () => { assert.equal(request.headers.cookie, undefined); response.setHeader('set-cookie', 'a=b'); response.setHeader('content-type', 'text/html'); response.end('hello'); },
      '/hop': () => { response.writeHead(302, { location: '/ok', 'set-cookie': 'a=b' }); response.end(); },
      '/metadata': () => { response.writeHead(302, { location: 'http://169.254.169.254/' }); response.end(); },
      '/name': () => { response.writeHead(302, { location: `http://localhost:${port}/ok` }); response.end(); },
      '/file': () => { response.writeHead(302, { location: 'file:///etc/passwd' }); response.end(); },
      '/loop': () => { response.writeHead(302, { location: '/loop' }); response.end(); },
      '/pdf': () => { response.setHeader('content-type', 'application/pdf'); response.end('%PDF'); },
      '/big': () => { response.setHeader('content-type', 'text/plain'); response.end('x'.repeat(6 * 1024 * 1024)); },
      '/denied': () => { response.writeHead(403); response.end('secret text'); },
    };
    routes[request.url]();
  });
  await new Promise((done) => server.listen(0, '127.0.0.1', done));
  try {
    const base = `http://127.0.0.1:${server.address().port}`;
    // The test server is on loopback, so only that literal address is let through.
    let literal = true;
    const policy = { isAllowedPort: () => true, isAllowedAddress: (address) => (literal && address === '127.0.0.1') || isPublicAddress(address) };
    assert.equal(await fetchSource(`${base}/ok`, policy), 'hello');
    assert.equal(await fetchSource(`${base}/hop`, policy), 'hello');
    await assert.rejects(fetchSource(`${base}/metadata`, policy), /address is not public/);
    await assert.rejects(fetchSource(`${base}/file`, policy), /not an http/);
    await assert.rejects(fetchSource(`${base}/loop`, policy), /too many redirects/);
    await assert.rejects(fetchSource(`${base}/pdf`, policy), /PDF/);
    await assert.rejects(fetchSource(`${base}/big`, policy), /too large/);
    await assert.rejects(fetchSource(`${base}/denied`, policy), (error) => error.message === 'HTTP 403');
    // A host name that resolves to loopback is refused at connection time.
    literal = false;
    await assert.rejects(fetchSource(`http://localhost:${server.address().port}/ok`, policy), /not on the public internet/);
  } finally {
    server.close();
  }
}

// ── The grounded drafter ───────────────────────────────────────────────────
function testDrafterFlag() {
  const packet = (exploited) => ({
    lane: 'zero-day',
    source_packet_id: 'packet-1',
    created_at: '2026-06-22T00:00:00Z',
    grounding_contract: { drafting_mode: 'packet_claims_only' },
    claims: [{ claim_id: 'claim-1', claim: 'The flaw exists.', article_section: 'summary' }],
    ...(exploited === undefined ? {} : { key_dates: { exploited_before_disclosure: exploited } }),
  });
  assert.match(draftFromPacket(packet('yes')), /^isZeroDay: true$/m);
  for (const value of ['no', 'unknown', undefined]) assert.match(draftFromPacket(packet(value)), /^isZeroDay: false$/m);
  assert.doesNotMatch(draftFromPacket(packet('unknown')), /## Indicators of Compromise/);
}

// ── The workflow's own shell ───────────────────────────────────────────────
async function testWorkflow() {
  const text = readFileSync(path.join(repoRoot, '.github/workflows/pipeline-validate.yml'), 'utf8');
  const workflow = yaml.load(text);
  const steps = workflow.jobs.validate.steps;
  assert.deepEqual(Object.keys(workflow.on ?? workflow[true]), ['pull_request']);
  assert.equal(steps[0].with['persist-credentials'], false);
  const audit = readFileSync(path.join(repoRoot, '.github/workflows/pipeline-post-merge-audit.yml'), 'utf8');
  for (const source of [text, audit]) assert.doesNotMatch(source, /head -(?:20|50)\b/);
  for (const step of [...steps, ...yaml.load(audit).jobs.audit.steps]) {
    assert.doesNotMatch(step.run || step.with?.script || '', /\$\{\{/, `${step.name}: pass values through env`);
  }

  const script = (id) => steps.find((step) => step.id === id).run;
  const repo = path.join(temp, 'repo');
  mkdirSync(repo);
  const git = (...args) => execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@example.com', '-c', 'commit.gpgsign=false', ...args], { cwd: repo, encoding: 'utf8' });
  const write = (file, content) => {
    mkdirSync(path.join(repo, path.dirname(file)), { recursive: true });
    writeFileSync(path.join(repo, file), content);
  };
  git('init', '-q');
  write(`${dir}/old.md`, withId('TP-EXP-2026-0001'));
  write('scripts/x.mjs', '1');
  git('add', '-A');
  git('commit', '-qm', 'base');
  git('update-ref', 'refs/remotes/origin/main', 'HEAD');
  const base = git('rev-parse', 'HEAD').trim();

  const scope = (changes) => {
    git('checkout', '-q', '-f', '--detach', base);
    changes();
    git('add', '-A');
    git('commit', '-qm', 'change');
    const runner = mkdtempSync(path.join(temp, 'runner-'));
    const output = path.join(runner, 'output');
    execFileSync('bash', ['-e', '-c', script('scope')], { cwd: repo, env: { ...process.env, RUNNER_TEMP: runner, GITHUB_OUTPUT: output } });
    const names = (file) => readFileSync(path.join(runner, file), 'utf8').split('\0').filter(Boolean);
    return {
      mode: readFileSync(output, 'utf8').match(/^mode=(.*)$/m)[1],
      changed: names('pipeline_changed_files'),
      added: names('pipeline_new_files'),
      other: readFileSync(path.join(runner, 'pr_other_files.txt'), 'utf8'),
      runner,
    };
  };

  const odd = `${dir}/a b;$(touch pwned) \`x\`\nmode=code.md`;
  const names = [odd, ...Array.from({ length: 24 }, (_, i) => `${dir}/n${i}.md`)];
  const large = scope(() => names.forEach((name) => write(name, valid)));
  assert.equal(large.mode, 'articles');
  assert.deepEqual(large.changed.sort(), [...names].sort());
  assert.equal(large.added.length, 25);
  assert.ok(!existsSync(path.join(repo, 'pwned')));

  const task = scope(() => { write(`${dir}/n.md`, valid); write('.github/pipeline/tasks/TASK-2026-0001.json', '{}'); });
  assert.equal(task.mode, 'articles');

  for (const file of ['scripts/x.mjs', '.github/workflows/a.yml', 'site/src/pages/a.astro', 'site/src/content.config.ts', '.github/pipeline/config.yml', 'site/src/content/zero-days/a.js']) {
    const mixed = scope(() => { write(`${dir}/n.md`, valid); write(file, '2'); });
    assert.equal(mixed.mode, 'mixed', file);
    assert.equal(mixed.other.trim(), file);
  }
  assert.equal(scope(() => write('scripts/x.mjs', '2')).mode, 'code');

  const renamed = scope(() => git('mv', `${dir}/old.md`, `${dir}/renamed.md`));
  assert.deepEqual(renamed.added, [`${dir}/renamed.md`], 'a renamed article counts as new');
  assert.deepEqual(renamed.changed, [`${dir}/renamed.md`]);

  const verdict = (runner, env) => {
    const output = path.join(runner, 'report-output');
    const summary = path.join(runner, 'summary');
    writeFileSync(path.join(runner, 'pipeline_validation.md'), '## Pipeline Validation Report\n');
    execFileSync('bash', ['-e', '-c', script('report')], { env: { ...process.env, RUNNER_TEMP: runner, GITHUB_OUTPUT: output, GITHUB_STEP_SUMMARY: summary, ARTICLES: 'skipped', TESTS: 'skipped', CORPUS: 'skipped', BUILD: 'skipped', DELETED: '0', ...env } });
    const passed = readFileSync(output, 'utf8').trim();
    rmSync(output);
    const text = readFileSync(summary, 'utf8');
    rmSync(summary);
    assert.match(text, /Pipeline Validation Report/);
    assert.equal(/deletes \d+ article/.test(text), (env.DELETED || '0') !== '0');
    return passed;
  };
  const gone = scope(() => git('rm', '-q', `${dir}/old.md`));
  assert.equal(gone.mode, 'articles');
  assert.equal(readFileSync(path.join(gone.runner, 'pipeline_deleted_files'), 'utf8'), `${dir}/old.md\0`);
  assert.equal(verdict(gone.runner, { MODE: 'articles', ARTICLES: 'success', BUILD: 'success', DELETED: '1' }), 'passed=true');
  const { runner } = large;
  assert.equal(verdict(runner, { MODE: 'articles', ARTICLES: 'success', BUILD: 'success' }), 'passed=true');
  assert.equal(verdict(runner, { MODE: 'articles', ARTICLES: 'failure', BUILD: 'success' }), 'passed=false');
  assert.equal(verdict(runner, { MODE: 'articles', ARTICLES: 'success', BUILD: 'failure' }), 'passed=false');
  assert.equal(verdict(runner, { MODE: 'mixed', ARTICLES: 'success' }), 'passed=false');
  assert.equal(verdict(runner, { MODE: 'code', TESTS: 'success', CORPUS: 'success', BUILD: 'success' }), 'passed=true');
  assert.equal(verdict(runner, { MODE: 'code', TESTS: 'failure', CORPUS: 'success', BUILD: 'success' }), 'passed=false');
  assert.equal(verdict(runner, { MODE: 'code', TESTS: 'success', CORPUS: 'success' }), 'passed=false');

  // The comment step reports through warnings only, so a read-only token can't fail the check.
  const comment = async (status, deleted = '0') => {
    const calls = [];
    const warnings = [];
    const call = (name) => async (args) => {
      if (status) throw Object.assign(new Error('denied'), { status });
      calls.push([name, args]);
      return { data: {} };
    };
    const issues = Object.fromEntries(['listComments', 'createComment', 'updateComment', 'addLabels', 'removeLabel'].map((name) => [name, call(name)]));
    process.env.REPORT_DIR = runner;
    process.env.PASSED = 'true';
    process.env.DELETED = deleted;
    const { script: source } = steps.find((step) => step.name === 'Comment and label').with;
    await new Function('github', 'context', 'core', 'require', `return (async () => {${source}\n})()`)(
      { paginate: async (method, args) => { await method(args); return []; }, rest: { issues } },
      { repo: { owner: 'o', repo: 'r' }, issue: { number: 1 } },
      { warning: (message) => warnings.push(message) },
      createRequire(import.meta.url),
    );
    return { calls: calls.map(([name]) => name), warnings: warnings.length };
  };
  assert.deepEqual(await comment(0), { calls: ['listComments', 'createComment', 'addLabels'], warnings: 0 });
  assert.deepEqual(await comment(0, '3'), { calls: ['listComments', 'createComment', 'removeLabel'], warnings: 0 }, 'no label for a PR that deletes articles');
  assert.deepEqual(await comment(403), { calls: [], warnings: 1 });
}

try {
  testSharedRules();
  testTextSafety();
  testValidator();
  testReadYourself();
  await testIndicators();
  await testFetchSafety();
  testDrafterFlag();
  await testWorkflow();
  console.log('content standards tests passed');
} finally {
  rmSync(temp, { recursive: true, force: true });
}
