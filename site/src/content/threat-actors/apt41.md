---
name: "APT41"
aliases:
  - "BARIUM"
  - "Winnti"
  - "Wicked Panda"
  - "Wicked Spider"
  - "Brass Typhoon"
  - "HOODOO"
  - "SPIRE CASTLE"
affiliation: "China (state-sponsored contractors)"
motivation: "Espionage / Financial"
status: active
country: "China"
firstSeen: "2012"
lastSeen: "2026"
targetSectors:
  - "Government"
  - "Technology"
  - "Telecommunications"
  - "Healthcare"
  - "Gaming"
  - "Media"
  - "Logistics"
  - "Education"
targetGeographies:
  - "Global"
  - "United States"
  - "Asia"
  - "Central Asia"
  - "Southern Africa"
tools:
  - "KEYPLUG"
  - "DEADEYE"
  - "DUSTPAN"
  - "TOUGHPROGRESS"
  - "Cobalt Strike"
  - "BlackX"
mitreMappings:
  - techniqueId: "T1195.002"
    techniqueName: "Compromise Software Supply Chain"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The Justice Department and Mandiant describe malicious code added to legitimate software so that it reached the software makers' customers."
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Mandiant describes attacks on U.S. state governments through flaws in USAHerds and Log4j."
  - techniqueId: "T1566.002"
    techniqueName: "Spearphishing Link"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Google describes spearphishing emails that linked to an archive on a hacked government website."
  - techniqueId: "T1553.002"
    techniqueName: "Code Signing"
    tactic: "Defense Impairment"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Mandiant says the group steals digital certificates and uses them to sign malware."
  - techniqueId: "T1542.003"
    techniqueName: "Bootkit"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Mandiant describes limited use of boot record bootkits, and Kaspersky ties the BlackX UEFI bootkit to the group with medium confidence."
  - techniqueId: "T1102"
    techniqueName: "Web Service"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Google describes malware that takes its commands from Google Calendar events."
  - techniqueId: "T1496.001"
    techniqueName: "Compute Hijacking"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The Justice Department says the defendants used victims' computers to mine cryptocurrency."
  - techniqueId: "T1486"
    techniqueName: "Data Encrypted for Impact"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The Justice Department describes a ransomware attack on a nonprofit organization."
attributionConfidence: A1
attributionRationale: "U.S. indictments made public in September 2020 charged five Chinese nationals, three of them linked to the company Chengdu 404, and two Malaysians. Mandiant describes the group's espionage as state-sponsored. The Justice Department did not name a sponsoring agency."
reviewStatus: "under_review"
generatedBy: "penfold-bot"
generatedDate: 2026-04-16
tags:
  - "nation-state"
  - "china"
  - "espionage"
  - "financial"
  - "apt41"
  - "supply-chain"
sources:
  - url: "https://www.justice.gov/opa/pr/seven-international-cyber-defendants-including-apt41-actors-charged-connection-computer"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2020-09-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://attack.mitre.org/groups/G0096/"
    publisher: "MITRE ATT&CK"
    publisherType: research
    reliability: R1
    publicationDate: "2026-07-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/updated-cyber-threat-actor-naming-system"
    publisher: "Google Threat Intelligence Group"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-07-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://learn.microsoft.com/en-us/unified-secops/microsoft-threat-actor-naming"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/apt41-dual-espionage-and-cyber-crime-operation"
    publisher: "Mandiant"
    publisherType: vendor
    reliability: R1
    publicationDate: "2019-08-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/apt41-us-state-governments/"
    publisher: "Mandiant"
    publisherType: vendor
    reliability: R1
    publicationDate: "2022-03-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://securelist.com/operation-shadowhammer/89992/"
    publisher: "Kaspersky"
    publisherType: vendor
    reliability: R1
    publicationDate: "2019-03-25"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://theedgemalaysia.com/node/718728"
    publisher: "The Edge Malaysia"
    publisherType: media
    reliability: R2
    publicationDate: "2024-07-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/apt41-innovative-tactics"
    publisher: "Google Threat Intelligence Group"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-05-28"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.kaspersky.com/about/press-releases/kaspersky-apt41-targets-southern-african-organization-in-espionage-attack"
    publisher: "Kaspersky"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-07-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://thehackernews.com/2025/09/chinese-ta415-uses-vs-code-remote.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R3
    publicationDate: "2025-09-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://securelist.com/uefi-bootkit-blackx/121539/"
    publisher: "Kaspersky"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-22"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://thehackernews.com/2026/10/blackx-uefi-bootkit-bypasses-secure.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R3
    publicationDate: "2026-10-23"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

