---
eventId: TP-2026-0054
title: "TanStack npm Supply-Chain Compromise via GitHub Actions OIDC Token Theft, May 2026"
date: 2026-05-11
attackType: supply-chain
severity: critical
sector: Open-source software / developer tooling
geography: Global
threatActor: TeamPCP
attributionConfidence: A2
reviewStatus: draft_ai
confidenceGrade: C
generatedBy: dangermouse-bot
generatedDate: 2026-05-12
cves:
  - "CVE-2026-45321"
relatedSlugs:
  - tanstack-tanstack-cve-2026-45321
  - teampcp-supply-chain-campaign-2026
  - teampcp
  - grafana-labs-github-environment-breach-2026
  - nx-nx-console-cve-2026-48027
  - github-internal-repository-theft-via-compromised-nx-console-vscode-extension-2026
tags:
  - supply-chain
  - npm
  - tanstack
  - github-actions
  - oidc
  - cache-poisoning
  - credential-theft
  - worm
sources:
  - url: "https://github.com/TanStack/router/security/advisories/GHSA-g7cv-rxg3-hmpx"
    publisher: "TanStack"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-05-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://tanstack.com/blog/npm-supply-chain-compromise-postmortem"
    publisher: "TanStack"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-05-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2026-45321"
    publisher: "National Vulnerability Database"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-26"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.stepsecurity.io/blog/mini-shai-hulud-is-back-a-self-spreading-supply-chain-attack-hits-the-npm-ecosystem"
    publisher: "StepSecurity"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-05-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.tenable.com/blog/mini-shai-hulud-frequently-asked-questions"
    publisher: "Tenable"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-05-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://semgrep.dev/blog/2026/children-of-shai-hulud-an-analysis-of-the-the-evolution-delivery-and-spread-of-the-tanstack-shai-hulud-campaign"
    publisher: "Semgrep"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-05-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://snyk.io/blog/tanstack-npm-packages-compromised"
    publisher: "Snyk"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-05-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://openai.com/index/our-response-to-the-tanstack-npm-supply-chain-attack/"
    publisher: "OpenAI"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-05-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://grafana.com/blog/grafana-labs-security-update-latest-on-tanstack-npm-supply-chain-ransomware-incident/"
    publisher: "Grafana Labs"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-05-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://github.com/nrwl/nx-console/security/advisories/GHSA-c9j4-9m59-847w"
    publisher: "Nx"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-05-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://nx.dev/blog/nx-console-v18-95-0-postmortem"
    publisher: "Nx"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-05-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://blog.github.com/security/update-on-the-may-2026-github-security-incident/"
    publisher: "GitHub"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cyberscoop.com/teampcp-cybercrime-arrests-supply-chain-attacks/"
    publisher: "CyberScoop"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-27"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1195.001"
    techniqueName: "Compromise Software Dependencies and Development Tools"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "TanStack reports that 84 malicious versions of 42 @tanstack/* packages were published to npm through its own release pipeline."
  - techniqueId: "T1677"
    techniqueName: "Poisoned Pipeline Execution"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "TanStack says a pull request from a fork ran attacker code in a pull_request_target workflow and poisoned the cache that the release workflow restored."
  - techniqueId: "T1552.001"
    techniqueName: "Credentials In Files"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "TanStack's advisory says the payload collects npm tokens from ~/.npmrc, GitHub tokens, and SSH private keys."
  - techniqueId: "T1552.005"
    techniqueName: "Cloud Instance Metadata API"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "TanStack's advisory says the payload collects credentials from AWS and Google Cloud metadata services."
  - techniqueId: "T1543.001"
    techniqueName: "Launch Agent"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "StepSecurity lists a LaunchAgent named com.user.gh-token-monitor.plist that survives reboots on macOS."
  - techniqueId: "T1567"
    techniqueName: "Exfiltration Over Web Service"
    tactic: "Exfiltration"
    attack-version: "v19"
    confidence: confirmed
    evidence: "TanStack reports exfiltration over the Session messenger's file-upload network."
