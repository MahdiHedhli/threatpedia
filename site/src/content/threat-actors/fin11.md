---
name: "FIN11"
aliases:
  - "TEMP.Warlock"
affiliation: "Cybercriminal (Russian-speaking)"
motivation: "Financial"
status: active
country: "Unknown"
firstSeen: "2016"
lastSeen: "2025"
targetSectors:
  - "Financial Services"
  - "Retail"
  - "Hospitality"
  - "Healthcare"
  - "Pharmaceuticals"
targetGeographies:
  - "Global"
  - "North America"
  - "Europe"
tools:
  - "Cl0p ransomware"
  - "FlawedAmmyy"
  - "FRIENDSPEAK"
  - "MINEDOOR"
  - "MIXLABEL (SDBbot)"
  - "DEWMODE"
  - "LEMURLOOT"
  - "Truebot"
  - "Cobalt Strike"
mitreMappings:
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Mandiant merged the cluster behind the 2023 MOVEit Transfer zero-day attacks into FIN11. Google counts zero-day exploitation by FIN11 or associated clusters in 2021, 2023, 2024, and 2025."
  - techniqueId: "T1566.001"
    techniqueName: "Spearphishing Attachment"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Mandiant described widespread phishing since at least 2016; mid-2020 emails carried HTML attachments that led to malicious Office files."
  - techniqueId: "T1059.005"
    techniqueName: "Visual Basic"
    tactic: "Execution"
    attack-version: "v19"
    confidence: probable
    evidence: "The 2020 campaigns relied on macros in Office documents to deliver their payloads."
  - techniqueId: "T1505.003"
    techniqueName: "Web Shell"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Mandiant found the LEMURLOOT web shell on MOVEit Transfer servers in activity it merged into FIN11."
  - techniqueId: "T1486"
    techniqueName: "Data Encrypted for Impact"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Mandiant reported in 2020 that FIN11 had deployed CLOP ransomware."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "FIN11 threatened to publish stolen data to pressure victims into paying."
attributionConfidence: A3
attributionRationale: "Mandiant defines FIN11 as a financially motivated cluster that includes part of the activity other researchers call TA505, and warns against using the names interchangeably. Google says most Cl0p-branded data theft extortion has been attributed to FIN11 or suspected FIN11 clusters, but that the brand has not been used by FIN11 alone. Other organizations treat some of these names as synonyms."
reviewStatus: "under_review"
generatedBy: "penfold-bot"
generatedDate: 2026-04-16
tags:
  - "cybercriminal"
  - "fin11"
  - "cl0p"
  - "ransomware"
  - "data-extortion"
  - "zero-day"
  - "file-transfer"
  - "financial"
sources:
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/fin11-email-campaigns-precursor-for-ransomware-data-theft"
    publisher: "Mandiant"
    publisherType: vendor
    reliability: R1
    publicationDate: "2020-10-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/how-mandiant-tracks-uncategorized-threat-actors"
    publisher: "Mandiant"
    publisherType: vendor
    reliability: R1
    publicationDate: "2020-12-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/accellion-fta-exploited-for-data-theft-and-extortion/"
    publisher: "Mandiant"
    publisherType: vendor
    reliability: R1
    publicationDate: "2021-02-22"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/zero-day-moveit-data-theft"
    publisher: "Mandiant"
    publisherType: vendor
    reliability: R1
    publicationDate: "2023-06-02"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/oracle-ebusiness-suite-zero-day-exploitation"
    publisher: "Google Threat Intelligence Group"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-10-09"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/2025-zero-day-review/"
    publisher: "Google Threat Intelligence Group"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-03-05"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.hhs.gov/sites/default/files/threat-profile-june-2023.pdf"
    publisher: "HHS Health Sector Cybersecurity Coordination Center"
    publisherType: government
    reliability: R1
    publicationDate: "2023-06-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://ic3.gov/CSA/2023/230607.pdf"
    publisher: "FBI and CISA"
    publisherType: government
    reliability: R1
    publicationDate: "2023-06-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://learn.microsoft.com/unified-secops/microsoft-threat-actor-naming"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://ransom-isac.org/blog/clop-windchill-flexplm-exploitation/"
    publisher: "Ransom-ISAC"
    publisherType: research
    reliability: R2
    publicationDate: "2026-08-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://reliaquest.com/blog/clop-returns-with-custom-implant-in-mass-extortion-campaign/"
    publisher: "ReliaQuest"
    publisherType: research
    reliability: R2
    publicationDate: "2026-08-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://thehackernews.com/2020/10/fin11-hackers-spotted-using-new.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2020-10-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/global-accellion-data-breaches-linked-to-clop-ransomware-gang/amp/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2021-02-22"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://bleepingcomputer.com/news/security/clop-lockbit-ransomware-gangs-behind-papercut-server-attacks"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2023-04-26"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

