---
eventId: "TP-2026-0409"
title: "GitHub wfx-loot Campaign: Stolen Accounts Used to Steal CI and Cloud Credentials (November 2026)"
date: 2026-11-10
attackType: "Supply Chain"
severity: high
sector: "Technology / Open Source"
geography: "Global"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-24
cves: []
relatedSlugs:
  - "megalodon-mass-github-repo-backdooring-campaign-2026"
  - "chaindrop-npm-worm-keyv-supply-chain-compromise-2026"
tags:
  - "wfx-loot"
  - "wfx-phantom"
  - "github"
  - "github-actions"
  - "ci-cd"
  - "credential-theft"
  - "supply-chain"
  - "npm"
  - "cloud-security"
  - "ghostaction"
sources:
  - url: "https://www.aikido.dev/blog/compromised-github-accounts-push-ci-secret-stealer-to-tens-of-thousands-of-repositories"
    publisher: "Aikido Security"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.stepsecurity.io/blog/wfx-phantom-the-github-actions-secret-stealer"
    publisher: "StepSecurity"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.stepsecurity.io/blog/wfx-loot-campaign-update-30-november-2026"
    publisher: "StepSecurity"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-30"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://blog.gitguardian.com/wfx-loot-a-ci-secret-stealer-pushed-with-stolen-github-credentials/"
    publisher: "GitGuardian"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://blog.gitguardian.com/ai-hulud-reused-github-accounts/"
    publisher: "GitGuardian"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://community.fly.io/t/security-github-tokens-exposed-by-apps-deployed-from-github/29070"
    publisher: "Fly.io"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.chainguard.dev/unchained/wfx-loot-stolen-github-tokens-pushed-a-ci-secret-stealer-into-60-000-repositories-november-2026"
    publisher: "Chainguard"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-11-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/attacker-targets-60000-github-repositories-in-credential-theft-campaign/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.csoonline.com/article/4248672/thousands-of-github-repos-hit-with-secret-stealing-malware.html"
    publisher: "CSO"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-13"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Aikido Security and StepSecurity report that the attacker used valid stolen GitHub credentials belonging to about 4,800 accounts."
  - techniqueId: "T1677"
    techniqueName: "Poisoned Pipeline Execution"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Aikido Security describes the stealer being injected into existing GitHub Actions workflows, added as new workflows, or run through an npm install hook."
  - techniqueId: "T1552.001"
    techniqueName: "Credentials In Files"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Aikido Security says the script collected cloud, AI provider, and other credential files from build runners."
  - techniqueId: "T1528"
    techniqueName: "Steal Application Access Token"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Aikido Security says the script collected GitHub tokens and exchanged OIDC tokens for cloud access."
  - techniqueId: "T1098.001"
    techniqueName: "Additional Cloud Credentials"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "StepSecurity reports new AWS access keys and Azure federated identity credentials with names beginning wfx-ci-."
  - techniqueId: "T1070"
    techniqueName: "Indicator Removal"
    tactic: "Stealth"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Aikido Security says the attacker reverted its commit within about a minute and deleted the workflow run and logs."
  - techniqueId: "T1048.003"
    techniqueName: "Exfiltration Over Unencrypted Non-C2 Protocol"
    tactic: "Exfiltration"
    attack-version: "v19"
    confidence: probable
    evidence: "Chainguard says early samples sent a compressed archive over plain HTTP to two IP addresses."
---

## Summary

On November 10, 2026, an unidentified attacker began using thousands of stolen GitHub credentials to push a secret-stealing script into other people's build pipelines. Aikido Security, which calls the campaign wfx-loot, counted 4,837 compromised accounts that opened test pull requests in 61,764 repositories within about 26 hours. StepSecurity tracks the same activity as WFX Phantom.

Far fewer repositories lost data than were probed. Aikido Security found signs that the script ran in at least 1,806 repositories, and elsewhere in the same analysis gives 1,835. Where it ran, it collected repository secrets, cloud credentials, and developer tokens. The script could also set up lasting access to cloud accounts.

Researchers agree that the attacker did not exploit a flaw in GitHub Actions. The credentials were valid. Fly.io has explained how one small group of tokens leaked. The origin of most of them has not been established. It was still unconfirmed on November 30 whether the campaign had ended.

## Technical Analysis

The attacker first tested whether each stolen credential could write to a repository, then delivered the stealer to selected targets.

**The test.** A pull request titled "docs: dependency audit notes" was opened from a branch named `wfx-docs`. It did nothing by itself, but it proved write access. Aikido Security found that 10,431 of these requests were in repositories the compromised account did not own and could reach only as a collaborator or organization member.