APT41 is a Chinese hacking group that spies for the state and also steals for profit. It is also known as Wicked Panda and Brass Typhoon. Mandiant traces its activity back to 2012.

The group is known for supply chain attacks. It breaks into software companies and adds its own code to their products, so that customers install it. It has also hacked governments, telecom and healthcare companies, universities, and video game makers.

In 2020, the United States announced charges against five Chinese nationals and two Malaysians. The group has stayed active. In October 2026, Kaspersky tied it, with medium confidence, to attacks on diplomatic agencies in Central Asia earlier in the year.

## Notable Campaigns

### 2014-2020 — Spying and Crime Side by Side

Mandiant said in 2019 that the group had run espionage and financial crime at the same time since 2014. Its criminal work was aimed mostly at the video game industry. The U.S. charges cover more than 100 victims around the world, including software and telecom companies, universities, foreign governments, and democracy activists in Hong Kong. The Justice Department also describes a ransomware attack on a nonprofit and the use of victims' computers to mine cryptocurrency.

### 2018 — ASUS Live Update

Kaspersky found that attackers had altered ASUS's software update tool between June and November 2018 and signed it with ASUS certificates. More than 57,000 of Kaspersky's own users had installed it, but the attackers were after a list of about 600 specific computers. Kaspersky said that it could not attribute the attack with precision. It saw links to the group that Microsoft calls BARIUM, which is one of the names used for APT41.

### 2021-2022 — U.S. State Governments

Mandiant found that APT41 had broken into the networks of at least six U.S. state governments between May 2021 and February 2022. The group used a flaw in USAHerds, an animal health application, before a fix existed (CVE-2021-44207). It also began using the Log4j flaw (CVE-2021-44228) within hours of the public advisory.

### 2024 — Google Calendar

In October 2024, Google found a hacked government website that was being used to attack other government bodies. The final malware, TOUGHPROGRESS, received its orders through events in a Google Calendar.

### 2025 — Southern Africa and U.S. Trade Policy

In July 2025, Kaspersky described an attack on government IT services in a Southern African country. It attributed the attack to APT41 with high confidence.

In July and August 2025, Proofpoint saw a group it calls TA415 send phishing emails to U.S. government, think tank, and academic staff who work on trade with China. The sender posed as the chair of a congressional committee on China. Proofpoint says that TA415 overlaps with APT41.

### 2026 — BlackX Bootkit

Kaspersky found a new bootkit, BlackX, at diplomatic agencies in Tajikistan, Uzbekistan, and Turkmenistan. A bootkit loads before Windows starts, which makes it hard to see and remove. BlackX gets past Secure Boot with an older flaw, CVE-2022-21894. Kaspersky's attribution to APT41 is of medium confidence. ESET, whose earlier research covers similar tools, said that it could not confirm or rule out a connection without comparing samples.

## Technical Capabilities

**Malware.** Mandiant counted more than 46 malware families and tools in 2019. In the attacks on state governments, it saw KEYPLUG, a backdoor with versions for Windows and Linux; DEADEYE, a launcher; and DUSTPAN, which loaded Cobalt Strike.

**Stolen certificates.** The group steals digital certificates and signs its malware with them, so that it looks legitimate.

**Hiding in normal services.** Besides Google Calendar, the group has used a victim's own SharePoint server to pass commands, Kaspersky says.

### Defenses

Installing the Windows update for CVE-2022-21894 is not enough to stop BlackX. Kaspersky says that administrators must also turn on the revocation of older Windows boot files, which is a separate step.

## Attribution

The U.S. charges were made public on September 16, 2020, in three indictments:

- Zhang Haoran and Tan Dailin, both Chinese nationals, were charged in August 2019.
- Jiang Lizhi, Qian Chuan, and Fu Qiang, all Chinese nationals, were charged in August 2020 over their work at a company called Chengdu 404 Network Technology.
- Wong Ong Hua and Ling Yang Ching, both Malaysians, were charged in August 2020. They allegedly profited from hacks of video game companies through a business called Sea Gamer Mall.

