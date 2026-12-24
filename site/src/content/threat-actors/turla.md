---
name: "Turla"
aliases:
  - "Snake"
  - "Venomous Bear"
  - "Secret Blizzard"
  - "Krypton"
  - "Waterbug"
  - "IRON HUNTER"
  - "Group 88"
  - "BELUGASTURGEON"
affiliation: "Russia (FSB Center 16)"
motivation: "Espionage"
status: active
country: "Russia"
firstSeen: "2004"
lastSeen: "2026"
targetSectors:
  - "Government"
  - "Diplomatic"
  - "Military"
  - "Defense"
  - "Education and Research"
  - "Pharmaceutical"
targetGeographies:
  - "Europe"
  - "Ukraine"
  - "Central Asia"
  - "Middle East"
  - "Russia"
tools:
  - "Snake (Uroburos)"
  - "Kazuar"
  - "Cereal"
  - "FrostyStash (STOCKSTAY)"
  - "ShadowWraith"
  - "ApolloShadow"
  - "LightNeuron"
  - "ComRAT"
  - "Carbon"
  - "Gazer"
  - "Crutch"
  - "TinyTurla"
  - "LunarWeb"
  - "LunarMail"
mitreMappings:
  - techniqueId: "T1189"
    techniqueName: "Drive-by Compromise"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records infections through compromised websites that the targets visit."
  - techniqueId: "T1566.002"
    techniqueName: "Spearphishing Link"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records phishing emails with malicious links."
  - techniqueId: "T1557"
    techniqueName: "Adversary-in-the-Middle"
    tactic: "Collection"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Microsoft says the group intercepted embassy traffic at internet provider level in Moscow."
  - techniqueId: "T1505.002"
    techniqueName: "Transport Agent"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "ESET says LightNeuron runs as a Microsoft Exchange transport agent."
  - techniqueId: "T1114.002"
    techniqueName: "Remote Email Collection"
    tactic: "Collection"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "ESET says Cereal copies selected messages as they pass through a victim's Exchange server."
  - techniqueId: "T1584.003"
    techniqueName: "Virtual Private Server"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records use of servers that belonged to compromised Iranian attackers."
  - techniqueId: "T1584.006"
    techniqueName: "Web Services"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records compromised WordPress sites used for control traffic."
  - techniqueId: "T1102.002"
    techniqueName: "Bidirectional Communication"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records a JavaScript backdoor controlled through Google Apps Script."
  - techniqueId: "T1090.001"
    techniqueName: "Internal Proxy"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Microsoft says one elected Kazuar computer talks to the outside for all the others in the network."
attributionConfidence: A1
attributionRationale: "In May 2023 the U.S. Justice Department attributed the Snake malware to a unit within Center 16 of Russia's Federal Security Service (FSB), referred to in court documents as Turla. Microsoft cites the same attribution by CISA for the actor it calls Secret Blizzard, and ESET cites the UK's NCSC for the link to Center 16."
reviewStatus: "under_review"
generatedBy: "penfold-bot"
generatedDate: 2026-04-16
tags:
  - "nation-state"
  - "russia"
  - "fsb"
  - "espionage"
  - "turla"
  - "snake"
sources:
  - url: "https://attack.mitre.org/groups/G0010/"
    publisher: "MITRE ATT&CK"
    publisherType: research
    reliability: R1
    publicationDate: "2026-07-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/opa/pr/justice-department-announces-court-authorized-disruption-snake-malware-network-controlled"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2023-05-09"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://ncsc.gov.uk/files/Turla%20advisory%20UK%20FINAL.pdf"
    publisher: "UK NCSC"
    publisherType: government
    reliability: R1
    publicationDate: "2019-10-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.microsoft.com/en-us/security/blog/2026/12/11/shadowwraith-frostymorph-reverse-engineering-secret-blizzards-net-arsenal/"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.eset.com/us/about/newsroom/research/eset-research-turla-cereal-exchange-email-espionage/"
    publisher: "ESET"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://microsoft.com/en-us/security/blog/2026/05/14/kazuar-anatomy-of-a-nation-state-botnet"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-05-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.eset.com/us/about/newsroom/research/eset-research-gamaredon-and-turla-target-high-profile-ukrainian-entities/"
    publisher: "ESET"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-09-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://microsoft.com/en-us/security/blog/2025/07/31/frozen-in-transit-secret-blizzards-aitm-campaign-against-diplomats"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-07-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.eset.com/blog/en/research/turla-lightneuron-email-too-far/"
    publisher: "ESET"
    publisherType: vendor
    reliability: R1
    publicationDate: "2019-05-07"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

