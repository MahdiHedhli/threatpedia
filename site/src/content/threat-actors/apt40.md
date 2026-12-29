---
name: "APT40"
aliases:
  - "Leviathan"
  - "BRONZE MOHAWK"
  - "TEMP.Periscope"
  - "TEMP.Jumper"
  - "Gingham Typhoon"
  - "Kryptonite Panda"
  - "Gadolinium"
  - "Mudcarp"
  - "ISLAND CASTLE"
affiliation: "China (Ministry of State Security, Hainan)"
motivation: "Espionage"
status: active
country: "China"
firstSeen: "2009"
lastSeen: "2025"
targetSectors:
  - "Maritime"
  - "Defense"
  - "Government"
  - "Engineering"
  - "Transportation"
  - "Healthcare"
  - "Research"
targetGeographies:
  - "South China Sea region"
  - "United States"
  - "Australia"
  - "New Zealand"
  - "Southeast Asia"
  - "Europe"
  - "Pacific Islands"
tools:
  - "BADFLICK"
  - "PHOTO"
  - "MURKYTOP"
  - "HOMEFRY"
  - "China Chopper"
  - "ScanBox"
  - "Derusbi"
mitreMappings:
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The July 2024 joint advisory says the group quickly adapts public exploit code for flaws in internet-facing software."
  - techniqueId: "T1566.001"
    techniqueName: "Spearphishing Attachment"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE ATT&CK records spearphishing with malicious Office attachments, and the U.S. indictment release describes spearphishing emails."
  - techniqueId: "T1505.003"
    techniqueName: "Web Shell"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The July 2024 joint advisory says the group regularly uses web shells, especially early in an intrusion."
  - techniqueId: "T1584.008"
    techniqueName: "Network Devices"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The July 2024 joint advisory describes compromised small-office and home-office devices used as operational infrastructure."
  - techniqueId: "T1111"
    techniqueName: "Multi-Factor Authentication Interception"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The second case study in the July 2024 joint advisory describes captured multifactor authentication values."
  - techniqueId: "T1558.003"
    techniqueName: "Kerberoasting"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The first case study in the July 2024 joint advisory describes Kerberoasting."
  - techniqueId: "T1567.002"
    techniqueName: "Exfiltration to Cloud Storage"
    tactic: "Exfiltration"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The U.S. indictment release describes stolen data sent out through Dropbox."
attributionConfidence: A1
attributionRationale: "A U.S. indictment announced in July 2021 charged three alleged officers of the Hainan State Security Department and one alleged hacker. In July 2024, agencies of eight countries said the group works for China's Ministry of State Security."
reviewStatus: "under_review"
generatedBy: "penfold-bot"
generatedDate: 2026-04-16
tags:
  - "nation-state"
  - "china"
  - "mss"
  - "espionage"
  - "apt40"
  - "maritime"
sources:
  - url: "https://www.justice.gov/opa/pr/four-chinese-nationals-working-ministry-state-security-charged-global-computer-intrusion"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2021-07-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.ic3.gov/CSA/2024/240708.pdf"
    publisher: "FBI"
    publisherType: government
    reliability: R1
    publicationDate: "2024-07-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.gov.uk/government/news/uk-and-allies-hold-chinese-state-responsible-for-a-pervasive-pattern-of-hacking"
    publisher: "UK Government"
    publisherType: government
    reliability: R1
    publicationDate: "2021-07-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://attack.mitre.org/groups/G0065/"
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
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/apt40-examining-a-china-nexus-espionage-actor?e=48754805"
    publisher: "Mandiant"
    publisherType: vendor
    reliability: R1
    publicationDate: "2019-03-04"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.proofpoint.com/us/blog/threat-insight/chasing-currents-espionage-south-china-sea"
    publisher: "Proofpoint"
    publisherType: vendor
    reliability: R1
    publicationDate: "2022-08-30"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.theregister.com/2024/03/26/new_zealand_china_attack/"
    publisher: "The Register"
    publisherType: media
    reliability: R2
    publicationDate: "2024-03-26"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bankinfosecurity.com/samoa-issues-alert-on-apt40-hackers-targeting-pacific-region-a-27503"
    publisher: "BankInfoSecurity"
    publisherType: media
    reliability: R2
    publicationDate: "2025-02-12"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

APT40, also known as Leviathan and Gingham Typhoon, is a Chinese espionage group. Governments tie it to the Hainan branch of China's Ministry of State Security (MSS). MITRE ATT&CK dates it to at least 2009. Google renamed it ISLAND CASTLE in July 2026.

The group is known for targeting maritime industries, navies' suppliers, and countries involved in disputes over the South China Sea. It has also gone after governments, universities, and medical research.

It moves fast. In July 2024, agencies from eight countries warned that APT40 can start using a newly published flaw within hours or days. The latest public warning found for this profile came from Samoa in February 2025.

## Notable Campaigns

### 2011-2018 — Campaign in the U.S. Indictment

The U.S. Justice Department says that the group hacked dozens of companies, universities, and government bodies in 12 countries. The stolen material included technology for submersibles and self-driving vehicles, chemical formulas, and genetic-sequencing data. The attackers also sought research on Ebola, MERS, HIV/AIDS, and other diseases.

### 2018 — Cambodia's Election

The UK government said that the group targeted Cambodian electoral bodies before the 2018 election. It also named maritime industries, naval contractors in the United States and Europe, and opponents of China's Belt and Road Initiative as targets.

### 2021 — New Zealand's Parliament

New Zealand said in March 2024 that APT40 had broken into the networks of its Parliamentary Counsel Office and Parliamentary Service in 2021.

### 2021-2022 — Australia and the South China Sea

