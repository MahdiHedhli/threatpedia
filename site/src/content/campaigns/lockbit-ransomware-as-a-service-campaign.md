---
campaignId: "TP-CAMP-2020-0002"
title: "LockBit Global Ransomware-as-a-Service Campaign and Operation Cronos"
startDate: 2019-09-01
ongoing: true
attackType: "Ransomware-as-a-Service"
severity: critical
sector: "Multiple Critical Infrastructure Sectors"
geography: "Global"
threatActor: "LockBit"
attributionConfidence: A1
reviewStatus: "draft_ai"
confidenceGrade: B
generatedBy: "new-threat-intel-automation"
generatedDate: 2026-05-08
cves:
  - CVE-2023-4966
relatedIncidents: []
tags:
  - "lockbit"
  - "ransomware"
  - "raas"
  - "operation-cronos"
  - "nca"
  - "fbi"
  - "extortion"
  - "double-extortion"
sources:
  - url: "https://www.justice.gov/opa/pr/us-and-uk-disrupt-lockbit-ransomware-variant"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2024-02-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.nationalcrimeagency.gov.uk/news/nca-leads-international-investigation-targeting-worlds-most-harmful-ransomware-group"
    publisher: "UK National Crime Agency"
    publisherType: government
    reliability: R1
    publicationDate: "2024-02-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.eurojust.europa.eu/news/eurojust-supports-international-operation-against-worlds-largest-ransomware-group"
    publisher: "Eurojust"
    publisherType: government
    reliability: R1
    publicationDate: "2024-02-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/usao-nj/pr/us-charges-russian-national-developing-and-operating-lockbit-ransomware"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2024-05-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.nationalcrimeagency.gov.uk/news/lockbit-leader-unmasked-and-sanctioned"
    publisher: "UK National Crime Agency"
    publisherType: government
    reliability: R1
    publicationDate: "2024-05-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/usao-nj/pr/dual-russian-and-israeli-national-extradited-united-states-his-role-lockbit-ransomware"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2025-03-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://content.govdelivery.com/accounts/USDHSCISA/bulletins/35fffb4"
    publisher: "CISA"
    publisherType: government
    reliability: R1
    publicationDate: "2023-06-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.techrepublic.com/article/cisa-advisory-lockbit/"
    publisher: "TechRepublic"
    publisherType: media
    reliability: R2
    publicationDate: "2023-06-15"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.techtarget.com/cybersecurity/news/366560575/CISA-FBI-warn-of-LockBit-attacks-on-Citrix-Bleed"
    publisher: "TechTarget"
    publisherType: media
    reliability: R2
    publicationDate: "2023-11-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cert.europa.eu/publications/security-advisories/2023-075/"
    publisher: "CERT-EU"
    publisherType: government
    reliability: R1
    publicationDate: "2023-11-03"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.techtarget.com/cybersecurity/news/366612555/Law-enforcement-agencies-arrest-4-alleged-LockBit-members"
    publisher: "TechTarget"
    publisherType: media
    reliability: R2
    publicationDate: "2024-10-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://securityaffairs.com/169225/uncategorized/new-arrests-linked-to-lockbit-ransomware-group.html"
    publisher: "Security Affairs"
    publisherType: media
    reliability: R2
    publicationDate: "2024-10-02"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.helpnetsecurity.com/2025/05/09/lockbit-hacked-data-leaked/"
    publisher: "Help Net Security"
    publisherType: media
    reliability: R2
    publicationDate: "2025-05-09"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.trendaisecurity.com/en-us/resources-insights/trendai-security-blog/lockbit-5-targets-windows-linux-esxi"
    publisher: "Trend Micro"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-09-25"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://research.checkpoint.com/2026/the-state-of-ransomware-q1-2026/"
    publisher: "Check Point Research"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-05-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.dragos.com/blog/dragos-industrial-ransomware-analysis-q3-2026"
    publisher: "Dragos"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://attack.mitre.org/software/S1199/"
    publisher: "MITRE ATT&CK"
    publisherType: research
    reliability: R1
    publicationDate: "2025-10-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://attack.mitre.org/software/S1202/"
    publisher: "MITRE ATT&CK"
    publisherType: research
    reliability: R1
    publicationDate: "2025-10-21"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "A November 2023 CISA and FBI advisory, reported by TechTarget, said LockBit 3.0 affiliates exploited CVE-2023-4966 to enter Boeing Distribution Inc."
  - techniqueId: "T1489"
    techniqueName: "Service Stop"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE ATT&CK records LockBit 3.0 stopping security, backup and database services; Trend Micro found LockBit 5.0 stopping services from a hashed list."
  - techniqueId: "T1490"
    techniqueName: "Inhibit System Recovery"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE ATT&CK records deletion of volume shadow copies by LockBit 2.0 and 3.0."
  - techniqueId: "T1486"
    techniqueName: "Data Encrypted for Impact"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE ATT&CK records file encryption by LockBit 2.0 and 3.0, and Trend Micro by LockBit 5.0 on Windows, Linux and ESXi."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The U.S. Justice Department says LockBit took at least $500 million in ransom payments from its victims."
