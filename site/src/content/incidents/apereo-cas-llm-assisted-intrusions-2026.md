---
eventId: "TP-2026-0471"
title: "LLM-Assisted Intrusions Against Apereo CAS Single Sign-On Servers"
date: 2026-10-04
attackType: "AI-Assisted Intrusion / Credential Theft"
severity: high
sector: "Insurance / Logistics"
geography: "United States / Multinational"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: new-threat-intel
generatedDate: 2026-12-25
cves:
  - "CVE-2026-52910"
relatedSlugs: []
tags:
  - "apereo-cas"
  - "single-sign-on"
  - "mfa"
  - "totp"
  - "credential-theft"
  - "ai-assisted-intrusion"
  - "insurance"
  - "logistics"
  - "cve-2026-52910"
sources:
  - url: "https://www.crowdstrike.com/en-us/blog/crowdstrike-observed-llm-assisted-campaign-against-apereo-cas/"
    publisher: "CrowdStrike"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-07"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://apereo.github.io/2026/09/08/vuln/"
    publisher: "Apereo"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-09-08"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://apereo.github.io/2026/12/04/vuln/"
    publisher: "Apereo"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-04"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://apereo.github.io/2026/12/17/vuln/"
    publisher: "Apereo"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-17"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://apereo.github.io/cas/developer/Maintenance-Policy.html"
    publisher: "Apereo"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-25"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2026-52910"
    publisher: "National Vulnerability Database"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://cyberscoop.com/crowdstrike-apereo-hacks-open-source-ai-tools/"
    publisher: "CyberScoop"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-07"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://thehackernews.com/2026/12/ai-assisted-hacker-breaches-apereo-cas.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-07"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: probable
    evidence: "CrowdStrike did not directly observe the first exploit but assesses that an unauthenticated expression injection flaw in Apereo CAS was the likely entry point in all three cases."
  - techniqueId: "T1552.004"
    techniqueName: "Private Keys"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "CrowdStrike reports theft of SAML signing keys from the multinational insurer and of a wildcard TLS certificate private key from the U.S. insurer."
  - techniqueId: "T1558.003"
    techniqueName: "Kerberoasting"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "CrowdStrike reports Kerberoasting against six service accounts at the U.S. insurer."
  - techniqueId: "T1068"
    techniqueName: "Exploitation for Privilege Escalation"
    tactic: "Privilege Escalation"
    attack-version: "v19"
    confidence: confirmed
    evidence: "CrowdStrike reports attempts to use CVE-2026-52910, a Linux kernel flaw, at the logistics company and found no evidence that they succeeded."
  - techniqueId: "T1588.007"
    techniqueName: "Artificial Intelligence"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: probable
    evidence: "CrowdStrike assesses that a person directed an agent based on a large language model that carried out most of the activity."
---

## Summary

CrowdStrike reported on December 7, 2026, that one unidentified attacker broke into Apereo CAS servers at three companies between October 4 and October 9. Apereo CAS is open-source single sign-on software, so a compromised server can expose the keys and secrets that protect many other systems.

The victims are a U.S. logistics company, a multinational insurance company, and a U.S. insurance company. CrowdStrike does not name them. The largest known loss was at the multinational insurer, where the attacker took about 9,000 seeds used to generate one-time login codes, together with signing keys.

CrowdStrike says the activity was almost certainly directed by a person and largely carried out by an agent based on a large language model (LLM). That conclusion rests on its analysis of commands and timing. No independent confirmation was found in the sources reviewed.

The likely entry point was a flaw that Apereo had fixed on September 8, almost four weeks before the first known intrusion.

## Technical Analysis

**Likely entry point.** Apereo's September notice describes a flaw that lets anyone who can reach the public login page run commands with the rights of the CAS service. It affects CAS 7.3.x and needs no account, optional module, or custom theme. Version 7.3.8.3 fixes it. CrowdStrike did not see the first exploit directly. It bases its assessment on commands that ran under the CAS process and on a repeat exploit in one case that matched the flaw.

