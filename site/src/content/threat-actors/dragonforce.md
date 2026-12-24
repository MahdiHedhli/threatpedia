---
name: "DragonForce"
aliases:
  - "DragonForce Ransomware Cartel"
affiliation: "Cybercriminal (ransomware-as-a-service)"
motivation: "Financial / Extortion"
status: active
country: "Unknown"
firstSeen: "2023"
lastSeen: "2026"
targetSectors:
  - "Manufacturing"
  - "Real Estate"
  - "Transportation"
  - "Retail"
  - "Technology"
targetGeographies:
  - "Global"
  - "United States"
  - "United Kingdom"
  - "Australia"
tools:
  - "DragonForce ransomware (LockBit 3.0 variant)"
  - "DragonForce ransomware (ContiV3 variant)"
  - "SystemBC"
  - "Cobalt Strike"
  - "Mimikatz"
  - "ADFind"
  - "SoftPerfect Network Scanner"
mitreMappings:
  - techniqueId: "T1486"
    techniqueName: "Data Encrypted for Impact"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Group-IB analyzed two DragonForce variants, one based on LockBit 3.0 and one on ContiV3; Darktrace and Sophos observed encryption in customer networks."
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "In the case Group-IB investigated, attackers logged in to an internet-facing remote desktop server with valid domain accounts."
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: probable
    evidence: "Sophos has medium confidence that attackers exploited three SimpleHelp flaws to reach a managed service provider."
  - techniqueId: "T1072"
    techniqueName: "Software Deployment Tools"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Sophos says attackers used the provider's SimpleHelp remote management tool to push DragonForce to customer systems."
  - techniqueId: "T1110"
    techniqueName: "Brute Force"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Darktrace observed password guessing against administrator accounts in an August 2025 intrusion."
  - techniqueId: "T1048"
    techniqueName: "Exfiltration Over Alternative Protocol"
    tactic: "Exfiltration"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Darktrace observed stolen data leaving over SSH before encryption began."
attributionConfidence: A3
attributionRationale: "Group-IB, Sophos and Darktrace describe DragonForce as a ransomware-as-a-service brand used by affiliates. The operators have not been publicly identified, and no source reviewed establishes where they are based. DragonForce Malaysia, a hacktivist group, denies any connection."
reviewStatus: "under_review"
generatedBy: "penfold-bot"
generatedDate: 2026-04-16
tags:
  - "ransomware"
  - "raas"
  - "dragonforce"
  - "double-extortion"
sources:
  - url: "https://www.group-ib.com/blog/dragonforce-ransomware/"
    publisher: "Group-IB"
    publisherType: "vendor"
    reliability: "R1"
    publicationDate: "2024-09-25"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.sophos.com/en-us/blog/dragonforce-actors-target-simplehelp-vulnerabilities-to-attack-msp-customers"
    publisher: "Sophos"
    publisherType: "vendor"
    reliability: "R1"
    publicationDate: "2025-05-27"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://blog.barracuda.com/2025/06/09/dragonforce-ransomware-cartel-vs--everybody"
    publisher: "Barracuda"
    publisherType: "vendor"
    reliability: "R2"
    publicationDate: "2025-06-09"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.darktrace.com/blog/tracking-a-dragon-investigating-a-dragonforce-affiliated-ransomware-attack-with-darktrace"
    publisher: "Darktrace"
    publisherType: "vendor"
    reliability: "R1"
    publicationDate: "2025-11-05"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.helpnetsecurity.com/2025/07/10/ms-ransomware-attackers-arrested/"
    publisher: "Help Net Security"
    publisherType: "media"
    reliability: "R2"
    publicationDate: "2025-07-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.dragos.com/blog/dragos-industrial-ransomware-analysis-q3-2026"
    publisher: "Dragos"
    publisherType: "vendor"
    reliability: "R1"
    publicationDate: "2026-11-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.helpnetsecurity.com/2026/11/24/check-point-ransomware-attacks-q3-2026-report/"
    publisher: "Help Net Security"
    publisherType: "media"
    reliability: "R2"
    publicationDate: "2026-11-24"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

DragonForce is a ransomware-as-a-service brand that appeared in 2023 and opened its affiliate program to the public in June 2024. Affiliates steal data, encrypt systems and threaten to publish what they took. The program keeps 20 percent of each ransom and the affiliate 80 percent, according to Group-IB.

The brand is best known for the April 2025 attack on Marks & Spencer. It was still active in late 2026, though less so than earlier in the year: Dragos counted 38 claims against industrial organizations in the third quarter, down from 76 in the second. Such counts come from the group's own leak site, so they are claims and not confirmed attacks.

*Corrected 2026-12-24: This page previously listed "DragonForce Malaysia" as an alias. That is a separate hacktivist group first seen in 2021, which denies any connection with the ransomware operation. Claims of a healthcare and government focus in 2024 were also removed because no source supported them.*

## Notable Campaigns

### August 2023 to August 2024: First year