---

## Summary

On May 11, 2026, an attacker published 84 malicious versions of 42 `@tanstack/*` npm packages through the TanStack project's own GitHub Actions release pipeline. Publishing took about six minutes, from 19:20 to 19:26 UTC. TanStack finished marking the versions as deprecated at 21:03. npm removed the files between 22:13 and 23:55, so some could still be downloaded for up to about four and a half hours after they were published. An Nx contributor's machine was infected at 20:43, more than an hour after the first release.

The code ran when a package was installed. It stole cloud, GitHub, npm, and SSH credentials and used them to infect other packages. It also installed a monitor that, according to Tenable, Semgrep, and Snyk, deletes files if a stolen GitHub token is revoked. The monitor must therefore be removed before any token is revoked.

The compromise is tracked as [CVE-2026-45321](/zero-days/tanstack-tanstack-cve-2026-45321/). Several security companies attribute it to [TeamPCP](/threat-actors/teampcp/) as part of a campaign called Mini Shai-Hulud.

## Technical Analysis

TanStack describes three weaknesses that worked together.

**Untrusted code in a trusted workflow.** The `bundle-size.yml` workflow used the `pull_request_target` trigger and built code from pull requests. That trigger runs with the main repository's privileges and skips the approval step for first-time contributors.

**A shared build cache.** Code from the pull request saved a tampered pnpm package store of about 1.1 GB, under the key that the release workflow would later look up. TanStack had meant the job to be read-only but had missed that cache writes are not covered by workflow permissions.

**A publishing token read from memory.** When the release workflow restored that cache, the attacker's code read a short-lived OIDC token from the memory of the build runner and published directly to npm. The workflow's own publish step was skipped because tests had failed. TanStack says no npm tokens were stolen and the release workflow was not altered.

Because the real pipeline had been used, the packages carried valid SLSA Build Level 3 provenance. StepSecurity called this the first documented npm worm to produce validly attested malicious packages. Provenance shows which pipeline built a package, not whether that pipeline was clean.

**Payload.** Affected packages listed a made-up optional dependency, `@tanstack/setup`, that pointed to a commit in a fork. Its `prepare` script ran `router_init.js`, an obfuscated file of about 2.3 MB. StepSecurity found that it looked in more than 100 file paths, including those of cloud tools, AI coding tools, and cryptocurrency wallets. It sent data out over the Session messenger's network and also through commits made with GitHub's API.

**Destructive routine.** A script named `gh-token-monitor.sh` runs as a background service on Linux and macOS and checks the stolen GitHub token every 60 seconds. Semgrep and Snyk say it deletes the user's home directory if GitHub reports the token as revoked. StepSecurity gives a similar warning about an npm token whose description reads `IfYouRevokeThisTokenItWillWipeTheComputerOfTheOwner`.

## Attack Chain

### Stage 1: Preparation

On May 10 the attacker created a fork, `zblgg/configuration`, renamed so that it would not appear in searches of TanStack forks. A malicious commit was added under a forged "claude" identity, which TanStack says was not the real Anthropic Claude. StepSecurity traced the commit that carried the payload to a fork held by a second account, `voicproducoes`.

### Stage 2: Cache Poisoning

On May 11, `zblgg` opened pull request #7378. The vulnerable workflow ran the fork's code and saved the poisoned cache. The attacker then emptied and closed the pull request, but the cache remained.

### Stage 3: Malicious Publishing

Almost eight hours later, two runs of the release workflow restored the cache. Each run published one malicious version of every affected package.

### Stage 4: Credential Theft and Spread

On machines that installed the packages, the malware collected credentials, added itself to editor and AI tool settings, and republished other packages that the victim maintained.

## Impact Assessment

**TanStack packages.** Only packages from the Router and Start repository were affected. The Query, Table, Form, Virtual, and Store families were clean. Snyk put weekly downloads of `@tanstack/react-router` alone at more than 12.7 million, which shows its reach but not the number of infections.

