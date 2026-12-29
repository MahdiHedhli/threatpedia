// Checks the issue forms: shape GitHub accepts, labels that exist, and the
// field labels that pipeline-ingest-issue.yml reads out of a lead.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import yaml from 'js-yaml';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const formDir = '.github/ISSUE_TEMPLATE';
const load = (name) => yaml.load(read(`${formDir}/${name}`));

const LEAD_FORM = 'discovery-submission.yml';
const COMMUNITY_FORMS = {
  'correction.yml': 'community/correction',
  'source-or-update.yml': 'community/source',
  'source-check.yml': 'community/source-check',
};

const files = fs.readdirSync(path.join(root, formDir)).sort();
assert.deepEqual(files, ['config.yml', LEAD_FORM, ...Object.keys(COMMUNITY_FORMS)].sort());

const config = load('config.yml');
assert.equal(config.blank_issues_enabled, false);
for (const link of config.contact_links) assert.match(link.url, /^https:\/\//);

const inputs = (form) => form.body.filter((item) => item.type !== 'markdown');
const field = (form, id) => inputs(form).find((item) => item.id === id);

for (const file of files.filter((name) => name !== 'config.yml')) {
  const form = load(file);
  assert.ok(form.name && form.description, `${file}: name and description`);

  const ids = inputs(form).map((item) => item.id);
  const labels = inputs(form).map((item) => item.attributes.label.toLowerCase());
  assert.ok(ids.every((id) => /^[A-Za-z0-9_-]+$/.test(id)), `${file}: every field has a valid id`);
  assert.equal(new Set(ids).size, ids.length, `${file}: ids are unique`);
  assert.equal(new Set(labels).size, labels.length, `${file}: field labels are unique`);

  for (const item of inputs(form).filter((entry) => entry.type === 'dropdown')) {
    const { options } = item.attributes;
    assert.ok(options.every((option) => typeof option === 'string'), `${file}: ${item.id} options are text`);
    assert.equal(new Set(options).size, options.length, `${file}: ${item.id} options are unique`);
    // GitHub reserves this word and rejects the whole form.
    assert.ok(!options.some((option) => option.toLowerCase() === 'none'), `${file}: ${item.id} uses "None"`);
  }

  const confirm = field(form, 'confirm');
  assert.equal(confirm?.type, 'checkboxes', `${file}: has the confirmations`);
  assert.equal(confirm.attributes.options.length, 4, `${file}: has four confirmations`);
  assert.ok(confirm.attributes.options.every((option) => option.required === true), `${file}: all are required`);
}

const syncedLabels = read('.github/workflows/label-sync.yml');
for (const [file, label] of Object.entries(COMMUNITY_FORMS)) {
  const form = load(file);
  // A pipeline label here would start the ingest workflow.
  assert.deepEqual(form.labels, [label], `${file}: carries only its own label`);
  assert.ok(syncedLabels.includes(`name: '${label}'`), `${label} is created by label-sync.yml`);
  for (const id of ['article', 'source', 'connection']) {
    assert.equal(field(form, id)?.validations?.required, true, `${file}: ${id} is required`);
  }
  assert.ok(field(form, 'quote'), `${file}: asks for a quote`);
}
assert.ok(syncedLabels.includes("name: 'community/accepted'"));

const lead = load(LEAD_FORM);
assert.ok(lead.labels.includes('pipeline/discovery'));
const ingest = read('.github/workflows/pipeline-ingest-issue.yml');
const parsed = [...ingest.matchAll(/parseField\('([^']+)'\)/g)].map((match) => match[1]);
assert.ok(parsed.length > 0, 'found the fields the ingest workflow reads');
const leadLabels = inputs(lead).map((item) => item.attributes.label);
for (const label of parsed) assert.ok(leadLabels.includes(label), `${LEAD_FORM}: "${label}" is read by ingest`);

console.log('issue form tests passed');
