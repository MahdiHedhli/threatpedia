---
name: "Storm-0940"
aliases: []
affiliation: "China state-aligned (sponsor not publicly identified)"
motivation: "Espionage / Data Theft"
status: active
country: "China"
firstSeen: "2021"
lastSeen: "2026-10"
targetSectors:
  - "Government"
  - "Defense"
  - "Think Tanks"
  - "Non-Governmental Organizations"
  - "Legal"
  - "Technology"
  - "Managed Service Providers"
  - "Financial Services"
  - "Energy"
  - "Semiconductors"
  - "Manufacturing"
targetGeographies:
  - "North America"
  - "Europe"
  - "Global"
tools:
  - "ARTEX"
  - "Microsoft Graph (abused)"
  - "CovertNetwork-1658 / Quad7 (source of stolen passwords)"
attributionConfidence: A3
attributionRationale: "Microsoft describes Storm-0940 as a China state-aligned actor active since 2021 and attributed the October 2026 ConnectWise compromise to it. ConnectWise relays that finding. Wiz reports overlapping activity but does not make an attribution of its own. The FBI's alert on ARTEX describes the ConnectWise compromise without naming an actor."
reviewStatus: draft_ai
generatedBy: new-threat-intel
generatedDate: 2026-12-24
tags:
  - "china"
  - "storm-0940"
  - "password-spraying"
  - "artex"
  - "agentic-ai"
  - "connectwise"
  - "microsoft-365"
  - "entra-id"
  - "quad7"
  - "covertnetwork-1658"
sources:
  - url: "https://www.microsoft.com/en-us/security/blog/2026/10/21/storm-0940-uses-artex-agentic-ai-connectwise-supply-chain-compromise/"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://microsoft.com/en-us/security/blog/2026/11/25/what-defenders-need-to-know-artex-agentic-ai-framework-threat-actors-abuse"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-25"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://microsoft.com/en-us/security/blog/2024/10/31/chinese-threat-actor-storm-0940-uses-credentials-from-password-spray-attacks-from-a-covert-network"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2024-10-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://wiz.io/blog/artex-in-the-wild-storm-0940-expands-targeting-of-it-and-software-vendors"
    publisher: "Wiz"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-22"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.connectwise.com/company/trust/advisories"
    publisher: "ConnectWise"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-25"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.ic3.gov/CSA/2026/261113.pdf"
    publisher: "Federal Bureau of Investigation"
    publisherType: government
    reliability: R1
    publicationDate: "2026-11-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://attack.mitre.org/campaigns/C0055/"
    publisher: "MITRE ATT&CK"
    publisherType: research
    reliability: R1
    publicationDate: "2026-07-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://darkreading.com/cyberattacks-data-breaches/microsoft-storm-0940-connectwise-supply-chain-attack"
    publisher: "Dark Reading"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-22"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1588.007"
    techniqueName: "Artificial Intelligence"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft says the group used the ARTEX agent framework to speed up scanning, password spraying, and abuse of cloud applications."
  - techniqueId: "T1110.003"
    techniqueName: "Password Spraying"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft recorded more than 151,000 failed sign-ins against 327 accounts at eight organizations from October 10 to 14, 2026."
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft says the group has historically gained access by exploiting internet-facing applications as well as by password spraying."
  - techniqueId: "T1199"
    techniqueName: "Trusted Relationship"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft says agents reached customer tenants through a third-party application that the customers had already approved."
  - techniqueId: "T1078.004"
    techniqueName: "Cloud Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft says agents signed in to Microsoft 365 tenants with stolen application credentials."
  - techniqueId: "T1098.001"
    techniqueName: "Additional Cloud Credentials"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft says agents added credentials to applications during Storm-0940 activity."
  - techniqueId: "T1098.003"
    techniqueName: "Additional Cloud Roles"
    tactic: "Privilege Escalation"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft reports an application that assigned itself the Global Administrator role."
  - techniqueId: "T1003"
    techniqueName: "OS Credential Dumping"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "In 2024 Microsoft said the group used credential-dumping tools to move through victim networks in some intrusions."
  - techniqueId: "T1114.002"
    techniqueName: "Remote Email Collection"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft says the group used compromised applications to read and take email through Microsoft Graph."
