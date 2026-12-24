---
name: "RansomHouse"
aliases:
  - "Jolly Scorpius"
affiliation: "Cybercriminal"
motivation: "Financial"
status: active
country: "Unknown"
firstSeen: "2021"
lastSeen: "2026-11"
targetSectors:
  - "Healthcare"
  - "Financial Services"
  - "Transportation"
  - "Government"
  - "Manufacturing"
  - "Technology"
targetGeographies:
  - "Global"
  - "North America"
  - "Europe"
  - "Asia"
tools:
  - "Mario ransomware"
  - "MrAgent"
mitreMappings:
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: probable
    evidence: "The attackers in the Askul case, which RansomHouse claimed, used compromised credentials to enter the network."
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: probable
    evidence: "Unit 42 lists the exploitation of vulnerable systems among the ways in."
  - techniqueId: "T1686"
    techniqueName: "Disable or Modify System Firewall"
    tactic: "Defense Impairment"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Unit 42 and Trellix both found that MrAgent turns off the firewall on VMware ESXi servers."
  - techniqueId: "T1486"
    techniqueName: "Data Encrypted for Impact"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MrAgent deploys the Mario ransomware, which encrypts virtual machine and backup files."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The group publishes data from victims that do not pay."
attributionConfidence: A2
attributionRationale: "Unit 42 and Trellix describe RansomHouse as a ransomware-as-a-service operation, and the FBI names it among the partners of Iran-based actors. No operator has been named in the sources reviewed."
reviewStatus: "under_review"
generatedBy: "incident-crosslink-gapfill"
generatedDate: 2026-04-18
tags:
  - "ransomhouse"
  - "jolly-scorpius"
  - "ransomware"
  - "raas"
  - "double-extortion"
  - "mario-ransomware"
  - "mragent"
  - "vmware-esxi"
sources:
  - url: "https://unit42.paloaltonetworks.com/ransomhouse-encryption-upgrade/"
    publisher: "Unit 42"
    publisherType: "vendor"
    reliability: "R1"
    publicationDate: "2025-12-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.trellix.com/blogs/research/ransomhouse-am-see/"
    publisher: "Trellix"
    publisherType: "vendor"
    reliability: "R1"
    publicationDate: "2024-02-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.ic3.gov/CSA/2024/240828.pdf"
    publisher: "FBI, CISA, and DC3"
    publisherType: "government"
    reliability: "R1"
    publicationDate: "2024-08-28"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.nichirei.co.jp/sites/default/files/inline-images/english/ir/pdf_file/news/20260918_e.pdf"
    publisher: "Nichirei Corporation"
    publisherType: "vendor"
    reliability: "R1"
    publicationDate: "2026-09-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.nippon.com/en/news/yjj2026072200270/"
    publisher: "Jiji Press"
    publisherType: "media"
    reliability: "R2"
    publicationDate: "2026-07-22"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/700000-records-compromised-in-askul-ransomware-attack/"
    publisher: "SecurityWeek"
    publisherType: "media"
    reliability: "R2"
    publicationDate: "2025-12-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/ransomhouse-upgrades-encryption-with-multi-layered-data-processing/"
    publisher: "BleepingComputer"
    publisherType: "media"
    reliability: "R2"
    publicationDate: "2025-12-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://comparitech.com/news/ransomware-roundup-november-2026"
    publisher: "Comparitech"
    publisherType: "media"
    reliability: "R2"
    publicationDate: "2026-12-02"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

RansomHouse is an extortion and ransomware group that has listed victims on its leak site since December 2021. It began by stealing data and threatening to publish it. It later added encryption. Unit 42 calls the people who run it Jolly Scorpius.

The group works as a service. The operators build the tools, run the leak site, and handle negotiations, while separate affiliates break in and deploy the ransomware. Unit 42 counted at least 123 victims on the leak site as of December 2025. That is a count of the group's own claims.

RansomHouse remained active in 2026. It claimed attacks on the ticketing company Vivaticket in March and on the Japanese food company Nichirei in July. Comparitech listed a further claimed attack in November.

## Notable Campaigns

### 2026 -- Nichirei

Nichirei, a frozen food and cold storage company in Japan, had a system failure on July 13, 2026, and later said that a cyberattack had hit some of its servers. RansomHouse claimed the attack and displayed what it said was stolen data. Nichirei said it was aware of the claim but gave no details.

On September 18 the company listed the personal records affected so far: 3,308 of delivery customers, 6,849 of people at business partners, and 43,709 of employees, their families, and job applicants. It was still investigating the cause.

### 2026 -- Vivaticket

