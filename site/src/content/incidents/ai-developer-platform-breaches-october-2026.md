---
eventId: "TP-2026-0407"
title: "Breaches of AI Developer Platforms in October 2026"
date: 2026-10-06
attackType: "Data Breach"
severity: high
sector: "Technology"
geography: "Global"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-24
cves: []
relatedSlugs:
  - "mercor-litellm-supply-chain-breach-2026"
tags:
  - "ai-developer-platforms"
  - "llmjacking"
  - "api-keys"
  - "fireworks-ai"
  - "railway"
  - "opencode"
  - "warp"
  - "zeabur"
  - "notion"
  - "credential-theft"
sources:
  - url: "https://www.wiz.io/blog/black-october-for-ai-developer-platforms"
    publisher: "Wiz"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-30"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://fireworks.ai/security/bulletins/october-2026-security-incident-update"
    publisher: "Fireworks AI"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://blog.railway.com/p/incident-report-october-security-incident"
    publisher: "Railway"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.notion.com/en-us/security/advisories/security-incident-involving-a-third-party-ai-vendor"
    publisher: "Notion"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://andromeda.ai/security-updates/october-2026-security-incident"
    publisher: "Andromeda"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://lightning.ai/blog/oct-2026-incident"
    publisher: "Lightning AI"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-23"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://zeabur.com/blogs/october-2026-security-incident-follow-up"
    publisher: "Zeabur"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-28"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/llmjacking-monetizing-compromised-cloud-models"
    publisher: "Google Threat Intelligence Group"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-02"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/zeabur-shutting-down-after-second-security-breach-in-two-months/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://thehackernews.com/2026/10/opencode-console-breach-may-have.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/warp-discloses-breach-exposing-ai-agent-logs-user-telemetry-data/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-27"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://bleepingcomputer.com/news/security/northflank-security-breach-leads-to-abuse-of-customers-ai-api-keys"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-31"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Fireworks AI said an unauthorized party used stolen Fireworks credentials, and Zeabur said an attacker used leaked internal credentials to enter its shared cluster."
  - techniqueId: "T1199"
    techniqueName: "Trusted Relationship"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Fireworks AI said the second intrusion reached its development machines through a third-party cloud provider that had its own security incident; Warp also described an attack on a vendor."
  - techniqueId: "T1611"
    techniqueName: "Escape to Host"
    tactic: "Privilege Escalation"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Railway said the attacker escaped build isolation and read files on the host virtual machine."
  - techniqueId: "T1213.006"
    techniqueName: "Databases"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Railway said the attacker queried the database that stores encrypted customer variables."
  - techniqueId: "T1496.004"
    techniqueName: "Cloud Service Hijacking"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Railway estimated about 740,000 dollars of unauthorized spending on stolen keys, and Northflank customers reported unauthorized use of their AI service keys."
---

## Summary

During October 2026 a series of companies that host, run, or support software built on artificial intelligence services disclosed security breaches. In several cases the attackers went after API keys that customers had stored on the platforms, because those keys allow someone else to use paid AI services at the customer's expense. This practice is often called LLMjacking.

On October 30 the security company Wiz listed nine such incidents under the name "Black October": Fireworks AI, Andromeda, Zeabur, Lightning AI, OpenCode, Railway, Warp, CommandCode, and Northflank. It added more disclosures through November 10.

**These are separate incidents.** Wiz said that no single vulnerability or dependency links them, and no source reviewed shows that one actor carried them out. They are covered together because Wiz grouped them by timing and apparent target. Being listed here does not mean that a company shares the causes, scale, or conduct described for another. The clearest documented connection between two named companies is a customer relationship: data belonging to Notion users was exposed in a Fireworks AI breach.

## Technical Analysis

The companies describe different ways in.