---

## Executive Summary

LockBit is a ransomware-as-a-service operation. A core team builds the malware and runs the infrastructure, affiliates break into networks, and the two sides split the ransom. U.S. prosecutors date it to about September 2019. They say it attacked more than 2,500 victims in at least 120 countries, about 1,800 of them in the United States, and took at least $500 million in ransom payments.

On February 20, 2024, the UK National Crime Agency (NCA), the FBI and partner agencies announced Operation Cronos, which seized LockBit's leak site, administration system and servers. Charges and sanctions against the alleged administrator followed in May 2024.

The operation shrank LockBit but did not end it. Version 5.0 appeared in September 2025, and Check Point Research counted 163 victims posted by the group in the first quarter of 2026. Dragos was still recording new industrial victims in the third quarter.

*Corrected 2026-12-24: this page previously said the campaign ended in February 2024. It is ongoing. Claims about phishing, remote-access abuse and specific intrusion steps were removed because the sources cited here do not support them.*

## Technical Analysis

### How the service works

Affiliates choose their own targets and methods, so intrusions differ. They use a LockBit control panel to build the ransomware, and many steal data before encrypting it so they can threaten to publish it. The operators supplied a data-theft tool called StealBit for this. Prosecutors say the developer normally kept 20 percent of each ransom.

A joint advisory by CISA, the FBI and international partners in June 2023 called LockBit the most deployed ransomware variant in the world in 2022. TechRepublic, reporting on it, gave a U.S. total of about $91 million paid in some 1,700 attacks since 2020.

### Versions

| Version | First seen | What is known |
|---|---|---|
| LockBit 2.0 | June 2021 | Could spread through a Windows domain by changing Group Policy; deleted shadow copies |
| LockBit 3.0 (LockBit Black) | June 2022 | Shares similarities with BlackMatter and BlackCat; stops security, backup and database services |
| LockBit 5.0 | September 2025 | Windows, Linux and VMware ESXi builds; reuses code from version 4.0 |

Trend Micro found that the Windows build of LockBit 5.0 loads its payload in memory, disables Event Tracing for Windows and clears event logs after encryption. It exits if the system language or location is Russian. Encrypted files get a random 16-character extension, so the extension alone does not identify LockBit.

### Operation Cronos

The NCA took over LockBit's administration environment and leak site. Eurojust reported 34 servers taken down across eight countries, two arrests in Poland and Ukraine, and more than 200 cryptocurrency accounts frozen. The NCA first reported more than 1,000 decryption keys and later more than 2,500.

By May 2024 the NCA counted 69 active affiliates, down from 194 identified before the operation, and said average monthly LockBit attacks in the UK had fallen by 73 percent.

## Attack Chain

The stages below cover only what the cited sources document. Other affiliates may work differently.

### Stage 1: Initial Access

In late 2023, LockBit 3.0 affiliates exploited CVE-2023-4966, known as Citrix Bleed, to take over authenticated sessions on NetScaler devices without a password or multi-factor code. Boeing reported that its parts and distribution business was entered this way.