FIN11 is the name Mandiant gives to a financially motivated group that has been active since at least 2016. It began with large phishing campaigns, moved to ransomware in 2019, and is now associated mainly with stealing data through flaws in file transfer and business software. Victims are then pressed to pay under the [Cl0p](/threat-actors/cl0p-group/) name.

FIN11, Cl0p, and [TA505](/threat-actors/ta505/) overlap but are not the same thing. FIN11 is a cluster of activity defined by one vendor. Cl0p is a ransomware family, an extortion brand, and a leak site. TA505 is an older name whose early operations Mandiant does not attribute to FIN11.

In March 2026 Google said it had seen zero-day exploitation by FIN11 or associated clusters in 2021, 2023, 2024, and 2025. Cl0p was also linked to attacks on PTC Windchill in 2026. No Google or Mandiant statement assigning that campaign to FIN11 was found as of December 24, 2026.

## Notable Campaigns

### 2026 -- PTC Windchill Extortion Under the Cl0p Name

Ransom-ISAC and ReliaQuest attribute the [2026 Windchill and FlexPLM data theft](/incidents/ptc-windchill-flexplm-clop-mass-exploitation-2026/) to Cl0p or its affiliates. The two describe the actor differently. Ransom-ISAC lists FIN11 as another name for Cl0p, while ReliaQuest does not mention FIN11. The campaign therefore shows that the Cl0p operation was active in 2026, but it does not show on its own that Mandiant's FIN11 cluster carried it out.

### 2025 -- Oracle E-Business Suite

An actor using the Cl0p brand attacked Oracle E-Business Suite as early as August 9, 2025, before a patch was available. Extortion emails to executives followed from September 29. In October Google did not formally attribute the campaign. It pointed to tooling that resembled malware from a suspected FIN11 operation, and to an email account used for extortion that FIN11 had used before. Google's March 2026 review of zero-day attacks counts 2025 among the years with exploitation by FIN11 or associated clusters.

### 2024 -- Cleo File Transfer Software

Google attributes mass exploitation of Cleo products in December 2024 to UNC5936, which it calls a suspected FIN11 cluster. That group used the GOLDVEIN downloader and the GOLDTOMB backdoor. A Java version of GOLDVEIN appeared in the Oracle attacks the next year.

### 2023 -- MOVEit Transfer

Mandiant dates the first exploitation of CVE-2023-34362 in [MOVEit Transfer](/incidents/moveit-transfer-clop-mass-exploitation-2023/) to May 27, 2023, four days before Progress announced the flaw. The attackers installed the LEMURLOOT web shell and stole data. Mandiant first tracked the activity as UNC4857. It merged that cluster into FIN11 on June 6, citing overlaps in targeting, infrastructure, certificates, and the leak site. Unlike the Cleo and Oracle findings, this is a formal attribution to FIN11 itself.

### 2020-2021 -- Accellion FTA

From mid-December 2020, attackers used several zero-days in the Accellion File Transfer Appliance to install the DEWMODE web shell and steal files. Extortion emails began in late January 2021. Accellion said that fewer than 100 of its 300 customers for the product were victims, and that fewer than 25 appeared to have lost significant data.

