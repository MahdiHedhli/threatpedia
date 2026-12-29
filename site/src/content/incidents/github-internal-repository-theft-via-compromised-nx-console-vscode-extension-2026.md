---
eventId: TP-2026-0326
title: "GitHub Internal Repository Theft via Compromised Nx Console VS Code Extension (May 2026)"
date: 2026-05-18
attackType: supply-chain
severity: high
sector: Software development / source-code hosting
geography: Global
threatActor: Unknown
attributionConfidence: A4
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: dangermouse-bot
generatedDate: 2026-05-28
cves:
  - "CVE-2026-48027"
relatedSlugs:
  - nx-nx-console-cve-2026-48027
  - tanstack-npm-supply-chain-compromise-2026
  - teampcp-supply-chain-campaign-2026
tags:
  - github
  - nx-console
  - vscode-extension
  - supply-chain
  - credential-theft
  - repository-exfiltration
mitreMappings:
  - techniqueId: "T1195.002"
    techniqueName: "Compromise Software Supply Chain"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "GitHub says a malicious Nx Console release, 18.95.0, was installed on an employee's laptop by automatic update."
  - techniqueId: "T1528"
    techniqueName: "Steal Application Access Token"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "GitHub says the extension took the employee's GitHub CLI OAuth token and sent it to the attacker."
  - techniqueId: "T1213.003"
    techniqueName: "Code Repositories"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "GitHub says about 4,300 private internal repositories were copied."
  - techniqueId: "T1070"
    techniqueName: "Indicator Removal"
    tactic: "Stealth"
    attack-version: "v19"
    confidence: confirmed
    evidence: "GitHub says the attacker deleted workflow runs to remove their logs."
sources:
  - url: "https://blog.github.com/security/update-on-the-may-2026-github-security-incident/"
    publisher: "GitHub"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://github.blog/security/investigating-unauthorized-access-to-githubs-internal-repositories"
    publisher: "GitHub"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-05-20"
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
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2026-48027"
    publisher: "National Vulnerability Database"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://bleepingcomputer.com/news/security/github-says-hackers-breached-4-300-internal-repos-in-may-incident"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://thehackernews.com/2026/12/github-confirms-enterprise-customer.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-11"
    accessDate: "2026-12-24"
    archived: false
---

## Summary

In an intrusion that began on May 18, 2026, an attacker copied about 4,300 of GitHub's private internal repositories. The way in was a [malicious release of the Nx Console extension](/zero-days/nx-nx-console-cve-2026-48027/) for Visual Studio Code, which updated itself on a GitHub employee's laptop and stole an access token.

GitHub published its final review on December 10, 2026. It raised the repository count from the roughly 3,800 discussed in May and confirmed that some repositories held a limited amount of customer information. One also held the private key used to sign GitHub Enterprise Server updates, which GitHub has replaced. GitHub found no evidence that the attacker accessed data in customers' own enterprises, organizations, or repositories.

GitHub has not named the attacker. A group calling itself [TeamPCP](/threat-actors/teampcp/) claimed the theft.

## Technical Analysis

**The extension.** Nx Console 18.95.0 was available on May 18 from 12:30 to 12:48 UTC on the Visual Studio Marketplace and from 12:33 to 13:09 UTC on Open VSX. It collected credentials from the computers that ran it. Nx says the attacker published it with the credentials of a contributor who had been infected through the [TanStack npm compromise](/incidents/tanstack-npm-supply-chain-compromise-2026/) a week earlier.

**The first token.** On the GitHub employee's laptop, the extension took the OAuth token used by GitHub's command-line tool. The attacker used it to run unauthorized workflows that exposed further secrets, including credentials for bot accounts, and then repeated the method with both the original token and the bot credentials. In all, 11 internal repositories were used this way.

**Hiding the activity.** The attacker deleted the workflow runs to remove their logs. GitHub says its audit records still let it work out which secrets had been exposed. The deletions also helped trigger its first automated alert.

**Further access.** On May 19 and 20, the attacker used exposed tokens to search GitHub's internal API and Slack workspace for more secrets. Decoy credentials, known as canary tokens, alerted GitHub to this activity.

## Attack Chain

### Stage 1: Compromised Extension

The attacker published the malicious Nx Console release with a contributor's stolen credentials.

### Stage 2: Employee Laptop

The extension updated automatically on a GitHub employee's laptop and sent the employee's token to the attacker.

### Stage 3: Secret Theft Through Workflows

Unauthorized workflows in internal repositories extracted more credentials. The attacker then deleted the runs.

### Stage 4: Bulk Download

The attacker downloaded 3,566 repositories as archives and cloned others with stolen bot credentials, bringing the total to about 4,300.

## Impact Assessment

**Source code.** The copied repositories held internal source code and configuration. GitHub scanned them for flaws the attacker could use. It found a limited number of vulnerabilities and judged none of them reachable or externally exposed.

