---
eventId: "TP-2026-0466"
title: "GhostAction Returns: Hijacked GitHub Accounts Used to Steal Build Secrets"
date: 2026-08-31
attackType: "Supply Chain"
severity: high
sector: "Technology"
geography: "Global"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: "draft_ai"
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "github-wfx-loot-credential-theft-2026"
  - "megalodon-mass-github-repo-backdooring-campaign-2026"
  - "shai-hulud-trinitite-openapi-codegen-compromise-2026"
  - "chaindrop-npm-worm-keyv-supply-chain-compromise-2026"
tags:
  - "supply-chain"
  - "ghostaction"
  - "github-actions"
  - "credential-theft"
  - "ci-cd"
  - "account-takeover"
  - "git-history"
  - "cloud-credentials"
sources:
  - url: "https://blog.gitguardian.com/ghostaction-github-actions-supply-chain-attack-returns/"
    publisher: "GitGuardian"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-13"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://blog.gitguardian.com/ghostaction-x-polinrider/"
    publisher: "GitGuardian"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-27"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.stepsecurity.io/blog/ghostaction-returns"
    publisher: "StepSecurity"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-09"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.socket.dev/blog/ghostaction-cloud-credentials"
    publisher: "Socket"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-09"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://blog.gitguardian.com/ghostaction-campaign-3-325-secrets-stolen/"
    publisher: "GitGuardian"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-09-05"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://blog.gitguardian.com/wfx-loot-a-ci-secret-stealer-pushed-with-stolen-github-credentials/"
    publisher: "GitGuardian"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-13"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://thehackernews.com/2026/10/ghostaction-attackers-plant-credential.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-28"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://darkreading.com/application-security/ghostaction-hacking-wave-fizzles-attackers-github"
    publisher: "Dark Reading"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-28"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "GitGuardian says malicious commits were made under the victims' own identities, using about 1,900 compromised GitHub accounts."
  - techniqueId: "T1677"
    techniqueName: "Poisoned Pipeline Execution"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "GitGuardian, StepSecurity, and Socket describe malicious workflow files committed to repositories so that GitHub Actions would run them."
  - techniqueId: "T1552.001"
    techniqueName: "Credentials In Files"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "StepSecurity and Socket report that the October version searched the current files and the full Git history for cloud, AI service, and developer credentials."
  - techniqueId: "T1048.003"
    techniqueName: "Exfiltration Over Unencrypted Non-C2 Protocol"
    tactic: "Exfiltration"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Researchers report that collected data was posted over plain HTTP to a fixed IP address."
  - techniqueId: "T1053.003"
    techniqueName: "Cron"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: probable
    evidence: "GitGuardian describes payload code that adds a cron job on laptops and self-hosted runners. It reports no confirmed execution."
---

## Summary

GhostAction is a campaign that uses stolen GitHub accounts to plant secret-stealing workflows in software projects. It was first exposed in September 2025. On August 31, 2026 it returned at a larger scale, and it grew sharply in October.

GitGuardian counted 772 public repositories hit through September 30. In the wave of October 8 to 12 it counted more than 30,000 targeted repositories, reached through about 1,900 compromised accounts. Another 72,026 commits followed between October 13 and 21, reaching 22,964 repositories.

Far less was stolen than those numbers suggest. GitHub held many workflow runs for approval and began blocking the main malicious workflow on October 9. For August and September, GitGuardian confirmed 26 secrets taken from 13 repositories. No total exists for October, although StepSecurity and Socket confirmed some successful runs on October 8. The operator has not been identified. GitGuardian said in late October that stolen access tokens from the earlier wave were still working.

## Technical Analysis

**Account access.** The attacker did not exploit a flaw in GitHub. Commits were made with the victims' own accounts. How those accounts were taken over is unconfirmed. StepSecurity considers leaked personal access tokens from password-stealing malware and credential dumps the most plausible source. GitGuardian found repeat victims from 2025 and suggests that some access was never revoked. The Hacker News, citing OpenSourceMalware, describes a phishing site that imitated GitHub to collect access tokens and used the same server address as the stolen-data uploads. Its domain was registered on October 9, so it does not explain the earlier account takeovers.

**The original method.** The attacker read a project's existing workflows to learn the names of its secrets. A new workflow with an ordinary security-related name then collected those secrets and sent them to the attacker's server. In 92 cases, the attacker changed the destination in a malicious workflow that was already there.

**The October change.** A new version, presented as a "Security Audit", also searched every file and the full Git history for credentials. It looked for keys to cloud, AI, and developer services. A key deleted from the current code years ago could still be found.