The link to FIN11 was made in stages. In February 2021 Mandiant tracked the intrusions as UNC2546 and the extortion as UNC2582. It called the overlaps with FIN11 compelling but said the evidence was insufficient for attribution. A U.S. health department profile from June 2023 says both clusters have since been merged into FIN11.

### 2016-2020 -- Phishing and Ransomware

FIN11 ran up to five large email campaigns a week when active, with long gaps in between. In 2017 and 2018 it mainly targeted financial, retail, and hospitality companies, and used malware against payment terminals. Its targeting widened in 2019, when it also began to use Cl0p ransomware. By 2020 it was combining encryption with threats to publish stolen data. Many of its 2020 lures were aimed at German organizations.

## Technical Capabilities

**Mass exploitation.** The recent pattern is to find or obtain an unknown flaw in software that stores data for many companies, attack exposed servers quickly, and send demands weeks later. Google describes this sequence as a hallmark of activity attributed to FIN11, but notes that the approach may appeal to other actors too.

**Tools made for one product.** DEWMODE was written for Accellion appliances and LEMURLOOT for MOVEit Transfer. Both give access to files through the product's own server.

**Phishing chain.** In 2020 emails with HTML attachments led to Office files whose macros installed the MINEDOOR dropper and the FRIENDSPEAK downloader. These delivered the MIXLABEL backdoor, also known as SDBbot. FlawedAmmyy belongs to an earlier period: the U.S. health department said in 2023 that FIN11 had not been seen using it since 2019.

**Bought services and tools.** Mandiant believes that the group relies on criminal suppliers for domain registration, hosting that ignores abuse complaints, code-signing certificates, and some malware. This makes tools a weak basis for attribution, since other customers may use the same ones.

**Extortion without encryption.** Early operations encrypted networks. In the Accellion cases Mandiant saw no ransomware, only threats to publish stolen data on the Cl0p leak site.

### Defensive priorities

These points are general advice based on the pattern above.

- Keep an inventory of internet-facing file transfer and business applications, and limit which networks can reach them.
- Apply emergency patches quickly, then check for earlier compromise. Several of these campaigns began before a patch existed.
- Look for unexpected files in web directories and for unusually large outbound transfers from these servers.
- Delete transferred files when they are no longer needed.
- Treat an extortion email to executives as a possible sign of an intrusion, even when no system has been encrypted.

## Attribution

**How the names relate.** Organizations group the activity in different ways.

| Source | How it uses the names |
|---|---|
| Mandiant, 2020 | FIN11 includes a subset of TA505 activity. The names should not be used interchangeably. TEMP.Warlock and UNC902 are its own earlier labels for the group. |
| Google, 2025 | Most Cl0p-branded data theft extortion was attributed to FIN11 or suspected FIN11 clusters, but at least one other actor has used the ransomware and leak site. |
| FBI and CISA, 2023 | Treat Cl0p and TA505 as the same group. The advisory does not mention FIN11. |
| Microsoft | Said in 2023 that Lace Tempest (formerly DEV-0950) overlaps with FIN11 and TA505. Its current list keeps Lace Tempest separate from Spandex Tempest, its name for TA505, and does not mention FIN11. |
| U.S. health department, 2023 | Lists Lace Tempest, TEMP.Warlock, TA505, and others as names that overlap with FIN11, while noting Mandiant's narrower definition. |
| Ransom-ISAC, 2026 | Lists FIN11 and Lace Tempest as other names for Cl0p. |

For this reason TA505, Cl0p, and Lace Tempest are treated here as related names and not as aliases.

**Location.** Mandiant assessed with moderate confidence in 2020 that the group operates from the Commonwealth of Independent States. It cited Russian-language file metadata, the avoidance of Cl0p attacks in those countries, and a drop in activity around the Russian New Year and Orthodox Christmas. No specific country has been established in the sources reviewed.

## MITRE ATT&CK Profile

### Initial Access

T1190 - Exploit Public-Facing Application: Zero-days in file transfer and business software are the main method since 2020.

