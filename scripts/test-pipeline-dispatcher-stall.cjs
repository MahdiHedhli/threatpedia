#!/usr/bin/env node
'use strict';

const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');

const runDispatcher = require('./pipeline-dispatcher-dispatch-step.cjs');

const ORIGINAL_CWD = process.cwd();
const ORIGINAL_CONFIG_JSON = process.env.CONFIG_JSON;

function isoMinutesAgo(minutes) {
  return new Date(Date.now() - minutes * 60000).toISOString();
}

function baseTask(overrides = {}) {
  return {
    task_id: 'TASK-2026-9999',
    type: 'zero-day',
    priority: 'P0',
    status: 'pending',
    stage: 'draft',
    created: isoMinutesAgo(180),
    updated: isoMinutesAgo(180),
    locked_by: null,
    locked_at: null,
    input: {
      topic: 'Synthetic stale ready issue test',
      sources: ['https://example.com/a', 'https://example.com/b', 'https://example.com/c'],
    },
    output: {
      branch: 'pipeline/TASK-2026-9999',
      path: 'site/src/content/zero-days/synthetic.md',
    },
    acceptance_criteria: { min_sources: 3 },
    history: [
      {
        timestamp: isoMinutesAgo(180),
        action: 'created',
        from: 'none',
        to: 'pending',
        agent: 'test',
      },
    ],
    ...overrides,
  };
}

function readyIssue(overrides = {}) {
  return {
    number: 4001,
    title: '[PIPELINE] TASK-2026-9999: Synthetic stale ready issue test',
    body: '## Pipeline Task: `TASK-2026-9999`',
    html_url: 'https://github.com/example/repo/issues/4001',
    state: 'open',
    created_at: isoMinutesAgo(120),
    updated_at: isoMinutesAgo(120),
    assignees: [],
    ...overrides,
  };
}

function alertIssue(overrides = {}) {
  return {
    number: 5001,
    title: '[PIPELINE ALERT] Stalled ready issue — TASK-2026-9999',
    body: '`TASK-2026-9999` is stale',
    html_url: 'https://github.com/example/repo/issues/5001',
    state: 'open',
    created_at: isoMinutesAgo(90),
    updated_at: isoMinutesAgo(90),
    assignees: [],
    ...overrides,
  };
}

function writeTaskFixture(task) {
  fs.mkdirSync(path.join(process.cwd(), '.github', 'pipeline', 'tasks'), { recursive: true });
  fs.writeFileSync(
    path.join(process.cwd(), '.github', 'pipeline', 'tasks', `${task.task_id}.json`),
    `${JSON.stringify(task, null, 2)}\n`
  );
}

const DAY_MINUTES = 24 * 60;
const ARTICLE = { filename: 'site/src/content/zero-days/synthetic.md', status: 'added' };
const TASK_JSON = { filename: '.github/pipeline/tasks/TASK-2026-9999.json', status: 'modified' };

function httpError(status) {
  return Object.assign(new Error(`HTTP ${status}`), { status });
}

