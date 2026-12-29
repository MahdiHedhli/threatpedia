---
campaignId: "TP-CAMP-2026-0010"
title: "Megalodon Supply-Chain Intrusion Campaign in GitHub and npm"
startDate: 2026-05-18
endDate: 2026-05-21
ongoing: false
attackType: "Software Supply Chain Compromise / CI Workflow Hijack"
severity: high
sector: "Software development / source-code hosting"
geography: "Global"
threatActor: "Unknown"
attributionConfidence: A6
description: "Malicious GitHub Actions workflows were pushed to 5,561 repositories in about six hours to steal credentials from build systems."
reviewStatus: "draft_ai"
confidenceGrade: C
generatedBy: "dangermouse-bot"
generatedDate: 2026-06-02
cves: []
relatedIncidents: []
tags:
  - "megalodon"
  - "github-actions"
  - "ci-cd"
  - "supply-chain"
  - "npm"
  - "open-source"
  - "workflow-tampering"
sources:
  - url: "https://safedep.io/megalodon-mass-github-repo-backdooring-ci-workflows"
    publisher: "SafeDep"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-05-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://content.govdelivery.com/accounts/USDHSCISA/bulletins/419668f"
    publisher: "CISA"
    publisherType: government
    reliability: R1
    publicationDate: "2026-05-28"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.infostealers.com/?p=6468"
    publisher: "Hudson Rock"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-05-23"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/over-5500-github-repositories-infected-in-megalodon-supply-chain-attack/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-05-25"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cybernews.com/security/megalodon-github-5000-repos-backdooring-supply-chain-attack/"
    publisher: "CyberNews"
    publisherType: media
    reliability: R2
    publicationDate: "2026-05-22"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: probable
    evidence: "SafeDep says the commits were pushed with compromised access tokens or deploy keys; Hudson Rock matched a third of the affected usernames to computers infected with password-stealing malware."
  - techniqueId: "T1195.002"
    techniqueName: "Compromise Software Supply Chain"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Seven versions of the npm package @tiledesk/tiledesk-server were published from a poisoned repository."
  - techniqueId: "T1059.004"
    techniqueName: "Unix Shell"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "SafeDep found base64-encoded bash scripts in the injected GitHub Actions workflows."
  - techniqueId: "T1552.001"
    techniqueName: "Credentials In Files"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "SafeDep says the script collected SSH keys, cloud, Docker, npm and Kubernetes credentials, and searched source code for secrets."
  - techniqueId: "T1041"
    techniqueName: "Exfiltration Over C2 Channel"
    tactic: "Exfiltration"
    attack-version: "v19"
    confidence: confirmed
    evidence: "SafeDep says stolen data was sent to one server on port 8443."
---

## Executive Summary

On May 18, 2026, an automated operation pushed 5,718 malicious commits to 5,561 GitHub repositories in about six hours. The commits planted GitHub Actions workflows, the scripts that build and test software, designed to steal passwords, keys and tokens from the build system. SafeDep found it and named it Megalodon after a label in the attackers' code.

The damage reached npm in one known case. Seven versions of `@tiledesk/tiledesk-server` were published from a poisoned repository, although the application code itself was unchanged.

No one has been publicly identified as responsible. Hudson Rock says the attackers used GitHub credentials stolen by password-stealing malware. Searches on December 24, 2026 found no later wave under this name and no count of how many repositories were cleaned.

*Corrected 2026-12-24: This page previously gave May 28 as the end of the campaign, which was the date of a CISA alert. It also listed a proxy technique that no source supports. Both have been removed, and exact figures and indicators added.*

## Technical Analysis

**Access.** SafeDep says the commits came from throwaway accounts with random eight-character names, using compromised access tokens or deploy keys. The author details were forged to look like routine automation: build-bot, auto-ci, ci-bot and pipeline-bot.

Hudson Rock compared 978 usernames tied to affected repositories with its records of infected computers and found 331 matches. It believes all the credentials came from such infections. That conclusion goes beyond the matches it could show.

**Two versions of the workflow.** Most repositories received one named SysDiag, which ran on every push and on pull requests. Others received Optimize-Build, which replaced an existing workflow and stayed silent until the attackers started it through GitHub's interface.