**Later variants.** GitGuardian described several payloads used from October 13 to 21:

- the existing audit workflow pointed at a new server port
- a set of seven workflows that also searched project wikis
- one aimed at self-hosted build runners, found in 172 repositories
- one that tried to exchange GitHub identity tokens for access to AWS roles
- a stealer disguised as a font file, started by a Visual Studio Code task when a developer opened the project and marked it as trusted, found in 17,667 repositories

The font-file stealer matters because it runs on a developer's computer, where GitHub's blocking has no effect. It can add a cron job that keeps running after the repository is cleaned.

## Attack Chain

### Stage 1: Stolen GitHub access

The attacker obtained working credentials for developer accounts, by means that have not been confirmed.

### Stage 2: Finding targets

Scripts listed the repositories each account could change and the secret names used in their workflows.

### Stage 3: Planting the workflow

Malicious files were committed directly, often to many repositories within minutes. On October 8, two maintainer accounts were used to reach about 345 repositories in two short bursts.

### Stage 4: Collection

If the workflow was allowed to run, it gathered secrets and, from October, credentials found in the project's history.

### Stage 5: Exfiltration

The data was sent in one unencrypted web request to a fixed address.

### Stage 6: Repeat use

Accounts that were not secured were used again. Of the 1,792 accounts in the October 13 to 21 wave, 1,382 had already been used on October 8.

## Impact Assessment

The figures below cover different periods and should not be added together. They count public repositories that were changed or targeted, not confirmed thefts.

| Period | Repositories | Accounts or owners | Secrets |
| --- | --- | --- | --- |
| September 2025 | 817 | 327 users | 3,325 stolen |
| August 31 to September 30, 2026 | 772 | 373 users and organizations | 2,577 targeted, 26 confirmed stolen |
| October 8 to 12, 2026 | More than 30,000 | About 1,900 accounts, about 3,000 owners | 3,174 targeted |
| October 13 to 21, 2026 | 22,964, about 8,000 of them new | 1,792 accounts | None confirmed |

All rows are GitGuardian's counts.

**Workflow runs.** Of 3,669 runs that GitGuardian collected for August and September, 499 executed and 336 finished successfully. It found no successful run of the variants introduced from October 13.

**Known projects.** StepSecurity and Socket name `kitao/pyxel`, a game engine with about 18,400 stars, and `uber/athenadriver`. StepSecurity says the run in the Uber project sent data out about ten seconds after the malicious commit. Socket calls pyxel the clearest confirmed case of publishing credentials being targeted by a successful run. As of October 9, neither company had seen malicious packages published with stolen credentials.

**Cleanup.** By October 5, only 124 of the 772 repositories, or 16%, had been cleaned.

**Developer computers.** GitGuardian reports no confirmed run of the font-file stealer, but activity on private computers would not be visible in public repositories.

## Attribution

No source names the operator. GitGuardian links the 2025 and 2026 activity through the same methods and workflow template. It also found smaller waves between October 2025 and April 2026, and says the campaign never really stopped.

From October 22 to 26, 188 GhostAction commits were altered to carry loaders from PolinRider, a separate malware campaign that others have attributed to North Korea. GitGuardian found no clear evidence of a single operator. Its working theory is that GhostAction copied a public PolinRider launcher and that the two share some victims. OpenSourceMalware, quoted by The Hacker News and Dark Reading, also found no evidence of a link and described the activity as imitation. The North Korean attribution should not be applied to GhostAction on this basis.

A later campaign, [wfx-loot](/incidents/github-wfx-loot-credential-theft-2026/), used many of the same accounts in November. GitGuardian found that 431 of its accounts had been hit by GhostAction before, but says the overlap does not prove one actor. The [Megalodon](/campaigns/megalodon-mass-github-repo-backdooring-campaign-2026/) attack in May 2026 also planted workflows in thousands of repositories. No source reviewed ties it to GhostAction. GitGuardian notes that worms of the Shai-Hulud family, which includes [ChainDrop](/incidents/chaindrop-npm-worm-keyv-supply-chain-compromise-2026/) and [Trinitite](/incidents/shai-hulud-trinitite-openapi-codegen-compromise-2026/), also plant malicious workflows. Shared technique does not show a shared operator.

## Timeline

### 2025-09-05 — First campaign exposed

GitGuardian reports 3,325 secrets stolen from 817 repositories.

### 2026-08-31 — Activity resumes

Malicious workflows are pushed to 143 repositories in one day.

### 2026-09-05 — September peak

The busiest day of the early wave reaches 294 repositories.

### 2026-10-07 — Return made public

