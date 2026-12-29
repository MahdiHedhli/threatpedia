---
eventId: "TP-2026-0384"
title: "ConnectWise Cloud Backup Application Identity Compromise, 2026"
date: 2026-10-15
attackType: "Supply Chain Compromise"
severity: high
sector: "Technology and Managed Services"
geography: "Global"
threatActor: "Storm-0940"
attributionConfidence: A3
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: new-threat-intel
generatedDate: 2026-12-23
cves: []
relatedSlugs:
  - "artex-agentic-framework-intrusion-wave-2026"
tags:
  - "connectwise"
  - "skykick"
  - "storm-0940"
  - "artex"
  - "microsoft-365"
  - "entra-id"
  - "oauth"
  - "service-principal"
  - "supply-chain"
  - "managed-service-providers"
sources:
  - url: "https://www.connectwise.com/company/trust/advisories"
    publisher: "ConnectWise"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-25"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.microsoft.com/en-us/security/blog/2026/10/21/storm-0940-uses-artex-agentic-ai-connectwise-supply-chain-compromise/"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-21"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.huntress.com/blog/vendor-credential-enables-unauthorized-access"
    publisher: "Huntress"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-16"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.ic3.gov/CSA/2026/261113.pdf"
    publisher: "Federal Bureau of Investigation"
    publisherType: government
    reliability: R1
    publicationDate: "2026-11-13"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://cert.europa.eu/publications/threat-intelligence/cb26-11/"
    publisher: "CERT-EU"
    publisherType: government
    reliability: R1
    publicationDate: "2026-11-06"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://expel.com/blog/storm-0940-artex-attacks-connectwise-app-abuse-and-okta-sign-ups/"
    publisher: "Expel"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-21"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/hackers-breach-microsoft-365-tenants-via-connectwise-supply-chain-attack/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-17"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://microsoft.com/en-us/security/blog/2024/10/31/chinese-threat-actor-storm-0940-uses-credentials-from-password-spray-attacks-from-a-covert-network"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2024-10-31"
    accessDate: "2026-12-23"
    archived: false
mitreMappings:
  - techniqueId: "T1199"
    techniqueName: "Trusted Relationship"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft said Storm-0940 used the trust that customer tenants had already granted to ConnectWise cloud applications."
  - techniqueId: "T1078.004"
    techniqueName: "Cloud Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Huntress confirmed sign-ins by the ConnectWise Cloud Backup application identity from an unfamiliar hosting address, with no interactive user sign-in."
  - techniqueId: "T1098.003"
    techniqueName: "Additional Cloud Roles"
    tactic: "Privilege Escalation"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Huntress saw ConnectWise Cloud Management service principals assign themselves directory roles, mostly Exchange Administrator and in one tenant Global Administrator."
  - techniqueId: "T1098.001"
    techniqueName: "Additional Cloud Credentials"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "In one tenant, Huntress saw the elevated ConnectWise application add new secrets to two other applications."
---

## Summary

In mid-October 2026, an intruder used application credentials belonging to ConnectWise Cloud Backup, formerly SkyKick, to sign in to customers' Microsoft 365 tenants. ConnectWise says it discovered unauthorized access on October 14. Huntress traced the application's malicious sign-ins to October 15. ConnectWise suspended the service on October 17 and disabled seven application identities.

Microsoft attributed the compromise on October 21 to Storm-0940, an actor it describes as aligned with the Chinese state, and said the group used the ARTEX agent framework to speed up the work. Microsoft recorded sign-in attempts against more than 2,250 tenants. That figure counts attempts, not compromised customers. Within its own customer base, Huntress had confirmed unauthorized sign-ins in 162 tenants by October 16. A day later it reported sign-in activity in almost 1,000 tenants, with more than 300 successes.

ConnectWise declared the service restored on November 19 after a phased return that required partners to authorize a new application in every tenant. How the attacker obtained the application credentials has not been explained in the published accounts from ConnectWise, Microsoft, or Huntress.

## Technical Analysis

### Application identities, not user accounts

ConnectWise Cloud Backup connects to Microsoft 365 as a multi-tenant application. Each customer grants it permissions, and it then authenticates as itself rather than as a person. Whoever controls the application's credential can therefore reach any tenant that has approved it, and multifactor authentication for users does not apply.

Microsoft said Storm-0940 gained control of the identities of several ConnectWise cloud applications and used their existing trust in customer tenants. It named the Cloud Backup, MS Teams, and MS Graph applications. ConnectWise's list of seven identities covers Cloud Backup and its Cloud Management applications. Microsoft added that the activity did not come from a compromise of, or a vulnerability in, its own systems, products, or services.

### Activity inside tenants