### Stage 2: Spread

LockBit 2.0 and 3.0 can spread through Group Policy and move over SMB. Version 3.0 can also use a compromised local account to reach other machines.

### Stage 3: Data theft

Affiliates copied victim data out, in some cases with StealBit.

### Stage 4: Encryption

The ransomware stops services that could interfere, deletes shadow copies and encrypts files.

### Stage 5: Extortion

Victims are told to pay for decryption and to keep stolen data off the leak site.

## MITRE ATT&CK Mapping

- **T1190, Exploit Public-Facing Application:** Affiliates exploited CVE-2023-4966 in 2023.
- **T1489, Service Stop:** LockBit 3.0 and 5.0 stop services that could interfere with encryption.
- **T1490, Inhibit System Recovery:** LockBit 2.0 and 3.0 delete volume shadow copies.
- **T1486, Data Encrypted for Impact:** All versions encrypt victim files.
- **T1657, Financial Theft:** Victims paid at least $500 million, according to U.S. prosecutors.

## Timeline

### 2019-09 — Operation begins

U.S. prosecutors place LockBit's start in or around this month. The Justice Department says the LockBit variant itself first appeared around January 2020.

### 2021-06 — LockBit 2.0 in use

MITRE ATT&CK dates use of this version to at least June 2021.

### 2022-06 — LockBit 3.0 in use

This version, also called LockBit Black, is recorded from at least June 2022.

### 2023-06-14 — Joint advisory published

CISA, the FBI and partners describe LockBit as the most deployed ransomware variant of 2022.

### 2023-11-21 — Citrix Bleed warning

U.S. and Australian agencies warn that LockBit 3.0 affiliates are exploiting CVE-2023-4966.

### 2024-02-20 — Operation Cronos announced

Infrastructure is seized, and a U.S. indictment of two alleged affiliates, Artur Sungatov and Ivan Kondratyev, is unsealed.

### 2024-05-07 — Alleged administrator charged

The United States charges Russian national Dmitry Khoroshev as LockBit's alleged developer and administrator. The UK, the United States and Australia sanction him.

### 2024-10-01 — Further arrests announced

Europol announces four arrests: a suspected developer held at the request of French authorities, two people in the UK accused of supporting an affiliate, and an alleged hosting administrator in Spain.

### 2025-03-13 — Alleged developer extradited

The Justice Department announces the extradition of Rostislav Panev from Israel.

### 2025-05 — Affiliate panel breached

An unknown party defaces LockBit's affiliate panel and publishes a database with almost 4,500 negotiation messages.

### 2025-09 — LockBit 5.0 launched

The group announces the new version on a criminal forum, and Trend Micro publishes an analysis on September 25.

### 2026 — Activity continues

Check Point Research counts 163 posted victims in the first quarter. Dragos counts 62 industrial victims in the second quarter and 24 in the third.

The [LockBit profile](/threat-actors/lockbit/) gives the latest official status found for each person charged. Charges are allegations unless a guilty plea is noted there.

## Remediation & Mitigation

- **Patch internet-facing devices first,** including NetScaler ADC and Gateway. After fixing CVE-2023-4966, end all active and persistent sessions, as CERT-EU advises, because sessions can outlive the update.
- **Keep offline or immutable backups** and test restoring them. LockBit deletes shadow copies.
- **Watch for changes to Group Policy** and for security, backup or database services stopping on many hosts at once.
- **Include VMware ESXi hosts** in patching, access control and monitoring.
- **Send logs to a separate system.** LockBit 5.0 clears Windows event logs.
- **Ask about decryption before deciding on a ransom.** The Justice Department directs LockBit victims to the FBI at lockbitvictims.ic3.gov, and Eurojust says free recovery tools are on the No More Ransom portal. Keys seized in 2024 may not help with later versions.

## Sources & References

