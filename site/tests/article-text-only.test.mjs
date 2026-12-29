// Renders hostile Markdown through the site's own processor and checks that
// nothing in it survives as markup. Run with: npm test
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

import articleTextOnly, { isSafeTarget } from '../src/integrations/article-text-only.mjs';
import { getBuiltPageIssues } from '../../scripts/check-built-site.mjs';

const fromSite = createRequire(import.meta.url);
const fromAstro = createRequire(fromSite.resolve('astro/package.json'));
const { satteri } = await import(pathToFileURL(fromAstro.resolve('@astrojs/markdown-satteri')).href);

const config = { markdown: { processor: satteri() } };
articleTextOnly().hooks['astro:config:setup']({ config });
const renderer = await config.markdown.processor.createRenderer({});
const render = async (markdown) => (await renderer.render(markdown)).code;

const literal = [
  'text <b onclick="x()">bold</b> text',
  '<div>\nblock\n</div>',
  '<script>x</script>',
  '- <img src=x onerror=x>',
  '| a |\n|---|\n| <svg onload=x> |',
  '> <iframe src="https://example.test"></iframe>',
  '## Heading <i>x</i>',
  '[<u>label</u>](https://example.test)',
];
for (const markdown of literal) {
  const html = await render(markdown);
  assert.doesNotMatch(html, /<(b|div|script|svg|iframe|i|u)\b/, markdown);
  assert.doesNotMatch(html, /<img\b/, markdown);
  assert.match(html, /&lt;/, markdown);
}

for (const target of ['javascript:x', 'JaVaScRiPt:x', 'java&#115;cript:x', 'vbscript:x', 'data:text/html,x', '//example.test/x']) {
  assert.doesNotMatch(await render(`[a](${target})`), /href=/, target);
  assert.doesNotMatch(await render(`[a][r]\n\n[r]: ${target}`), /href=/, `reference ${target}`);
}
assert.doesNotMatch(await render('![a](https://example.test/p.png)'), /src=/);
assert.equal(isSafeTarget('java\tscript:x'), false);

const ordinary = await render('A **bold** [link](https://example.test/a?b=1#c), <https://example.test>, `<version>` and a < b.\n\n```html\n<b>x</b>\n```');
assert.match(ordinary, /<strong>bold<\/strong>/);
assert.match(ordinary, /href="https:\/\/example\.test\/a\?b=1#c"/);
assert.match(ordinary, /<code>&lt;version&gt;<\/code>/);
assert.match(await render('[m](mailto:a@example.test) [r](/incidents/x/) [f](#y)'), /mailto:.*\/incidents\/x\/.*#y/);

assert.throws(() => articleTextOnly().hooks['astro:config:setup']({ config: { markdown: { processor: { name: 'other' } } } }));

const policy = '<meta http-equiv="Content-Security-Policy" content="default-src \'self\'; script-src \'self\' https://plausible.io">';
const clean = `${policy}<script src="/js/a.js"></script><script type="application/json">{"a":"<b>"}</script><p title="a > b">x</p>`;
assert.deepEqual(getBuiltPageIssues(clean), []);
for (const bad of [
  '<script>x</script>',
  '<script type="module">x</script>',
  '<script src="https://example.test/a.js"></script>',
  '<script src="//example.test/a.js"></script>',
  '<img src=x onerror=x>',
  '<a href="java&#115;cript:x">a</a>',
  '<iframe src="/x"></iframe>',
  '<base href="/x">',
  '<script src="/\\example.test/a.js"></script>',
  '<script data-type="application/json">x</script>',
  '<script>x',
  '<!--><script>x</script>-->',
  '<!-- --!><script>x</script> -->',
  '<div title="<!--"></div><script>x</script><p title="-->"></p>',
]) {
  assert.notDeepEqual(getBuiltPageIssues(policy + bad), [], bad);
}
assert.deepEqual(getBuiltPageIssues(`${policy}<div data-definition="Injects <script> tags"></div><script src="/js/a.js"></script>`), []);
assert.notDeepEqual(getBuiltPageIssues('<script src="/js/a.js"></script>'), [], 'missing policy');
assert.notDeepEqual(getBuiltPageIssues(`<script src="/js/a.js"></script>${policy}`), [], 'late policy');
assert.notDeepEqual(getBuiltPageIssues(policy.replace("'self' https://plausible.io", 'https:')), [], 'loose policy');

console.log('article text tests passed');