| Company | Date | Cause given | Exposed or at risk |
|---|---|---|---|
| Fireworks AI (first) | August 3 to October 7 | Stolen Fireworks credentials and a vulnerability in one service | Secrets, model files, and datasets of a small number of customers |
| Andromeda | Around October 9 | Not established as of October 20 | Some company and customer credentials; no evidence of access to customer models or datasets |
| Zeabur | October 14-15 | Leaked internal credentials | More than 3.2 million environment variable records |
| Lightning AI | Identified October 15 | Unauthorized access to credentials | Customer credentials, environments, and connected services |
| OpenCode | October 16 | Access to a "legacy system" | AI provider keys saved by 1.4% of Console users |
| Railway | October 20-21 | Escape from build isolation, then a cloud access misconfiguration | Encrypted variables, some of them decrypted |
| Warp | Disclosed by October 27 | Attack on a third-party vendor | Agent logs and telemetry; about 1% of users may be affected |
| Fireworks AI (second) | October 23-30 | Security incident at a third-party cloud provider | Account and billing data; datasets, models, or secrets of a small number of customers |
| CommandCode | Listed by Wiz on October 28 | Company linked it to an attempt at distillation, per Wiz | Not known; no further detail in Wiz's overview |
| Northflank | Disclosed October 30 | Not disclosed | Customer environment variables |

**What the companies have in common.** Many of these services hold secrets on behalf of customers so that applications or tools can call outside services. Railway said its attacker filtered for variable names that matched AI provider keys. Northflank told customers to assume that all their environment variables had been decrypted.

**What they do not share.** The causes range from stolen credentials to a build system weakness to a supplier's incident. Fireworks AI, OpenCode, and Warp reported signs of a swarm of automated agents, according to Wiz. OpenCode and CommandCode linked their cases to distillation, meaning the large-scale use of one model's output to train another. OpenCode did not explain how that connected to its breach. These are the companies' own descriptions and do not establish a common operator.

## Attack Chain

There is no single attack chain. The stages below summarize what individual companies reported.

### Stage 1: Entry

Fireworks AI and Zeabur reported the use of stolen or leaked credentials. Railway's attacker used an unknown vulnerability to escape partly from build isolation and obtained a build credential. Warp and Fireworks AI, in its second incident, pointed to third parties.

### Stage 2: Reaching stored secrets

At Railway, the build credential gave access to stored build histories and a copy of internal source code. The attacker then found a misconfigured cloud access setting, queried the database of encrypted variables, and used a long-lived credential to decrypt some of them. BleepingComputer reported that Zeabur's administrative tokens had no expiry date and had not been changed since January 2024.

### Stage 3: Use or resale of keys

Railway, Northflank, and Wiz all reported unauthorized use of stolen AI keys. Fireworks AI said the evidence in its case pointed to a financially motivated group that sells access to AI services through illicit gateways. Railway thought its stolen credentials had probably been sold, but could not say whether the intruder also ran the resale services.

## Impact Assessment

**Fireworks AI and Notion.** Fireworks AI first reported a limited incident on October 10. By November 17 it described two, with unauthorized access starting on August 3 in the first. Account and billing information was accessed for accounts created before October 30. The company does not store payment card numbers. Notion, a customer, said the exposed material included transcripts of Notion AI chats used for its Insights feature. It said fewer than 1% of workspaces were affected, that most transcripts could not be tied to a writer or workspace, and that its own systems were not breached.

**Railway.** At most about 100,000 workspaces, or 1.85%, could have had variables decrypted. Railway calls this an upper bound. Linked account tokens for 1,852 users were decrypted. The company estimated about $740,000 in unauthorized spending on stolen keys, and said its investigation indicated that customer databases were not accessed.

**Zeabur.** BleepingComputer reported that information on 321,810 accounts was also taken. It was the platform's second breach in two months, and Zeabur said the October attacker probably obtained credentials during the August intrusion, though it has not confirmed that. The company will cease operations on December 31, 2026. It said it could not pay the outside service charges that customers incurred.

**OpenCode.** Some users reported unexpected charges, including one total of $1,700. Those reports are unconfirmed, and OpenCode has not said that any key was copied or used.

**Downstream customers.** Wiz described two enterprise cases in which stolen credentials were used for AI services, with combined usage of more than $100,000 at list price. In both, the keys had earlier been used heavily from the infrastructure of a vendor that was breached. Wiz did not name a vendor.

## Attribution

No actor has been publicly named for any of the ten intrusions in the table, and no common actor has been established.

- Fireworks AI alone refers to a cybercriminal group, which it does not name.
- Andromeda called its incident part of an industry-wide attack around October 9, but had not established the root cause.
- Railway said Wiz's research gives context but does not attribute the Railway intrusion.
- Wiz examined resale services that use stolen keys and said it had no evidence linking them directly to the October breaches.
- BleepingComputer noted that Wiz had not confirmed that the same attackers were behind all nine incidents.