function createMockGithub({
  readyIssues = [],
  alertIssues = [],
  openPrs = [],
  branchFiles = {},
  compareError = null,
  pushedAt = isoMinutesAgo(0),
  workflows = [],
  workflowsError = null,
} = {}) {
  const calls = {
    createdIssues: [],
    updatedIssues: [],
    comments: [],
    issueLists: [],
    pullsListed: [],
  };

  const state = {
    readyIssues: [...readyIssues],
    alertIssues: [...alertIssues],
    openPrs: [...openPrs],
    branchFiles,
    compareError,
    pushedAt,
    workflows,
    workflowsError,
  };

  function findIssue(number) {
    return [...state.readyIssues, ...state.alertIssues, ...calls.createdIssues]
      .find((issue) => issue.number === number);
  }

  const github = {
    paginate: async (method, params) => {
      const result = await method(params);
      return result.data;
    },
    rest: {
      issues: {
        listForRepo: async ({ labels }) => {
          calls.issueLists.push(labels);
          if (labels === 'pipeline/ready') {
            return { data: state.readyIssues.filter((issue) => issue.state === 'open') };
          }
          if (labels === 'pipeline/stalled-ready-issue') {
            const createdAlerts = calls.createdIssues.filter((issue) =>
              issue.labels?.includes('pipeline/stalled-ready-issue')
            );
            return {
              data: [...state.alertIssues, ...createdAlerts].filter((issue) => issue.state === 'open'),
            };
          }
          if (labels === 'pipeline/backpressure') return { data: [] };
          return {
            data: calls.createdIssues.filter((issue) =>
              issue.state === 'open' && issue.labels?.includes(labels)
            ),
          };
        },
        create: async (params) => {
          const issue = {
            number: 9000 + calls.createdIssues.length,
            html_url: `https://github.com/example/repo/issues/${9000 + calls.createdIssues.length}`,
            state: 'open',
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
            assignees: [],
            ...params,
          };
          calls.createdIssues.push(issue);
          return { data: issue };
        },
        update: async (params) => {
          calls.updatedIssues.push(params);
          const issue = findIssue(params.issue_number);
          if (issue) Object.assign(issue, params);
          return { data: issue || params };
        },
        createComment: async (params) => {
          calls.comments.push(params);
          return { data: params };
        },
      },
      pulls: {
        get: async ({ pull_number }) => {
          const pr = state.openPrs.find((candidate) => candidate.number === pull_number);
          if (!pr) {
            const error = new Error('not found');
            error.status = 404;
            throw error;
          }
          return { data: pr };
        },
        list: async (params) => {
          calls.pullsListed.push(params);
          return { data: state.openPrs };
        },
      },
      repos: {
        get: async () => ({ data: { pushed_at: state.pushedAt } }),
        compareCommitsWithBasehead: async ({ basehead }) => {
          if (state.compareError) throw state.compareError;
          const files = state.branchFiles[basehead.replace('main...', '')];
          if (!files) throw httpError(404);
          return { data: { files } };
        },
      },
      actions: {
        listRepoWorkflows: async () => {
          if (state.workflowsError) throw state.workflowsError;
          return { data: { workflows: state.workflows } };
        },
      },
    },
  };

  return { github, calls, state };
}

async function runScenario({ task = baseTask(), tasks = null, mock, config = {}, mainFiles = [] }) {
  const warnings = [];
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'threatpedia-dispatcher-test-'));
  process.chdir(tempDir);
  process.env.CONFIG_JSON = JSON.stringify({
    ready_issue: {
      warn_minutes: 30,
      stall_minutes: 90,
      stall_minutes_by_priority: { P0: 60 },
      ...config.ready_issue,
    },
    supervision: config.supervision,
  });

  try {
    for (const item of tasks || [task]) {
      writeTaskFixture(item);
    }
    for (const file of mainFiles) {
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, 'published\n');
    }
    await runDispatcher({
      github: mock.github,
      context: { repo: { owner: 'example', repo: 'repo' } },
      core: { warning: (message) => warnings.push(message) },
    });
    return { warnings };
  } finally {
    process.chdir(ORIGINAL_CWD);
    if (ORIGINAL_CONFIG_JSON === undefined) delete process.env.CONFIG_JSON;
    else process.env.CONFIG_JSON = ORIGINAL_CONFIG_JSON;
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
}

async function testStaleUnassignedReadyIssueCreatesAlert() {
  const mock = createMockGithub({ readyIssues: [readyIssue()] });

  await runScenario({ mock });

  const alert = mock.calls.createdIssues.find((issue) =>
    issue.labels?.includes('pipeline/stalled-ready-issue')
  );
  assert.ok(alert, 'expected a stalled-ready alert to be created');
  assert.match(alert.title, /TASK-2026-9999/);
  assert.match(alert.body, /no worker has consumed it/);
}

async function testStalledReadyIssueLookupIsCachedPerRun() {
  const firstTask = baseTask({ task_id: 'TASK-2026-9999' });
  const secondTask = baseTask({
    task_id: 'TASK-2026-9998',
    output: {
      branch: 'pipeline/TASK-2026-9998',
      path: 'site/src/content/zero-days/synthetic-2.md',
    },
  });
  const mock = createMockGithub({
    readyIssues: [
      readyIssue(),
      readyIssue({
        number: 4002,
        title: '[PIPELINE] TASK-2026-9998: Synthetic stale ready issue test',
        body: '## Pipeline Task: `TASK-2026-9998`',
      }),
    ],
  });

  await runScenario({ tasks: [firstTask, secondTask], mock });

  const stalledListCalls = mock.calls.issueLists.filter((label) => label === 'pipeline/stalled-ready-issue');
  assert.equal(stalledListCalls.length, 1, 'stalled-ready alerts should be listed once per dispatcher run');
  assert.equal(
    mock.calls.createdIssues.filter((issue) => issue.labels?.includes('pipeline/stalled-ready-issue')).length,
    2,
    'both stale ready issues should still create alerts from the cached list'
  );
}