DragonForce listed 82 victims on its leak site in this period, by Group-IB's count. A little over half were in the United States, followed by the United Kingdom and Australia. Manufacturing, real estate and transportation were the most common sectors.

### March to April 2025: The "cartel"

On March 19, 2025, DragonForce announced it was operating as a cartel, letting affiliates run their own brands on its platform. RansomHub, a rival service, went offline on April 1. A week later DragonForce claimed RansomHub was joining it. That is DragonForce's account.

### April 2025: UK retailers

Marks & Spencer's chairman confirmed that DragonForce ransomware was involved in the attack on the company, and said the attackers got in by deceiving a third party. Co-op, attacked in the same period, took systems offline early and avoided encryption, but member data was stolen. Harrods appears to have fended off an attack. The UK National Crime Agency arrested four people over the three incidents on July 10, 2025. It has not said that they belong to DragonForce. More detail is on the [Marks & Spencer page](/incidents/marks-spencer-scattered-spider-2025/).

### May 2025: A managed service provider

Sophos responded to an attack in which someone used a managed service provider's SimpleHelp remote management tool to push DragonForce ransomware to its customers. Data was stolen from several of them. Sophos has medium confidence that the attackers got in through three SimpleHelp flaws disclosed in January 2025: CVE-2024-57726, CVE-2024-57727 and CVE-2024-57728.

### 2026: Current activity

Check Point Research, as reported by Help Net Security, placed DragonForce among the ten most active ransomware brands throughout 2026, with a falling victim count in the third quarter. Dragos found its third-quarter industrial claims mostly in North America (14) and Asia (11).

## Technical Capabilities

Group-IB identified two versions of the ransomware: one based on LockBit 3.0, and one it describes as a fork of ContiV3. The second can load vulnerable drivers, RentDrv.sys and TrueSight.sys, to shut down security software.

In the intrusion Group-IB investigated, attackers first logged in to an internet-facing remote desktop server with valid domain accounts. They used SystemBC for persistence, Cobalt Strike for control and movement, Mimikatz for credentials, and ADFind and SoftPerfect Network Scanner to map the network.

Darktrace described an intrusion at a manufacturer that began in August 2025 with network scanning and password guessing against administrator accounts. After about eight quiet days, data left over SSH to a server hosted by the Russian provider Proton66. Encryption followed, with files given the .df_win extension and a readme.txt note naming DragonForce. Darktrace said the affiliation claimed in the note was not confirmed.

Entry methods vary because each affiliate brings its own.

## Attribution

The operators have not been publicly identified. Barracuda reports that the program's rules forbid attacks on Russia and other former Soviet countries. That does not by itself show where the operators are.

Security companies and reporters have linked the UK retail attacks to [Scattered Spider](/threat-actors/scattered-spider/), a loose set of intruders said to have used DragonForce's ransomware. The two are not the same group.

## MITRE ATT&CK Profile

- **T1078, Valid Accounts:** Valid domain accounts used on an exposed remote desktop server.
- **T1190, Exploit Public-Facing Application:** Probable use of three SimpleHelp flaws in 2025.
- **T1072, Software Deployment Tools:** A provider's remote management tool used to push ransomware to customers.
- **T1110, Brute Force:** Password guessing against administrator accounts.
- **T1048, Exfiltration Over Alternative Protocol:** Data sent out over SSH before encryption.
- **T1486, Data Encrypted for Impact:** File encryption with LockBit-based or Conti-based variants.

## Sources & References

- [Group-IB: Inside the Dragon: DragonForce Ransomware Group](https://www.group-ib.com/blog/dragonforce-ransomware/) — Group-IB, 2024-09-25
- [Sophos: DragonForce actors target SimpleHelp vulnerabilities to attack MSP, customers](https://www.sophos.com/en-us/blog/dragonforce-actors-target-simplehelp-vulnerabilities-to-attack-msp-customers) — Sophos, 2025-05-27
- [Barracuda: DragonForce Ransomware Cartel vs. Everybody](https://blog.barracuda.com/2025/06/09/dragonforce-ransomware-cartel-vs--everybody) — Barracuda, 2025-06-09
- [Darktrace: Tracking a Dragon: Investigating a DragonForce-affiliated ransomware attack with Darktrace](https://www.darktrace.com/blog/tracking-a-dragon-investigating-a-dragonforce-affiliated-ransomware-attack-with-darktrace) — Darktrace, 2025-11-05
- [Help Net Security: Four arrested in connection with M&S, Co-op ransomware attacks](https://www.helpnetsecurity.com/2025/07/10/ms-ransomware-attackers-arrested/) — Help Net Security, 2025-07-10
- [Dragos: Industrial Ransomware Analysis for Q3 2026](https://www.dragos.com/blog/dragos-industrial-ransomware-analysis-q3-2026) — Dragos, 2026-11-16
- [Help Net Security: Ransomware gangs keep multiplying, even as fewer victims pay](https://www.helpnetsecurity.com/2026/11/24/check-point-ransomware-attacks-q3-2026-report/) — Help Net Security, 2026-11-24
