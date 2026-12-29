---
eventId: "TP-2026-0534"
title: "actions-cool GitHub Actions Re-Enabled With Malicious Tags"
date: 2026-09-16
attackType: "Supply Chain"
severity: high
sector: "Technology / DevOps / Open Source"
geography: "Global"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: "draft_ai"
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "mini-shai-hulud-compromised-antv-npm-packages-enable-ci-cd-credential-th-2026"
  - "tanstack-npm-supply-chain-compromise-2026"
  - "teampcp-supply-chain-campaign-2026"
  - "teampcp"
  - "chaindrop-npm-worm-keyv-supply-chain-compromise-2026"
  - "ghostaction-github-workflow-credential-theft-2026"
tags:
  - "github-actions"
  - "actions-cool"
  - "issues-helper"
  - "mini-shai-hulud"
  - "supply-chain"
  - "ci-cd"
  - "credential-theft"
  - "tag-hijacking"
sources:
  - url: "https://www.stepsecurity.io/blog/actions-cool-issues-helper-github-action-compromised-all-tags-point-to-imposter-commit-that-exfiltrates-ci-cd-credentials"
    publisher: "StepSecurity"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-05-18"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://socket.dev/blog/mini-shai-hulud-actions"
    publisher: "Socket"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-09-24"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://safedep.io/mini-shai-hulud-reinfection-github-repositories/"
    publisher: "SafeDep"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-09-24"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://github.com/MaaXYZ/MaaFramework/issues/1512"
    publisher: "MaaXYZ"
    publisherType: community
    reliability: R1
    publicationDate: "2026-09-24"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://thehackernews.com/2026/09/compromised-github-actions-came-back.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-25"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://bleepingcomputer.com/news/security/github-actions-re-enabled-with-mini-shai-hulud-payload-still-active"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-26"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://securityscorecard.com/blog/teampcp-part-2-the-threat-outlived-its-makers/"
    publisher: "SecurityScorecard"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-12-10"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1195.001"
    techniqueName: "Compromise Software Dependencies and Development Tools"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "StepSecurity found 53 tags of issues-helper and 15 tags of maintain-one-comment moved to malicious commits on May 18, 2026."
  - techniqueId: "T1677"
    techniqueName: "Poisoned Pipeline Execution"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Socket reports that workflows referring to the actions by version tag ran the payload in the CI runner after the repositories came back."
  - techniqueId: "T1003.007"
    techniqueName: "Proc Filesystem"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: probable
    evidence: "StepSecurity and SafeDep say the payload read credentials from the memory of the Runner.Worker process."
---

## Summary

Two GitHub Actions from the `actions-cool` organization, `issues-helper` and `maintain-one-comment`, became available again on September 16, 2026, with their release tags still pointing to malware planted in May. Workflows that called either action by version tag started running a credential stealer again.

The tags had been hijacked on May 18, during the Mini Shai-Hulud worm wave that also hit the [@antv npm packages](/incidents/mini-shai-hulud-compromised-antv-npm-packages-enable-ci-cd-credential-th-2026/). GitHub disabled both repositories the next day. That stopped the malware from being fetched but left the tags unchanged.

SafeDep found six repositories that had malicious files committed to them between September 20 and 24. Socket's update of September 25 says both actions had been disabled again. GitHub's dependency graph listed about 15,000 repositories that depend on `issues-helper`, which shows potential reach and not the number affected.

## Technical Analysis

**Moved tags.** A GitHub Actions workflow can refer to an action by tag, such as `v3`, or by the full hash of a commit. A tag can be moved to different code. StepSecurity counted 53 moved tags in `issues-helper` and 15 in `maintain-one-comment`. The malicious commits sat outside the default branch, so the main code view did not show them.

**Payload.** The changed actions installed the Bun JavaScript runtime and ran an obfuscated script before the normal function. It read credentials from the memory of the runner process and sent them to a server also used in the @antv attack. SafeDep says the original action still ran afterward, so the workflow appeared to work.

**Spread into repositories.** SafeDep says the payload also took the workflow's temporary GitHub token and used it to commit files to the victim's own repository. The commits appeared as verified and authored by `github-actions[bot]`. The added files make Claude Code or VS Code run the malware when a developer opens the project.

**Why it came back.** Disabling the repositories blocked access to the tags without correcting them. Socket could not determine why access was restored. BleepingComputer writes that the maintainer re-enabled the actions. No statement from GitHub or the maintainer explaining it was found.

## Attack Chain

### Stage 1: Tag Hijack in May

An attacker who could move tags in both repositories pointed them to malicious commits. Published reports do not explain how that access was gained.

### Stage 2: Containment Without Cleanup

GitHub disabled the repositories on May 19. The tags stayed as the attacker had left them.

### Stage 3: Return to Service

Both repositories became accessible between 09:09 and 16:16 UTC on September 16. Scheduled and event-driven workflows that used tags ran the payload the next time they started.

### Stage 4: Credential Theft and Reinfection

The payload collected secrets from the runner. In the six cases found by SafeDep, malicious editor and assistant settings were also committed to the project. SafeDep infers the link to `issues-helper` from timing and the workflow setup.

## Impact Assessment

SafeDep lists these repositories. It warns that its code search may have missed others:

| Repository | Malicious commit (UTC) |
| --- | --- |
| `Moonofweisheng/wot-design-uni` | September 20, 16:16 |
| `jd-opensource/micro-app` | September 21, 03:43 |
| `nineaiyu/xadmin-client` | September 22, 04:38 |
| `ant-design/pro-components` | September 24, 03:43 |
| `vbenjs/vben-admin-thin-next` | September 24, 04:21 |
| `MaaXYZ/MaaFramework` | September 24, 07:03 |

MaaFramework's maintainers confirmed the injection. They restored the affected branches and said that the v5.14.0 installers had been built before it and were safe to use.

Socket had not determined how many dependent projects used movable tags. No total for stolen credentials has been published. Projects pinned to a full commit hash from before May 18 were not affected.

## Attribution

The September reports do not name an attacker. Socket and SafeDep tie the code to Mini Shai-Hulud through a shared server, the same tools, and a connection to the @antv npm attack.

SecurityScorecard links the @antv takeover with medium confidence to the lineage of [TeamPCP](/threat-actors/teampcp/), whose earlier attacks are described under the [TeamPCP supply chain campaign](/campaigns/teampcp-supply-chain-campaign-2026/). It says the worm's source code was published on May 11, a week before the actions were hijacked, so code similarity alone does not identify who did it. Nothing reviewed shows that the attacker caused the repositories to be re-enabled.

## Timeline

### 2026-05-18 — Tags Hijacked

StepSecurity dates the malicious commits for `issues-helper` to between 19:10 and 19:13 UTC, and those for `maintain-one-comment` to between 19:30 and 19:31 UTC. The tags are moved to them.

### 2026-05-19 — Repositories Disabled

GitHub disables both repositories. The @antv npm packages are compromised the same day.

### 2026-09-16 — Repositories Return

Both become accessible with the malicious tags in place.

### 2026-09-20 — First Known Reinfection

The first of the six commits found by SafeDep is made. The last ones date from September 24.

### 2026-09-24 — Public Warnings

Socket and SafeDep publish their findings. MaaFramework warns its users.

### 2026-09-25 — Disabled Again

Socket reports that both repositories have been disabled a second time. Workflows that use them now fail at the setup step.

The Hacker News quotes a notice on both repository pages saying that GitHub staff disabled access over a breach of the terms of service. No report of a cleaned-up return was found as of December 25, 2026.

## Remediation & Mitigation

**If a workflow used either action**

- Search all workflow files for `actions-cool/issues-helper` and `actions-cool/maintain-one-comment`, and remove them or replace them with a maintained alternative.
- Review runs from May 18 to 19 and from September 16 to 25, 2026.
- Replace every secret that those runs could reach.
- Check repository history for commits by `github-actions[bot]` that nobody expected.

**If the project received malicious files**

- Look on every branch for unexpected `.claude/settings.json`, `.claude/setup.mjs`, `.claude/index.js`, `.vscode/tasks.json`, and `.vscode/setup.mjs`. The two settings files can also be legitimate, so read them before deleting.
- Do not open an affected copy in an editor or coding assistant until it has been cleaned.
- On a developer machine that did open it, remove the `kitty-monitor` and `gh-token-monitor` services first, before revoking tokens or disconnecting the network. MaaFramework's maintainers warn that doing either one earlier can trigger deletion of the home directory. Then replace every credential stored on the machine.
- Search network logs for `t.m-kosche[.]com`, the server named by StepSecurity and SafeDep.

**General steps**

- Pin third-party actions to a full commit hash and review changes to it.
- Give workflow tokens read-only access by default, and grant write access only to the job that needs it.
- Do not treat a disabled dependency as a fixed one. Replace it, or confirm that its tags are clean before use resumes.

## Sources & References

- [StepSecurity: actions-cool/issues-helper GitHub Action Compromised: All Tags Point to Imposter Commit That Exfiltrates CI/CD Credentials](https://www.stepsecurity.io/blog/actions-cool-issues-helper-github-action-compromised-all-tags-point-to-imposter-commit-that-exfiltrates-ci-cd-credentials) — StepSecurity, 2026-05-18
- [Socket: Re-Enabled GitHub Actions Expose Thousands of Repositories to Mini Shai-Hulud](https://socket.dev/blog/mini-shai-hulud-actions) — Socket, 2026-09-24
- [SafeDep: Mini Shai-Hulud Is Still Infecting GitHub Repositories](https://safedep.io/mini-shai-hulud-reinfection-github-repositories/) — SafeDep, 2026-09-24
- [MaaXYZ: 安全通告：请自查 9/24 注入的 VS Code / Claude Code 钩子](https://github.com/MaaXYZ/MaaFramework/issues/1512) — MaaXYZ, 2026-09-24
- [The Hacker News: Compromised GitHub Actions Came Back Online and Resumed Executing Mini Shai-Hulud Malware](https://thehackernews.com/2026/09/compromised-github-actions-came-back.html) — The Hacker News, 2026-09-25
- [BleepingComputer: GitHub Actions re-enabled with Mini Shai-Hulud payload still active](https://bleepingcomputer.com/news/security/github-actions-re-enabled-with-mini-shai-hulud-payload-still-active) — BleepingComputer, 2026-09-26
- [SecurityScorecard: TeamPCP Part 2: The Threat Outlived Its Makers](https://securityscorecard.com/blog/teampcp-part-2-the-threat-outlived-its-makers/) — SecurityScorecard, 2026-12-10