Turla is a Russian espionage group, also known as Snake, Venomous Bear, and Secret Blizzard. The United States attributes its best-known malware, Snake, to a unit within Center 16 of the FSB, Russia's Federal Security Service. MITRE ATT&CK dates the group's activity to at least 2004 and records victims in more than 50 countries.

Turla mainly goes after governments, foreign ministries, embassies, and militaries. It is patient, and it often stays in a network for a long time to read email and documents.

The FBI disabled the Snake network in the United States in May 2023, but the group carried on with other tools. Reports from 2025 and 2026 describe it spying on embassies in Moscow, working with another FSB group in Ukraine, and collecting email from government servers in Kazakhstan and Romania.

## Notable Campaigns

### Until 2023: Snake

The Justice Department says Turla used versions of Snake for nearly 20 years against computers in at least 50 countries. Infected machines formed a hidden network that passed stolen data along. In May 2023, in an operation called MEDUSA, the FBI used a tool of its own to make Snake shut itself down on U.S. computers. The department warned that this did not patch any flaw or remove other malware, and that passwords stolen earlier could still be used.

### 2014-2019: LightNeuron on Exchange Servers

ESET reported in May 2019 that Turla had used a backdoor called LightNeuron on Microsoft Exchange mail servers since at least 2014. It could read, change, send, and block any email passing through the server. Commands were hidden in PDF and JPG attachments. ESET found at least three victims, including a foreign ministry and a regional diplomatic organization.

### 2019: Using an Iranian Group's Access

In October 2019, British and U.S. agencies said Turla had taken over the tools and servers of an Iranian hacking group. It used them to reach victims of its own, mostly in the Middle East. The Iranian operators were almost certainly unaware. The advisory cites Symantec research that ties one of the control panels to the group known as OilRig or APT34.

### 2024-2025: Embassies in Moscow

Microsoft says Turla targeted foreign embassies in Moscow from at least 2024. It worked from inside Russian internet providers, sending diplomats' devices to a page that offered malware called ApolloShadow, disguised as a Kaspersky installer. The malware made the devices trust websites that the attackers controlled.

### 2025: Joint Work With Gamaredon in Ukraine

In February 2025, ESET saw tools belonging to [Gamaredon](/threat-actors/gamaredon/), another FSB group, restart Turla's Kazuar backdoor on a computer in Ukraine. More cases followed in April and June. ESET has high confidence that the two groups cooperate and that Gamaredon probably supplies the first access.

### 2025-2026: Kazuar Rebuilt, Cereal, and New Backdoors

In May 2026, Microsoft described a new form of Kazuar. It is split into three modules, and infected computers form their own network. Only one of them contacts the outside, which makes the traffic harder to notice.

In November 2026, ESET described a toolset it calls Cereal, which it attributes to Turla with high confidence. It ran on the Exchange servers of government organizations in Kazakhstan and Romania in late 2025 and copied chosen messages. In Romania it was set to collect mail involving NATO and EU addresses. ESET found no outside control server, because the victim's own mail server did that job.

In December 2026, Microsoft described two more tools. FrostyStash, also called STOCKSTAY, is used by the part of the group that runs Kazuar, mainly in Europe, Asia, and South America. ShadowWraith is a backdoor that compiles and runs the operators' code in memory. It belongs to Storm-2453, which Microsoft assesses with moderate confidence to be a sub-cluster of the group. Microsoft says both clusters target networks in Ukraine.

## Technical Capabilities