GitGuardian publishes its findings on the August and September activity.

### 2026-10-08 — October wave begins

Two maintainer accounts are used against about 345 repositories. The attack then expands to roughly 28,000 more by October 9.

### 2026-10-09 — GitHub blocks the workflow

GitGuardian says the main workflow no longer runs. It finds that waves on October 10 and 12 extract nothing.

### 2026-10-13 — New variants appear

A second large wave starts and continues until October 21.

### 2026-10-22 — PolinRider code added

Some GhostAction commits are altered to include another campaign's loader. This continues until October 26.

### 2026-11-13 — Leftover workflows still running

GitGuardian reports that GhostAction workflows left in some repositories ran successfully when wfx-loot commits triggered them.

## Remediation & Mitigation

**If a repository was changed**

- Delete the malicious files from every branch and check forks. GitGuardian warns against simply reverting commits titled "Update", because that can restore an earlier malicious version.
- Find and revoke the GitHub credential that was used, including personal tokens, OAuth apps, and SSH keys. Rotating project secrets alone leaves the way in open.
- If a workflow ran, rotate every Actions secret and any credential ever committed to the project, including deleted ones.
- Pause releases until publishing tokens have been replaced.
- If anyone opened and trusted an affected project in Visual Studio Code, or it used a self-hosted runner, check that computer for a cron entry marked `#ghc2` and rotate its local credentials.
- Search AWS CloudTrail for unexpected role sessions requested through GitHub's identity provider.

**Reducing the risk**

- Require review for changes under `.github/workflows/` and approval before new workflows run.
- Limit outbound connections from build runners.
- Replace long-lived secrets with short-lived identity tokens, and tie each cloud role to specific repositories and branches.
- Scan the full Git history for credentials and revoke anything found.

**Published indicators**

| Type | Value | Source |
| --- | --- | --- |
| IP address, 2026 waves | `193.32.204[.]199` (ports 80, 3000, 8080) | GitGuardian, StepSecurity |
| IP address, October to December 2025 and March 2026 | `170.39.218[.]2` | GitGuardian, StepSecurity |
| Phishing domain | `my-github[.]com` | OpenSourceMalware, via The Hacker News |
| IP address, 2025 campaign | `45.139.104[.]115` | StepSecurity |
| Workflow files | `security-audit.yml`, `github_actions_security.yml`, `security-check.yml` | GitGuardian, StepSecurity |
| Commit messages | "Add security audit workflow", "Add Github Actions Security workflow" | GitGuardian, StepSecurity |
| Disguised script | `public/fonts/fa-solid-400.woff2` | GitGuardian |

A workflow file with one of these names is not proof of compromise by itself. Check where it sends data.

## Sources & References

- [GitGuardian: The campaign that never stopped: tracking GhostAction from 2025 to 2026](https://blog.gitguardian.com/ghostaction-github-actions-supply-chain-attack-returns/) — GitGuardian, 2026-10-13
- [GitGuardian: GhostAction Crosses Paths With PolinRider: Inside the October Escalation](https://blog.gitguardian.com/ghostaction-x-polinrider/) — GitGuardian, 2026-10-27
- [StepSecurity: GhostAction Returns: Malicious "Security Audit" Workflows Now Mine Credentials from Entire Git Histories](https://www.stepsecurity.io/blog/ghostaction-returns) — StepSecurity, 2026-10-09
- [Socket: New GhostAction Wave Hits Hundreds of Repos, Expanding Beyond CI/CD Secrets to Cloud Credentials](https://www.socket.dev/blog/ghostaction-cloud-credentials) — Socket, 2026-10-09
- [GitGuardian: The GhostAction Campaign: 3,325 Secrets Stolen Through Compromised GitHub Workflows](https://blog.gitguardian.com/ghostaction-campaign-3-325-secrets-stolen/) — GitGuardian, 2025-09-05
- [GitGuardian: wfx-loot: A CI Secret Stealer Pushed With Stolen GitHub Credentials](https://blog.gitguardian.com/wfx-loot-a-ci-secret-stealer-pushed-with-stolen-github-credentials/) — GitGuardian, 2026-11-13
- [The Hacker News: GhostAction Attackers Target Nearly 23,000 GitHub Repos with Credential-Stealing Malware](https://thehackernews.com/2026/10/ghostaction-attackers-plant-credential.html) — The Hacker News, 2026-10-28
- [Dark Reading: GhostAction Hacking Wave Fizzles, but Attackers Lurk on in GitHub](https://darkreading.com/application-security/ghostaction-hacking-wave-fizzles-attackers-github) — Dark Reading, 2026-10-28