**No CVE for the CAS flaw.** Apereo's notice gives no CVE identifier, and CrowdStrike says it recommended that the project request one. The Hacker News reports that the Apereo Foundation does not plan to. Scanners that depend on CVE data may therefore miss a vulnerable server.

**CVE-2026-52910 is a different flaw.** It is a memory handling error in the Linux kernel that requires local access. The attacker tried to use it at the logistics company to gain higher rights and leave a container. CrowdStrike found no evidence of success. The U.S. Cybersecurity and Infrastructure Security Agency (CISA) added it to the Known Exploited Vulnerabilities catalog on December 9 with a deadline of December 12, according to the National Vulnerability Database (NVD). NVD lists CrowdStrike's report among its references.

**Later CAS notices.** Apereo has since disclosed other issues in CAS 7.3.x and 8.0.x. The December 4 notice covers servers acting as SAML2, OAuth, or OpenID Connect providers, with fixes in 7.3.9 and 8.0.5. The December 17 notice covers the same roles, plus servers that use the Git service registry, custom themes, or themed protocol responses. Its fixes are in 7.3.10 and 8.0.6. None of the sources reviewed ties these issues to the intrusions.

**Evidence for AI use.** CrowdStrike points to three main observations: commands followed one another within seconds and were adapted to each environment, longer pauses came at changes of objective, and unfamiliar software was analyzed within minutes. It reads the pauses as a person giving direction. With moderate confidence, it assesses that the attacker likely used a custom or fine-tuned model. It also says that the absence of model refusals in the evidence does not rule out other kinds of model.

## Attack Chain

The three intrusions followed a similar course, though the results differed.

### Stage 1: Access to the CAS server

The attacker most likely used the flaw fixed in September to run commands on servers that had not been updated.

### Stage 2: Collection of identity secrets

Directory data, sign-in keys, and stored credentials were gathered from the server and the systems connected to it.

### Stage 3: Attempts to go further

The attacker tried to gain higher rights and reach other systems. Several attempts failed. At the U.S. insurer, activity extended to Active Directory.

### Stage 4: Removal of data

CrowdStrike reports that material was taken out at the insurers and that the operator used stolen data to plan next steps.

## Impact Assessment

| Victim | Date | Reported results |
|---|---|---|
| U.S. logistics company | October 4 | Directory data copied, passwords of four accounts overwritten, access tickets obtained for six connected applications |
| Multinational insurance company | October 5 | About 9,000 one-time code seeds copied from a multifactor authentication database, along with Kerberos, SAML, OAuth, and JWT key material |
| U.S. insurance company | October 9 | Directory service credentials decrypted, a managed local administrator password and a wildcard certificate key obtained, six service accounts targeted |

**Why the seeds matter.** A one-time code seed lets its holder generate valid codes until the seed is replaced. A stolen signing key can let an attacker create sign-in tokens that connected systems accept. A password reset does not fix either problem.

**What the count means.** The figure of 9,000 is CrowdStrike's and refers to seeds at one company. It is not a count of people or of accounts misused. The report does not describe later fraud or ransomware at the victims.

**Exposure elsewhere.** Neither CrowdStrike nor Apereo gives a number of other compromised organizations.

## Attribution

CrowdStrike does not link the activity to a named group or a state. It connects the three cases to one actor through the same exploited software, overlapping infrastructure where it was present, and repeated text markers.

Some language artifacts suggest a Turkish-speaking operator. CrowdStrike notes that the working hours point to other time zones, so the evidence does not settle a location. The motive is also unknown. The company says the behavior fits access brokers, who prepare entry for later attacks, and that such access would interest both criminal and state-linked groups.

## Timeline

### 2026-09-04 — CAS flaw reported to Apereo

Researchers who asked to remain anonymous report the issue.

### 2026-09-08 — Fix released

Apereo publishes CAS 7.3.8.3 and a public notice.

