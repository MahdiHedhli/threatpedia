---
eventId: "TP-2026-0398"
title: "Ivanti ITSM Cloud Compromise and Storm-3429 Abuse of Customer Integration Credentials"
date: 2026-12-17
attackType: "Supply Chain"
severity: high
sector: "Technology"
geography: "Global"
threatActor: "Storm-3429"
attributionConfidence: A3
reviewStatus: "draft_ai"
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-24
cves: []
relatedSlugs:
  - "artex-agentic-framework-intrusion-wave-2026"
  - "connectwise-cloud-backup-storm-0940-compromise-2026"
tags:
  - "ivanti"
  - "ivanti-itsm"
  - "storm-3429"
  - "microsoft-entra-id"
  - "microsoft-graph"
  - "microsoft-365"
  - "credential-theft"
  - "third-party-risk"
  - "ai-assisted-attack"
sources:
  - url: "https://www.microsoft.com/en-us/security/blog/2026/12/22/storm-3429-aofs-targets-ivanti-integration-credentials-microsoft-graph-reconnaissance-mailbox-access/"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-22"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://hub.ivanti.com/s/article/Ivanti-IT-Service-Management-Security-Incident?language=en_US"
    publisher: "Ivanti"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-29"
    accessDate: "2026-12-29"
    archived: false
  - url: "https://status.ivanticloud.com/incidents/zjskqxlv6tcq"
    publisher: "Ivanti"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-28"
    accessDate: "2026-12-29"
    archived: false
  - url: "https://status.ivanticloud.com/incidents/7s1snlgcr914"
    publisher: "Ivanti"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-28"
    accessDate: "2026-12-29"
    archived: false
  - url: "https://expel.com/blog/ivanti-itsm-incident-entra-app-access/"
    publisher: "Expel"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-22"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.obsidiansecurity.com/incident-watch/ivanti-integration-suspicious-client-secret-sign-ins-in-multiple-customer-tenants"
    publisher: "Obsidian Security"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.nomios.co.uk/news-blog/ivanti-itsm-incident-technical-analysis/"
    publisher: "Nomios"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-22"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://labs.beazley.security/advisories/BSL-A1275"
    publisher: "Beazley Security"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-12-22"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/ivanti-halts-itsm-cloud-in-response-to-ai-assisted-cyberattack/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-22"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cyberscoop.com/ivanti-itsm-cloud-offline-artex-ai-attack-storm-3429/"
    publisher: "CyberScoop"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-22"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://thehackernews.com/2026/12/hackers-behind-ivanti-breach-signed-in.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-23"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.helpnetsecurity.com/2026/12/23/ivanti-cloud-itsm-ai-attack-stolen-credentials/"
    publisher: "Help Net Security"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-23"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://siliconangle.com/2026/12/23/ivanti-takes-two-cloud-services-offline-after-hackers-steal-customer-credentials/"
    publisher: "SiliconANGLE"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-23"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1078.004"
    techniqueName: "Cloud Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft, Expel, Obsidian Security, and Nomios each describe sign-ins to customers' Entra ID applications with client secrets that had been shared with Ivanti ITSM."
  - techniqueId: "T1199"
    techniqueName: "Trusted Relationship"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The attacker reached customer tenants through credentials that customers had given Ivanti for integrations with its service desk product."
  - techniqueId: "T1098.001"
    techniqueName: "Additional Cloud Credentials"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft says the actor added client secrets and certificates to other applications and service principals in multiple tenants and later signed in with them."
  - techniqueId: "T1087.004"
    techniqueName: "Cloud Account"
    tactic: "Discovery"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft and Expel report Microsoft Graph queries for users, groups, and directory roles."
  - techniqueId: "T1114.002"
    techniqueName: "Remote Email Collection"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft and Expel report mailbox searches for credential-related terms followed by retrieval of messages."
  - techniqueId: "T1588.007"
    techniqueName: "Artificial Intelligence"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: probable
    evidence: "Microsoft assesses that the actor automated the activity with an agentic offensive framework, and Ivanti says the attack came from AI tooling that included at least ARTEX."
---

## Summary