Proofpoint and PwC described a phishing campaign from March 2021 to June 2022. In its last phase, victims were sent to a fake Australian news site that ran ScanBox, a tool that profiles visitors. Targets included Australian government agencies, news media, and makers of offshore wind turbines. The two companies linked it to the group with moderate confidence.

### 2022 — Two Australian Networks

The July 2024 advisory sets out two intrusions. In one, from July to September 2022, the attackers got in through a custom web application and took data. In the other, in April 2022, they broke into a remote access portal and collected several hundred passwords, along with multifactor authentication codes and session tokens.

### 2025 — Pacific Islands

In February 2025, Samoa's national computer emergency team warned that APT40 was targeting networks in the Pacific. It said that the group stays in networks for long periods before it takes data.

## Technical Capabilities

**First access.** The group prefers flaws in internet-facing systems. The joint advisory lists flaws in Log4j, Atlassian Confluence, and Microsoft Exchange. The group has also used spearphishing, with fake online profiles and lookalike domains.

**Infrastructure.** APT40 used to run its operations through hacked Australian websites. It has since moved toward hacked home and small-office devices, many of them no longer supported or not updated. These make its traffic look ordinary.

**Tools.** Mandiant lists BADFLICK, PHOTO, and China Chopper among the backdoors it saw most often. MURKYTOP is mainly a reconnaissance tool, and HOMEFRY steals passwords. Web shells keep access to servers.

**Theft.** The Justice Department says that the group hid stolen data inside files on GitHub and sent data out through Dropbox to blend in with normal work.

### Defenses

The joint advisory recommends patching internet-facing systems within 48 hours where possible, using multifactor authentication on all remote access, dividing networks into segments, keeping logs in one place, and replacing equipment that is no longer supported.

## Attribution

On July 19, 2021, the Justice Department announced an indictment of four people. It says that Ding Xiaoyang, Cheng Qingmin, and Zhu Yunmin were officers of the Hainan State Security Department who managed hackers and linguists. It says that Wu Shurong was a hacker who wrote malware and broke into foreign systems. They allegedly worked through a front company, Hainan Xiandun Technology Development, which has since been dissolved.

Each is charged with one count of conspiracy to commit computer fraud and one of conspiracy to commit economic espionage. The announcement mentions no arrests. The charges are allegations, and the four are presumed innocent unless proven guilty.

The UK said the same day that the group was highly likely sponsored by the Hainan department. The July 2024 advisory was issued by agencies of Australia, the United States, the United Kingdom, Canada, New Zealand, Germany, South Korea, and Japan.

The same UK statement dealt with the Microsoft Exchange attacks of early 2021 separately. It tied those to [HAFNIUM](/threat-actors/hafnium/), a different group.

## MITRE ATT&CK Profile

**Resource Development**: Hacked home and small-office devices (T1584.008).

**Initial Access**: Flaws in internet-facing software (T1190) and spearphishing attachments (T1566.001).

**Persistence**: Web shells (T1505.003).

**Credential Access**: Captured multifactor authentication codes (T1111) and Kerberoasting (T1558.003).

**Exfiltration**: Data sent to Dropbox (T1567.002).

On December 24, 2026, this profile was corrected. It had said that all four defendants were MSS officers, that APT40 was behind the early 2021 Exchange attacks, and that MURKYTOP was a backdoor.

## Sources & References

- [U.S. Department of Justice: Four Chinese Nationals Working with the Ministry of State Security Charged with Global Computer Intrusion Campaign Targeting Intellectual Property and Confidential Business Information, Including Infectious Disease Research](https://www.justice.gov/opa/pr/four-chinese-nationals-working-ministry-state-security-charged-global-computer-intrusion) — U.S. Department of Justice, 2021-07-19
- [FBI: APT40 Advisory: PRC MSS tradecraft in action](https://www.ic3.gov/CSA/2024/240708.pdf) — FBI, 2024-07-08
- [UK Government: UK and allies hold Chinese state responsible for a pervasive pattern of hacking](https://www.gov.uk/government/news/uk-and-allies-hold-chinese-state-responsible-for-a-pervasive-pattern-of-hacking) — UK Government, 2021-07-19
- [MITRE ATT&CK: Leviathan](https://attack.mitre.org/groups/G0065/) — MITRE ATT&CK, 2026-07-31
- [Google Threat Intelligence Group: Updated Cyber Threat Actor Naming System](https://cloud.google.com/blog/topics/threat-intelligence/updated-cyber-threat-actor-naming-system) — Google Threat Intelligence Group, 2026-07-24
- [Microsoft: How Microsoft names threat actors](https://learn.microsoft.com/en-us/unified-secops/microsoft-threat-actor-naming) — Microsoft, 2026-11-12
- [Mandiant: APT40: Examining a China-Nexus Espionage Actor](https://cloud.google.com/blog/topics/threat-intelligence/apt40-examining-a-china-nexus-espionage-actor?e=48754805) — Mandiant, 2019-03-04
- [Proofpoint: Rising Tide: Chasing the Currents of Espionage in the South China Sea](https://www.proofpoint.com/us/blog/threat-insight/chasing-currents-espionage-south-china-sea) — Proofpoint, 2022-08-30
- [The Register: New Zealand to world: China attacked us, too!](https://www.theregister.com/2024/03/26/new_zealand_china_attack/) — The Register, 2024-03-26
- [BankInfoSecurity: Samoa Issues Alert on APT40 Hackers Targeting Pacific Region](https://www.bankinfosecurity.com/samoa-issues-alert-on-apt40-hackers-targeting-pacific-region-a-27503) — BankInfoSecurity, 2025-02-12