- **Mail servers.** LightNeuron and Cereal both sit inside Exchange and work on mail as it passes through.
- **Hidden control traffic.** The group uses networks of infected computers, hacked websites, and ordinary services such as Dropbox, GitHub, and Google Apps Script.
- **Other groups' access.** It has used the footholds of an Iranian group and of Gamaredon.
- **Interception inside Russia.** Microsoft thinks Russia's lawful-intercept system, SORM, probably helped the group reach embassy traffic.
- **Many tools of its own.** MITRE ATT&CK lists more than a dozen, including ComRAT, Carbon, Gazer, Crutch, and TinyTurla.

## Attribution

The link to the FSB is official. In May 2023, the Justice Department attributed Snake to a unit within Center 16 of the FSB and said court documents refer to it as Turla. Microsoft says CISA attributes Secret Blizzard to the same center. ESET cites the UK's NCSC for the same link.

Most names for the group come from security companies. Microsoft lists Venomous Bear, Uroburos, Snake, Blue Python, Turla, Wraith, and ATG26 as names for the same or overlapping activity. MITRE ATT&CK says Waterbug appears to be the same group. It also lists WhiteBear, but notes that Kaspersky saw that activity as overlapping with a separate focus, so WhiteBear is not listed as an alias here.

## MITRE ATT&CK Profile

- **Getting in:** compromised websites (T1189), phishing links (T1566.002), and interception at internet providers (T1557).
- **Staying in and collecting:** Exchange transport agents (T1505.002) and email taken from servers (T1114.002).
- **Infrastructure and control:** servers taken from Iranian attackers (T1584.003), hacked WordPress sites (T1584.006), web services (T1102.002), and relays inside the victim's network (T1090.001).

For travelers and offices in Russia, Microsoft recommends sending all traffic through an encrypted tunnel to a trusted network, or using a VPN provider that outside parties do not control.

## Sources & References

- [MITRE ATT&CK: Turla (G0010)](https://attack.mitre.org/groups/G0010/) — MITRE ATT&CK, 2026-07-31
- [U.S. Department of Justice: Justice Department Announces Court-Authorized Disruption of Snake Malware Network Controlled by Russia's Federal Security Service](https://www.justice.gov/opa/pr/justice-department-announces-court-authorized-disruption-snake-malware-network-controlled) — U.S. Department of Justice, 2023-05-09
- [UK NCSC: Advisory: Turla Group Exploits Iranian APT to Expand Coverage of Victims](https://ncsc.gov.uk/files/Turla%20advisory%20UK%20FINAL.pdf) — UK NCSC, 2019-10-21
- [Microsoft: ShadowWraith & FrostyMorph: Reverse Engineering Secret Blizzard's .NET Arsenal](https://www.microsoft.com/en-us/security/blog/2026/12/11/shadowwraith-frostymorph-reverse-engineering-secret-blizzards-net-arsenal/) — Microsoft, 2026-12-11
- [ESET: ESET Research: Russia-aligned Turla Group Uses Novel Exchange Tool to Spy on EU, NATO Emails](https://www.eset.com/us/about/newsroom/research/eset-research-turla-cereal-exchange-email-espionage/) — ESET, 2026-11-10
- [Microsoft: Kazuar: Anatomy of a Nation-State Botnet](https://microsoft.com/en-us/security/blog/2026/05/14/kazuar-anatomy-of-a-nation-state-botnet) — Microsoft, 2026-05-14
- [ESET: ESET Research: Russian FSB-linked Gamaredon and Turla Team Up to Target High-Profile Ukrainian Entities](https://www.eset.com/us/about/newsroom/research/eset-research-gamaredon-and-turla-target-high-profile-ukrainian-entities/) — ESET, 2025-09-19
- [Microsoft: Frozen in Transit: Secret Blizzard's AiTM Campaign Against Diplomats](https://microsoft.com/en-us/security/blog/2025/07/31/frozen-in-transit-secret-blizzards-aitm-campaign-against-diplomats) — Microsoft, 2025-07-31
- [ESET: Turla LightNeuron: An Email Too Far](https://www.eset.com/blog/en/research/turla-lightneuron-email-too-far/) — ESET, 2019-05-07
