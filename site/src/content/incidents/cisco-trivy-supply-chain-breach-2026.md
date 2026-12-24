---
eventId: "TP-2026-0042"
title: "Cisco Development Environment Breach Reported After Trivy Supply Chain Attack"
date: 2026-03-31
attackType: "Supply Chain"
severity: high
sector: "Technology"
geography: "Global"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: "under_review"
confidenceGrade: C
generatedBy: "dangermouse-bot"
generatedDate: 2026-04-16
cves:
  - "CVE-2026-33634"
relatedSlugs:
  - "european-commission-trivy-breach-2026"
  - "trivy-cve-2026-33634"
  - "teampcp-supply-chain-campaign-2026"
  - "teampcp"
  - "shinyhunters"
tags:
  - "supply-chain"
  - "trivy"
  - "github-actions"
  - "cisco"
  - "source-code-theft"
  - "aws"
  - "teampcp"
  - "shinyhunters"
  - "extortion"
  - "cicd"
sources:
  - url: "https://www.ic3.gov/CSA/2026/260702.pdf"
    publisher: "FBI"
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-02"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2026-33634"
    publisher: "National Vulnerability Database"
    publisherType: government
    reliability: R1
    publicationDate: "2026-06-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://sec.cloudapps.cisco.com/security/center/resources/CRM-vishing"
    publisher: "Cisco"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-10-03"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://github.com/aquasecurity/trivy/security/advisories/GHSA-69fq-xp46-6x23"
    publisher: "GitHub / Aqua Security"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-03-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://isc.sans.edu/diary/32880"
    publisher: "SANS Internet Storm Center"
    publisherType: research
    reliability: R1
    publicationDate: "2026-04-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://securityscorecard.com/blog/the-teampcp-alliance-first-came-collaboration-then-betrayal/"
    publisher: "SecurityScorecard"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-10-27"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/cisco-source-code-stolen-in-trivy-linked-dev-environment-breach/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-03-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cybernews.com/security/hackers-blackmail-cisco-over-stolen-salesforce-data/"
    publisher: "Cybernews"
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-01"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1195.001"
    techniqueName: "Compromise Software Dependencies and Development Tools"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: probable
    evidence: "BleepingComputer reports that the intruders used credentials stolen through the malicious Trivy GitHub Action; Cisco has not confirmed this publicly in the sources cited."
  - techniqueId: "T1552.001"
    techniqueName: "Credentials In Files"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: probable
    evidence: "Aqua Security says the malicious action searched more than 50 file paths for secrets; BleepingComputer reports that credentials were taken from Cisco's build and development environment."
  - techniqueId: "T1078.004"
    techniqueName: "Cloud Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: probable
    evidence: "BleepingComputer reports that stolen AWS keys were used for unauthorized activity in a small number of Cisco accounts."
  - techniqueId: "T1213.003"
    techniqueName: "Code Repositories"
    tactic: "Collection"
    attack-version: "v19"
    confidence: probable
    evidence: "BleepingComputer reports that more than 300 GitHub repositories were cloned."
---

## Summary

BleepingComputer reported on March 31, 2026, that intruders had used credentials stolen in the [Trivy supply-chain compromise](/incidents/trivy-cve-2026-33634/) earlier that month to enter a Cisco development environment. The report, which does not name its sources, said that more than 300 GitHub repositories were cloned and that stolen AWS keys were used in a small number of Cisco accounts.

Also on March 31, the extortion group [ShinyHunters](/threat-actors/shinyhunters/) claimed to hold more than 3 million Salesforce records, GitHub repositories and other Cisco data. It set a deadline of April 3. That claim has not been verified. Cybernews researchers believe it concerns the same intrusion, but this has not been established. The deadline passed without a visible release of data, according to the SANS Internet Storm Center.

Cisco has not publicly confirmed either account in the sources cited here:

| Point | Basis | Cisco's position |
| --- | --- | --- |
| Entry through stolen Trivy credentials | BleepingComputer report | No public confirmation; did not answer questions before publication |
| More than 300 repositories cloned, some said to belong to customers | BleepingComputer report | No public confirmation |
| AWS keys stolen and used | BleepingComputer report | No public confirmation |
| Breach contained, credentials being replaced | BleepingComputer report | No public statement |
| More than 3 million Salesforce records stolen | ShinyHunters' claim | No public statement on the claim as of April 8, 2026, according to SANS |
| Cisco.com user profiles exported in 2025 | Cisco's own disclosure | Confirmed, as a separate voice-phishing incident |

