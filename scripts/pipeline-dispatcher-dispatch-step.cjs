'use strict';

const fs = require('fs');
const path = require('path');

const TASKS_DIR = '.github/pipeline/tasks';
const DISPATCH_LABEL = 'pipeline/ready';
const STALLED_READY_LABEL = 'pipeline/stalled-ready-issue';
// Marks stalled-ready alerts that assigning the ready issue must not close.
const KEEP_WHEN_ASSIGNED = '<!-- stalled-ready: keep-when-assigned -->';
const ORPHANED_DRAFT = '<!-- stalled-ready: orphaned-draft -->';
const HEARTBEAT_LABEL = 'pipeline/heartbeat';
const DISCOVERY_WORKFLOWS = ['pipeline-discovery.yml', 'supply-chain-live-discovery.yml'];
const GITHUB_INACTIVITY_LIMIT_DAYS = 60;
const DAY_MS = 24 * 60 * 60 * 1000;

module.exports = async function runDispatcherDispatchStep({ github, context, core = null }) {
  const DEFAULTS = {
    tasksPerRun: 12,
    maxEditorial: 100,
    backpressureResume: 80,
    failureThreshold: 3,
    staleLockMinutes: 30,
    cooldownMinutes: 60,
    failureWindowMinutes: 120,
    readyIssueWarnMinutes: 60,
    readyIssueStallMinutes: 180,
    readyIssuePriorityStallMinutes: { P0: 60 },
    readyIssueAssignedStallMinutes: 4320,
    discoveryQuietDays: 7,
    repoInactivityWarnDays: 45,
  };

  function parsePositiveInt(value, fallback) {
    const parsed = Number.parseInt(value, 10);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
  }

  // Like parsePositiveInt, but 0 is kept: it switches the check off.
  function parseLimit(value, fallback) {
    return Number.parseInt(value, 10) === 0 ? 0 : parsePositiveInt(value, fallback);
  }

  function parsePriorityStallMinutes(value) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) {
      return { ...DEFAULTS.readyIssuePriorityStallMinutes };
    }

    const parsed = {};
    for (const [priority, minutes] of Object.entries(value)) {
      const normalized = parsePositiveInt(minutes, null);
      if (normalized) parsed[String(priority).toUpperCase()] = normalized;
    }
    return { ...DEFAULTS.readyIssuePriorityStallMinutes, ...parsed };
  }

  function loadConfig() {
    try {
      const raw = process.env.CONFIG_JSON || '';
      if (!raw) return { ...DEFAULTS, _source: 'defaults', _reason: 'no-env' };
      const cfg = JSON.parse(raw);
      const configuredTasksPerRun = Number.parseInt(
        cfg?.queues?.dispatcher?.tasks_per_run ?? DEFAULTS.tasksPerRun,
        10
      );
      return {
        tasksPerRun: Number.isFinite(configuredTasksPerRun) && configuredTasksPerRun > 0
          ? configuredTasksPerRun
          : DEFAULTS.tasksPerRun,
        maxEditorial: cfg?.queues?.editorial?.max_pending ?? DEFAULTS.maxEditorial,
        backpressureResume: cfg?.queues?.editorial?.backpressure_resume ?? DEFAULTS.backpressureResume,
        failureThreshold: cfg?.circuit_breaker?.failure_threshold ?? DEFAULTS.failureThreshold,
        staleLockMinutes: cfg?.scheduling?.stale_lock_minutes ?? DEFAULTS.staleLockMinutes,
        cooldownMinutes: cfg?.circuit_breaker?.cooldown_minutes ?? DEFAULTS.cooldownMinutes,
        failureWindowMinutes: cfg?.circuit_breaker?.failure_window_minutes ?? DEFAULTS.failureWindowMinutes,
        readyIssueWarnMinutes: parsePositiveInt(
          cfg?.ready_issue?.warn_minutes,
          DEFAULTS.readyIssueWarnMinutes
        ),
        readyIssueStallMinutes: parsePositiveInt(
          cfg?.ready_issue?.stall_minutes,
          DEFAULTS.readyIssueStallMinutes
        ),
        readyIssuePriorityStallMinutes: parsePriorityStallMinutes(
          cfg?.ready_issue?.stall_minutes_by_priority
        ),
        readyIssueAssignedStallMinutes: parseLimit(
          cfg?.ready_issue?.assigned_stall_minutes,
          DEFAULTS.readyIssueAssignedStallMinutes
        ),
        discoveryQuietDays: parseLimit(
          cfg?.supervision?.discovery_quiet_days,
          DEFAULTS.discoveryQuietDays
        ),
        repoInactivityWarnDays: parseLimit(
          cfg?.supervision?.repo_inactivity_warn_days,
          DEFAULTS.repoInactivityWarnDays
        ),
        _source: cfg._source || 'file',
        _reason: cfg._reason,
        _path: cfg._path,
      };
    } catch (e) {
      console.warn(`::warning::Pipeline config parse failed: ${e.message}. Using safe defaults.`);
      return { ...DEFAULTS, _source: 'defaults', _reason: 'parse-error' };
    }
  }

  const config = loadConfig();
  const now = new Date();
  const nowIso = now.toISOString();

  console.log('─── Dispatcher config (active thresholds) ───────────────');
  console.log(`  source:               ${config._source}${config._reason ? ' (' + config._reason + ')' : ''}${config._path ? ' · ' + config._path : ''}`);
  console.log(`  tasksPerRun:          ${config.tasksPerRun}  (queues.dispatcher.tasks_per_run)`);
  console.log(`  maxEditorial:         ${config.maxEditorial}  (queues.editorial.max_pending)`);
  console.log(`  backpressureResume:   ${config.backpressureResume}  (queues.editorial.backpressure_resume)`);
  console.log(`  failureThreshold:     ${config.failureThreshold}  (circuit_breaker.failure_threshold)`);
  console.log(`  failureWindowMinutes: ${config.failureWindowMinutes}  (circuit_breaker.failure_window_minutes)`);
  console.log(`  cooldownMinutes:      ${config.cooldownMinutes}  (circuit_breaker.cooldown_minutes)`);
  console.log(`  staleLockMinutes:     ${config.staleLockMinutes}  (scheduling.stale_lock_minutes)`);
  console.log(`  readyIssueWarnMin:    ${config.readyIssueWarnMinutes}  (ready_issue.warn_minutes)`);
  console.log(`  readyIssueStallMin:   ${config.readyIssueStallMinutes}  (ready_issue.stall_minutes)`);
  console.log(`  assignedStallMin:     ${config.readyIssueAssignedStallMinutes}  (ready_issue.assigned_stall_minutes; 0 = off)`);
  console.log(`  discoveryQuietDays:   ${config.discoveryQuietDays}  (supervision.discovery_quiet_days; 0 = off)`);
  console.log(`  repoInactivityDays:   ${config.repoInactivityWarnDays}  (supervision.repo_inactivity_warn_days; 0 = off)`);
  console.log('──────────────────────────────────────────────────────────');

  function loadTasks() {
    if (!fs.existsSync(TASKS_DIR)) return [];
    return fs.readdirSync(TASKS_DIR)
      .filter((f) => f.endsWith('.json'))
      .map((f) => {
        const data = JSON.parse(fs.readFileSync(path.join(TASKS_DIR, f), 'utf8'));
        data._file = f;
        return data;
      });
  }

  function saveTask(task) {
    const taskFile = task._file;
    const persisted = { ...task };
    delete persisted._file;
    fs.writeFileSync(
      path.join(TASKS_DIR, taskFile),
      JSON.stringify(persisted, null, 2) + '\n'
    );
  }

  function appendHistory(task, entry) {
    task.history = task.history || [];
    task.history.push(entry);
  }

  function parseTaskIdFromIssue(issue) {
    const titleMatch = String(issue.title || '').match(/\[PIPELINE\]\s+(TASK-\d{4}-\d{4}):/);
    if (titleMatch) return titleMatch[1];
    const bodyMatch = String(issue.body || '').match(/## Pipeline Task: `([^`]+)`/);
    return bodyMatch ? bodyMatch[1] : null;
  }

  const allTasks = loadTasks();

  async function loadOpenPipelineIssues() {
    const issues = await github.paginate(
      github.rest.issues.listForRepo,
      {
        owner: context.repo.owner,
        repo: context.repo.repo,
        state: 'open',
        labels: DISPATCH_LABEL,
        per_page: 100,
      }
    );
    return issues.filter((issue) => !issue.pull_request);
  }

  const openPipelineIssues = await loadOpenPipelineIssues();
  const taskIndex = new Map(allTasks.map((task) => [task.task_id, task]));

  async function loadOpenStalledReadyIssues() {
    const issues = await github.paginate(
      github.rest.issues.listForRepo,
      {
        owner: context.repo.owner,
        repo: context.repo.repo,
        state: 'open',
        labels: STALLED_READY_LABEL,
        per_page: 100,
      }
    );
    return issues.filter((issue) => !issue.pull_request);
  }

  const openStalledReadyIssues = await loadOpenStalledReadyIssues();

  function removeOpenIssue(issueNumber) {
    const index = openPipelineIssues.findIndex((issue) => issue.number === issueNumber);
    if (index >= 0) openPipelineIssues.splice(index, 1);
  }

  function removeOpenStalledReadyIssue(issueNumber) {
    const index = openStalledReadyIssues.findIndex((issue) => issue.number === issueNumber);
    if (index >= 0) openStalledReadyIssues.splice(index, 1);
  }

  function findOpenPipelineIssue(taskId) {
    return openPipelineIssues.find((issue) =>
      issue.title.includes(`[PIPELINE] ${taskId}:`) ||
      (issue.body || '').includes(`## Pipeline Task: \`${taskId}\``)
    ) || null;
  }

  async function closePipelineIssue(issue, reason) {
    console.log(`Closing Issue #${issue.number}: ${reason}`);
    await github.rest.issues.update({
      owner: context.repo.owner,
      repo: context.repo.repo,
      issue_number: issue.number,
      state: 'closed',
      state_reason: 'completed',
    });
    removeOpenIssue(issue.number);
  }

  function emitWarning(message) {
    console.log(`::warning::${message}`);
    if (core?.warning) core.warning(message);
  }

  function minutesSince(timestamp) {
    const millis = Date.parse(timestamp || '');
    if (!Number.isFinite(millis)) return 0;
    return Math.max(0, (now.getTime() - millis) / 60000);
  }

  function readyIssueStallThreshold(task) {
    const priority = String(task.priority || '').toUpperCase();
    return config.readyIssuePriorityStallMinutes[priority] || config.readyIssueStallMinutes;
  }

  function readyIssueAgeMinutes(issue) {
    return minutesSince(issue.updated_at || issue.created_at);
  }

  function readyIssueHasAssignee(issue) {
    return Array.isArray(issue.assignees) && issue.assignees.length > 0;
  }

  function readyIssueTaskUrl(issue) {
    return issue.html_url || `Issue #${issue.number}`;
  }

  async function findStalledReadyIssue(taskId) {
    return openStalledReadyIssues.find((issue) =>
      String(issue.title || '').includes(taskId) ||
      String(issue.body || '').includes(`\`${taskId}\``)
    ) || null;
  }

  async function closeStalledReadyIssue(taskId, reason) {
    const alertIssue = await findStalledReadyIssue(taskId);
    if (!alertIssue) return;

    console.log(`Closing stalled-ready alert #${alertIssue.number}: ${reason}`);
    await github.rest.issues.createComment({
      owner: context.repo.owner,
      repo: context.repo.repo,
      issue_number: alertIssue.number,
      body: `Auto-closing: ${reason}`,
    });
    await github.rest.issues.update({
      owner: context.repo.owner,
      repo: context.repo.repo,
      issue_number: alertIssue.number,
      state: 'closed',
      state_reason: 'completed',
    });
    removeOpenStalledReadyIssue(alertIssue.number);
  }

  // Returns the task branch and article path when the branch holds an article
  // that main lacks, null when it holds none (or is gone), and undefined when
  // the lookup failed. Never throws: a failed lookup only skips the check.
  async function findOrphanedDraft(task) {
    const branch = task.output?.branch;
    if (!branch) return null;

    try {
      const { data } = await github.rest.repos.compareCommitsWithBasehead({
        owner: context.repo.owner,
        repo: context.repo.repo,
        basehead: `main...${branch}`,
      });
      // The diff starts at the merge base, so a squash-merged article still shows
      // up in it. The checkout of main tells whether the article is published.
      const article = (data.files || []).find((file) =>
        file.status !== 'removed' &&
        file.filename.startsWith('site/src/content/') &&
        !fs.existsSync(file.filename)
      );
      return article ? { branch, path: article.filename } : null;
    } catch (error) {
      if (error.status === 404) return null;
      emitWarning(`Could not compare main...${branch} for ${task.task_id}: ${error.message}`);
      return undefined;
    }
  }

  function stalledReadyIssueSummary(task, orphan, assigned) {
    if (orphan) {
      return {
        intro: [
          KEEP_WHEN_ASSIGNED,
          ORPHANED_DRAFT,
          `Branch \`${orphan.branch}\` holds a finished article for \`${task.task_id}\` (\`${orphan.path}\`), but it has no open PR, so nobody can review it.`,
        ],
        action: [
          'To put it into review, check out the branch in a fresh worktree used only for this task, never in a shared checkout. Then open the PR with the task runner, which validates the article first:',
          '',
          '```bash',
          'git fetch origin',
          `git worktree add ../${task.task_id} ${orphan.branch}`,
          `cd ../${task.task_id}`,
          'npm --prefix scripts ci --no-audit --no-fund',
          'git status --short',
          `node scripts/pipeline-run-task.mjs --task ${task.task_id} --open-pr`,
          '```',
          '',
          'If the runner says the task must be locked, run it with `--lock` in that same worktree, then run `git status --short` again. Commit and push only if it lists nothing but this task\'s JSON file, and run `--open-pr` after that. If any other path appears, or the branch is not the expected one, stop and start over from a new worktree. This alert closes on its own once an open PR covers the task.',
        ],
      };
    }

    if (assigned) {
      return {
        intro: [
          KEEP_WHEN_ASSIGNED,
          `The \`${DISPATCH_LABEL}\` Issue for \`${task.task_id}\` is assigned but no PR has appeared.`,
        ],
        action: [
          'Please check that the assignee is still working on it, or unassign it so another worker can pick it up. This alert closes on its own once an open PR covers the task.',
        ],
      };
    }

    return {
      intro: [
        `The dispatcher found a valid \`${DISPATCH_LABEL}\` Issue for \`${task.task_id}\`, but no worker has consumed it.`,
      ],
      action: [
        'This is a supervision failure, not an article-generation failure. Route the ready issue to a drafting worker, or assign it to signal active human ownership. The dispatcher will keep dispatching other eligible work.',
      ],
    };
  }

  function stalledReadyIssueBody(task, readyIssue, ageMinutes, thresholdMinutes, { intro, action }) {
    return [
      ...intro,
      '',
      '| Field | Value |',
      '|---|---|',
      `| Task | \`${task.task_id}\` |`,
      `| Type | \`${task.type || 'unknown'}\` |`,
      `| Priority | \`${task.priority || 'unknown'}\` |`,
      `| Ready Issue | ${readyIssueTaskUrl(readyIssue)} |`,
      `| Ready Issue Age | ${Math.round(ageMinutes)} minutes since last activity |`,
      `| Stall Threshold | ${thresholdMinutes} minutes |`,
      `| Topic | ${task.input?.topic || 'unknown'} |`,
      '',
      'The dispatcher already checked for recoverable state before opening this alert:',
      '',
      '- no covering task PR is open',
      '- the task is still `pending` in `draft` stage',
      '- duplicate ready issues were reconciled separately',
      '',
      ...action,
    ].join('\n');
  }

  async function alertIfReadyIssueStalled(task, readyIssue) {
    const ageMinutes = readyIssueAgeMinutes(readyIssue);
    const stallThreshold = readyIssueStallThreshold(task);

    if (ageMinutes < config.readyIssueWarnMinutes) return;

    emitWarning(
      `${task.task_id} has open ready Issue #${readyIssue.number} with no covering PR after ${Math.round(ageMinutes)} minutes.`
    );

    const existingAlert = await findStalledReadyIssue(task.task_id);
    const orphan = ageMinutes >= stallThreshold ? await findOrphanedDraft(task) : undefined;
    const assigned = !orphan && readyIssueHasAssignee(readyIssue);
    const assignedStall = config.readyIssueAssignedStallMinutes;

    if (assigned && (!assignedStall || ageMinutes < assignedStall)) {
      console.log(`Ready Issue #${readyIssue.number} is assigned; treating it as actively owned.`);
      const alertBody = String(existingAlert?.body || '');
      if (orphan === null && alertBody.includes(ORPHANED_DRAFT)) {
        await closeStalledReadyIssue(
          task.task_id,
          `branch \`${task.output?.branch}\` no longer holds an unpublished article for ${task.task_id}`
        );
      } else if (!alertBody.includes(KEEP_WHEN_ASSIGNED)) {
        await closeStalledReadyIssue(task.task_id, `${task.task_id} ready Issue #${readyIssue.number} is assigned`);
      }
      return;
    }

    if (ageMinutes < stallThreshold) return;

    const title = `[PIPELINE ALERT] Stalled ready issue — ${task.task_id}`;
    const body = stalledReadyIssueBody(
      task,
      readyIssue,
      ageMinutes,
      assigned ? assignedStall : stallThreshold,
      stalledReadyIssueSummary(task, orphan, assigned)
    );

    if (existingAlert) {
      console.log(`Refreshing stalled-ready alert #${existingAlert.number} for ${task.task_id}`);
      const { data: refreshedAlert } = await github.rest.issues.update({
        owner: context.repo.owner,
        repo: context.repo.repo,
        issue_number: existingAlert.number,
        title,
        body,
      });
      Object.assign(existingAlert, refreshedAlert);
      return;
    }

    console.log(`Opening stalled-ready alert for ${task.task_id}`);
    const { data: createdAlert } = await github.rest.issues.create({
      owner: context.repo.owner,
      repo: context.repo.repo,
      title,
      body,
      labels: ['pipeline/alert', STALLED_READY_LABEL],
    });
    openStalledReadyIssues.push(createdAlert);
  }

  async function loadPrForTask(task) {
    if (task.pr_number) {
      try {
        const { data } = await github.rest.pulls.get({
          owner: context.repo.owner,
          repo: context.repo.repo,
          pull_number: task.pr_number,
        });
        return data;
      } catch (error) {
        if (error.status !== 404) throw error;
      }
    }

    const headRef = task.output?.branch;
    if (!headRef) return null;

    const { data } = await github.rest.pulls.list({
      owner: context.repo.owner,
      repo: context.repo.repo,
      state: 'all',
      head: `${context.repo.owner}:${headRef}`,
      sort: 'updated',
      direction: 'desc',
      per_page: 5,
    });
    return data.find((pr) => pr.state === 'open') || data[0] || null;
  }

  async function loadOpenPrForTask(task) {
    if (task.pr_number) {
      const knownPr = await loadPrForTask(task);
      if (knownPr?.state === 'open') return knownPr;
    }

    const headRef = task.output?.branch;
    if (!headRef) return null;

    const { data } = await github.rest.pulls.list({
      owner: context.repo.owner,
      repo: context.repo.repo,
      state: 'open',
      head: `${context.repo.owner}:${headRef}`,
      sort: 'updated',
      direction: 'desc',
      per_page: 1,
    });
    return data[0] || null;
  }

  async function reconcilePrBackedTasks() {
    const prBackedTasks = allTasks.filter((task) => task.status === 'pr_open');

    for (const task of prBackedTasks) {
      const pr = await loadPrForTask(task);
      if (!pr) continue;

      if (pr.state === 'open') {
        let changed = false;
        if (task.pr_number !== pr.number) {
          task.pr_number = pr.number;
          changed = true;
        }
        if (task.pr_url !== pr.html_url) {
          task.pr_url = pr.html_url;
          changed = true;
        }
        if (changed) {
          task.updated = nowIso;
          appendHistory(task, {
            timestamp: nowIso,
            action: 'pr_reconciled',
            from: 'pr_open',
            to: 'pr_open',
            agent: 'dispatcher',
            note: `Synchronized live PR metadata from PR #${pr.number}.`,
          });
          saveTask(task);
        }
        await closeStalledReadyIssue(task.task_id, `${task.task_id} is already covered by open PR #${pr.number}`);
        continue;
      }

      const previousStatus = task.status || 'pending';
      task.locked_by = null;
      task.locked_at = null;
      task.updated = nowIso;

      if (pr.merged_at) {
        task.status = 'complete';
        task.pr_number = pr.number;
        task.pr_url = pr.html_url;
        task.merged_at = pr.merged_at;
        appendHistory(task, {
          timestamp: nowIso,
          action: 'merged',
          from: previousStatus,
          to: 'complete',
          agent: 'dispatcher',
          note: `Reconciled merged PR #${pr.number}.`,
        });
      } else {
        task.status = 'pending';
        task.pr_number = null;
        delete task.pr_url;
        delete task.merged_at;
        appendHistory(task, {
          timestamp: nowIso,
          action: 'pr_closed',
          from: previousStatus,
          to: 'pending',
          agent: 'dispatcher',
          note: `Reconciled closed PR #${pr.number} without merge.`,
        });
      }

      saveTask(task);
    }
  }

  async function reconcileOpenPipelineIssues() {
    const issuesByTask = new Map();

    for (const issue of [...openPipelineIssues]) {
      const taskId = parseTaskIdFromIssue(issue);
      if (!taskId) continue;
      const bucket = issuesByTask.get(taskId) || [];
      bucket.push(issue);
      issuesByTask.set(taskId, bucket);
    }

    for (const [taskId, issues] of issuesByTask.entries()) {
      issues.sort((a, b) => a.number - b.number);
      const task = taskIndex.get(taskId);

      if (!task) {
        for (const issue of issues) {
          await closePipelineIssue(issue, `orphaned pipeline issue for missing task ${taskId}`);
        }
        continue;
      }

      const readyForPickup = task.status === 'pending' && task.stage === 'draft';
      let coveringPr = null;
      if (readyForPickup) {
        coveringPr = await loadOpenPrForTask(task);
      } else if (task.status === 'pr_open' && task.pr_number) {
        coveringPr = { state: 'open', number: task.pr_number };
      }

      if (coveringPr?.state === 'open') {
        for (const issue of issues) {
          await closePipelineIssue(
            issue,
            `${taskId} is already covered by open PR #${coveringPr.number}`
          );
        }
        await closeStalledReadyIssue(taskId, `${taskId} is now covered by open PR #${coveringPr.number}`);
        continue;
      }

      if (!readyForPickup) {
        for (const issue of issues) {
          await closePipelineIssue(
            issue,
            `${taskId} is no longer ready for pickup (status=${task.status}, stage=${task.stage})`
          );
        }
        await closeStalledReadyIssue(
          taskId,
          `${taskId} is no longer ready for pickup (status=${task.status}, stage=${task.stage})`
        );
        continue;
      }

      const [primary, ...duplicates] = issues;
      for (const issue of duplicates) {
        await closePipelineIssue(issue, `duplicate pipeline issue for ${taskId}`);
      }
      await alertIfReadyIssueStalled(task, primary);
    }
  }

  // `--open-pr` closes the ready issue while the task on main stays pending, so
  // neither reconciliation above visits such a task. A task that still has an
  // open ready issue was just checked and needs no second PR lookup.
  async function reconcileStalledReadyAlerts() {
    for (const alert of [...openStalledReadyIssues]) {
      const taskId = String(alert.title || '').match(/TASK-\d{4}-\d{4}/)?.[0];
      if (!taskId || findOpenPipelineIssue(taskId)) continue;

      const task = taskIndex.get(taskId);
      if (task?.status !== 'pending' || effectiveStage(task) !== 'draft') {
        await closeStalledReadyIssue(
          taskId,
          task
            ? `${taskId} is no longer ready for pickup (status=${task.status}, stage=${task.stage})`
            : `${taskId} no longer exists`
        );
        continue;
      }

      const coveringPr = await loadOpenPrForTask(task);
      if (coveringPr) {
        await closeStalledReadyIssue(taskId, `${taskId} is now covered by open PR #${coveringPr.number}`);
      }
    }
  }

  function isoDate(millis) {
    return new Date(millis).toISOString().slice(0, 10);
  }

  // Each signal is { key, text }. Keys hold only stable facts, so a rewrite
  // happens when a fact changes and not because another hour has passed.
  // `complete` is false when a temporary refusal hid the workflow states.
  async function collectDiscoverySignals() {
    const signals = [];
    let paused = false;
    let complete = true;

    try {
      const { data } = await github.rest.actions.listRepoWorkflows({
        owner: context.repo.owner,
        repo: context.repo.repo,
        per_page: 100,
      });
      for (const { path: workflowPath, state } of data.workflows) {
        const file = path.basename(workflowPath);
        if (state === 'active' || !DISCOVERY_WORKFLOWS.includes(file)) continue;
        if (state === 'disabled_manually') paused = true;
        signals.push({
          key: `${file}=${state}`,
          text: state === 'disabled_manually'
            ? `\`${file}\` is paused: someone turned it off by hand. If that is still intended, nothing needs fixing.`
            : `\`${file}\` is not running (state \`${state}\`).`,
        });
      }
    } catch (error) {
      // A token without actions:read is refused on every run, so the other
      // checks decide alone. Any other 403 (a rate limit) is temporary: an
      // existing heartbeat stays as it is until the states are readable again.
      if (error.status !== 403) throw error;
      complete = /not accessible by integration/i.test(error.message);
      console.log(`Heartbeat: workflow states are not readable (${error.message}); skipping that check.`);
    }

    const created = allTasks.map((task) => Date.parse(task.created)).filter(Number.isFinite);
    const newest = created.length ? Math.max(...created) : null;
    if (newest !== null && now.getTime() - newest >= config.discoveryQuietDays * DAY_MS) {
      signals.push({
        key: `newest-task=${isoDate(newest)}`,
        text: `No new task since ${isoDate(newest)}${paused ? ', as expected while discovery is paused' : ''} (reported after ${config.discoveryQuietDays} quiet days).`,
      });
    }
    return { signals, complete };
  }

  async function collectInactivitySignals() {
    const { data } = await github.rest.repos.get({
      owner: context.repo.owner,
      repo: context.repo.repo,
    });
    const pushedAt = Date.parse(data.pushed_at);
    const idleDays = Math.floor((now.getTime() - pushedAt) / DAY_MS);
    if (!(idleDays >= config.repoInactivityWarnDays)) return [];

    const daysLeft = GITHUB_INACTIVITY_LIMIT_DAYS - idleDays;
    const limitDate = isoDate(pushedAt + GITHUB_INACTIVITY_LIMIT_DAYS * DAY_MS);
    return [{
      key: `last-push=${isoDate(pushedAt)}`,
      text: `The last push was on ${isoDate(pushedAt)}. GitHub disables scheduled workflows, this dispatcher included, after ${GITHUB_INACTIVITY_LIMIT_DAYS} days without repository activity: ${daysLeft > 0 ? `${daysLeft} days left as of ${isoDate(now)} (limit reached ${limitDate})` : `that limit passed on ${limitDate}`}.`,
    }];
  }

  async function superviseHeartbeat() {
    const repo = { owner: context.repo.owner, repo: context.repo.repo };
    try {
      const discovery = config.discoveryQuietDays
        ? await collectDiscoverySignals()
        : { signals: [], complete: true };
      const signals = [
        ...discovery.signals,
        ...(config.repoInactivityWarnDays ? await collectInactivitySignals() : []),
      ];
      const { data: openIssues } = await github.rest.issues.listForRepo({
        ...repo,
        state: 'open',
        labels: HEARTBEAT_LABEL,
        per_page: 5,
      });
      const existing = openIssues.find((issue) => !issue.pull_request);

      if (existing && !discovery.complete) {
        console.log(`Heartbeat: leaving Issue #${existing.number} as it is; workflow states are unknown.`);
        return;
      }

      if (signals.length === 0) {
        if (!existing) return;
        await github.rest.issues.createComment({
          ...repo,
          issue_number: existing.number,
          body: 'Auto-closing: the dispatcher no longer sees any of the conditions listed above.',
        });
        await github.rest.issues.update({
          ...repo,
          issue_number: existing.number,
          state: 'closed',
          state_reason: 'completed',
        });
        console.log(`Heartbeat clear; closed Issue #${existing.number}.`);
        return;
      }

      const marker = `<!-- heartbeat: ${signals.map((signal) => signal.key).join(' ')} -->`;
      if (String(existing?.body || '').includes(marker)) return;

      const body = [
        marker,
        'The dispatcher itself is running. It noticed the following:',
        '',
        ...signals.map((signal) => `- ${signal.text}`),
        '',
        'This issue is updated when these facts change and closes on its own when none of them applies.',
      ].join('\n');

      if (existing) {
        await github.rest.issues.update({ ...repo, issue_number: existing.number, body });
      } else {
        await github.rest.issues.create({
          ...repo,
          title: '[PIPELINE HEARTBEAT] Discovery or repository activity is quiet',
          body,
          labels: [HEARTBEAT_LABEL],
        });
      }
      console.log(`Heartbeat: ${signals.map((signal) => signal.key).join(', ')}`);
    } catch (error) {
      emitWarning(`Heartbeat check failed: ${error.message}. Dispatch continues.`);
    }
  }

  await superviseHeartbeat();
  await reconcilePrBackedTasks();
  await reconcileOpenPipelineIssues();
  await reconcileStalledReadyAlerts();

  const recentFailed = allTasks
    .filter((t) => t.status === 'failed')
    .sort((a, b) => new Date(b.updated) - new Date(a.updated))
    .slice(0, config.failureThreshold);

  if (recentFailed.length >= config.failureThreshold) {
    const allRecent = recentFailed.every((t) => {
      const ago = (Date.now() - new Date(t.updated).getTime()) / 60000;
      return ago < config.failureWindowMinutes;
    });
    if (allRecent) {
      console.log('::warning::Circuit breaker tripped — 3+ consecutive recent failures. Halting dispatch.');
      await github.rest.issues.create({
        owner: context.repo.owner,
        repo: context.repo.repo,
        title: `[PIPELINE ALERT] Circuit breaker tripped — ${config.failureThreshold} consecutive failures`,
        body: `The pipeline dispatcher detected ${config.failureThreshold} consecutive failures within the last ${config.failureWindowMinutes} minutes.\n\nFailed tasks:\n${recentFailed.map((t) => `- \`${t.task_id}\`: ${t.error?.message || 'unknown error'}`).join('\n')}\n\nThe pipeline is paused until this issue is resolved. Cooldown after resume: ${config.cooldownMinutes} minutes. Close this issue to resume.`,
        labels: ['pipeline/alert', 'pipeline/circuit-breaker'],
      });
      return;
    }
  }

  const BP_LABEL = 'pipeline/backpressure';
  const pendingDrafts = allTasks.filter((t) =>
    t.status === 'pr_open' ||
    t.stage === 'validation' ||
    t.stage === 'review'
  ).length;

  async function findBackpressureIssue() {
    const { data } = await github.rest.issues.listForRepo({
      owner: context.repo.owner,
      repo: context.repo.repo,
      state: 'open',
      labels: BP_LABEL,
      per_page: 5,
    });
    return data[0] || null;
  }

  const bpIssue = await findBackpressureIssue();
  const queueInBand = pendingDrafts >= config.backpressureResume;
  const queueAtCap = pendingDrafts >= config.maxEditorial;

  if (queueAtCap && !bpIssue) {
    await github.rest.issues.create({
      owner: context.repo.owner,
      repo: context.repo.repo,
      title: `[PIPELINE BACKPRESSURE] Editorial queue at capacity (${pendingDrafts}/${config.maxEditorial})`,
      body: `The editorial review queue is at or above capacity. Dispatch of new drafts is paused.\n\n**Active thresholds:**\n- Pause at: ${config.maxEditorial}\n- Resume at: ${config.backpressureResume}\n\nThe dispatcher will auto-resume and close this Issue on the first cycle where pending drafts drop below the resume threshold. No operator action required unless the queue stays stuck.`,
      labels: [BP_LABEL, 'pipeline/alert'],
    });
    console.log(`Editorial queue at ${pendingDrafts}/${config.maxEditorial} — backpressure engaged, Issue opened.`);
    return;
  }

  if (bpIssue && queueInBand) {
    console.log(`Backpressure active (Issue #${bpIssue.number}): pendingDrafts=${pendingDrafts} still ≥ resume threshold ${config.backpressureResume}. Staying paused.`);
    return;
  }

  if (bpIssue && !queueInBand) {
    await github.rest.issues.createComment({
      owner: context.repo.owner,
      repo: context.repo.repo,
      issue_number: bpIssue.number,
      body: `Auto-resuming: pendingDrafts=${pendingDrafts} dropped below resume threshold ${config.backpressureResume}. Dispatch continuing.`,
    });
    await github.rest.issues.update({
      owner: context.repo.owner,
      repo: context.repo.repo,
      issue_number: bpIssue.number,
      state: 'closed',
      state_reason: 'completed',
    });
    console.log(`Backpressure cleared (Issue #${bpIssue.number} closed): pendingDrafts=${pendingDrafts} < ${config.backpressureResume}. Resuming dispatch.`);
  }

  for (const task of allTasks) {
    if (task.status === 'locked' && task.locked_at) {
      const lockAge = (now - new Date(task.locked_at)) / 60000;
      if (lockAge > config.staleLockMinutes) {
        console.log(`Releasing stale lock on ${task.task_id} (locked ${Math.round(lockAge)}m ago)`);
        task.status = 'pending';
        task.locked_by = null;
        task.locked_at = null;
        task.updated = nowIso;
        appendHistory(task, {
          timestamp: nowIso,
          action: 'lock_released',
          from: 'locked',
          to: 'pending',
          agent: 'dispatcher',
          note: `Stale lock released after ${Math.round(lockAge)} minutes`,
        });
        saveTask(task);
      }
    }
  }

  function effectiveStage(task) {
    return task.stage || 'draft';
  }

  function effectiveCreatedAt(task) {
    return (
      task.created ||
      task.updated ||
      task.history?.[0]?.timestamp ||
      null
    );
  }

  const priorityOrder = { P0: 0, P1: 1, P2: 2, P3: 3 };
  const pendingTasks = allTasks
    .filter((t) => t.status === 'pending' && effectiveStage(t) === 'draft')
    .sort((a, b) => {
      const pDiff = (priorityOrder[a.priority] ?? 9) - (priorityOrder[b.priority] ?? 9);
      if (pDiff !== 0) return pDiff;

      const aCreated = effectiveCreatedAt(a);
      const bCreated = effectiveCreatedAt(b);

      if (aCreated && bCreated) return new Date(aCreated) - new Date(bCreated);
      if (aCreated && !bCreated) return -1;
      if (!aCreated && bCreated) return 1;
      return String(a.task_id || a._file).localeCompare(String(b.task_id || b._file));
    });

  const requestedId = process.env.REQUESTED_TASK_ID || '';
  const tasksToRun = requestedId
    ? pendingTasks.filter((t) => t.task_id === requestedId)
    : pendingTasks.slice(0, config.tasksPerRun);

  if (tasksToRun.length === 0) {
    console.log('No pending tasks to dispatch.');
    return;
  }

  for (const task of tasksToRun) {
    const deps = task.depends_on || [];
    const unmet = deps.filter((depId) => {
      const dep = allTasks.find((t) => t.task_id === depId);
      return !dep || dep.status !== 'complete';
    });

    if (unmet.length > 0) {
      console.log(`Task ${task.task_id} blocked by unmet dependencies: ${unmet.join(', ')}`);
      task.status = 'blocked';
      task.updated = nowIso;
      appendHistory(task, {
        timestamp: nowIso,
        action: 'blocked',
        from: 'pending',
        to: 'blocked',
        agent: 'dispatcher',
        note: `Blocked by: ${unmet.join(', ')}`,
      });
      saveTask(task);
      continue;
    }

    const coveringPr = await loadOpenPrForTask(task);
    if (coveringPr?.state === 'open') {
      console.log(`Task ${task.task_id} already has open PR #${coveringPr.number} — skipping dispatch`);
      const existingIssue = findOpenPipelineIssue(task.task_id);
      if (existingIssue) {
        await closePipelineIssue(
          existingIssue,
          `${task.task_id} is already covered by open PR #${coveringPr.number}`
        );
      }

      const alreadyRecorded = task.history?.some((entry) =>
        entry.agent === 'dispatcher' &&
        String(entry.note || '').includes(`open PR #${coveringPr.number}`)
      );
      if (!alreadyRecorded) {
        task.updated = nowIso;
        appendHistory(task, {
          timestamp: nowIso,
          action: 'dispatch_skipped',
          from: 'pending',
          to: 'pending',
          agent: 'dispatcher',
          note: `Dispatch skipped because open PR #${coveringPr.number} already covers this task.`,
        });
        saveTask(task);
      }
      continue;
    }

    console.log(`Dispatching ${task.task_id} (${task.type}, ${task.priority})`);

    const existingIssue = findOpenPipelineIssue(task.task_id);
    if (existingIssue) {
      console.log(`Task ${task.task_id} already has open Issue #${existingIssue.number} — skipping duplicate dispatch`);
      task.history = task.history || [];
      const alreadyRecorded = task.history.some((entry) =>
        entry.agent === 'dispatcher' &&
        String(entry.note || '').includes(`Issue #${existingIssue.number}`)
      );
      if (!alreadyRecorded) {
        task.updated = nowIso;
        appendHistory(task, {
          timestamp: nowIso,
          action: 'dispatch_skipped',
          from: 'pending',
          to: 'pending',
          agent: 'dispatcher',
          note: `Dispatch already open as Issue #${existingIssue.number}`,
        });
        saveTask(task);
      }
      continue;
    }

    const issueBody = [
      `## Pipeline Task: \`${task.task_id}\``,
      '',
      '**This is an automated pipeline task. Any agent (Claude Code, Gemini, human) can execute this.**',
      '',
      '### Instructions',
      '',
      `1. View full brief:  \`node scripts/pipeline-run-task.mjs --task ${task.task_id}\``,
      `2. Lock the task:    \`node scripts/pipeline-run-task.mjs --task ${task.task_id} --lock\``,
      `3. Create branch:    \`git checkout -b ${task.output.branch}\``,
      '4. Write the article using your AI agent or manually (follow the brief)',
      `5. Validate:         \`node scripts/pipeline-run-task.mjs --task ${task.task_id} --validate\``,
      '6. Commit and push your task branch',
      `7. Open + record PR state:  \`node scripts/pipeline-run-task.mjs --task ${task.task_id} --open-pr\``,
      '',
      '### Task Details',
      '',
      '| Field | Value |',
      '|---|---|',
      `| Type | \`${task.type}\` |`,
      `| Priority | \`${task.priority}\` |`,
      `| Topic | ${task.input.topic} |`,
      `| Sources | ${(task.input.sources || []).length} URL(s) |`,
      '',
      '### Acceptance Criteria',
      '',
      '```json',
      JSON.stringify(task.acceptance_criteria || task.acceptance || {}, null, 2),
      '```',
      '',
      '### Source URLs',
      '',
      ...(task.input.sources || []).map((s) => `- ${s}`),
      '',
      task.input.notes ? `### Notes\n\n${task.input.notes}` : '',
    ].join('\n');

    const { data: createdIssue } = await github.rest.issues.create({
      owner: context.repo.owner,
      repo: context.repo.repo,
      title: `[PIPELINE] ${task.task_id}: ${task.input.topic.substring(0, 60)}`,
      body: issueBody,
      labels: ['pipeline/ready', `type/${task.type}`, `priority/${task.priority.toLowerCase()}`],
    });

    task.status = 'pending';
    task.updated = nowIso;
    appendHistory(task, {
      timestamp: nowIso,
      action: 'dispatched',
      from: 'pending',
      to: 'pending',
      agent: 'dispatcher',
      note: `Dispatched as Issue #${createdIssue.number}`,
    });
    saveTask(task);

    openPipelineIssues.push(createdIssue);
  }
};
