---
campaignId: "TP-CAMP-2026-0398"
title: "ARTEX Agent Framework Intrusion Wave, 2026"
startDate: 2026-08-01
ongoing: true
attackType: "AI-Assisted Intrusion"
severity: critical
sector: "Government, Financial Services, Technology, and Critical Infrastructure"
geography: "Global"
threatActor: "Multiple"
attributionConfidence: A3
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: new-threat-intel
generatedDate: 2026-12-23
cves: []
relatedIncidents:
  - "connectwise-cloud-backup-storm-0940-compromise-2026"
tags:
  - "artex"
  - "agentic-ai"
  - "penetration-testing-framework"
  - "storm-0940"
  - "storm-3358"
  - "vapor-panda"
  - "south-korea"
  - "cloud-identity"
  - "credential-abuse"
sources:
  - url: "https://www.ic3.gov/CSA/2026/261113.pdf"
    publisher: "Federal Bureau of Investigation"
    publisherType: government
    reliability: R1
    publicationDate: "2026-11-13"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.ic3.gov/PSA/2026/PSA261205"
    publisher: "FBI Internet Crime Complaint Center"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-05"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://cert.europa.eu/publications/threat-intelligence/cb26-12/"
    publisher: "CERT-EU"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-01"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.microsoft.com/en-us/security/blog/2026/11/25/what-defenders-need-to-know-artex-agentic-ai-framework-threat-actors-abuse/"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-25"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.microsoft.com/en-us/security/blog/2026/11/06/artex-abuse-expands-as-cybercriminals-target-financial-sector/"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-06"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.microsoft.com/en-us/security/blog/2026/12/11/critical-asp-net-iis-vulnerabilities-exploitation-mitigation-microsoft-defender-guidance/"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-11"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.crowdstrike.com/en-us/blog/new-details-vapor-panda-global-artex-campaign/"
    publisher: "CrowdStrike"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-10"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.crowdstrike.com/en-us/blog/unknown-threat-actor-uses-artex-to-target-south-korean-finance/"
    publisher: "CrowdStrike"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-07"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://research.checkpoint.com/2026/hacking-on-autopilot-inside-artex-cybercrime-campaigns/"
    publisher: "Check Point Research"
    publisherType: research
    reliability: R1
    publicationDate: "2026-11-05"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://intezer.com/blog/artex-self-sealing-security"
    publisher: "Intezer"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-25"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://blog.barracuda.com/2026/11/11/anatomy-of-a-machine-speed-intrusion"
    publisher: "Barracuda"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-11"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/former-pentester-used-artex-ai-to-steal-82-million-data-records/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-26"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://gvwire.com/2026/12/23/what-to-know-about-a-surge-in-global-cyberattacks-fueled-by-ai-tools"
    publisher: "The New York Times via GV Wire"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-23"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.securityinfowatch.com/cybersecurity/news/55423265/china-linked-hackers-suspected-in-ai-assisted-breaches-of-federal-agencies"
    publisher: "SecurityInfoWatch"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-04"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.yahoo.com/news/us/articles/us-labor-department-says-investigating-143111398.html"
    publisher: "Associated Press via Yahoo News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-10"
    accessDate: "2026-12-23"
    archived: false
mitreMappings:
  - techniqueId: "T1588.007"
    techniqueName: "Artificial Intelligence"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The FBI says ARTEX connects to outside language-model providers and that attacker-controlled instances mostly used Chinese-origin models."
  - techniqueId: "T1595"
    techniqueName: "Active Scanning"
    tactic: "Reconnaissance"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The FBI lists active scanning among the reconnaissance techniques seen in ARTEX activity."
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The FBI and Microsoft report exploitation of internet-facing applications by actors using ARTEX."
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The FBI lists weak administrator credentials and leaked credentials as entry points, and Barracuda says its intruder used a valid cloud access key."
  - techniqueId: "T1199"
    techniqueName: "Trusted Relationship"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft describes Storm-0940 reaching downstream Microsoft 365 tenants through a third-party application that customers had already approved."
  - techniqueId: "T1505.003"
    techniqueName: "Web Shell"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The FBI and Microsoft list web shells as a persistence method in ARTEX intrusions."
  - techniqueId: "T1098.001"
    techniqueName: "Additional Cloud Credentials"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft says ARTEX agents run by Storm-0940 added credentials to cloud applications."
  - techniqueId: "T1110.003"
    techniqueName: "Password Spraying"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft recorded more than 151,000 failed sign-ins in one Storm-0940 campaign, and CrowdStrike describes password spraying by VAPOR PANDA."
  - techniqueId: "T1530"
    techniqueName: "Data from Cloud Storage"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The FBI and Microsoft both map ARTEX activity to collection from cloud storage."