## Technical Analysis

**The Trivy compromise.** Trivy is an open-source vulnerability scanner that many organizations run in automated build pipelines. On March 19, 2026, an attacker with stolen credentials moved 76 of the 77 version tags of its `trivy-action` GitHub Action to malicious commits. Workflows that called the action by tag then ran the attacker's code. Aqua Security, which maintains Trivy, traces the access to an incident in late February, after which credentials were not all replaced at the same moment.

**What the malicious action collected.** Aqua says the code read secrets from the memory of the build runner and searched more than 50 file locations. Its targets included SSH keys, cloud credentials, Kubernetes tokens and database passwords. Stolen data was encrypted and sent to the attacker, or uploaded to a public repository in the victim's GitHub account if that failed. The altered `trivy-action` tags were exposed for about 12 hours. The compromise is tracked as CVE-2026-33634.

**What was reported at Cisco.** According to BleepingComputer, a malicious GitHub Action from the Trivy attack was used to take credentials and data from Cisco's build and development environment. The report says dozens of devices were affected, including some developer and lab workstations. It does not say what type of credential was used to clone the repositories, which AWS services were reached, or how the workstations were affected.

**What ShinyHunters claimed.** Cybernews reports that the group's post listed three sources for its data: voice phishing linked to UNC6040, Salesforce Aura, and AWS accounts. It did not name Trivy among them. Screenshots appeared to show an AWS console and a list of storage buckets. Cybernews said the naming patterns pointed to a Cisco environment, but no underlying data had been released.

## Attack Chain

The stages below follow Aqua Security's account of Trivy and BleepingComputer's account of Cisco. The order of events inside Cisco has not been published.

### Stage 1: Poisoned build tool

The attacker moves Trivy action tags to malicious commits on March 19.

### Stage 2: Reported credential theft from Cisco's build environment

The malicious action reportedly runs in Cisco's build and development environment and takes credentials.

### Stage 3: Reported source code theft

More than 300 GitHub repositories are reportedly cloned.

### Stage 4: Reported use of AWS keys

Stolen keys are reportedly used for unauthorized activity in a small number of Cisco AWS accounts.

### Stage 5: Separate extortion claim

ShinyHunters demands contact by April 3. How it obtained the data it advertised, and whether any came from the Trivy-linked intrusion, is not established.

## Impact Assessment

**Source code.** BleepingComputer reported that the cloned repositories included code for AI Assistants, AI Defense and unreleased products. Some repositories allegedly belonged to corporate customers, including banks, outsourcing companies and US government agencies. No customer is named in the report.

**Cloud accounts and devices.** The reported AWS activity was limited to a small number of accounts. No source cited here reports access to production systems or tampering with Cisco products.

**Salesforce records.** The figure of more than 3 million records comes only from ShinyHunters. Cisco did disclose an earlier theft that may be relevant. In an incident it learned of in July 2025, a voice-phishing attack on a Cisco representative let an attacker export basic profile details of Cisco.com users from a third-party customer management system. Cisco said no passwords or confidential customer information were taken. In October 2025 it said it had assessed later claims by the suspected actor and found no evidence of a larger theft. That statement predates the 2026 extortion post and does not answer it.

## Attribution

**The Trivy compromise.** The FBI says [TeamPCP](/threat-actors/teampcp/) modified Trivy and several other developer tools. Cisco is one of the downstream victims reported in the group's [wider campaign](/campaigns/teampcp-supply-chain-campaign-2026/). The FBI alert does not mention Cisco.

**The intrusion at Cisco.** Who used the stolen credentials is not publicly known. BleepingComputer's sources said more than one threat actor took part in the breaches of Cisco's build systems and AWS accounts, with differing levels of activity. SecurityScorecard's timeline lists Cisco under both TeamPCP and ShinyHunters, but its text describes the breach as reported and does not present evidence of its own. SANS calls Cisco a confirmed victim, but bases its account on BleepingComputer's report and cites no confirmation from Cisco.