async function testAssignedReadyIssueDoesNotCreateAlert() {
  const existingAlert = alertIssue();
  const mock = createMockGithub({
    readyIssues: [
      readyIssue({
        assignees: [{ login: 'human-owner' }],
      }),
    ],
    alertIssues: [existingAlert],
  });

  await runScenario({ mock });

  const newAlerts = mock.calls.createdIssues.filter((issue) =>
    issue.labels?.includes('pipeline/stalled-ready-issue')
  );
  assert.equal(newAlerts.length, 0, 'assigned ready issue should not create a new stalled alert');
  assert.equal(existingAlert.state, 'closed', 'existing stalled alert should close after ownership appears');
}

async function testCoveringPrClosesReadyIssueAndAlert() {
  const primaryIssue = readyIssue();
  const existingAlert = alertIssue();
  const mock = createMockGithub({
    readyIssues: [primaryIssue],
    alertIssues: [existingAlert],
    openPrs: [
      {
        number: 7001,
        state: 'open',
        html_url: 'https://github.com/example/repo/pull/7001',
      },
    ],
  });

  await runScenario({ mock });

  assert.equal(primaryIssue.state, 'closed', 'ready issue should close when a covering PR exists');
  assert.equal(existingAlert.state, 'closed', 'stalled alert should close when a covering PR exists');
  assert.ok(
    mock.calls.updatedIssues.some((update) => update.issue_number === primaryIssue.number),
    'expected the ready issue close to call issues.update'
  );
}

async function testPrBackedTaskClosesAlertWithoutReadyIssue() {
  const existingAlert = alertIssue();
  const mock = createMockGithub({
    alertIssues: [existingAlert],
    openPrs: [
      {
        number: 7001,
        state: 'open',
        html_url: 'https://github.com/example/repo/pull/7001',
      },
    ],
  });

  await runScenario({
    task: baseTask({
      status: 'pr_open',
      pr_number: 7001,
      pr_url: 'https://github.com/example/repo/pull/7001',
    }),
    mock,
  });

  assert.equal(existingAlert.state, 'closed', 'pr_open task should close stale alert even without a ready issue');
  assert.ok(
    mock.calls.comments.some((comment) => comment.issue_number === existingAlert.number),
    'expected stale alert close to leave an explanatory comment'
  );
}

function createdWithLabel(mock, label) {
  return mock.calls.createdIssues.filter((issue) => issue.labels?.includes(label));
}

function stalledAlerts(mock) {
  return createdWithLabel(mock, 'pipeline/stalled-ready-issue');
}

function heartbeats(mock) {
  return createdWithLabel(mock, 'pipeline/heartbeat');
}

function assignedIssue(ageMinutes) {
  return readyIssue({ assignees: [{ login: 'human-owner' }], updated_at: isoMinutesAgo(ageMinutes) });
}