---

## Executive Summary

Storm-0940 is Microsoft's name for a hacking group that it describes as aligned with the Chinese state. Microsoft says the group has been active since 2021 and steals data from many industries. It has relied mainly on password spraying, which means trying a few common passwords against many accounts, and on flaws in internet-facing systems.

The group is best known for two things. In 2024, Microsoft reported that it was using passwords collected through a hidden network of hacked home and office routers. In October 2026, Microsoft held it responsible for the [compromise of ConnectWise Cloud Backup](/incidents/connectwise-cloud-backup-storm-0940-compromise-2026/), in which stolen application credentials were tried against more than 2,250 Microsoft 365 tenants. That figure counts attempts. Microsoft said most of the targeting did not succeed and has not given a number of compromised tenants.

In the 2026 activity, the group used ARTEX, an open-source framework that directs AI agents to carry out steps of an intrusion. Microsoft said that in several cases less than three hours passed between the first targeting and privileged access to a victim's cloud.

Microsoft says it knows of no other industry names for the group.

## Notable Campaigns

### 2023 to 2024: Passwords from a covert router network

On October 31, 2024, Microsoft described CovertNetwork-1658, also known as Quad7, 7777, or xlogin. It was a network of compromised small office and home routers, many made by TP-Link. Activity had been seen since August 2023, with about 8,000 devices active at a time on average. The network hid well: in about 80 percent of cases it tried only one sign-in per account per day.

Storm-0940 used passwords gathered this way, in some cases on the same day they were obtained. Microsoft took this as a sign of a close working relationship between the group and the network's operators. It did not say that the group runs the network, and it said that several Chinese actors used the stolen passwords.

Targets were in North America and Europe. They included think tanks, government bodies, non-governmental organizations, law firms, and defense companies.

### September to October 2026: The ARTEX campaign

Microsoft dates the group's use of ARTEX to as early as September 2026 and says it was aimed at hundreds of organizations around the world. The list of industries is long: aerospace and defense, energy, chemicals, automotive, financial services, semiconductors, software, legal, government, and think tanks, among others.

From October 10 to 14, one password-spraying run hit 327 accounts at eight organizations and produced more than 151,000 failed sign-ins. Microsoft saw no successful sign-in from that run.

### October 2026: ConnectWise Cloud Backup

ConnectWise says it discovered unauthorized access on October 14. The next day, application identities belonging to its Cloud Backup service were used to sign in to customers' Microsoft 365 tenants. In some, the applications gave themselves administrator roles or added new credentials. ConnectWise suspended the service on October 17 and finished restoring it on November 19.

How the group obtained the application credentials has not been published. Microsoft said the activity did not come from a compromise of, or a vulnerability in, its own systems, products, or services.

### October 2026: IT and software vendors

On October 22, Wiz reported ARTEX activity that overlaps with Storm-0940 and was directed at several IT and software vendors throughout October. The intruders sprayed passwords against Okta and Microsoft Entra ID, tried to abuse account recovery, and registered their own accounts with throwaway email addresses to look for other customers' data. Wiz said most of these attempts failed and described no confirmed theft. The [wider wave of ARTEX intrusions](/campaigns/artex-agentic-framework-intrusion-wave-2026/) involves several other actors.

## Technical Capabilities

**Password spraying.** This is the most constant feature. In 2024 the attempts were slow and spread across thousands of router addresses. In October 2026 they were loud and fast, peaking at about 2,900 failures a minute from infrastructure Microsoft ties to the group.

**Abuse of cloud applications.** Many cloud services sign in to a customer's tenant as an application rather than as a person. Whoever holds the application's credential can reach every tenant that approved it, and multifactor authentication for users does not help. Storm-0940 used this in the ConnectWise case and read email and other data through Microsoft Graph. Microsoft also reports bulk reading of secrets from Azure Key Vault, a service for storing keys and passwords.

**ARTEX agents.** Microsoft says the group supplied stolen credentials and the agents then handled sign-ins, reconnaissance, and changes to applications. ARTEX is used by many criminals and state groups, so finding it does not point to Storm-0940.

**On internal networks.** In some intrusions described in 2024, the group used scanning and credential-dumping tools to move between computers. It also tried to reach network devices, and installed proxy tools and remote access trojans to stay in place.