---

## Executive Summary

ARTEX is an open-source penetration-testing platform that uses language models to plan and run attacks from a stated goal. It was published on GitHub in July 2026 for authorized testing. The FBI says a variety of malicious actors have used it since at least August 2026, against sectors that include government, finance, technology, defense, energy, healthcare, and telecommunications.

This is a wave of separate operations that share a tool, not one coordinated campaign. Microsoft names state-sponsored groups from China and North Korea, along with a financially motivated cluster, among those that have adopted ARTEX. CrowdStrike tracks a China-nexus group that targeted about 290 organizations with it. South Korean police say a criminal group used it in attacks on more than 90 organizations.

The original repository was taken offline on October 8, but copies had already spread. Intezer counted 8,427 internet addresses that had hosted an ARTEX console by November 24, about 90 percent of them first seen after the removal. Activity continued in December, when Microsoft saw ARTEX used against the NemesIIS vulnerability.

## Technical Analysis

### What the framework does

The FBI describes ARTEX as a platform that turns plain-language objectives into commands carried out by specialized agents. It ships without a model of its own and connects to outside providers. The FBI and Check Point both found that attacker-controlled instances mostly ran Chinese-origin models, with DeepSeek Flash the most common.

The techniques themselves are familiar: scanning, exploitation of exposed applications, password guessing, reuse of leaked credentials, and abuse of cloud permissions. The change is in speed and labor. According to the FBI, some intrusions moved from initial targeting to privileged access in under three hours, and the tool lets people with minimal expertise pursue many targets at once.

It also has limits. The FBI calls its traffic forensically noisy. Check Point examined one attempt to steal cryptocurrency from 292 targets that earned nothing, and found that some of the results reported by the agents were not real.

### Named and unnamed users

- **Storm-0940:** Microsoft attributes the October compromise of ConnectWise cloud applications to this China state-aligned group. Attempted sign-ins reached more than 2,250 customer tenants. Details are in [the ConnectWise Cloud Backup compromise](/incidents/connectwise-cloud-backup-storm-0940-compromise-2026/).
- **VAPOR PANDA:** CrowdStrike says this China-nexus group targeted approximately 290 organizations in almost 60 countries and territories, including foreign ministries, telecommunications providers, semiconductor firms, and mining companies. Its ARTEX instances made at least 357,953 model calls in 9,068 sessions, driven by about 200 short prompts in Chinese. The 290 figure counts targets. CrowdStrike does not say how many were breached.
- **Storm-3358:** Microsoft describes a Cambodia-based, financially motivated cluster that began targeting financial organizations in October, mainly in Southeast Asia. Microsoft gives no victim count and does not say how many attempts succeeded.
- **Onyx Sleet, Pearl Sleet, Crystal Typhoon, and Salt Typhoon:** Microsoft says these state-sponsored groups have added ARTEX to their tooling, without describing specific operations.
- **Unattributed criminals:** Check Point found operators using ARTEX to steal code-signing certificates and gaming accounts. It described the goals it saw as opportunistic and financial.

### South Korea

Two sets of attacks should be kept apart. In the first, financial institutions were breached from late September to early October. The FBI puts the loss at personal information on approximately 67,000 people. CrowdStrike has not tied that activity to a named adversary, but assesses with moderate confidence that the actor is financially motivated and likely speaks Chinese.

In the second, Seoul police identified seven suspects in breaches of more than 90 organizations, including schools and hospitals, and the theft of 8.2 million records. Police said the hacker used ARTEX. The suspects are alleged offenders, and the sources reviewed do not connect them to the bank intrusions.

### Government systems

The New York Times reported in early December that US officials believed hackers tied to China had used ARTEX to breach systems used by the CIA, the FBI, and the Department of Agriculture. The officials were not named, and SecurityInfoWatch's summary of the report describes both the China link and the use of ARTEX as suspected. The CIA declined to comment, and the Chinese Embassy disputed the allegations. The FBI's own notices of November 13 and December 5 do not mention those breaches or attribute ARTEX activity to any country. The December notice says AI-enabled campaigns since at least October have been run against organizations in sectors that include government and law enforcement, without naming victims.

### NemesIIS and state unemployment systems

Microsoft said on December 11 that it had directly observed threat actors using ARTEX to exploit CVE-2026-142748, the ASP.NET flaw known as NemesIIS. ARTEX was one of several means of exploitation, alongside a self-spreading worm, so NemesIIS activity should not be assumed to involve it. The wider activity is covered in [NemesIIS mass exploitation of IIS and ASP.NET servers](/campaigns/nemesiis-iis-aspnet-mass-exploitation-2026/).