In December 2026, attackers got into a database in Ivanti's cloud IT service management (ITSM) platform that held credentials customers had supplied to connect it to their own systems. The stolen credentials were then used to sign in to customers' Microsoft 365 environments, search mailboxes for more secrets, and in some cases add new credentials to keep access.

Ivanti dates the first suspicious activity to December 17. It suspended all of its commercial ITSM cloud environments by December 21, and its advisory, updated on December 29, says the service remains suspended with no restoration estimate. The company told cloud customers to treat every credential they had shared with the platform as compromised.

Microsoft tracks the activity as Storm-3429. It has not linked that name to a country or a known group. Hundreds of customers have reported attempts to use stolen credentials, according to Ivanti, which says the credentials were used in a limited number of environments. As of December 29, no source reviewed gives a count of compromised organizations or explains how the attackers reached the database.

The investigation was still under way at that date. Ivanti's statements here come from its status pages, its customer advisory, and the outlets and security firms that quote that advisory.

## Technical Analysis

### What was exposed

Ivanti ITSM, formerly Ivanti Neurons for ITSM, is a help desk product. To send mail, look up users, or open tickets elsewhere, it needs credentials for a customer's other systems. Beazley Security says Ivanti lists about 30 kinds of credential that may have been stored. They include Exchange and Microsoft Graph secrets, SAML certificate keys, directory passwords, and keys for services such as Jira, GitHub, and Salesforce.

### Why the stolen secrets worked

The Microsoft integrations run as applications registered in each customer's own Entra ID tenant. An application signs in with a client secret, not as a person, so there is no interactive login and no multifactor prompt. Because each registration belongs to the customer, Microsoft notes that only the customer can replace the secret or disable the application. Ivanti cannot do it for them, and taking the Ivanti service offline does not stop the stolen secrets from working.

Permissions decided how far the attacker could go. Obsidian Security says these integrations hold an application permission that can reach every mailbox in a tenant unless the customer restricts it.

### Automation

Ivanti called the attack automated and said it originated from AI tooling that included at least ARTEX, an openly available penetration testing framework that has been used in [other intrusions since August](/campaigns/artex-agentic-framework-intrusion-wave-2026/). Microsoft assesses that Storm-3429 used an agentic offensive framework to automate its activity but does not name the tool. Ivanti says the attack abused legitimate functions and that it does not believe a zero-day vulnerability was used.

## Attack Chain

Times are UTC.

### Stage 1: Access to Ivanti's cloud

Suspicious activity began on December 17 in one Ivanti region, known as WAZ and located in Washington. At some point the attackers reached the credential database. Neither the route nor the time has been published.

### Stage 2: Sign-in to customer tenants

Microsoft's earliest confirmed sign-in to an Ivanti-related application was at 08:13 on December 18. A broader wave began at 22:16 on December 19 and lasted about seven and a half hours, with a burst between 01:35 and 01:40 on December 20. Microsoft says most sign-ins succeeded, which suggests the actor already held valid secrets. Obsidian saw four successful sign-ins at three organizations within about a minute, and failed attempts at a fourth.

### Stage 3: Reconnaissance

The actor used Microsoft Graph to read tenant details, users, groups, roles, and applications. Expel saw this start about 17 minutes after sign-in in the cases it handled.

### Stage 4: Mailbox searches

The actor searched for words such as "password," "secret," "VPN," and "API key," then opened selected messages. In one Expel investigation there were 11 searches and 53 message reads, and 25 requests were refused.

### Stage 5: New credentials

Between December 18 and 21, the actor added secrets and certificates to other applications in multiple tenants and signed in with some of them. The Hacker News, citing Microsoft, says most attempts to add credentials failed. Replacing only the original Ivanti secret would not remove those that worked. Expel saw read-only access where it had mailbox visibility, and Nomios found no added credentials in the environments it examined, so this step did not occur everywhere.

### Stage 6: Azure resources

Where an application also had Azure access, the actor retrieved storage account keys and administrator credentials for Kubernetes clusters. It also sent a request to run a command on a virtual machine. Microsoft could not confirm that the command ran.

## Impact Assessment

