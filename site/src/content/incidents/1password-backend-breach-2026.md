---
eventId: "TP-2026-0397"
title: "1Password Backend Breach Through a Stolen Developer GitHub Token"
date: 2026-11-19
attackType: "Data Breach"
severity: high
sector: "Technology"
geography: "United States"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: "draft_ai"
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-24
cves: []
relatedSlugs:
  - "hashicorp-ci-compromise-hcp-terraform-suspension-2026"
  - "grafana-labs-github-environment-breach-2026"
tags:
  - "1password"
  - "password-manager"
  - "github"
  - "ci-cd"
  - "fake-job-interview"
  - "social-engineering"
  - "source-code-theft"
  - "data-breach"
sources:
  - url: "https://1password.com/blog/update-on-nov-2026-security-incident"
    publisher: "1Password"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-25"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://1password.com/blog/security-incident-root-cause-remediation-nov-2026"
    publisher: "1Password"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://bleepingcomputer.com/news/security/1password-links-november-security-breach-to-fake-job-interview"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://thehackernews.com/2026/12/1password-hack-began-with-fake-job.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.csoonline.com/article/4254142/1password-data-breach-included-some-customer-info-internal-source-code.html"
    publisher: "CSO Online"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-27"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1566.003"
    techniqueName: "Spearphishing via Service"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "1Password says a person posing as a recruiter approached a developer, and BleepingComputer reports that the contact came through LinkedIn."
  - techniqueId: "T1204"
    techniqueName: "User Execution"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "1Password says the developer completed a live coding challenge on a personal computer and that the challenge contained the attacker's code."
  - techniqueId: "T1021.004"
    techniqueName: "SSH"
    tactic: "Lateral Movement"
    attack-version: "v19"
    confidence: confirmed
    evidence: "1Password says the attacker used an SSH connection to move from the personal computer to the developer's corporate Linux device."
  - techniqueId: "T1528"
    techniqueName: "Steal Application Access Token"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "1Password says the attacker stole the developer's command-line OAuth token, which BleepingComputer identifies as a GitHub CLI token."
  - techniqueId: "T1213.003"
    techniqueName: "Code Repositories"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "1Password says the attacker downloaded its private repositories on November 17."
  - techniqueId: "T1677"
    techniqueName: "Poisoned Pipeline Execution"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "1Password says the attacker tagged unreviewed code as a release, which triggered automation that deployed it to production."
  - techniqueId: "T1213.006"
    techniqueName: "Databases"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "1Password says the modified service was used to download a subset of rows from two database tables."
---

## Summary

On November 19, 2026, an attacker used a stolen developer token to push unreviewed code into a production service at 1Password, the password manager company, and copied account records belonging to some of its customers. 1Password rolled the service back 24 minutes after the malicious version went live. It disclosed the breach on November 25 and published its root cause analysis on December 17.

The company says no encrypted vaults were taken. The copied data includes names, email addresses, account identifiers, and technical values used in sign-in. 1Password says these cannot give anyone access to an account or a vault. The attacker also downloaded private source code.

According to 1Password, the intrusion began with a fake job interview. A developer ran a coding exercise containing the attacker's code on a personal computer, and the attacker moved from there to a company Linux device. 1Password has not said how many customers were affected and has not named an attacker.

## Technical Analysis

### How the attacker reached production

1Password's root cause analysis starts at the developer's personal computer and names weaknesses in device access and in the release process.

- **A device without the full security tools.** 1Password says the corporate Linux machine did not run the full set of security tools that 1Password requires. The attacker reached it over an SSH connection from the personal computer and took a command-line OAuth token for GitHub.
- **Unreviewed releases.** 1Password says the attacker could mark code as a release without the review that normally comes first, and the deployment system then shipped it. The Hacker News, citing 1Password's technical report, says that tag rules had been set separately for each repository, with gaps, and that the pipeline assumed any release tag pointed to approved code.

### What the malicious code did

BleepingComputer reports that the altered service exported database rows into files, placed them in the storage area used for customers' file attachments, and made them available through signed download links that lasted 24 hours. The Hacker News says export files were written one second after the first malicious version went live.

### What was taken

1Password lists data from two database tables in its US environment, 1Password.com. Only part of each table was copied.

| Data | 1Password's description |
| --- | --- |
| Profile and contact details | Names, email addresses, and language setting |
| Account metadata | Internal identifiers, status, type, permissions, and preferences |
| Sign-in values | Secure Remote Password (SRP) verifiers and parameters, public keys, and the non-secret opening part of the Secret Key |
| Email tokens | Tokens used in some invitation and account recovery emails |
| File references | Internal identifiers that link files to items; no file names or contents, according to The Hacker News |

The November notice also listed account creation and last sign-in times. The Hacker News reports that the last sign-in times in the stolen rows had stopped being updated in early 2023.

## Attack Chain

Times are UTC. Dates come from 1Password, and clock times from The Hacker News, which cites the company's technical report.

### Stage 1: Fake recruiter

A person claiming to be a recruiter contacted a 1Password developer. BleepingComputer dates the first contact to early November, on LinkedIn, about a backend job at a large European fintech company. 1Password's timeline starts on November 14, when the developer did the coding exercise.

### Stage 2: Move to a company device

Between November 14 and 17, the attacker went from the personal computer to the developer's corporate Linux device and took the token.