T1566.001 - Phishing: Spearphishing Attachment: Earlier campaigns sent malicious attachments in bulk.

### Execution

T1059.005 - Command and Scripting Interpreter: Visual Basic: Office macros installed the first malware in the 2020 campaigns.

### Persistence

T1505.003 - Server Software Component: Web Shell: LEMURLOOT was placed on MOVEit Transfer servers.

### Impact

T1486 - Data Encrypted for Impact: Cl0p ransomware was used in earlier intrusions.

T1657 - Financial Theft: Victims face demands backed by threats to publish their data.

## Sources & References

- [Mandiant: FIN11: Widespread Email Campaigns as Precursor for Ransomware and Data Theft](https://cloud.google.com/blog/topics/threat-intelligence/fin11-email-campaigns-precursor-for-ransomware-data-theft) — Mandiant, 2020-10-14
- [Mandiant: DebUNCing Attribution: How Mandiant Tracks Uncategorized Threat Actors](https://cloud.google.com/blog/topics/threat-intelligence/how-mandiant-tracks-uncategorized-threat-actors) — Mandiant, 2020-12-17
- [Mandiant: Cyber Criminals Exploit Accellion FTA for Data Theft and Extortion](https://cloud.google.com/blog/topics/threat-intelligence/accellion-fta-exploited-for-data-theft-and-extortion/) — Mandiant, 2021-02-22
- [Mandiant: Zero-Day Vulnerability in MOVEit Transfer Exploited for Data Theft](https://cloud.google.com/blog/topics/threat-intelligence/zero-day-moveit-data-theft) — Mandiant, 2023-06-02
- [Google Threat Intelligence Group: Oracle E-Business Suite Zero-Day Exploited in Widespread Extortion Campaign](https://cloud.google.com/blog/topics/threat-intelligence/oracle-ebusiness-suite-zero-day-exploitation) — Google Threat Intelligence Group, 2025-10-09
- [Google Threat Intelligence Group: Look What You Made Us Patch: 2025 Zero-Days in Review](https://cloud.google.com/blog/topics/threat-intelligence/2025-zero-day-review/) — Google Threat Intelligence Group, 2026-03-05
- [HHS Health Sector Cybersecurity Coordination Center: Threat Actor Profile: FIN11](https://www.hhs.gov/sites/default/files/threat-profile-june-2023.pdf) — HHS Health Sector Cybersecurity Coordination Center, 2023-06-13
- [FBI and CISA: #StopRansomware: CL0P Ransomware Gang Exploits CVE-2023-34362 MOVEit Vulnerability](https://ic3.gov/CSA/2023/230607.pdf) — FBI and CISA, 2023-06-16
- [Microsoft: How Microsoft names threat actors](https://learn.microsoft.com/unified-secops/microsoft-threat-actor-naming) — Microsoft, 2026-11-12
- [Ransom-ISAC: Cl0p Exploitation of PTC Windchill & FlexPLM (CVE-2026-12569)](https://ransom-isac.org/blog/clop-windchill-flexplm-exploitation/) — Ransom-ISAC, 2026-08-19
- [ReliaQuest: Clop Returns with Custom Implant in Mass-Extortion Campaign](https://reliaquest.com/blog/clop-returns-with-custom-implant-in-mass-extortion-campaign/) — ReliaQuest, 2026-08-18
- [The Hacker News: FIN11 Hackers Spotted Using New Techniques In Ransomware Attacks](https://thehackernews.com/2020/10/fin11-hackers-spotted-using-new.html) — The Hacker News, 2020-10-14
- [BleepingComputer: Global Accellion data breaches linked to Clop ransomware gang](https://www.bleepingcomputer.com/news/security/global-accellion-data-breaches-linked-to-clop-ransomware-gang/amp/) — BleepingComputer, 2021-02-22
- [BleepingComputer: Microsoft: Clop and LockBit ransomware behind PaperCut server hacks](https://bleepingcomputer.com/news/security/clop-lockbit-ransomware-gangs-behind-papercut-server-attacks) — BleepingComputer, 2023-04-26
