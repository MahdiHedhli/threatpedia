---
campaignId: "TP-CAMP-2026-0407"
title: "Cairn Agent Framework Intrusions (CL-STA-1238), 2026"
startDate: 2026-08-01
endDate: 2026-09-30
ongoing: false
attackType: "AI-Assisted Intrusion"
severity: high
sector: "Semiconductors, Defense, and Civil Society"
geography: "United States, Canada, and other countries not named"
threatActor: "CL-STA-1238"
attributionConfidence: A3
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: new-threat-intel
generatedDate: 2026-12-25
cves: []
relatedIncidents: []
tags:
  - "cairn"
  - "cl-sta-1238"
  - "agentic-ai"
  - "ai-assisted-intrusion"
  - "penetration-testing-framework"
  - "semiconductors"
  - "defense"
  - "civil-society"
  - "china-nexus"
sources:
  - url: "https://unit42.paloaltonetworks.com/cairn-framework-ai-autonomous-attacks/"
    publisher: "Palo Alto Networks Unit 42"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-12"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://cert.europa.eu/publications/threat-intelligence/cb26-12/"
    publisher: "CERT-EU"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-01"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://aws.amazon.com/blogs/security/chinese-nexus-actors-cairn-ai-agents-found-a-zero-day-on-their-own/"
    publisher: "Amazon Web Services"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-20"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.zscaler.com/blogs/security-research/china-nexus-threat-actor-weaponizes-cairn-large-scale-ai-assisted-attack"
    publisher: "Zscaler"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-09"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.helpnetsecurity.com/2026/11/23/cairn-ai-agents-autonomous-attacks/"
    publisher: "Help Net Security"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-23"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1588.007"
    techniqueName: "Artificial Intelligence"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Unit 42 says CL-STA-1238 ran a customized copy of the Cairn agent framework with commercially developed language models."
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Unit 42 lists authentication bypasses, access-control flaws, and older public vulnerabilities in internet-facing applications among the weaknesses used."
  - techniqueId: "T1110.003"
    techniqueName: "Password Spraying"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Unit 42 says password spraying produced dozens of valid credentials at an industry standards body."
  - techniqueId: "T1136"
    techniqueName: "Create Account"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Unit 42 says unauthorized administrator accounts were created in a semiconductor company's production application."
  - techniqueId: "T1213"
    techniqueName: "Data from Information Repositories"
    tactic: "Collection"
    attack-version: "v19"
    confidence: probable
    evidence: "Unit 42 describes retrieval of member records, customer-management contacts, and content-management records from victims' applications."
  - techniqueId: "T1565.001"
    techniqueName: "Stored Data Manipulation"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Unit 42 says a live ballot document at a standards body was overwritten."
---

## Executive Summary

Between August and September 2026, an operator tracked as CL-STA-1238 used AI agents to attack at least 19 organizations. Palo Alto Networks Unit 42 described the activity on November 12. It counted 25 operations and said that Cairn confirmed unauthorized access or data retrieval at 10 of the targeted organizations.

The agents ran on Cairn, an open-source penetration-testing framework. People chose the targets and set the goals, and the agents did much of the work in between. The targets included semiconductor suppliers, defense-policy organizations, and human rights groups.

Unit 42 assesses with moderate confidence that this was an intelligence collection campaign linked to China. CERT-EU, the cybersecurity service for European Union institutions, summarized the findings in its November brief and called the operator Chinese-speaking.

None of the affected organizations is named. Other groups have also used Cairn. Their operations are described separately below, because no source reviewed connects them to CL-STA-1238.

## Technical Analysis

### Tool and operator roles

Cairn uses a language model to direct several software agents that share their findings. Unit 42 says CL-STA-1238 ran its own modified copy on a server in Hong Kong and used a second server in the United States for staging and attack traffic.

The operator wrote short goals in Chinese and supplied each target's domain. In at least one case the operator also supplied information already held about the target. The operator could add guidance while an operation ran, change the model, and try again. The models came from two Chinese developers, Zhipu and DeepSeek.

Single operations lasted from 20 minutes to more than 50 hours.

### Targets

Unit 42 gives sectors rather than names:

| Sector | Organizations |
|---|---|
| Semiconductor and advanced manufacturing supply chain | 7 |
| Human rights and civil society | 4 |
| Defense and defense policy | 3 |
| Other | At least 5 |

The last row is the remainder of the 19. One target was a Canadian human rights body. A U.S. teachers' union was also affected. No full list of countries has been published.

### Weaknesses used

According to Unit 42, the weaknesses were of familiar kinds. They included weak and default passwords, faulty access checks, exposed cloud interfaces, and older public vulnerabilities. It does not list CVE numbers.

### Reported results

- **Industry standards body.** Guessed passwords gave access to internal directories. A live ballot document was overwritten, and other flaws opened meeting and voting functions.
- **Semiconductor company.** Application data, user lists, and email lists were taken. New administrator accounts and a lasting access token were created in a production system.
- **U.S. teachers' union.** More than one million member records were exposed, along with about 31,000 contacts and staff password hashes.
- **Defense-policy organization.** About 500 user records were exposed, including accounts with military and government addresses.
- **Other cases.** Unit 42 mentions employee data at a maker of semiconductor lithography equipment, about 150,000 internal documents at an industrial automation manufacturer, and student data at an education nonprofit.

These figures come from Unit 42 alone. No public confirmation from a victim was found in searches on December 25, 2026.

### Open points in the account