Attacks on state unemployment insurance portals in December affected at least 17 states, according to an official quoted anonymously by the Associated Press. Officials believed AI was used in some of the breaches. The AP account does not mention ARTEX.

### Exposed infrastructure

Console counts differ by method and date:

- **Over 1,600** publicly exposed instances as of early November, according to the FBI, which expects the true number of deployments to be higher.
- **1,608** live and reachable panels out of 2,557 current or former hosts, reported by Check Point on November 5.
- **8,427** addresses seen between late July and November 24, with about 4,200 online in the final week, according to Intezer.

Intezer counted addresses, so a console that moved was counted twice. It also noted that many consoles probably belong to researchers and red teams. None of these figures is a count of attackers or victims.

### Published indicators

The FBI published addresses in both notices and advises vetting them first, because cloud addresses are reassigned. Among those in the November alert are `38.244.50[.]120` for the South Korean financial attacks, `199.19.95[.]66` through `199.19.95[.]68` for remote access tool servers in the Storm-3358 campaign, and `xcai[.]pro`, a reseller of model access seen in the South Korean attacks. The December notice also points to user agents containing the word "artex." Operators can change such strings, so their absence proves little.

## Attack Chain

Operations differ. The stages below summarize what the FBI and Microsoft describe across several of them.

### Stage 1: Goal setting and reconnaissance

An operator supplies an objective. Agents then scan internet-facing systems and list cloud and identity resources.

### Stage 2: Initial access

Entry came through flaws in exposed applications, weak or leaked credentials, and access granted to vendors or partners.

### Stage 3: Persistence and privilege

Actors planted web shells, added credentials to cloud applications, and gave themselves higher roles. Some installed the remote access tools WISP, vshell, or AdaptixC2.

### Stage 4: Internal movement

The FBI lists attempts to reach domain controllers. In one case, endpoint protection blocked a pass-the-hash attempt.

### Stage 5: Collection and theft

Actors gathered mail, cloud storage, and stored secrets. In the case described by South Korean police, data theft was followed by ransom demands in 38 incidents.

## MITRE ATT&CK Mapping

### Resource Development

T1588.007 - Artificial Intelligence: Operators connected ARTEX to commercial or resold language-model services.

### Reconnaissance

T1595 - Active Scanning: Agents scanned internet-facing systems for weaknesses.

### Initial Access

T1190 - Exploit Public-Facing Application: The FBI and Microsoft report exploitation of exposed web applications.

T1078 - Valid Accounts: Intruders used weak or leaked credentials, including a vendor-held cloud key in the Barracuda case.

T1199 - Trusted Relationship: Storm-0940 used ConnectWise applications that customers had already approved.

### Persistence

T1505.003 - Web Shell: Web shells were placed on compromised servers.

T1098.001 - Additional Cloud Credentials: Agents added credentials to cloud applications.

### Credential Access

T1110.003 - Password Spraying: Storm-0940 and VAPOR PANDA both sprayed passwords at high volume.

### Collection

T1530 - Data from Cloud Storage: The FBI and Microsoft list collection from cloud storage.

## Timeline

### 2026-07 — ARTEX published

A developer using the name Autumn-27 releases the framework on GitHub.

### 2026-08 — Malicious use begins

The FBI dates abuse to at least August. South Korean police say their main suspect began adopting AI tools late that month.

### 2026-10-07 — CrowdStrike reports attacks on South Korean finance

The activity ran from late September to early October.

### 2026-10-08 — Repository withdrawn

The developer removes the code after reports of abuse. A translated copy appears the same day, according to Intezer.

### 2026-10-21 — Microsoft links ARTEX to the ConnectWise compromise

Microsoft names Storm-0940 as the actor.

### 2026-10-26 — South Korean police announce seven suspects

The alleged leader had been arrested on October 15.

### 2026-11-01 — Intrusion at Barracuda begins

An intruder used a cloud key once given to a vendor and touched about 10 cloud accounts in roughly 44 hours. Barracuda says the activity matches ARTEX but does not identify the operator. CERT-EU also lists a breach of an internal sales application at WorkOS, reported in November, as ARTEX-assisted.

### 2026-11-13 — FBI issues FLASH-20261113-001

The alert gives techniques, indicators, and mitigations.

### 2026-11-25 — Microsoft names further users

The list includes groups that Microsoft tracks as state-sponsored.

### 2026-12-05 — FBI public service announcement

The FBI warns of automated attacks on US government and private networks.

### 2026-12-10 — CrowdStrike updates VAPOR PANDA figures

The count of targeted organizations stands at about 290.

### 2026-12-11 — Use against NemesIIS confirmed

Microsoft reports ARTEX exploiting CVE-2026-142748, three days after the patch.

## Remediation & Mitigation