Ransomware hit the ticketing provider [Vivaticket](/incidents/vivaticket-ransomhouse-2026/) on March 2, 2026, and stopped online sales at many French cultural sites. RansomHouse claimed the attack. No official source has confirmed who was behind it.

### 2025 -- Askul

The Japanese retailer Askul was attacked in October 2025. It said the attackers entered with compromised credentials, disabled security systems, and deleted backups before encrypting files. Askul counted about 590,000 business customer records and 132,000 consumer records as compromised. RansomHouse claimed the attack, said it took more than 1 TB of data, and published some of it on November 10 and December 2.

## Technical Capabilities

**Getting in.** Unit 42 lists spear phishing, other social engineering, and flaws in exposed systems. Methods vary because affiliates carry out the attacks.

**MrAgent.** This tool lets the attackers control many VMware ESXi servers at once and start encryption on them. It turns off the firewall, changes the root password, and stops remote management through vCenter. Trellix found that it can also drop other users' SSH sessions, probably to lock administrators out. A Windows version exists with fewer functions.

**Mario.** The group's ransomware shares code with Babuk, whose source code was leaked. It targets virtual machine files and backup files. In December 2025 Unit 42 described a version that encrypts in two stages, with a 32-byte primary key and an 8-byte secondary key. It also handles large files in pieces, which makes the program harder to analyze.

### Defensive priorities

These are general steps based on the methods above.

- Keep ESXi and vCenter management interfaces off the internet and off ordinary office networks.
- Require multifactor authentication for remote access and administrators, including outside contractors.
- Keep backups where a domain or hypervisor administrator cannot delete them.
- Alert when an ESXi firewall is turned off or a root password changes unexpectedly.

## Attribution

No operator of RansomHouse has been named or charged in the sources reviewed, and its home country is not established. The group calls itself a community of professional mediators. Trellix and Unit 42 describe an ordinary ransomware business.

In August 2024 the FBI, CISA, and the Defense Department's Cyber Crime Center reported that a group of Iran-based actors, known as Pioneer Kitten and Fox Kitten, had worked with affiliates of RansomHouse, NoEscape, and ALPHV. They supplied access to networks for a share of the ransom. The FBI believes these actors hide their Iranian location from the affiliates. The advisory does not say that Iran runs RansomHouse.

On December 24, 2026, this page removed a claim that the group moves through networks over SSH, because no source checked supports it.

## MITRE ATT&CK Profile

### Initial Access

T1078 - Valid Accounts: Compromised credentials were used in the Askul attack.

T1190 - Exploit Public-Facing Application: Affiliates may exploit vulnerable systems.

### Defense Impairment

T1686 - Disable or Modify System Firewall: MrAgent switches off the ESXi firewall.

### Impact

T1486 - Data Encrypted for Impact: Mario encrypts virtual machines and backups.

T1657 - Financial Theft: Stolen data is published when victims do not pay.

## Sources & References

- [Unit 42: From Linear to Complex: An Upgrade in RansomHouse Encryption](https://unit42.paloaltonetworks.com/ransomhouse-encryption-upgrade/) — Unit 42, 2025-12-17
- [Trellix: RansomHouse am See](https://www.trellix.com/blogs/research/ransomhouse-am-see/) — Trellix, 2024-02-14
- [FBI, CISA, and DC3: Iran-based Cyber Actors Enabling Ransomware Attacks on US Organizations](https://www.ic3.gov/CSA/2024/240828.pdf) — FBI, CISA, and DC3, 2024-08-28
- [Nichirei Corporation: Regarding System Failures within the Nichirei Group](https://www.nichirei.co.jp/sites/default/files/inline-images/english/ir/pdf_file/news/20260918_e.pdf) — Nichirei Corporation, 2026-09-18
- [Jiji Press: Hacker Group Claims to Be Behind Nichirei Cyberattack](https://www.nippon.com/en/news/yjj2026072200270/) — Jiji Press, 2026-07-22
- [SecurityWeek: 700,000 Records Compromised in Askul Ransomware Attack](https://www.securityweek.com/700000-records-compromised-in-askul-ransomware-attack/) — SecurityWeek, 2025-12-16
- [BleepingComputer: RansomHouse upgrades encryption with multi-layered data processing](https://www.bleepingcomputer.com/news/security/ransomhouse-upgrades-encryption-with-multi-layered-data-processing/) — BleepingComputer, 2025-12-20
- [Comparitech: Ransomware roundup: November 2026](https://comparitech.com/news/ransomware-roundup-november-2026) — Comparitech, 2026-12-02