- [U.S. Department of Justice: U.S. and U.K. Disrupt LockBit Ransomware Variant](https://www.justice.gov/opa/pr/us-and-uk-disrupt-lockbit-ransomware-variant) — U.S. Department of Justice, 2024-02-20
- [UK National Crime Agency: International investigation disrupts the world's most harmful cyber crime group](https://www.nationalcrimeagency.gov.uk/news/nca-leads-international-investigation-targeting-worlds-most-harmful-ransomware-group) — UK National Crime Agency, 2024-02-20
- [Eurojust: Eurojust supports international operation against world's largest ransomware group](https://www.eurojust.europa.eu/news/eurojust-supports-international-operation-against-worlds-largest-ransomware-group) — Eurojust, 2024-02-20
- [U.S. Department of Justice: U.S. Charges Russian National with Developing and Operating LockBit Ransomware](https://www.justice.gov/usao-nj/pr/us-charges-russian-national-developing-and-operating-lockbit-ransomware) — U.S. Department of Justice, 2024-05-07
- [UK National Crime Agency: LockBit leader unmasked and sanctioned](https://www.nationalcrimeagency.gov.uk/news/lockbit-leader-unmasked-and-sanctioned) — UK National Crime Agency, 2024-05-07
- [U.S. Department of Justice: Dual Russian and Israeli National Extradited to the United States for His Role in the LockBit Ransomware Conspiracy](https://www.justice.gov/usao-nj/pr/dual-russian-and-israeli-national-extradited-united-states-his-role-lockbit-ransomware) — U.S. Department of Justice, 2025-03-13
- [CISA: CISA and Partners Release Joint Advisory on Understanding Ransomware Threat Actors: LockBit](https://content.govdelivery.com/accounts/USDHSCISA/bulletins/35fffb4) — CISA, 2023-06-14
- [TechRepublic: CISA advisory on LockBit: $91 million extorted from 1,700 attacks since 2020](https://www.techrepublic.com/article/cisa-advisory-lockbit/) — TechRepublic, 2023-06-15
- [TechTarget: CISA, FBI warn of LockBit attacks on Citrix Bleed](https://www.techtarget.com/cybersecurity/news/366560575/CISA-FBI-warn-of-LockBit-attacks-on-Citrix-Bleed) — TechTarget, 2023-11-21
- [CERT-EU: Citrix NetScaler Critical Vulnerability](https://cert.europa.eu/publications/security-advisories/2023-075/) — CERT-EU, 2023-11-03
- [TechTarget: Law enforcement agencies arrest 4 alleged LockBit members](https://www.techtarget.com/cybersecurity/news/366612555/Law-enforcement-agencies-arrest-4-alleged-LockBit-members) — TechTarget, 2024-10-01
- [Security Affairs: Police arrested four new individuals linked to the LockBit ransomware operation](https://securityaffairs.com/169225/uncategorized/new-arrests-linked-to-lockbit-ransomware-group.html) — Security Affairs, 2024-10-02
- [Help Net Security: LockBit hacked: What does the leaked data show?](https://www.helpnetsecurity.com/2025/05/09/lockbit-hacked-data-leaked/) — Help Net Security, 2025-05-09
- [Trend Micro: New LockBit 5.0 Targets Windows, Linux, ESXi](https://www.trendaisecurity.com/en-us/resources-insights/trendai-security-blog/lockbit-5-targets-windows-linux-esxi) — Trend Micro, 2025-09-25
- [Check Point Research: The State of Ransomware - Q1 2026](https://research.checkpoint.com/2026/the-state-of-ransomware-q1-2026/) — Check Point Research, 2026-05-11
- [Dragos: Industrial Ransomware Analysis for Q3 2026](https://www.dragos.com/blog/dragos-industrial-ransomware-analysis-q3-2026) — Dragos, 2026-11-16
- [MITRE ATT&CK: LockBit 2.0, Software S1199](https://attack.mitre.org/software/S1199/) — MITRE ATT&CK, 2025-10-21
- [MITRE ATT&CK: LockBit 3.0, Software S1202](https://attack.mitre.org/software/S1202/) — MITRE ATT&CK, 2025-10-21