Huntress saw two phases on October 15. From 01:58 UTC, in about 50 tenants it monitors, service principals for the Cloud Management applications assigned themselves directory roles, mostly Exchange Administrator. In one tenant, between 03:44 and 03:49 UTC, the MS Teams application made itself Global Administrator and added secrets to two other applications. From 06:13 UTC, the Cloud Backup identity signed in to tenants from `144.172.64[.]128`, a hosting-provider address, and received Microsoft Graph tokens. The last successful sign-in Huntress confirmed was at 08:44 UTC that day.

Huntress had no source address for the earlier phase and said it had not tied the two to the same operator. Microsoft later placed a self-assigned Global Administrator role within the Storm-0940 activity.

The outcome varied by tenant. Microsoft reported follow-on activity in multiple customer environments, including changes to identities, groups, and privileged roles, without giving a number. Todyl examined nine tenants and found sign-ins only, without new accounts, permissions, or persistence. Huntress found no mailbox or file manipulation in the two tenants it reviewed closely, but warned that directory reads through Graph leave no audit record. A clean log is therefore weak evidence that nothing was read.

### Role of ARTEX

Microsoft said Storm-0940 used ARTEX, an open-source penetration-testing framework that directs language-model agents, to accelerate scanning and other activity during the ConnectWise compromise. In multiple cases across the wider campaign, less than three hours passed between initial targeting and privileged cloud access.

### Password spraying around the same time

Microsoft also described a password spray from October 10 to 14 against 327 accounts at eight unnamed organizations, with more than 151,000 failed sign-ins and no successful authentication observed. Neither Microsoft nor ConnectWise says the spray produced the ConnectWise credentials. Its source address, `144.172.64[.]99`, later appeared among ConnectWise's indicators. Huntress separately saw spraying against four law-firm tenants on October 13 and 14 from the address used for the backup application sign-ins.

Expel saw the `.99` address used against a customer's Okta tenant on October 13 and 14, where the intruder registered new accounts through a self-service feature. No ConnectWise application was involved, and Expel said the shared address was its only link to Storm-0940.

### Published indicators

- Source addresses listed by Microsoft and ConnectWise: `144.172.64[.]128`, `144.172.64[.]99`, `144.172.64[.]60`
- Transient VPN addresses, relevant only to October 15 and 16 according to Microsoft: `187.15.88[.]186`, `187.15.90[.]217`, `187.15.89[.]186`
- Legitimate application IDs to check, which show exposure rather than compromise: Cloud Backup `506e08f9-6e9a-4da4-942b-a099a03644ae`, MS Teams `24205314-2b89-4e07-a2a4-579e898a5640`, MS Graph `0de14c77-b9b0-4137-9360-34878a929827`

The FBI cautions that cloud-hosted addresses may be reassigned and should be vetted before blocking.

## Attack Chain

### Stage 1: Control of vendor application identities

The actor obtained working credentials for several ConnectWise cloud applications. The method has not been published.

### Stage 2: Role assignment

In some tenants, ConnectWise Cloud Management service principals gave themselves directory roles. BleepingComputer reported Microsoft's assessment that the attacker probably abused directory permissions the applications already held.

### Stage 3: Persistence through other applications

In at least one tenant, the elevated application added secrets to other applications. Expel notes that such secrets keep working after the ConnectWise applications are disabled, until they are removed.

### Stage 4: Bulk sign-ins to customer tenants

Attempts to authenticate reached more than 2,250 tenants, according to Microsoft. Huntress saw the Cloud Backup identity succeed in hundreds of cases, starting about two and a half hours after the Global Administrator change. The order of these stages follows Huntress's timeline; Microsoft does not publish one for individual tenants.

## Impact Assessment

Public counts measure different things:

- **More than 2,250 tenants:** sign-ins attempted, according to Microsoft.
- **Almost 1,000 tenants:** sign-in activity from `144.172.64[.]128`, as counted by Huntress on October 17. It says more than 300 succeeded and does not state whether all of these tenants are its customers.
- **162 tenants:** Huntress customers with confirmed unauthorized sign-ins as of 19:00 UTC on October 16.
- **About 50 tenants:** Huntress customers where ConnectWise service principals assigned themselves roles.

ConnectWise has not published a number of affected partners or tenants. It said it had no indication that backup archives were compromised and that they remained encrypted and isolated. It also said this finding does not establish whether an individual customer's live Microsoft 365 environment saw unauthorized activity. Microsoft likewise noted that a successful sign-in does not by itself mean data was taken.

The shutdown interrupted Microsoft 365 backups for the service's customers. New backups resumed from October 28 for tenants that had been authorized again, leaving a gap in snapshots.

## Attribution