Google's November 2 report on LLMjacking describes several clusters that profit from hijacked AI accounts. It does not discuss the October platform breaches, so its named clusters should not be read as suspects in them.

## Timeline

### 2026-08-03 — Earliest known access

Fireworks AI later gives this as the start of its first incident.

### 2026-10-06 — Fireworks AI detects misuse

The company finds unauthorized use of internal credentials and starts containment.

### 2026-10-14 — Zeabur intrusion begins

An attacker uses leaked internal credentials over two days.

### 2026-10-15 — Lightning AI identifies its incident

The company revokes all user access to its platform two hours later.

### 2026-10-17 — OpenCode notifies users

Console users with linked providers are told that their keys may be exposed.

### 2026-10-21 — Railway removes its attacker

The intruder decrypts some customer variables before access ends at 09:25 UTC.

### 2026-10-24 — Second Fireworks AI intrusion

Development machines are reached through a cloud provider that had reported an incident a day earlier.

### 2026-10-30 — Wiz publishes its list

Wiz alerts Northflank to a breach the same day and publishes its overview of nine incidents.

### 2026-11-09 — Notion contacts affected customers

Fireworks AI had confirmed the final exposed dataset on November 8.

### 2026-11-17 — Fireworks AI separates the two incidents

It reports that forensic work on the first is complete and that work on the second continues.

## Remediation & Mitigation

Customers of an affected platform should follow that company's own notice. Common advice from the companies and from Google includes:

- Replace every secret stored on the platform, not only AI keys, at the service that issued it. Deleting it from the platform is not enough.
- Check billing and usage records for the exposure period and report charges you do not recognize.
- Set spending limits, quotas, and budget alerts on every AI account.
- Use separate keys with narrow permissions for each model, project, and environment.
- Remove passwords and keys that were pasted into AI chats, and replace them.

Railway's changes offer a model for platform operators. Each build now runs on its own short-lived virtual machine, credentials are narrower and expire sooner where possible, only one service can reach decryption keys, and all encryption and decryption operations are logged centrally.

## Sources & References

- [Wiz: Black October for AI Developer Platforms](https://www.wiz.io/blog/black-october-for-ai-developer-platforms) — Wiz, 2026-10-30
- [Fireworks AI: Security bulletins](https://fireworks.ai/security/bulletins/october-2026-security-incident-update) — Fireworks AI, 2026-11-17
- [Railway: Incident Report: October 21st Security Attack](https://blog.railway.com/p/incident-report-october-security-incident) — Railway, 2026-11-10
- [Notion: Fireworks AI incident](https://www.notion.com/en-us/security/advisories/security-incident-involving-a-third-party-ai-vendor) — Notion, 2026-11-13
- [Andromeda: Andromeda October 2026 Security Incident](https://andromeda.ai/security-updates/october-2026-security-incident) — Andromeda, 2026-10-20
- [Lightning AI: October 2026 Security Incident](https://lightning.ai/blog/oct-2026-incident) — Lightning AI, 2026-11-23
- [Zeabur: Zeabur follow-up on the October 2026 security incident](https://zeabur.com/blogs/october-2026-security-incident-follow-up) — Zeabur, 2026-10-28
- [Google Threat Intelligence Group: The Rise of LLMJacking: How Threat Actors Monetize Compromised Cloud and Model Resources](https://cloud.google.com/blog/topics/threat-intelligence/llmjacking-monetizing-compromised-cloud-models) — Google Threat Intelligence Group, 2026-11-02
- [BleepingComputer: Zeabur shutting down after second security breach in two months](https://www.bleepingcomputer.com/news/security/zeabur-shutting-down-after-second-security-breach-in-two-months/) — BleepingComputer, 2026-10-20
- [The Hacker News: OpenCode Console Breach May Have Exposed OpenAI, Anthropic, and Google API Keys](https://thehackernews.com/2026/10/opencode-console-breach-may-have.html) — The Hacker News, 2026-10-19
- [BleepingComputer: Warp discloses breach exposing AI agent logs, user telemetry data](https://www.bleepingcomputer.com/news/security/warp-discloses-breach-exposing-ai-agent-logs-user-telemetry-data/) — BleepingComputer, 2026-10-27
- [BleepingComputer: Northflank security breach leads to abuse of customers' AI API keys](https://bleepingcomputer.com/news/security/northflank-security-breach-leads-to-abuse-of-customers-ai-api-keys) — BleepingComputer, 2026-10-31