1. Reduce exposure. Inventory internet-facing systems, including minor ones, and restrict management interfaces to trusted networks.
2. Patch exposed applications quickly. NemesIIS was exploited with ARTEX within three days of its fix.
3. Retire unused keys and vendor credentials, and replace long-lived machine credentials with short-lived ones.
4. Require multifactor authentication, block weak passwords, and apply conditional access.
5. Limit permissions of multi-tenant and vendor applications. Review service principal sign-ins, new application credentials, and role changes.
6. Alert on behavior rather than tool names: bursts of varied requests, web server processes that start shells, new scripts in web directories, and rapid reads of secrets.
7. Watch for unexpected connections from servers to language-model services.
8. Automate containment steps such as revoking credentials and isolating hosts, because manual response may be too slow.
9. Preserve sign-in, audit, and API logs before cleanup, and do not delete application registrations as a first step. US organizations can report to an FBI field office or IC3.

## Sources & References

- [Federal Bureau of Investigation: Threat Overview of ARTEX Autonomous Penetration Testing Framework](https://www.ic3.gov/CSA/2026/261113.pdf) — Federal Bureau of Investigation, 2026-11-13
- [FBI Internet Crime Complaint Center: Cyber Actors Use Super Intelligence to Automate Attacks Against US Government and Private Sector](https://www.ic3.gov/PSA/2026/PSA261205) — FBI Internet Crime Complaint Center, 2026-12-05
- [CERT-EU: Cyber Brief 26-12](https://cert.europa.eu/publications/threat-intelligence/cb26-12/) — CERT-EU, 2026-12-01
- [Microsoft: What defenders need to know about ARTEX, the agentic AI framework threat actors abuse](https://www.microsoft.com/en-us/security/blog/2026/11/25/what-defenders-need-to-know-artex-agentic-ai-framework-threat-actors-abuse/) — Microsoft, 2026-11-25
- [Microsoft: ARTEX abuse expands as cybercriminals target financial sector](https://www.microsoft.com/en-us/security/blog/2026/11/06/artex-abuse-expands-as-cybercriminals-target-financial-sector/) — Microsoft, 2026-11-06
- [Microsoft: Critical ASP.NET and IIS vulnerabilities: Exploitation, mitigation, and Microsoft guidance](https://www.microsoft.com/en-us/security/blog/2026/12/11/critical-asp-net-iis-vulnerabilities-exploitation-mitigation-microsoft-defender-guidance/) — Microsoft, 2026-12-11
- [CrowdStrike: New Details Emerge on VAPOR PANDA's Ongoing Global ARTEX Campaign](https://www.crowdstrike.com/en-us/blog/new-details-vapor-panda-global-artex-campaign/) — CrowdStrike, 2026-12-10
- [CrowdStrike: Unknown Threat Actor Uses AI-Driven ARTEX to Target South Korean Finance](https://www.crowdstrike.com/en-us/blog/unknown-threat-actor-uses-artex-to-target-south-korean-finance/) — CrowdStrike, 2026-10-07
- [Check Point Research: Hacking on Autopilot: Inside ARTEX Cybercrime Campaigns](https://research.checkpoint.com/2026/hacking-on-autopilot-inside-artex-cybercrime-campaigns/) — Check Point Research, 2026-11-05
- [Intezer: AI hacking has reached escape velocity](https://intezer.com/blog/artex-self-sealing-security) — Intezer, 2026-11-25
- [Barracuda: Forty-four hours: Anatomy of a machine-speed intrusion](https://blog.barracuda.com/2026/11/11/anatomy-of-a-machine-speed-intrusion) — Barracuda, 2026-11-11
- [BleepingComputer: Former pentester used ARTEX AI to steal 8.2 million data records](https://www.bleepingcomputer.com/news/security/former-pentester-used-artex-ai-to-steal-82-million-data-records/) — BleepingComputer, 2026-10-26
- [The New York Times via GV Wire: What to know about a surge in global cyberattacks fueled by AI tools](https://gvwire.com/2026/12/23/what-to-know-about-a-surge-in-global-cyberattacks-fueled-by-ai-tools) — The New York Times via GV Wire, 2026-12-23
- [SecurityInfoWatch: China-Linked Hackers Suspected in AI-Assisted Breaches of Federal Agencies](https://www.securityinfowatch.com/cybersecurity/news/55423265/china-linked-hackers-suspected-in-ai-assisted-breaches-of-federal-agencies) — SecurityInfoWatch, 2026-12-04
- [Associated Press via Yahoo News: Cyberattacks are affecting unemployment claims and government paychecks in multiple states](https://www.yahoo.com/news/us/articles/us-labor-department-says-investigating-143111398.html) — Associated Press via Yahoo News, 2026-12-10