The Justice Department said that one defendant had boasted of ties to China's Ministry of State Security. It did not say that the ministry ran the group. The charges are allegations, and all seven are presumed innocent unless proven guilty.

At the time, the five Chinese defendants were fugitives. The two Malaysians were arrested in Malaysia on September 14, 2020, and have fought extradition. In July 2024, Malaysia's Court of Appeal overturned a ruling in their favor on the extradition law. The extradition case itself was then on hold, and no later outcome was found for this profile.

### Names

Winnti is used in several ways. The Justice Department lists it as a name for the group, while Mandiant and MITRE ATT&CK say that APT41 only partly matches what others report as Winnti or BARIUM. Google has also called the group HOODOO and, since July 2026, SPIRE CASTLE.

## MITRE ATT&CK Profile

**Initial Access**: Altered software (T1195.002), flaws in internet-facing applications (T1190), and spearphishing links (T1566.002).

**Persistence**: Bootkits, used rarely (T1542.003).

**Defense Impairment**: Malware signed with stolen certificates (T1553.002).

**Command and Control**: Legitimate web services such as Google Calendar (T1102).

**Impact**: Cryptocurrency mining on victims' computers (T1496.001) and ransomware (T1486).

On December 24, 2026, a section that blamed the 2017 CCleaner attack on APT41 was removed because no source reviewed supports it. The ASUS section now reflects Kaspersky's more cautious view.

## Sources & References

- [U.S. Department of Justice: Seven International Cyber Defendants, Including "Apt41" Actors, Charged In Connection With Computer Intrusion Campaigns Against More Than 100 Victims Globally](https://www.justice.gov/opa/pr/seven-international-cyber-defendants-including-apt41-actors-charged-connection-computer) — U.S. Department of Justice, 2020-09-16
- [MITRE ATT&CK: APT41](https://attack.mitre.org/groups/G0096/) — MITRE ATT&CK, 2026-07-31
- [Google Threat Intelligence Group: Updated Cyber Threat Actor Naming System](https://cloud.google.com/blog/topics/threat-intelligence/updated-cyber-threat-actor-naming-system) — Google Threat Intelligence Group, 2026-07-24
- [Microsoft: How Microsoft names threat actors](https://learn.microsoft.com/en-us/unified-secops/microsoft-threat-actor-naming) — Microsoft, 2026-11-12
- [Mandiant: APT41: A Dual Espionage and Cyber Crime Operation](https://cloud.google.com/blog/topics/threat-intelligence/apt41-dual-espionage-and-cyber-crime-operation) — Mandiant, 2019-08-07
- [Mandiant: Does This Look Infected? A Summary of APT41 Targeting U.S. State Governments](https://cloud.google.com/blog/topics/threat-intelligence/apt41-us-state-governments/) — Mandiant, 2022-03-08
- [Kaspersky: Operation ShadowHammer](https://securelist.com/operation-shadowhammer/89992/) — Kaspersky, 2019-03-25
- [The Edge Malaysia: Provisions allowing home minister to order extradition are constitutional, appellate court rules](https://theedgemalaysia.com/node/718728) — The Edge Malaysia, 2024-07-12
- [Google Threat Intelligence Group: Mark Your Calendar: APT41 Innovative Tactics](https://cloud.google.com/blog/topics/threat-intelligence/apt41-innovative-tactics) — Google Threat Intelligence Group, 2025-05-28
- [Kaspersky: Kaspersky: APT41 targets Southern African organization in espionage attack](https://www.kaspersky.com/about/press-releases/kaspersky-apt41-targets-southern-african-organization-in-espionage-attack) — Kaspersky, 2025-07-21
- [The Hacker News: Chinese TA415 Uses VS Code Remote Tunnels to Spy on U.S. Economic Policy Experts](https://thehackernews.com/2025/09/chinese-ta415-uses-vs-code-remote.html) — The Hacker News, 2025-09-17
- [Kaspersky: How APT41 revived the BlackLotus bootkit to attack diplomatic organizations in Central Asia](https://securelist.com/uefi-bootkit-blackx/121539/) — Kaspersky, 2026-10-22
- [The Hacker News: BlackX UEFI Bootkit Bypasses Secure Boot on Patched Windows Systems Missing Revocations](https://thehackernews.com/2026/10/blackx-uefi-bootkit-bypasses-secure.html) — The Hacker News, 2026-10-23