async function testAssignedOrphanedDraftAlertsWithoutFlapping() {
  const issue = assignedIssue(120);
  const mock = createMockGithub({
    readyIssues: [issue],
    branchFiles: { 'pipeline/TASK-2026-9999': [TASK_JSON, ARTICLE] },
  });

  await runScenario({ mock });

  const [alert] = stalledAlerts(mock);
  assert.ok(alert, 'an orphaned draft should alert even when the ready issue is assigned');
  assert.match(alert.body, /`pipeline\/TASK-2026-9999` holds a finished article/);
  assert.match(alert.body, /synthetic\.md/);
  assert.match(alert.body, /--task TASK-2026-9999 --open-pr/);
  assert.match(alert.body, /git worktree add \.\.\/TASK-2026-9999 /);
  assert.match(alert.body, /run `git status --short` again/);
  assert.doesNotMatch(alert.body, /git checkout/);

  await runScenario({ mock });
  // Neither a failed lookup nor fresh activity on the ready issue may close it.
  mock.state.compareError = httpError(500);
  await runScenario({ mock });
  mock.state.compareError = null;
  issue.updated_at = isoMinutesAgo(45);
  await runScenario({ mock });

  assert.equal(stalledAlerts(mock).length, 1, 'later runs should reuse the alert');
  assert.equal(alert.state, 'open', 'later runs should not close the alert');
  assert.equal(mock.calls.comments.length, 0);

  mock.state.openPrs.push({ number: 7001, state: 'open' });
  await runScenario({ mock });
  assert.equal(alert.state, 'closed', 'a covering PR should close the orphan alert');
}

async function testAssignedWithoutDraftAlertsOnlyAfterCap() {
  const issue = assignedIssue(4300);
  const mock = createMockGithub({ readyIssues: [issue] });

  await runScenario({ mock });
  assert.equal(stalledAlerts(mock).length, 0, 'assigned issue should stay silent before the cap');

  issue.updated_at = isoMinutesAgo(4330);
  await runScenario({ mock, config: { ready_issue: { assigned_stall_minutes: 0 } } });
  assert.equal(stalledAlerts(mock).length, 0, '0 should disable the cap');

  await runScenario({ mock });
  await runScenario({ mock });
  const alerts = stalledAlerts(mock);
  assert.equal(alerts.length, 1, 'assigned issue should alert once after the cap');
  assert.match(alerts[0].body, /assigned but no PR/);
  assert.equal(alerts[0].state, 'open');
}

async function testBranchWithoutArticleIsNotAnOrphan() {
  const mock = createMockGithub({
    readyIssues: [assignedIssue(120)],
    branchFiles: { 'pipeline/TASK-2026-9999': [TASK_JSON, { ...ARTICLE, status: 'removed' }] },
  });

  await runScenario({ mock });
  assert.equal(stalledAlerts(mock).length, 0);
}

async function testCompareFailureKeepsOldBehaviour() {
  const assigned = createMockGithub({ readyIssues: [assignedIssue(120)], compareError: httpError(500) });
  const { warnings } = await runScenario({ mock: assigned });
  assert.equal(stalledAlerts(assigned).length, 0);
  assert.ok(warnings.some((message) => /Could not compare/.test(message)), 'expected a compare warning');

  const unassigned = createMockGithub({ readyIssues: [readyIssue()], compareError: httpError(500) });
  await runScenario({ mock: unassigned });
  assert.match(stalledAlerts(unassigned)[0].body, /no worker has consumed it/);
}

async function openOrphanAlert() {
  const issue = assignedIssue(120);
  const mock = createMockGithub({
    readyIssues: [issue],
    branchFiles: { 'pipeline/TASK-2026-9999': [ARTICLE] },
  });
  await runScenario({ mock });
  const [alert] = stalledAlerts(mock);
  assert.equal(alert?.state, 'open', 'setup: expected an open orphan alert');
  return { mock, issue, alert };
}