**What it took.** The script collected build secrets, Amazon, Google and Microsoft cloud credentials, SSH keys, tokens for GitHub, GitLab and Bitbucket, and credentials for npm, Docker, Kubernetes, Terraform and Vault. It also searched source code for secrets. It requested permission to obtain the short-lived identity tokens that GitHub workflows use to log in to cloud services.

**Counts differ.** Ox Security reported more than 3,500 infected repositories and rising on May 22. SafeDep's 5,561 counts repositories that received a commit.

## Attack Chain

### Stage 1: Stolen access

The attackers obtain tokens or keys that can write to repositories.

### Stage 2: Workflow planted

Automated commits, disguised as maintenance, add or replace a workflow file.

### Stage 3: Credentials collected

When the workflow runs, a hidden script gathers secrets from the build machine and code.

### Stage 4: Data sent out

The results go to a server controlled by the attackers.

### Stage 5: Spread to a package

The Tiledesk maintainer, unaware of the change, publishes new npm versions from the poisoned repository.

## MITRE ATT&CK Mapping

- **T1078, Valid Accounts:** Compromised tokens and deploy keys used to push commits.
- **T1195.002, Compromise Software Supply Chain:** Poisoned npm versions of Tiledesk.
- **T1059.004, Unix Shell:** Encoded bash scripts run inside workflows.
- **T1552.001, Credentials In Files:** Keys, tokens and configuration files collected.
- **T1041, Exfiltration Over C2 Channel:** Data sent to a single server.

## Timeline

### 2026-05-18 — Mass commits

5,718 commits land between about 11:36 and 17:48 UTC.

### 2026-05-19 to 2026-05-21 — Poisoned npm versions

Tiledesk versions 2.18.6 through 2.18.12 are published.

### 2026-05-21 — SafeDep reports

SafeDep publishes its analysis and the list of commits.

### 2026-05-23 — Source of the credentials

Hudson Rock links affected accounts to password-stealing malware.

### 2026-05-28 — CISA alert

CISA issues an alert covering Megalodon and a separate compromise of the Nx Console extension for Visual Studio Code.

## Remediation & Mitigation

**Check repositories.** Look for commits made on or after May 18, 2026 by build-bot, auto-ci, ci-bot or pipeline-bot, for the addresses `build-system@noreply.dev` and `ci-bot@automated.dev`, and for workflows named SysDiag or Optimize-Build. SafeDep links a full list of commits. Revert what you find.

**If a workflow was planted, replace the secrets.** CISA advises rotating or revoking everything the build system could reach, including cloud, source control, package registry and SSH credentials, and reviewing build logs, cloud logs and developer machines. Check for manually started workflow runs that nobody recognizes. Removing the file alone does not undo a theft.

**Check network logs** for connections to 216.126.225[.]129 on port 8443.

**Tiledesk users** should avoid versions 2.18.6 through 2.18.12 of `@tiledesk/tiledesk-server`.

**Reduce the risk.** Limit what each workflow may do and require review for changes to workflow files. Clean any infected developer computer before issuing it new tokens. CISA also suggests pinning packages to trusted versions and waiting at least three hours before installing a new release.

## Sources & References

- [SafeDep: Megalodon: Mass GitHub Repository Backdooring via CI Workflows](https://safedep.io/megalodon-mass-github-repo-backdooring-ci-workflows) — SafeDep, 2026-05-21
- [CISA: Supply Chain Compromises Impact Nx Console and GitHub Repositories](https://content.govdelivery.com/accounts/USDHSCISA/bulletins/419668f) — CISA, 2026-05-28
- [Hudson Rock: Infostealers Just Spawned a 5,000+ Repo GitHub Supply Chain Attack](https://www.infostealers.com/?p=6468) — Hudson Rock, 2026-05-23
- [SecurityWeek: Over 5,500 GitHub Repositories Infected in 'Megalodon' Supply Chain Attack](https://www.securityweek.com/over-5500-github-repositories-infected-in-megalodon-supply-chain-attack/) — SecurityWeek, 2026-05-25
- [CyberNews: Megalodon stalks over 5,000 GitHub repos in new assault on open source](https://cybernews.com/security/megalodon-github-5000-repos-backdooring-supply-chain-attack/) — CyberNews, 2026-05-22