Microsoft assesses that Storm-0940 was responsible and describes the group as China state-aligned and active since 2021. ConnectWise the same day held a China state-aligned group responsible, citing Microsoft's threat intelligence. CERT-EU and Expel also relay Microsoft's finding, so the public attribution rests on one vendor. The FBI's November 13 alert lists the ConnectWise compromise among ARTEX activity without naming an actor.

In 2024, Microsoft reported that Storm-0940 used credentials gathered by CovertNetwork-1658, a password-spraying network of compromised devices also known as Quad7. The sources on the 2026 compromise do not connect it to that network.

## Timeline

### 2026-10-10 — Password spray begins

Microsoft dates a Storm-0940 spray against eight organizations to October 10 through 14.

### 2026-10-14 — ConnectWise discovers unauthorized access

The company says it began internal and external investigation on this date.

### 2026-10-15 — Application identity used against customers

Huntress records role changes from 01:58 UTC and Cloud Backup sign-ins from an attacker address from 06:13 UTC.

### 2026-10-16 — First public advisories

ConnectWise reports unauthorized access attempts against its Cloud Backup environment. Huntress confirms 162 affected tenants among its customers.

### 2026-10-17 — Service suspended

ConnectWise announces the shutdown at 05:01 UTC and disables seven application identities at 07:00 UTC.

### 2026-10-21 — Microsoft names Storm-0940

Microsoft publishes its attribution and the figure of more than 2,250 targeted tenants.

### 2026-10-28 — Phased restoration starts

Partners must reset passwords, set up multifactor authentication, and authorize a replacement application in each tenant.

### 2026-11-13 — FBI alert

The FBI includes the compromise in FLASH-20261113-001 on ARTEX.

### 2026-11-19 — Restoration complete

ConnectWise says all four phases are finished. Its November 18 update was headed "Investigation complete," while the November 19 update says restoration does not conclude the investigation.

## Remediation & Mitigation

1. Search every tenant for the affected applications by application ID rather than display name, including tenants where the service was used in the past.
2. Disable the old ConnectWise applications without deleting them, so that evidence is preserved. Reconnect only through the replacement application and ConnectWise's current instructions.
3. Review service principal sign-ins, Entra audit logs, and Microsoft Graph activity from October 1, 2026, where records allow. Treat attempts, successful sign-ins, configuration changes, and data access as separate findings.
4. Check all applications, not only ConnectWise ones, for secrets and certificates added since October 13. Remove those that no administrator created.
5. Remove directory roles held by ConnectWise or SkyKick service principals that were not granted on purpose.
6. Where suspicious activity is confirmed, rotate credentials and secrets that the application or any elevated role could reach.
7. Verify that backups are running again and record the gap in snapshots.
8. For other multi-tenant vendor applications, reduce permissions to what the service needs and alert on service principal sign-ins from new addresses.

## Sources & References

- [ConnectWise: Trust Center advisories](https://www.connectwise.com/company/trust/advisories) — ConnectWise, 2026-11-25
- [Microsoft: AI-driven, large-scale nation-state campaign using ARTEX enables supply chain compromise](https://www.microsoft.com/en-us/security/blog/2026/10/21/storm-0940-uses-artex-agentic-ai-connectwise-supply-chain-compromise/) — Microsoft, 2026-10-21
- [Huntress: ConnectWise (SkyKick) Vendor Credentials Abused in M365 Attacks](https://www.huntress.com/blog/vendor-credential-enables-unauthorized-access) — Huntress, 2026-10-16
- [Federal Bureau of Investigation: Threat Overview of ARTEX Autonomous Penetration Testing Framework](https://www.ic3.gov/CSA/2026/261113.pdf) — Federal Bureau of Investigation, 2026-11-13
- [CERT-EU: Cyber Brief 26-11](https://cert.europa.eu/publications/threat-intelligence/cb26-11/) — CERT-EU, 2026-11-06
- [Expel: Storm-0940 ARTEX attacks: ConnectWise app abuse and Okta sign-ups](https://expel.com/blog/storm-0940-artex-attacks-connectwise-app-abuse-and-okta-sign-ups/) — Expel, 2026-10-21
- [BleepingComputer: Hackers breach Microsoft 365 tenants via ConnectWise supply-chain attack](https://www.bleepingcomputer.com/news/security/hackers-breach-microsoft-365-tenants-via-connectwise-supply-chain-attack/) — BleepingComputer, 2026-10-17
- [Microsoft: Chinese threat actor Storm-0940 uses credentials from password spray attacks from a covert network](https://microsoft.com/en-us/security/blog/2024/10/31/chinese-threat-actor-storm-0940-uses-credentials-from-password-spray-attacks-from-a-covert-network) — Microsoft, 2024-10-31