**Other packages.** The worm spread to packages from UiPath, Mistral AI, OpenSearch, and Guardrails AI, among others. Semgrep counted 172 packages and 403 malicious versions as of May 12. It says the Python version in `guardrails-ai` 0.10.1 also wipes the home directory on systems set to an Israeli or Iranian time zone.

**Organizations.** These have linked their own incidents to the attack:

- OpenAI said two employee devices were affected and limited credential material was taken from internal code repositories. It found no evidence that user data was accessed.
- [Grafana Labs](/incidents/grafana-labs-github-environment-breach-2026/) said one GitHub token missed during rotation let attackers download its source code and some business contact details. It refused to pay a ransom.
- Nx said a developer's GitHub credentials were stolen this way and then used to publish a [malicious Nx Console extension](/zero-days/nx-nx-console-cve-2026-48027/). That extension led to the [theft of about 4,300 internal GitHub repositories](/incidents/github-internal-repository-theft-via-compromised-nx-console-vscode-extension-2026/).

The total number of victims is not known.

## Attribution

StepSecurity, Tenable, and Semgrep attribute the attack to TeamPCP. The evidence they describe includes repositories labeled with the Mini Shai-Hulud name, Dune-themed branch names, and a message signed "With Love TeamPCP" that Semgrep says later replaced the Python version of the malware. Snyk says the group publicly took credit. TanStack identifies the accounts used but names no group.

Tenable says TeamPCP published the worm's source code on May 12. Later attacks using the same code may therefore be the work of others.

Australian police charged two alleged TeamPCP members on August 26, 2026. The charges are allegations.

## Timeline

All times are UTC. Those for May 10 and 11 come from TanStack.

### 2026-05-10 — Fork and Malicious Commit

The fork is created at 17:16, and the malicious commit is added at 23:29.

### 2026-05-11, 10:49 to 11:31 — Cache Poisoned

The pull request is opened at about 10:49. The poisoned cache is saved at 11:29, and the pull request is emptied and closed at 11:31.

### 2026-05-11, 19:20 to 19:26 — Malicious Versions Published

The first batch appears at 19:20:39 and the second at 19:26:14.

### 2026-05-11, 19:46 — Public Report

A StepSecurity researcher, ashishkurmi, opens issue #7383 and then alerts npm security.

### 2026-05-11, 20:19 to 21:03 — Versions Deprecated

TanStack deprecates the first versions at 20:19 and all 84 by 21:03.

### 2026-05-11, 22:13 to 23:55 — Files Removed

npm removes the malicious files from the registry.

### 2026-05-15 — All Clear

After a three-day review, TanStack says every version then available is safe to install.

### 2026-05-27 — CISA KEV Addition

CVE-2026-45321 is added to the Known Exploited Vulnerabilities catalog, with a federal deadline of June 10, 2026.

## Remediation & Mitigation

**If you installed an affected version**

Treat the computer or build runner as compromised. Check every install made on May 11, 2026, from 19:20 UTC until at least 23:55 UTC, and look for later installs from private mirrors or caches. The order of these steps matters.

1. Isolate the machine and take an image.
2. Stop and remove the `gh-token-monitor` service **before** revoking any token. Look for `~/.local/bin/gh-token-monitor.sh`, `~/Library/LaunchAgents/com.user.gh-token-monitor.plist` on macOS, and `~/.config/systemd/user/gh-token-monitor.service` on Linux.
3. Remove other changes made by the malware. Check `.claude/settings.json`, `.claude/router_runtime.js`, `.claude/setup.mjs`, `.vscode/tasks.json`, and `.vscode/setup.mjs` in your projects, and `.github/workflows/codeql_analysis.yml` in your repositories.
4. Delete `node_modules` and the lockfile, then reinstall clean versions. Do this before changing credentials: Nx says the malware ran again on its contributor's machine when packages were reinstalled.
5. Rotate every credential the machine could reach: cloud, Kubernetes, Vault, GitHub, npm, and SSH. Grafana's case shows the cost of missing one.
6. Review cloud and GitHub audit logs, and check any packages you maintain for releases you did not make. StepSecurity says unexpected commits by an author named `claude` with the message `chore: update dependencies` are a sign of data theft.