**Customer information.** Some repositories held customer-provided information, mostly operational and administrative, such as support and account setup details. Some of it included names and business contact details. GitHub notified the affected enterprise customers directly on December 10. It has not said how many there are, according to The Hacker News.

**Signing key.** One copied repository contained the private key used to sign GitHub Enterprise Server update packages. GitHub reports no misuse, according to The Hacker News. A stolen signing key could make a tampered package look genuine, which is why administrators need to install the new public key.

**Operations.** GitHub paused production deployments for about eight hours on May 20 and 21 while it replaced credentials.

## Attribution

GitHub says only that the attacker publicly claimed responsibility. BleepingComputer reported that TeamPCP claimed on the Breached forum to have about 4,000 private repositories and asked for at least $50,000. The sources cited here do not confirm a sale.

The path through TanStack also points toward TeamPCP, because several security companies attribute that attack to the group. That is indirect evidence, and GitHub had not attributed the breach as of December 11, 2026.

## Timeline

Times are UTC. Those for GitHub's systems come from its December review.

### 2026-05-11 — Nx Contributor Infected

A malicious TanStack package steals an Nx contributor's GitHub token.

### 2026-05-18, 12:30 — Malicious Extension Published

Nx Console 18.95.0 goes live. It is removed from both marketplaces by 13:09.

### 2026-05-18, 15:21 — GitHub Token Stolen

The extension takes the employee's token, and the first unauthorized workflows run.

### 2026-05-18, 16:45 — Automated Detection

An alert fires on deleted workflow runs and archive downloads.

### 2026-05-18, 16:48 to 17:47 — Repositories Downloaded

The attacker downloads internal repositories in bulk.

### 2026-05-18, 17:58 to 19:58 — Response Begins

GitHub's incident team is engaged at 17:58. The stolen token is revoked at 19:58, but workflows using bot credentials continue until 22:55.

### 2026-05-19 — Public Claim and First Statement

The attacker claims responsibility at 01:25. GitHub makes its first public statement the same day and publishes a blog post on May 20.

### 2026-05-20, 20:27 — Main Credentials Revoked

GitHub confirms that the primary stolen credentials no longer work.

### 2026-05-23 — Containment

GitHub confirms containment and starts replacing the Enterprise Server signing key.

### 2026-05-26 — Key Guidance Published

GitHub tells Enterprise Server administrators how to install the new public key.

### 2026-05-27 — CISA KEV Addition

The malicious extension, CVE-2026-48027, is added to the Known Exploited Vulnerabilities catalog.

### 2026-12-10 — Final Review

GitHub publishes the revised count and notifies affected customers.

## Remediation & Mitigation

**GitHub Enterprise Server administrators**

- Install GitHub's new public signing key with the script and instructions in its May 26 guidance. On a high-availability or cluster setup, do this on every node. Upgrades signed with the new key will fail verification until this is done.
- Download updates only from GitHub's official site.

GitHub Enterprise Cloud customers do not need to replace a key.

**GitHub customers**

- Follow any notice sent to your organization's security contact on December 10. GitHub says organizations that were not contacted had no customer information identified in the review.

**Nx Console users**

- Check whether 18.95.0 was ever installed, including by automatic update. If it was, update to 18.100.0 or later, stop the malicious processes, remove their files, and rotate every credential the machine could reach. The [CVE entry](/zero-days/nx-nx-console-cve-2026-48027/) lists files and hashes to look for.

**Development teams**

- Limit which editor extensions may be installed and control their automatic updates. GitHub says it is introducing both for its own staff.
- Pin third-party GitHub Actions to full commit hashes.
- Alert on deleted workflow runs and unusual bulk downloads of repositories.

## Sources & References

- [GitHub: Update on the May 2026 GitHub security incident](https://blog.github.com/security/update-on-the-may-2026-github-security-incident/) — GitHub, 2026-12-10
- [GitHub: Investigation update: GitHub Enterprise Server signing key rotation](https://github.blog/security/investigating-unauthorized-access-to-githubs-internal-repositories) — GitHub, 2026-05-20
- [Nx: Compromised Nx Console version 18.95.0](https://github.com/nrwl/nx-console/security/advisories/GHSA-c9j4-9m59-847w) — Nx, 2026-05-18
- [Nx: Postmortem: Nx Console v18.95.0 supply-chain compromise](https://nx.dev/blog/nx-console-v18-95-0-postmortem) — Nx, 2026-05-21
- [National Vulnerability Database: CVE-2026-48027](https://nvd.nist.gov/vuln/detail/CVE-2026-48027) — National Vulnerability Database, 2026-10-14
- [BleepingComputer: GitHub says hackers breached 4,300 internal repos in May incident](https://bleepingcomputer.com/news/security/github-says-hackers-breached-4-300-internal-repos-in-may-incident) — BleepingComputer, 2026-12-11
- [The Hacker News: GitHub Confirms Enterprise Customer Data Exposure in Breach of About 4,300 Internal Repositories](https://thehackernews.com/2026/12/github-confirms-enterprise-customer.html) — The Hacker News, 2026-12-11