### Stage 3: Copy source code

On November 17, the attacker used the token to download private repositories.

### Stage 4: Push code to production

On November 19, the attacker tagged unreviewed code as a release. The first malicious version went live at 13:46:49. Three versions reached production within 21 minutes, all in one backend service.

### Stage 5: Take customer records

Downloads of the exported files began at about 13:53. The service was rolled back at 14:11.

### Stage 6: Attempts to stay

Revoking the token did not end the intrusion. The Hacker News reports that the attacker had altered build workflows on unprotected branches, which exposed secrets in build logs, including three private keys for GitHub Apps with write access to code and releases. The attacker tried 11 times in two minutes to reactivate one App after it was suspended. No further release reached production. 1Password's last evidence of an attempt to get in is from November 26.

## Impact Assessment

**Customers.** 1Password says a subset of customers in its US environment was affected and that all of them had been notified by December 1. It has not given a number. Its Canadian, European, and other environments run on separate infrastructure and were not affected.

**Vaults.** After reviewing logs and the malicious code, the company concluded that encrypted vaults were not taken. Vaults are encrypted with keys derived from the account password and the Secret Key, or from a device key for single sign-on users, and 1Password says its servers never hold these.

**Invitation and recovery links.** A small number of users had tokens from such emails exposed. The token is not enough by itself, because the process also needs a single sign-on login or a confirmation code sent by email. 1Password found no evidence that anyone tried to guess those codes.

**Software.** The company says the malicious code changed no apps or browser extensions and that customer data was not modified.

**Internal secrets.** Source code was copied, and secrets in the build system may have been exposed. 1Password says it rotated or revoked every credential the attacker accessed.

**Legal action.** The Hacker News reports that a proposed class action alleging negligence was filed on December 2 in federal court in Texas against AgileBits Inc., which does business as 1Password. These are allegations, and the complaint gives no count of affected people.

## Attribution

1Password has not attributed the breach to a group or country, and neither BleepingComputer nor The Hacker News names one. The fake-interview method does not by itself identify who was responsible.

The Hacker News reports that 1Password considers it plausible, but not proven, that the attacker had help from AI tools. The company pointed to the speed of the work, detailed commit messages, and user agents linked to a coding tool.

CrowdStrike was hired to check the investigation, containment, and remediation. Its work was still under way on December 17. 1Password said nothing found so far contradicted its conclusions and that it would update its account if that changed.

## Timeline

### 2026-11-14 — Fake interview
A developer completes a coding exercise containing malicious code on a personal computer.

### 2026-11-17 — Source code copied
The attacker uses the stolen token to download private repositories.

### 2026-11-19 — Production service altered
Malicious code goes live and customer records are copied. Responders roll back the service, suspend deployment systems, disable the GitHub account, and revoke the token.

### 2026-11-25 — Public disclosure
1Password announces the breach and says vaults were not affected.

### 2026-11-26 — Last attempt seen
1Password records the last evidence of an unauthorized access attempt.

### 2026-12-01 — Notifications complete
The company says it has notified all affected customers.

### 2026-12-17 — Root cause published
1Password publishes its root cause analysis along with a technical report.

## Remediation & Mitigation

**What 1Password says it changed**

- Inbound remote access to corporate devices is now blocked by a technical control.
- Linux devices cannot reach sensitive resources without the full security toolset, and internal Linux devices are being phased out.
- Only approved automation can create release tags, and changes need a maintainer-approved pull request before they are merged and tagged.
- Publishing credentials are issued per job and limited to reviewed code and specific repositories.
- Confirmation codes for recovery and invitations grew from six digits to ten letters and numbers.

**For 1Password customers**

- The company says no change to accounts is needed.
- Be wary of unexpected emails, texts, or calls about 1Password, invitations, or account recovery. 1Password says it never asks for an account password or Secret Key.
- Administrators can review recent recovery and invitation activity for anything unexpected.

**General measures for software teams.** These follow from the reported events but are common good practice:

- Tell developers to run interview exercises only in an isolated environment that holds no work credentials and has no path to work devices.
- Protect release tags across the whole organization, and make the pipeline check that a tagged commit was reviewed.
- Apply branch rules to workflow files on every branch, and keep long-lived secrets out of jobs that any branch can start.
- After a token theft, look for changed workflows, exposed app keys, and new access paths before closing the case.

## Sources & References

- [1Password: Update on a security incident involving 1Password's backend systems](https://1password.com/blog/update-on-nov-2026-security-incident) — 1Password, 2026-11-25
- [1Password: November 2026 security incident: Root cause and remediation](https://1password.com/blog/security-incident-root-cause-remediation-nov-2026) — 1Password, 2026-12-17
- [BleepingComputer: 1Password links November security breach to fake job interview](https://bleepingcomputer.com/news/security/1password-links-november-security-breach-to-fake-job-interview) — BleepingComputer, 2026-12-18
- [The Hacker News: 1Password Hack Began With a Fake Job Interview and Led to Customer Account Data Theft](https://thehackernews.com/2026/12/1password-hack-began-with-fake-job.html) — The Hacker News, 2026-12-18
- [CSO Online: 1Password data breach included some customer info, internal source code](https://www.csoonline.com/article/4254142/1password-data-breach-included-some-customer-info-internal-source-code.html) — CSO Online, 2026-11-27