**Published addresses.** Microsoft and ConnectWise list `144.172.64[.]128`, `144.172.64[.]99`, and `144.172.64[.]60` for the October 2026 activity. The FBI advises checking cloud-hosted addresses before blocking them, because they can be reassigned.

**Defense.** The record supports these steps:

- Require phishing-resistant multifactor authentication for users, and turn off old sign-in methods that do not support it.
- List every third-party application with access to the tenant. Remove those no longer needed and cut the permissions of the rest.
- Alert when an application receives a new secret or certificate, or a directory role.
- Watch application sign-ins, not only user sign-ins, for new source addresses.
- Look for many accounts with one failed sign-in each, a pattern that lockout rules miss.
- Patch internet-facing systems and routers promptly, and replace devices that no longer receive updates.

## Attribution

The link to China rests on Microsoft. In 2024 it called the group a Chinese threat actor; in 2026 it used the words "China-state aligned." It has not named an agency, company, or person behind the group.

ConnectWise said on October 21, 2026, that a China state-aligned group was responsible, citing Microsoft's research. Wiz describes an overlap with Microsoft's findings and shares three addresses with them, but it does not state a separate conclusion about who is responsible. The FBI's alert of November 13 covers the ConnectWise compromise without naming Storm-0940 or tying it to a country.

Two links should not be assumed. First, use of passwords from CovertNetwork-1658 does not identify Storm-0940, since other groups used them too. Microsoft assesses that an actor located in China set up and maintains that network. MITRE records its activity through August 2025. Second, none of the sources on the 2026 campaign connects it to that network.

No indictment, sanction, or arrest tied to the group was found as of December 24, 2026.

## MITRE ATT&CK Profile

**Resource Development:** Use of the ARTEX agent framework (T1588.007).

**Initial Access:** Approved third-party applications (T1199), stolen application credentials (T1078.004), and flaws in internet-facing systems (T1190).

**Credential Access:** Password spraying (T1110.003) and credential dumping (T1003).

**Persistence and Privilege Escalation:** New secrets on applications (T1098.001) and self-assigned directory roles (T1098.003).

**Collection:** Email read through Microsoft Graph (T1114.002).

## Sources & References

- [Microsoft: AI-driven, large-scale nation-state campaign using ARTEX enables supply chain compromise](https://www.microsoft.com/en-us/security/blog/2026/10/21/storm-0940-uses-artex-agentic-ai-connectwise-supply-chain-compromise/) — Microsoft, 2026-10-21
- [Microsoft: What defenders need to know about ARTEX, the agentic AI framework threat actors abuse](https://microsoft.com/en-us/security/blog/2026/11/25/what-defenders-need-to-know-artex-agentic-ai-framework-threat-actors-abuse) — Microsoft, 2026-11-25
- [Microsoft: Chinese threat actor Storm-0940 uses credentials from password spray attacks from a covert network](https://microsoft.com/en-us/security/blog/2024/10/31/chinese-threat-actor-storm-0940-uses-credentials-from-password-spray-attacks-from-a-covert-network) — Microsoft, 2024-10-31
- [Wiz: ARTEX in the Wild: Storm-0940 Expands Targeting of IT and Software Vendors](https://wiz.io/blog/artex-in-the-wild-storm-0940-expands-targeting-of-it-and-software-vendors) — Wiz, 2026-10-22
- [ConnectWise: Trust Center advisories](https://www.connectwise.com/company/trust/advisories) — ConnectWise, 2026-11-25
- [Federal Bureau of Investigation: Threat Overview of ARTEX Autonomous Penetration Testing Framework](https://www.ic3.gov/CSA/2026/261113.pdf) — Federal Bureau of Investigation, 2026-11-13
- [MITRE ATT&CK: Quad7 Activity](https://attack.mitre.org/campaigns/C0055/) — MITRE ATT&CK, 2026-07-31
- [Dark Reading: Microsoft Links Storm-0940 to ConnectWise Supply Chain Attack](https://darkreading.com/cyberattacks-data-breaches/microsoft-storm-0940-connectwise-supply-chain-attack) — Dark Reading, 2026-10-22
