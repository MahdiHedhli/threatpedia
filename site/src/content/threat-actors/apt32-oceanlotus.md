---
name: "APT32"
aliases:
  - "OceanLotus"
  - "SeaLotus"
  - "APT-C-00"
  - "Canvas Cyclone"
  - "BISMUTH"
  - "Ocean Buffalo"
affiliation: "Vietnam (assessed state-aligned)"
motivation: "Espionage"
status: active
country: "Vietnam"
firstSeen: "2014"
lastSeen: "2026"
targetSectors:
  - "Government"
  - "Media"
  - "Civil Society"
  - "Manufacturing"
  - "Consumer Products"
  - "Hospitality"
  - "Technology"
  - "Financial"
  - "Construction"
targetGeographies:
  - "Vietnam"
  - "China"
  - "Philippines"
  - "Cambodia"
  - "Laos"
  - "Southeast Asia"
tools:
  - "SPECTRALVIPER"
  - "KerrDown"
  - "METALJACK"
  - "Denis"
  - "Goopy"
  - "PHOREAL"
  - "SOUNDBITE"
  - "WINDSHIELD"
  - "KOMPROGO"
  - "Cobalt Strike"
mitreMappings:
  - techniqueId: "T1195.002"
    techniqueName: "Compromise Software Supply Chain"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "ESET described malicious updates sent from the compromised update server of a Vietnamese stock-trading tool."
  - techniqueId: "T1566.001"
    techniqueName: "Spearphishing Attachment"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE ATT&CK records emails with programs disguised as documents or spreadsheets."
  - techniqueId: "T1189"
    techniqueName: "Drive-by Compromise"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Meta described websites that the group compromised or created to track visitors and deliver malware."
  - techniqueId: "T1585.001"
    techniqueName: "Social Media Accounts"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Meta described fake profiles posing as activists and businesses."
  - techniqueId: "T1059.005"
    techniqueName: "Visual Basic"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Unit 42 described document macros that installed the KerrDown downloader."
  - techniqueId: "T1053.005"
    techniqueName: "Scheduled Task"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Mandiant described scheduled tasks that relaunched backdoors every 30 or 50 minutes."
  - techniqueId: "T1055"
    techniqueName: "Process Injection"
    tactic: "Privilege Escalation"
    attack-version: "v19"
    confidence: confirmed
    evidence: "ESET described SPECTRALVIPER's loader injecting the backdoor into another process."
  - techniqueId: "T1071.001"
    techniqueName: "Web Protocols"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "ESET described SPECTRALVIPER contacting its servers over HTTPS."
  - techniqueId: "T1071.004"
    techniqueName: "DNS"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Reports on the 2017 corporate intrusion described the Denis backdoor hiding its traffic in DNS requests."
attributionConfidence: A2
attributionRationale: "Mandiant assesses that APT32 is aligned with Vietnamese government interests, and ESET describes the group as allegedly aligned with them. Meta linked APT32 activity in 2020 to an IT company in Vietnam. These are assessments by companies; the sources used here include no government attribution."
reviewStatus: "draft_ai"
generatedBy: "dangermouse-bot"
generatedDate: 2026-05-13
tags:
  - "nation-state"
  - "vietnam"
  - "espionage"
  - "apt32"
  - "oceanlotus"
  - "southeast-asia"
  - "supply-chain"
sources:
  - url: "https://attack.mitre.org/groups/G0050/"
    publisher: "MITRE ATT&CK"
    publisherType: research
    reliability: R1
    publicationDate: "2026-07-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://learn.microsoft.com/en-us/defender-xdr/microsoft-threat-actor-naming"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.eset.com/blog/en/research/oceanlotus-external-espionage-domestic-targeting/"
    publisher: "ESET"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-06-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://securelist.com/oceanlotus-suspected-pypi-zichatbot-campaign/119603/"
    publisher: "Kaspersky"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-05-06"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.secrss.com/articles/85828"
    publisher: "Secrss"
    publisherType: media
    reliability: R2
    publicationDate: "2025-12-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.huntress.com/blog/advanced-persistent-threat-targeting-vietnamese-human-rights-defenders"
    publisher: "Huntress"
    publisherType: vendor
    reliability: R1
    publicationDate: "2024-08-28"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://about.fb.com/news/2020/12/taking-action-against-hackers-in-bangladesh-and-vietnam/"
    publisher: "Meta"
    publisherType: vendor
    reliability: R1
    publicationDate: "2020-12-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/apt32-targeting-chinese-government-in-covid-19-related-espionage"
    publisher: "Mandiant"
    publisherType: vendor
    reliability: R1
    publicationDate: "2020-04-22"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://unit42.paloaltonetworks.com/tracking-oceanlotus-new-downloader-kerrdown/"
    publisher: "Palo Alto Networks Unit 42"
    publisherType: vendor
    reliability: R1
    publicationDate: "2019-02-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.eset.com/blog/en/research/oceanlotus-ships-new-backdoor/"
    publisher: "ESET"
    publisherType: vendor
    reliability: R1
    publicationDate: "2018-03-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/how-apt32-hacked-global-asian-firm-persistence"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2017-05-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/cyber-espionage-apt32/"
    publisher: "Mandiant"
    publisherType: vendor
    reliability: R1
    publicationDate: "2017-05-14"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