**Delivery.** Aikido Security describes three forms:

- a change to an existing workflow, committed as "ci: refresh build cache"
- a script plus an npm install hook, committed as "chore: add ci helper"
- a new workflow on a short-lived branch, committed as "chore: add dependency audit workflow"

GitGuardian found that GitHub's own controls blunted part of the attack. Every November run it could still see from the workflow-file forms had been held for approval and never started. The npm form changed no workflow file, so it was not held. In public logs from 19 repositories where that script executed, 18 showed a successful upload of stolen data.

**The stealer.** The script is about 1,500 lines of shell code. It gathers secrets available to the job, credential files, shell histories, and tokens for cloud and AI services, and it reads the memory of the build runner. It can trade short-lived identity tokens for sessions in AWS, Google Cloud, and Azure.

**Lasting access.** StepSecurity reports rewritten AWS role trust policies, new AWS access keys, and Azure federated credentials with names beginning `wfx-ci-`. These survive rotation of the original secrets. Sources disagree on one capability. Aikido Security says the script forged passing status checks to get around branch protection. StepSecurity's November 30 update notes that another analysis found that feature present but disabled in every sample it examined.

**Published packages.** Automated publishing carried the script into a few releases: version 3.14.3 of the Packagist package `digitalelvis/neuronai-studio`, and versions 1.0.278 and 1.0.280 of the Go module `github.com/onuragtas/docker-env`. StepSecurity also lists docker-env 1.0.282, says the same versions are served under the module's new name, `github.com/onuragtas/redock`, and lists a November 11 build of the Go module `github.com/vkuznet/gocurl`. In the Go modules the script sits only in a workflow file, which Go builds do not run.

## Attack Chain

### Stage 1: Stolen GitHub credentials

The attacker held working credentials for thousands of accounts. StepSecurity traced 173 test pull requests from 19 accounts to tokens issued to the Fly.io GitHub App.

Fly.io said its deployment process left a GitHub token in a configuration file in the build directory. Applications that served that directory to the web exposed the token. The company said its own systems were not breached and that tokens for a small number of its accounts were used. GitGuardian said the credentials behind the campaign were not exclusive to its operator, since leaked tokens and infostealer logs are traded and reused.

### Stage 2: Testing write access

Automated pull requests confirmed which repositories each credential could change.

### Stage 3: Running the stealer

The script was committed and then ran in the target's build environment, either as a workflow or through the npm hook.

### Stage 4: Removing traces

The attacker reverted the change within about a minute and deleted the workflow run and its logs. A gap in a repository's run numbers can be the only sign left.

### Stage 5: Data theft and persistence

Early samples sent data over plain HTTP to two servers, 194.150.166[.]244 and 18.143.168[.]96, on port 8080. StepSecurity found a third server, 153.75.82[.]159, in copies from early on November 12, one of which used Telegram as a backup. Within hours, the copies it sampled used only Telegram, so blocking the three addresses is not enough.

## Impact Assessment

The published figures count different things and should not be added together:

| Measure | Figure | Source |
|---|---|---|
| Accounts that opened test pull requests | 4,837 | Aikido Security |
| Repositories that received a test pull request | 61,764 | Aikido Security |
| Public repositories with malicious commits, November 10 to 12 | 8,093 | SafeDep, as cited by SecurityWeek and Chainguard |
| Repositories with stealer changes in its data set | 17,715, from 2,367 accounts | GitGuardian |
| Repositories where the script appears to have run | at least 1,806 or 1,835 | Aikido Security |

A malicious commit does not show that the script ran. Aikido Security cautioned that its count of runs may be low, because logs were deleted.

For an affected project, every secret and cloud role that the workflow could reach should be considered exposed. Aikido Security found that at least 50 of the compromised users appear to publish packages for npm, Go, Packagist, PyPI, or crates, which creates a path to wider supply-chain attacks.

The stolen access has remained useful to attackers. On December 14, GitGuardian reported that 20 of 37 accounts used in a separate campaign called AI Hulud, between December 3 and 7, had already been abused in wfx-loot. Some of the later commits were placed on `wfx-docs` branches left over from November.

## Attribution

No source reviewed names a person or group.

Researchers differ on whether wfx-loot is connected to GhostAction, another campaign that stole secrets from GitHub repositories in October 2026. GitGuardian found that 431 of the 2,367 accounts in its data had been hit by GhostAction before. Aikido Security saw wfx-loot code inside GhostAction's workflow files in more than 100 repositories. It still assesses the two as distinct campaigns, probably run by different actors, because the infrastructure, tools, and methods differ. StepSecurity says analyses differ on whether one actor or two is responsible.