**Service outage.** Ivanti's status page lists 13 regional instances of ITSM and of its IT Asset Management service as down. SiliconANGLE reports that the second service was disabled as a precaution because it shares infrastructure with the first.

On December 27, Ivanti moved its status updates to a [new notice](https://status.ivanticloud.com/incidents/zjskqxlv6tcq), citing a limitation in its status platform. It says this is the same incident, not a new one. The [original notice](https://status.ivanticloud.com/incidents/7s1snlgcr914) has been labeled "Resolved" since December 28, but its text says the service status has not changed. As of December 29, Ivanti's advisory promises customers at least a few days' notice before any tenant is turned back on. It says environments will be upgraded to version 2027.1 during restoration and that an outside incident response firm will provide attestation.

**Customers.** Ivanti's figures measure different things. SecurityWeek reported on December 22 that Ivanti knew of only a handful of customers whose data may have been affected. Ivanti's advisory, as read on December 29, puts that number at one and says the investigation continues. CyberScoop reported that an Ivanti update on December 22 said hundreds of customers had reported attempts to use stolen credentials. The Hacker News says Ivanti put actual use at a limited number of environments, without a figure. Microsoft refers to multiple tenants and says each address in the main pool was used against 13 to 24 of them.

**Not reported as affected.** SiliconANGLE reports that the on-premises and public sector versions of ITSM were not affected. The Hacker News says a separate FedRAMP environment, used for US government customers, stayed online with no impact seen. According to Help Net Security, Ivanti says no compromise has been reported outside the ITSM platform.

## Attribution

Storm-3429 is Microsoft's label for the actor behind an emerging cluster of activity. Microsoft says its analysts have investigated the campaign since December 18. It names no country, sponsor, or motive.

Ivanti said early suspicious logins came from Hong Kong, China, and Singapore, and the security firms traced sign-ins to rented cloud hosting. Beazley Security points out that these locations do not show where the operators are. Use of ARTEX does not identify them either, because many unrelated actors have used it.

## Timeline

### 2026-12-17 — First suspicious activity
Ivanti sees activity in its WAZ region.

### 2026-12-18 — Customer tenants accessed
Microsoft records the earliest successful sign-in to a customer application. Beazley Security says Ivanti cut access to all WAZ environments that night.

### 2026-12-20 — Activity spreads
Ivanti sees suspicious logins in more environments. Expel, Obsidian, and Nomios record sign-ins to customer applications from about 01:30.

### 2026-12-21 — Service suspended
Ivanti publishes an advisory and confirms that all commercial ITSM cloud environments are suspended. The status page entry opens at 03:22.

### 2026-12-22 — Credentials declared compromised
Ivanti tells all commercial cloud customers to consider shared credentials compromised. Microsoft, Expel, and Nomios publish technical findings.

### 2026-12-24 — Still offline
The status page reports the suspension unchanged at 18:56.

### 2026-12-27 — Status updates move
Ivanti opens a new status notice at 19:33 for the same outage. It marks the original notice "Resolved" the next day, with service still suspended.

### 2026-12-29 — No restoration date
Ivanti updates its advisory. ITSM and IT Asset Management remain suspended.

## Remediation & Mitigation

**For Ivanti ITSM cloud customers**

- Replace every credential shared with the platform now, starting with email and identity integrations. Ivanti says this includes credentials shared with its IT Asset Management service. It also says matching changes on its side can wait until service returns, according to The Hacker News.
- Remove all secrets on the affected applications, including older and test ones. Obsidian saw two different secrets accepted for one application.
- Consider disabling the affected service principals during the investigation. Microsoft advises disabling them, not deleting them.
- Check every application in the tenant, not only Ivanti's, for secrets, certificates, owners, or permissions added since December 17. Microsoft saw added secrets set to expire in December 2028.
- Export Entra ID sign-in logs soon. They are kept for 7 days on the free tier and 30 days on paid tiers.
- Review Microsoft Graph and mailbox audit logs, and replace any password or key found in messages the attacker opened.
- Where Azure access was possible, replace storage account keys and Kubernetes administrator credentials.

**For on-premises customers**

- Beazley Security advises suspending the product's Anonymous User feature as a precaution.

**To limit similar exposure**

- Restrict mail permissions to the mailboxes an integration needs.
- Use Conditional Access for workload identities where licensed, to limit where applications can sign in from.
- Remove integrations that are no longer used, and shorten the life of client secrets.

**Indicators**

- User agents: `python-requests/2.31.0`, `Python-urllib/3.12`, and `curl/7.88.1`. Microsoft notes that all three are common.
- Address seen by both Expel and Obsidian during later activity on December 20: `101.32.207[.]229`
- Microsoft's post lists 24 addresses in total. Expel cautioned that Ivanti's own list included two registered to Microsoft. Ivanti removed two Microsoft addresses as false positives on December 23, so blocklists built from earlier versions should be corrected.

Nomios warns that finding none of the known indicators does not show that an environment is clean.

## Sources & References

- [Microsoft: Storm-3429 uses AOFs and targets Ivanti integration credentials for Microsoft Graph reconnaissance and mailbox access](https://www.microsoft.com/en-us/security/blog/2026/12/22/storm-3429-aofs-targets-ivanti-integration-credentials-microsoft-graph-reconnaissance-mailbox-access/) — Microsoft, 2026-12-22
- [Ivanti: Ivanti IT Service Management Security Incident](https://hub.ivanti.com/s/article/Ivanti-IT-Service-Management-Security-Incident?language=en_US) — Ivanti, 2026-12-29
- [Ivanti: Ivanti IT Service Management Down (current notice)](https://status.ivanticloud.com/incidents/zjskqxlv6tcq) — Ivanti, 2026-12-28
- [Ivanti: Ivanti IT Service Management Down (original notice)](https://status.ivanticloud.com/incidents/7s1snlgcr914) — Ivanti, 2026-12-28
- [Expel: Ivanti ITSM cloud incident: Entra app access via shared secrets](https://expel.com/blog/ivanti-itsm-incident-entra-app-access/) — Expel, 2026-12-22
- [Obsidian Security: Ivanti Integration: Suspicious Client Secret Sign-Ins in Multiple Customer Tenants](https://www.obsidiansecurity.com/incident-watch/ivanti-integration-suspicious-client-secret-sign-ins-in-multiple-customer-tenants) — Obsidian Security, 2026-12-21
- [Nomios: Ivanti ITSM incident: Technical analysis, Microsoft 365 threat hunting and remediation guidance](https://www.nomios.co.uk/news-blog/ivanti-itsm-incident-technical-analysis/) — Nomios, 2026-12-22
- [Beazley Security: Emerging Threat: Ivanti Cloud IT Service Management Breach Exposes Customer Integration Credentials](https://labs.beazley.security/advisories/BSL-A1275) — Beazley Security, 2026-12-22
- [SecurityWeek: Ivanti Halts ITSM Cloud in Response to AI-Assisted Cyberattack](https://www.securityweek.com/ivanti-halts-itsm-cloud-in-response-to-ai-assisted-cyberattack/) — SecurityWeek, 2026-12-22
- [CyberScoop: Ivanti takes ITSM cloud offline after automated attack using AI tools](https://cyberscoop.com/ivanti-itsm-cloud-offline-artex-ai-attack-storm-3429/) — CyberScoop, 2026-12-22
- [The Hacker News: Hackers Behind Ivanti Breach Signed In to Microsoft Tenants Using App Secrets They Created](https://thehackernews.com/2026/12/hackers-behind-ivanti-breach-signed-in.html) — The Hacker News, 2026-12-23
- [Help Net Security: AI-driven attack forces Ivanti to shut down its cloud ITSM platform](https://www.helpnetsecurity.com/2026/12/23/ivanti-cloud-itsm-ai-attack-stolen-credentials/) — Help Net Security, 2026-12-23
- [SiliconANGLE: Ivanti takes two cloud services offline after hackers steal customer credentials](https://siliconangle.com/2026/12/23/ivanti-takes-two-cloud-services-offline-after-hackers-steal-customer-credentials/) — SiliconANGLE, 2026-12-23