async function testAlertClosesAfterOpenPrClosedTheReadyIssue() {
  const { mock, issue, alert } = await openOrphanAlert();

  // `--open-pr` closes the ready issue; the task on main is still pending.
  issue.state = 'closed';
  mock.state.openPrs.push({ number: 7001, state: 'open' });
  await runScenario({ mock });

  assert.equal(alert.state, 'closed', 'a covering PR should close the alert without a ready issue');
  assert.match(mock.calls.comments[0].body, /covered by open PR #7001/);
}

async function testAlertWithoutReadyIssueClosesOnlyWhenTaskMovesOn() {
  const { mock, issue, alert } = await openOrphanAlert();
  issue.state = 'closed';

  await runScenario({ mock });
  assert.equal(alert.state, 'open', 'a missing ready issue alone should not close the alert');

  await runScenario({ task: baseTask({ status: 'complete', stage: 'published' }), mock });
  assert.equal(alert.state, 'closed', 'alert should close once the task is no longer pending');
}

async function testAlertSweepDoesNotRepeatThePrLookup() {
  const mock = createMockGithub({ readyIssues: [readyIssue()] });
  await runScenario({ mock });
  assert.equal(stalledAlerts(mock)[0]?.state, 'open');
  assert.equal(mock.calls.pullsListed.length, 2, 'expected one reconcile and one dispatch lookup only');
}

async function testSquashMergedArticleIsNotAnOrphan() {
  const mainFiles = [ARTICLE.filename];
  const fresh = createMockGithub({
    readyIssues: [assignedIssue(120)],
    branchFiles: { 'pipeline/TASK-2026-9999': [ARTICLE] },
  });
  await runScenario({ mock: fresh, mainFiles });
  assert.equal(stalledAlerts(fresh).length, 0, 'an article already on main is not orphaned');

  const { mock, alert } = await openOrphanAlert();
  await runScenario({ mock, mainFiles });
  assert.equal(alert.state, 'closed', 'orphan alert should close once the article is on main');
}

async function testDeletedBranchClosesOrphanAlertOnly() {
  const { mock, alert } = await openOrphanAlert();
  mock.state.compareError = httpError(500);
  await runScenario({ mock });
  assert.equal(alert.state, 'open', 'a failed lookup should keep the alert open');

  mock.state.compareError = null;
  mock.state.branchFiles = {};
  await runScenario({ mock });
  assert.equal(alert.state, 'closed', 'a deleted branch should close the orphan alert');

  // The "assigned but no PR" alert never depended on a branch.
  const issue = assignedIssue(4330);
  const noDraft = createMockGithub({ readyIssues: [issue] });
  await runScenario({ mock: noDraft });
  issue.updated_at = isoMinutesAgo(120);
  await runScenario({ mock: noDraft });
  assert.equal(stalledAlerts(noDraft)[0].state, 'open');
}

const PAUSED_DISCOVERY = [
  { path: '.github/workflows/pipeline-discovery.yml', state: 'disabled_manually' },
  { path: '.github/workflows/supply-chain-live-discovery.yml', state: 'active' },
  { path: '.github/workflows/deploy.yml', state: 'disabled_manually' },
];

function quietTask() {
  // Blocked, so the run has nothing to dispatch and only the heartbeat acts.
  return baseTask({ status: 'blocked', created: isoMinutesAgo(8 * DAY_MINUTES) });
}

async function testHeartbeatIsCreatedOnceUpdatedOnChangeAndClosed() {
  const mock = createMockGithub({ workflows: PAUSED_DISCOVERY });
  const task = quietTask();

  await runScenario({ task, mock });
  await runScenario({ task, mock });

  assert.equal(heartbeats(mock).length, 1, 'heartbeat should be created once');
  assert.equal(mock.calls.updatedIssues.length, 0, 'unchanged signals should not rewrite the issue');
  const [heartbeat] = heartbeats(mock);
  assert.match(heartbeat.body, /No new task since/);
  assert.match(heartbeat.body, /`pipeline-discovery\.yml` is paused/);
  assert.doesNotMatch(heartbeat.body, /fail|broken|deploy\.yml|supply-chain/i);

  mock.state.workflows = [];
  await runScenario({ task, mock });
  assert.equal(mock.calls.updatedIssues.length, 1, 'changed signals should rewrite the issue');
  assert.doesNotMatch(heartbeat.body, /paused/);

  await runScenario({ task: baseTask({ status: 'blocked' }), mock });
  assert.equal(heartbeat.state, 'closed', 'heartbeat should close when nothing is wrong');
  assert.equal(mock.calls.comments.length, 1);
  assert.equal(heartbeats(mock).length, 1);
}

async function testHeartbeatWarnsBeforeInactivityLimit() {
  const mock = createMockGithub({ pushedAt: isoMinutesAgo(50 * DAY_MINUTES) });
  const task = baseTask({ status: 'blocked' });

  await runScenario({
    task,
    mock,
    config: { supervision: { discovery_quiet_days: 0, repo_inactivity_warn_days: 0 } },
  });
  assert.equal(heartbeats(mock).length, 0, '0 should disable the check');

  await runScenario({ task, mock });
  assert.match(heartbeats(mock)[0].body, /60 days without repository activity: 10 days left/);
}

async function testHeartbeatSurvivesUnreadableWorkflowStates() {
  const mock = createMockGithub({
    workflowsError: httpError(403),
    pushedAt: isoMinutesAgo(50 * DAY_MINUTES),
  });

  await runScenario({ task: quietTask(), mock });
  assert.match(heartbeats(mock)[0].body, /No new task since/);
  assert.match(heartbeats(mock)[0].body, /10 days left/);
}

async function testUnreadableWorkflowStatesLeaveExistingHeartbeatAlone() {
  const mock = createMockGithub({ workflows: PAUSED_DISCOVERY });
  const active = baseTask({ status: 'blocked' });
  await runScenario({ task: active, mock });
  const [heartbeat] = heartbeats(mock);
  const { body } = heartbeat;

  mock.state.workflowsError = httpError(403);
  await runScenario({ task: active, mock });
  assert.equal(heartbeat.state, 'open', 'a 403 should not close the heartbeat');
  await runScenario({ task: quietTask(), mock });
  assert.equal(heartbeat.body, body, 'a 403 should not rewrite the heartbeat');

  mock.state.workflowsError = null;
  await runScenario({ task: active, mock });
  assert.equal(heartbeats(mock).length, 1, 'no duplicate once states are readable again');
}

async function testHeartbeatClosesWhenTokenCannotReadWorkflowStates() {
  const denied = Object.assign(httpError(403), { message: 'Resource not accessible by integration' });
  const mock = createMockGithub({ workflowsError: denied });

  await runScenario({ task: quietTask(), mock });
  assert.equal(heartbeats(mock)[0].state, 'open');

  await runScenario({ task: baseTask({ status: 'blocked' }), mock });
  assert.equal(heartbeats(mock)[0].state, 'closed', 'a permanent denial must not keep the heartbeat open');
}

async function testHeartbeatFailureDoesNotBreakDispatch() {
  const mock = createMockGithub({ workflowsError: httpError(500) });

  await runScenario({ mock });
  assert.equal(heartbeats(mock).length, 0);
  assert.equal(createdWithLabel(mock, 'pipeline/ready').length, 1, 'dispatch should continue');
}

async function testHeartbeatRunsWhenCircuitBreakerTrips() {
  const mock = createMockGithub({ workflows: PAUSED_DISCOVERY });
  const tasks = ['TASK-2026-9996', 'TASK-2026-9997', 'TASK-2026-9998'].map((taskId) =>
    baseTask({ task_id: taskId, status: 'failed', updated: isoMinutesAgo(5) })
  );

  await runScenario({ tasks, mock });
  assert.equal(createdWithLabel(mock, 'pipeline/circuit-breaker').length, 1);
  assert.equal(heartbeats(mock).length, 1);
}

async function main() {
  await testStaleUnassignedReadyIssueCreatesAlert();
  await testStalledReadyIssueLookupIsCachedPerRun();
  await testAssignedReadyIssueDoesNotCreateAlert();
  await testCoveringPrClosesReadyIssueAndAlert();
  await testPrBackedTaskClosesAlertWithoutReadyIssue();
  await testAssignedOrphanedDraftAlertsWithoutFlapping();
  await testAssignedWithoutDraftAlertsOnlyAfterCap();
  await testBranchWithoutArticleIsNotAnOrphan();
  await testCompareFailureKeepsOldBehaviour();
  await testAlertClosesAfterOpenPrClosedTheReadyIssue();
  await testAlertWithoutReadyIssueClosesOnlyWhenTaskMovesOn();
  await testAlertSweepDoesNotRepeatThePrLookup();
  await testSquashMergedArticleIsNotAnOrphan();
  await testDeletedBranchClosesOrphanAlertOnly();
  await testHeartbeatIsCreatedOnceUpdatedOnChangeAndClosed();
  await testHeartbeatWarnsBeforeInactivityLimit();
  await testHeartbeatSurvivesUnreadableWorkflowStates();
  await testUnreadableWorkflowStatesLeaveExistingHeartbeatAlone();
  await testHeartbeatClosesWhenTokenCannotReadWorkflowStates();
  await testHeartbeatFailureDoesNotBreakDispatch();
  await testHeartbeatRunsWhenCircuitBreakerTrips();
  console.log('pipeline-dispatcher stall tests passed');
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