Aikido Security noted Indonesian-language comments in later versions of the script. It presented this as a sign of a hurried edit and did not attribute the campaign on that basis. GitGuardian said it could not tell whether wfx-loot and AI Hulud share an operator.

## Timeline

### 2026-10-24 — Small precursor begins

GitGuardian records the first commit of an early version. By October 29 it had reached 12 repositories through seven accounts.

### 2026-11-10 — Mass activity starts

Test pull requests begin at about 12:45 UTC.

### 2026-11-11 — Main wave of test requests ends

Aikido Security records the last requests in its count at 15:00 UTC. Another analysis saw new ones on November 12.

### 2026-11-12 — Public disclosure

Aikido Security, StepSecurity, and Chainguard publish analyses. Fly.io learns that tokens issued to its GitHub App were misused and starts revoking all of them.

### 2026-11-13 — Token revocation found incomplete

Fly.io says GitHub's bulk revocation had stopped partway and would be resumed.

### 2026-11-30 — Status review

StepSecurity says the end of the campaign is unconfirmed and that it found no public statement from GitHub.

### 2026-12-14 — Accounts reused in another campaign

GitGuardian reports that accounts abused in wfx-loot were used again in AI Hulud in early December.

## Remediation & Mitigation

Steps recommended by the researchers:

- Search every repository you can write to for a `wfx-docs` branch, a pull request titled "docs: dependency audit notes", and the three commit titles listed above. Look for missing workflow run numbers.
- If the script ran, treat every secret and cloud role available to that workflow as stolen, and rotate them.
- Find and revoke the GitHub credential used for the push. GitGuardian stresses that rotating the stolen secrets does not close the original entry point. Check personal tokens, OAuth grants, GitHub App grants, and SSH keys.
- Remove lasting access. Review AWS role trust policies, especially any that now allow every AWS principal, and recent access keys, and delete Azure federated credentials whose names begin with `wfx-ci-`. Review Google Cloud and Vault logins.
- Remove the listed package versions. Aikido Security advises treating any machine that installed or opened the affected Packagist release as compromised.
- Close leftover test pull requests and delete their branches.

Fly.io customers who deploy from GitHub should check whether their application serves its `.git/config` file. If it does, Fly.io advises excluding the `.git` directory from the build, deploying again, and rotating any credentials ever committed to that repository.

## Sources & References

- [Aikido Security: wfx-loot campaign pushes CI secret stealer to tens of thousands of repositories](https://www.aikido.dev/blog/compromised-github-accounts-push-ci-secret-stealer-to-tens-of-thousands-of-repositories) — Aikido Security, 2026-11-12
- [StepSecurity: WFX Phantom: The GitHub Actions Secret Stealer That Deletes Its Tracks](https://www.stepsecurity.io/blog/wfx-phantom-the-github-actions-secret-stealer) — StepSecurity, 2026-11-12
- [StepSecurity: wfx-loot Campaign Update: 30 November 2026](https://www.stepsecurity.io/blog/wfx-loot-campaign-update-30-november-2026) — StepSecurity, 2026-11-30
- [GitGuardian: wfx-loot: A CI Secret Stealer Pushed With Stolen GitHub Credentials](https://blog.gitguardian.com/wfx-loot-a-ci-secret-stealer-pushed-with-stolen-github-credentials/) — GitGuardian, 2026-11-13
- [GitGuardian: AI Hulud Reused GitHub Accounts Already Abused in wfx-loot](https://blog.gitguardian.com/ai-hulud-reused-github-accounts/) — GitGuardian, 2026-12-14
- [Fly.io: Security: GitHub tokens exposed by apps deployed from GitHub](https://community.fly.io/t/security-github-tokens-exposed-by-apps-deployed-from-github/29070) — Fly.io, 2026-11-12
- [Chainguard: wfx-loot: Stolen GitHub tokens pushed a CI secret stealer into 60,000+ repositories (November 2026)](https://www.chainguard.dev/unchained/wfx-loot-stolen-github-tokens-pushed-a-ci-secret-stealer-into-60-000-repositories-november-2026) — Chainguard, 2026-11-12
- [SecurityWeek: Attacker Targets 60,000 GitHub Repositories in Credential Theft Campaign](https://www.securityweek.com/attacker-targets-60000-github-repositories-in-credential-theft-campaign/) — SecurityWeek, 2026-11-12
- [CSO: Thousands of GitHub repos hit with secret-stealing malware](https://www.csoonline.com/article/4248672/thousands-of-github-repos-hit-with-secret-stealing-malware.html) — CSO, 2026-11-13