The [CVE entry](/zero-days/tanstack-tanstack-cve-2026-45321/) lists clean versions, file hashes, and network indicators.

Correction, 2026-12-24: this page previously said the packages were available for about 30 minutes and that no destructive routine had been confirmed. Both statements were wrong. Anyone who limited checks to that half hour should repeat them for the longer period.

**If you publish from GitHub Actions**

- Find `pull_request_target` workflows that check out or build code from pull requests, and stop them from doing so.
- Keep caches written by pull-request workflows separate from those the release workflow restores.
- Do not treat valid provenance as proof that a package is safe.

## Sources & References

- [TanStack: Malware in 42 @tanstack/* packages exfiltrates cloud credentials, GitHub tokens, and SSH keys](https://github.com/TanStack/router/security/advisories/GHSA-g7cv-rxg3-hmpx) — TanStack, 2026-05-11
- [TanStack: Postmortem: TanStack npm supply-chain compromise](https://tanstack.com/blog/npm-supply-chain-compromise-postmortem) — TanStack, 2026-05-11
- [National Vulnerability Database: CVE-2026-45321](https://nvd.nist.gov/vuln/detail/CVE-2026-45321) — National Vulnerability Database, 2026-10-26
- [StepSecurity: Mini Shai-Hulud Is Back: A Self-Spreading Supply Chain Attack Hits the npm Ecosystem](https://www.stepsecurity.io/blog/mini-shai-hulud-is-back-a-self-spreading-supply-chain-attack-hits-the-npm-ecosystem) — StepSecurity, 2026-05-11
- [Tenable: Mini Shai-Hulud: Frequently asked questions about the TeamPCP npm and PyPI supply chain campaign](https://www.tenable.com/blog/mini-shai-hulud-frequently-asked-questions) — Tenable, 2026-05-21
- [Semgrep: Children of Shai-Hulud: An Analysis of the The Evolution, Delivery and Spread of the TanStack Shai-Hulud Campaign](https://semgrep.dev/blog/2026/children-of-shai-hulud-an-analysis-of-the-the-evolution-delivery-and-spread-of-the-tanstack-shai-hulud-campaign) — Semgrep, 2026-05-12
- [Snyk: TanStack Npm Packages Compromised Inside The Mini Shai Hulud Supply Chain Attack](https://snyk.io/blog/tanstack-npm-packages-compromised) — Snyk, 2026-05-11
- [OpenAI: Our response to the TanStack npm supply chain attack](https://openai.com/index/our-response-to-the-tanstack-npm-supply-chain-attack/) — OpenAI, 2026-05-13
- [Grafana Labs: Grafana Labs security update: Latest on TanStack npm supply chain ransomware incident](https://grafana.com/blog/grafana-labs-security-update-latest-on-tanstack-npm-supply-chain-ransomware-incident/) — Grafana Labs, 2026-05-19
- [Nx: Compromised Nx Console version 18.95.0](https://github.com/nrwl/nx-console/security/advisories/GHSA-c9j4-9m59-847w) — Nx, 2026-05-18
- [Nx: Postmortem: Nx Console v18.95.0 supply-chain compromise](https://nx.dev/blog/nx-console-v18-95-0-postmortem) — Nx, 2026-05-21
- [GitHub: Update on the May 2026 GitHub security incident](https://blog.github.com/security/update-on-the-may-2026-github-security-incident/) — GitHub, 2026-12-10
- [CyberScoop: Two alleged TeamPCP members arrested and charged after months of software supply-chain chaos](https://cyberscoop.com/teampcp-cybercrime-arrests-supply-chain-attacks/) — CyberScoop, 2026-08-27