APT32, better known as OceanLotus, is an espionage group that security companies link to Vietnam. MITRE ATT&CK dates its activity to at least 2014. It has targeted foreign companies doing business in Vietnam, governments in the region, journalists, and Vietnamese dissidents at home and abroad.

The group remains active, and its focus has moved closer to home. In June 2026 ESET reported that OceanLotus had tampered with updates for software used by Vietnamese stock investors, in an operation that ran from about October 2025 to March 2026. ESET says the group has been more selective about targets abroad since it was exposed in 2020. The Chinese security company QiAnXin still reported attacks on government networks in China through 2025.

## Notable Campaigns

### 2014-2017 — Foreign Companies in Vietnam

Mandiant described attacks on manufacturing, consumer products, and hospitality companies with interests in Vietnam, along with foreign governments, journalists, and dissidents.

### 2017 — Operation Cobalt Kitty

Cybereason investigated a break-in at a large global company operating in Asia and attributed it to OceanLotus. SecurityWeek reported that the intruders had been inside for more than a year. They used the Denis backdoor, Cobalt Strike, and a hidden macro in Outlook. Cobalt Kitty is the name of this operation, not another name for the group.

### January-April 2020 — Chinese Government and COVID-19

Mandiant reported that the group sent phishing emails to China's Ministry of Emergency Management and the government of Wuhan. It believed the aim was to collect information on COVID-19.

### December 2020 — Meta Names a Company

Meta removed accounts used by the group and linked its activity to CyberOne Group, an IT company in Vietnam. Targets included Vietnamese human rights activists, the governments of Laos and Cambodia, nongovernmental organizations, news agencies, and businesses.

### 2022-2025 — Chinese Government Networks

QiAnXin reported in December 2025 that OceanLotus had been targeting Chinese government networks and domestically built computer platforms since 2022. It described phishing files aimed at Linux systems and a malicious update script pushed out through an internal security server.

### Reported August 2024 — Human Rights Defender

Huntress described an intrusion at a nonprofit that supports Vietnamese human rights. It is suspected to have lasted at least four years. Huntress noted overlaps with APT32's methods but did not claim a confirmed match.

### October 2025-March 2026 — FireAnt Updates

ESET found that attackers had compromised the update server for FireAnt MetaKit, a data component used by Vietnamese stock investors. Malicious updates delivered a backdoor called SPECTRALVIPER, but only to a small subset of users. ESET saw no malicious updates after March 9, 2026. It also described a separate intrusion, starting in 2024, at a Vietnamese infrastructure and transport construction company.

### Suspected — Python Packages, July 2025

In May 2026 Kaspersky described three packages on PyPI, the public Python library, that delivered malware called ZiChatBot to Windows and Linux computers. It suspects OceanLotus because the installer resembles an earlier one used by the group. ESET said it could not verify the link.

## Technical Capabilities

**SPECTRALVIPER** is the group's latest known backdoor. It contacts its servers over HTTPS, can load other code into running programs, and can pass commands between infected computers. A legitimate signed program is used to load it.

**KerrDown** is a downloader that has been in use since at least early 2018. Unit 42 saw it arrive in documents with macros and in archives with Vietnamese file names. It ran Cobalt Strike in memory.

**Earlier tools.** Mandiant named WINDSHIELD, KOMPROGO, SOUNDBITE, and PHOREAL as the group's signature malware in 2017. METALJACK appeared in the 2020 emails to Chinese targets. MITRE ATT&CK also lists a macOS backdoor.