**The extortion claim.** ShinyHunters and TeamPCP are separate groups. SecurityScorecard says ShinyHunters does not appear to have been a willing partner and made opportunistic use of credentials that TeamPCP had stolen. SANS says ShinyHunters had acknowledged access to some of those credentials. This makes a link to the Cisco intrusion possible, but does not demonstrate one.

## Timeline

### 2025-07-24 — Earlier Cisco incident

Cisco learns that an attacker used voice phishing to export Cisco.com user profiles. It publishes details on August 1.

### 2026-03-19 — Trivy tags altered

Malicious `trivy-action` tags are live from about 17:43 UTC until about 05:40 UTC on March 20.

### 2026-03-21 — Aqua Security advisory

Aqua Security publishes its advisory on the Trivy compromise.

### 2026-03-26 — CVE listed as exploited

CVE-2026-33634 is added to the US Known Exploited Vulnerabilities catalog.

### 2026-03-31 — Cisco intrusion reported

BleepingComputer publishes its account of the breach. The date of the intrusion itself is not given.

### 2026-03-31 — ShinyHunters extortion post

The group names Cisco and sets an April 3 deadline.

### 2026-04-08 — No release seen after deadline

SANS records that the deadline passed without a visible data dump and that Cisco has made no public statement on the claim.

### 2026-07-02 — FBI alert on TeamPCP

The FBI names TeamPCP as responsible for modifying Trivy.

## Remediation & Mitigation

**Reported at Cisco.** BleepingComputer said the affected systems had been isolated, that reimaging had begun and that credentials were being replaced on a large scale. Its source credited Cisco's internal security teams with containing the breach.

**For Cisco customers.** SANS advises customers and partners to ask Cisco whether any of their repositories were among those taken.

**For organizations that ran Trivy.** Aqua Security recommends these steps:

- Replace every secret that an affected pipeline could reach.
- Check whether Trivy v0.69.4 was downloaded or run, and remove it.
- Review workflow logs from March 19 and 20, 2026.
- Look for repositories beginning with `tpcp-docs-` in the organization's GitHub account.
- Use Trivy v0.69.2 or v0.69.3, `trivy-action` v0.35.0 and `setup-trivy` v0.2.6.
- Refer to GitHub Actions by full commit hash, not by version tag.

**For build pipelines in general.** The FBI recommends temporary credentials, minimal permissions for third-party services, signature and hash checks before release, and monitoring for unexpected pipeline activity.

## Sources & References

- [FBI: Cyber Criminal Group TeamPCP (FLASH-20260702-01)](https://www.ic3.gov/CSA/2026/260702.pdf) — FBI, 2026-07-02
- [National Vulnerability Database: CVE-2026-33634 Detail](https://nvd.nist.gov/vuln/detail/CVE-2026-33634) — National Vulnerability Database, 2026-06-17
- [Cisco: Cisco Event Response: Vishing Attack Impacting Third-Party CRM System](https://sec.cloudapps.cisco.com/security/center/resources/CRM-vishing) — Cisco, 2025-10-03
- [GitHub / Aqua Security: Trivy ecosystem supply chain temporarily compromised](https://github.com/aquasecurity/trivy/security/advisories/GHSA-69fq-xp46-6x23) — GitHub / Aqua Security, 2026-03-21
- [SANS Internet Storm Center: TeamPCP Supply Chain Campaign: Update 007](https://isc.sans.edu/diary/32880) — SANS Internet Storm Center, 2026-04-08
- [SecurityScorecard: The TeamPCP Alliance: First Came Collaboration, Then Betrayal](https://securityscorecard.com/blog/the-teampcp-alliance-first-came-collaboration-then-betrayal/) — SecurityScorecard, 2026-10-27
- [BleepingComputer: Cisco source code stolen in Trivy-linked dev environment breach](https://www.bleepingcomputer.com/news/security/cisco-source-code-stolen-in-trivy-linked-dev-environment-breach/) — BleepingComputer, 2026-03-31
- [Cybernews: Hackers hit Cisco: 3M Salesforce records, GitHub repos allegedly stolen](https://cybernews.com/security/hackers-blackmail-cisco-over-stolen-salesforce-data/) — Cybernews, 2026-04-01