- **Duration.** The body of the Unit 42 post dates the operations to August and September. Its conclusion refers to 19 organizations in two weeks. No exact start or end day is given.
- **Evidence.** Unit 42 quotes the operator's task text and shows a login page from the operator's Cairn server. It does not explain how it obtained the material.
- **Notification.** It says it shared its findings with members of the Cyber Threat Alliance. It does not say whether the affected organizations were told.

### Published indicators

Unit 42 lists two addresses. Hosting addresses can be reassigned, so check dates before acting on a match.

- `154.44.31[.]4`: the server that hosted Cairn, in Hong Kong
- `82.29.129[.]54`: the staging server, in the United States

### Other Cairn activity

Other companies have reported Cairn in separate operations. None of them mentions CL-STA-1238 in the material reviewed.

- **Universities in East Asia.** Amazon described a campaign that began on September 8 and ran for about 48 hours. It says many attempts failed, but that agents found an unknown flaw in open-source medical imaging software and took control of a server. The software's maintainers have released a fix. Amazon assesses with moderate confidence that the actor has links to China.
- **More than 50 organizations, mainly in Taiwan and Southeast Asia.** Zscaler attributes this activity, from September to November, to a Chinese-speaking actor. It has not tied the actor to a known group, though it notes methods in common with one tracked as UNC5174. It describes the motives as espionage and financial theft.
- **Online retailers and other targets.** Help Net Security reports that Gambit Security tied Cairn and other tools to breaches at 27 or more companies. It also reports that NorForge found over 20 exposed Cairn control panels, which NorForge linked to three financially motivated clusters.

A different framework is covered in [the ARTEX agent framework intrusion wave](/campaigns/artex-agentic-framework-intrusion-wave-2026/).

## Attack Chain

The stages below summarize several operations. Not every operation included all of them.

### Stage 1: Target and Goal Set

The operator names an organization and a goal.

### Stage 2: Automated Reconnaissance

Agents examine the target's internet-facing systems and record what they find.

### Stage 3: Initial Access

Agents use weak passwords, faulty access checks, or known flaws in exposed applications.

### Stage 4: Persistence

At the semiconductor company, administrator accounts and an access token were created.

### Stage 5: Data Access and Change

Records were retrieved from victims' applications. At the standards body, a document was also altered.

## MITRE ATT&CK Mapping

### Resource Development

T1588.007 - Artificial Intelligence: The operator ran a modified Cairn framework with language models from outside developers.

### Initial Access

T1190 - Exploit Public-Facing Application: Agents used flaws in exposed web applications and cloud interfaces.

### Credential Access

T1110.003 - Password Spraying: Dozens of valid credentials were obtained at a standards body.

### Persistence

T1136 - Create Account: Administrator accounts were added at a semiconductor company.

### Collection

T1213 - Data from Information Repositories: Member, customer, and document records were retrieved.

### Impact

T1565.001 - Stored Data Manipulation: A live ballot document was overwritten.

## Timeline

### 2026-08 — Operations Begin

Unit 42 dates the 25 operations to August and September. It gives no exact day.

### 2026-09 — Last Operations Described

The post does not say how or whether the activity ended.

### 2026-11-12 — Unit 42 Publishes

The company describes CL-STA-1238 and lists two server addresses.

### 2026-11-20 — Amazon Reports a Separate Campaign

Amazon describes the attacks on universities in East Asia.

### 2026-12-01 — CERT-EU Brief

The brief covers both the Unit 42 and Amazon findings.

### 2026-12-09 — Zscaler Reports Further Use of Cairn

Zscaler describes attacks on more than 50 organizations.

## Remediation & Mitigation

Unit 42 says that the usual measures still work against this activity: sound identity management, a smaller attack surface, and prompt patching. Amazon recommends automatic responses to high-confidence alerts, with people overseeing the results.

The steps below are general advice based on the weaknesses described:

1. Replace default and shared passwords, and require multifactor authentication on VPNs, partner portals, and administration pages.
2. Detect password spraying across many accounts, not only repeated failures on one.
3. Test access checks in web applications and programming interfaces, including self-registration and account creation.
4. Remove public write access from cloud storage, and keep version history for important documents.
5. Inventory internet-facing applications, including partner and test systems, and patch or remove old ones.
6. Alert on new administrator accounts and access tokens in production systems, and review existing ones.
7. Search logs from August 2026 onward for the published addresses.
8. Prepare to revoke credentials and isolate systems quickly, including outside working hours.

## Sources & References

- [Palo Alto Networks Unit 42: Attackers Use Autonomous AI to Target Semiconductor, Defense and Civil Society Sectors](https://unit42.paloaltonetworks.com/cairn-framework-ai-autonomous-attacks/) — Palo Alto Networks Unit 42, 2026-11-12
- [CERT-EU: Cyber Brief 26-12 - November 2026](https://cert.europa.eu/publications/threat-intelligence/cb26-12/) — CERT-EU, 2026-12-01
- [Amazon Web Services: Chinese-nexus actor's Cairn AI agents found a zero-day on their own](https://aws.amazon.com/blogs/security/chinese-nexus-actors-cairn-ai-agents-found-a-zero-day-on-their-own/) — Amazon Web Services, 2026-11-20
- [Zscaler: China-Nexus Threat Actor Weaponizes Cairn In Large-Scale AI-Assisted Attack](https://www.zscaler.com/blogs/security-research/china-nexus-threat-actor-weaponizes-cairn-large-scale-ai-assisted-attack) — Zscaler, 2026-12-09
- [Help Net Security: Open-source AI pentesting framework Cairn keeps turning up in real-world attacks](https://www.helpnetsecurity.com/2026/11/23/cairn-ai-agents-autonomous-attacks/) — Help Net Security, 2026-11-23