**Social engineering.** Meta described fake profiles of activists and businesses, some with romantic lures, and Android apps on Google Play that asked for broad permissions. The group also compromised or built websites that delivered different malware to Windows and Mac visitors.

**Defense.** The reported methods suggest some general steps: verify software updates and watch what update programs launch, block macros in files from the internet, review scheduled tasks that imitate Adobe, Microsoft, or Windows Defender updates, and check new Python packages before installing them. Activists and journalists should be wary of new contacts who send apps or files.

## Attribution

Mandiant assessed in 2017 that APT32 is aligned with Vietnamese government interests. ESET is more cautious and calls the group allegedly aligned with those interests. Unit 42 found that KerrDown samples were built on weekdays from about 9 a.m. to 6 p.m. in the UTC+7 time zone, which includes Vietnam. Meta's 2020 statement ties the activity to CyberOne Group, also known as CyberOne Security and Hành Tinh Company Limited. Meta's announcement does not say that the company acted for the government.

Microsoft equates its name Canvas Cyclone with BISMUTH, Ocean Buffalo, OceanLotus, and APT32. MITRE ATT&CK adds SeaLotus and APT-C-00.

**Correction, December 24, 2026.** Earlier versions of this page listed Cobalt Kitty as a name for the group, said PHOREAL was used in that operation, and said that it lasted six months. Tool descriptions that could not be confirmed were removed, as was a U.S. State Department human rights report cited as support for attribution, which could not be opened.

## MITRE ATT&CK Profile

**Resource Development**: Fake social media profiles (T1585.001).

**Initial Access**: Tampered software updates (T1195.002), phishing attachments (T1566.001), and compromised websites (T1189).

**Execution**: Document macros (T1059.005).

**Persistence**: Scheduled tasks (T1053.005).

**Privilege Escalation**: Code injected into other processes (T1055).

**Command and Control**: HTTPS (T1071.001) and DNS (T1071.004).

## Sources & References

- [MITRE ATT&CK: APT32](https://attack.mitre.org/groups/G0050/) — MITRE ATT&CK, 2026-07-31
- [Microsoft: How Microsoft names threat actors](https://learn.microsoft.com/en-us/defender-xdr/microsoft-threat-actor-naming) — Microsoft, 2026-11-12
- [ESET: OceanLotus: From external espionage to domestic targeting](https://www.eset.com/blog/en/research/oceanlotus-external-espionage-domestic-targeting/) — ESET, 2026-06-11
- [Kaspersky: OceanLotus suspected of using PyPI to deliver ZiChatBot malware](https://securelist.com/oceanlotus-suspected-pypi-zichatbot-campaign/119603/) — Kaspersky, 2026-05-06
- [Secrss: Operation Tornado (QiAnXin report, in Chinese)](https://www.secrss.com/articles/85828) — Secrss, 2025-12-08
- [Huntress: Advanced Persistent Threat Targeting Vietnamese Human Rights Defenders](https://www.huntress.com/blog/advanced-persistent-threat-targeting-vietnamese-human-rights-defenders) — Huntress, 2024-08-28
- [Meta: Taking Action Against Hackers in Bangladesh and Vietnam](https://about.fb.com/news/2020/12/taking-action-against-hackers-in-bangladesh-and-vietnam/) — Meta, 2020-12-10
- [Mandiant: Vietnamese Threat Actors APT32 Targeting Wuhan Government and Chinese Ministry of Emergency Management in Latest Example of COVID-19 Related Espionage](https://cloud.google.com/blog/topics/threat-intelligence/apt32-targeting-chinese-government-in-covid-19-related-espionage) — Mandiant, 2020-04-22
- [Palo Alto Networks Unit 42: Tracking OceanLotus' new Downloader, KerrDown](https://unit42.paloaltonetworks.com/tracking-oceanlotus-new-downloader-kerrdown/) — Palo Alto Networks Unit 42, 2019-02-01
- [ESET: OceanLotus ships new backdoor using old tricks](https://www.eset.com/blog/en/research/oceanlotus-ships-new-backdoor/) — ESET, 2018-03-13
- [SecurityWeek: How APT32 Hacked a Global Asian Firm With Persistence](https://www.securityweek.com/how-apt32-hacked-global-asian-firm-persistence) — SecurityWeek, 2017-05-24
- [Mandiant: Cyber Espionage is Alive and Well: APT32 and the Threat to Global Corporations](https://cloud.google.com/blog/topics/threat-intelligence/cyber-espionage-apt32/) — Mandiant, 2017-05-14