### 2026-10-04 — Logistics company breached

### 2026-10-05 — Multinational insurer breached

The activity runs for a little over an hour.

### 2026-10-09 — U.S. insurer breached

### 2026-12-04 — Second CAS notice

Apereo publishes 7.3.9 and 8.0.5 for separate issues.

### 2026-12-07 — CrowdStrike report

### 2026-12-09 — Kernel flaw listed as exploited

CISA adds CVE-2026-52910 to its catalog.

### 2026-12-17 — Third CAS notice

Apereo publishes 7.3.10 and 8.0.6 for further issues.

## Remediation & Mitigation

**Update.** CrowdStrike advises version 7.3.8.3 or later, which closes the likely entry point. Install 7.3.10 or 8.0.6 to receive the December fixes as well. Apereo's maintenance policy ends all support for 7.3.x on December 31, 2026, so plan a move to 8.0.x. Apply kernel updates for CVE-2026-52910 on Linux hosts.

**CrowdStrike's other recommendations:**

- Limit outbound connections from CAS servers to an approved list.
- Alert on unusual programs started by the CAS Java process.
- Run CAS in minimal containers, and remove or restrict scripting tools that are not needed.

**If a 7.3.x server was reachable before it was updated, as general guidance:**

1. Preserve logs and a system image, then look for unexpected child processes and outbound connections from the CAS service since early September.
2. Treat every secret the server held or could read as exposed. That includes signing keys, Kerberos keytabs, directory credentials, certificates, and one-time code seeds.
3. Replace those secrets and enroll users again for one-time codes. End active sessions and tokens.
4. Review sign-ins on connected applications for tokens that have no matching login at the CAS server.
5. Prefer phishing-resistant sign-in methods that do not depend on a shared secret stored on a server.

**Indicators published by CrowdStrike:**

| Type | Indicator |
|---|---|
| IP address | 84[.]75[.]40[.]95 |
| SHA-256 (kernel exploit file) | a69d65015a03d12c92875baf311ff000f7937089aeda55165d17fc1208dacc6b |

Adam Meyers, CrowdStrike's senior vice president of intelligence, told CyberScoop that organizations with good security hygiene and visibility across their systems can detect this kind of activity. CyberScoop noted that the attacker mostly used tools already on the servers, which limits the value of file and address indicators.

## Sources & References

- [CrowdStrike: LLM-Assisted Campaign Against Apereo CAS Demonstrates Iterative AI Capabilities](https://www.crowdstrike.com/en-us/blog/crowdstrike-observed-llm-assisted-campaign-against-apereo-cas/) — CrowdStrike, 2026-12-07
- [Apereo: CAS Vulnerability Disclosure (September 8, 2026)](https://apereo.github.io/2026/09/08/vuln/) — Apereo, 2026-09-08
- [Apereo: CAS Vulnerability Disclosure (December 4, 2026)](https://apereo.github.io/2026/12/04/vuln/) — Apereo, 2026-12-04
- [Apereo: CAS Vulnerability Disclosure (December 17, 2026)](https://apereo.github.io/2026/12/17/vuln/) — Apereo, 2026-12-17
- [Apereo: CAS Maintenance Policy](https://apereo.github.io/cas/developer/Maintenance-Policy.html) — Apereo, 2026-12-25
- [National Vulnerability Database: CVE-2026-52910 Detail](https://nvd.nist.gov/vuln/detail/CVE-2026-52910) — National Vulnerability Database, 2026-12-21
- [CyberScoop: Apereo hacks show how hard an experienced hacker can go with open-source AI tools](https://cyberscoop.com/crowdstrike-apereo-hacks-open-source-ai-tools/) — CyberScoop, 2026-12-07
- [The Hacker News: AI-Assisted Hacker Breaches Apereo CAS Servers, Steals About 9,000 MFA Secrets](https://thehackernews.com/2026/12/ai-assisted-hacker-breaches-apereo-cas.html) — The Hacker News, 2026-12-07
