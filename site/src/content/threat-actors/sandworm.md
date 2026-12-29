---
name: "Sandworm"
aliases:
  - "APT44"
  - "Seashell Blizzard"
  - "IRIDIUM"
  - "Voodoo Bear"
  - "TeleBots"
  - "ELECTRUM"
  - "Iron Viking"
  - "Quedagh"
  - "FROZENBARENTS"
affiliation: "Russia (GRU Unit 74455)"
motivation: "Destructive / Espionage"
status: active
country: "Russia"
firstSeen: "2009"
lastSeen: "2026"
targetSectors:
  - "Energy & Utilities"
  - "Government"
  - "Telecommunications"
  - "Transportation"
  - "Financial Services"
  - "Media"
  - "Agriculture"
targetGeographies:
  - "Ukraine"
  - "Europe"
  - "United States"
  - "Global"
tools:
  - "BlackEnergy"
  - "KillDisk"
  - "Industroyer"
  - "NotPetya"
  - "Olympic Destroyer"
  - "VPNFilter"
  - "Cyclops Blink"
  - "CaddyWiper"
  - "HermeticWiper"
  - "ZEROLOT"
  - "Sting"
  - "Prestige"
  - "ShadowLink"
  - "LocalOlive"
mitreMappings:
  - techniqueId: "T1195.002"
    techniqueName: "Compromise Software Supply Chain"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK and ESET describe NotPetya delivered through a malicious update of the M.E.Doc accounting software."
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Microsoft lists flaws in Exchange, Zimbra, ScreenConnect, FortiClient EMS, and other products used by a Sandworm subgroup."
  - techniqueId: "T1566.001"
    techniqueName: "Spearphishing Attachment"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records malicious Office and ZIP attachments, including in the 2015 grid attack."
  - techniqueId: "T1059.001"
    techniqueName: "PowerShell"
    tactic: "Execution"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records PowerShell used to run a credential tool in memory and to launch a wiper through Group Policy."
  - techniqueId: "T1047"
    techniqueName: "Windows Management Instrumentation"
    tactic: "Execution"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records WMI used for remote execution, including in the 2016 grid attack."
  - techniqueId: "T1505.003"
    techniqueName: "Web Shell"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK and Microsoft describe web shells used to keep access."
  - techniqueId: "T1485"
    techniqueName: "Data Destruction"
    tactic: "Impact"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK and Mandiant describe CaddyWiper used to destroy data."
  - techniqueId: "T1561.002"
    techniqueName: "Disk Structure Wipe"
    tactic: "Impact"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records KillDisk corrupting the master boot record."
attributionConfidence: A1
attributionRationale: "A U.S. indictment announced in October 2020 charged six officers of GRU Unit 74455 over the Ukraine grid attacks, NotPetya, Olympic Destroyer, and other operations. The UK government and a multinational advisory also tie Sandworm to Unit 74455. Attribution of some later attacks, including the December 2025 attack in Poland, is disputed or less certain."
reviewStatus: "under_review"
generatedBy: "penfold-bot"
generatedDate: 2026-04-16
tags:
  - "nation-state"
  - "russia"
  - "gru"
  - "destructive"
  - "ics"
  - "sandworm"
  - "notpetya"
  - "apt44"
sources:
  - url: "https://www.justice.gov/opa/pr/six-russian-gru-officers-charged-connection-worldwide-deployment-destructive-malware-and"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2020-10-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.gov.uk/government/publications/profile-gru-cyber-and-hybrid-threat-operations/profile-gru-cyber-and-hybrid-threat-operations"
    publisher: "UK Government"
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.gov.uk/government/news/uk-and-eu-strike-russian-cyber-networks-with-new-sanctions"
    publisher: "UK Government"
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-13"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.gov.pl/web/diplomacy/mfa-statement-on-russias-hostile-cyber-activity"
    publisher: "Polish Ministry of Foreign Affairs"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-14"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.cisa.gov/news-events/cybersecurity-advisories/aa22-110a"
    publisher: "CISA"
    publisherType: government
    reliability: R1
    publicationDate: "2022-05-09"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.ic3.gov/CSA/2022/220223.pdf"
    publisher: "FBI"
    publisherType: government
    reliability: R1
    publicationDate: "2022-02-23"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.gov.uk/government/news/russia-behind-cyber-attack-with-europe-wide-impact-an-hour-before-ukraine-invasion"
    publisher: "UK Government"
    publisherType: government
    reliability: R1
    publicationDate: "2022-05-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://attack.mitre.org/groups/G0034/"
    publisher: "MITRE ATT&CK"
    publisherType: research
    reliability: R1
    publicationDate: "2026-07-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://sipa.columbia.edu/sites/default/files/2022-11/NotPetya%20Final.pdf"
    publisher: "Columbia University SIPA"
    publisherType: research
    reliability: R2
    publicationDate: "2021-01-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/sandworm-disrupts-power-ukraine-operational-technology"
    publisher: "Mandiant"
    publisherType: vendor
    reliability: R1
    publicationDate: "2023-11-09"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/apt44-unearthing-sandworm"
    publisher: "Mandiant"
    publisherType: vendor
    reliability: R1
    publicationDate: "2024-04-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.welivesecurity.com/2017/06/30/telebots-back-supply-chain-attacks-against-ukraine/"
    publisher: "ESET"
    publisherType: vendor
    reliability: R1
    publicationDate: "2017-06-30"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.eset.com/blog/en/research/dynowiper-update-technical-analysis-attribution/"
    publisher: "ESET"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-01-30"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.sentinelone.com/labs/acidrain-a-modem-wiper-rains-down-on-europe/"
    publisher: "SentinelOne"
    publisherType: vendor
    reliability: R1
    publicationDate: "2022-03-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.microsoft.com/en-us/security/blog/2025/02/12/the-badpilot-campaign-seashell-blizzard-subgroup-conducts-multiyear-global-access-operation/"
    publisher: "Microsoft Security"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-02-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://therecord.media/ukraine-hackers-russia-grain-sandworm"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://thehackernews.com/2026/01/poland-attributes-december-cyber.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-01-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://therecord.media/russian-military-hackers-pose-as-recruiters-ukraine-it-workers"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-10"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

Sandworm is a hacking unit of Russian military intelligence, the GRU. Governments identify it as Unit 74455, the Main Center for Special Technologies. Mandiant calls it APT44, and Microsoft calls it Seashell Blizzard. It has been active since at least 2009.

The group is known for destroying systems as well as spying. It cut power in Ukraine in 2015, 2016, and 2022, released the NotPetya malware in 2017, and disrupted the opening of the 2018 Winter Olympics. Ukraine remains its main target, but its attacks have spread much further.

Its work continued in 2026. In August, Ukraine's CERT-UA warned that Sandworm was posing as recruiters to infect system administrators.

## Notable Campaigns

### 2015 and 2016 — Ukraine's Power Grid

In December 2015, the group used BlackEnergy and KillDisk against Ukrainian electricity distributors. The UK government says about 230,000 people lost power for one to six hours. In December 2016, malware called Industroyer, or CrashOverride, cut power to about a fifth of Kyiv for more than an hour.

### June 2017 — NotPetya

The group hid NotPetya in an update of M.E.Doc, a Ukrainian accounting program. It then spread inside networks with the EternalBlue exploit and stolen passwords, and it reached companies worldwide. It looked like ransomware but was built to destroy.

The often-quoted total of $10 billion in damage is an estimate. A Columbia University case study credits it to a White House assessment. The U.S. indictment gives a narrower figure: nearly $1 billion in losses for three victims.

### February 2018 — Olympic Destroyer

The group attacked computer systems that supported the opening of the PyeongChang Winter Olympics on February 9, 2018. The UK government says the attackers posed as North Korean and Chinese hackers.

### 2022 — War in Ukraine

ESET attributes HermeticWiper and CaddyWiper to Sandworm. On October 10, 2022, the group switched off substations by running commands through an outdated MicroSCADA control system. Two days later it wiped the victim's office network with CaddyWiper.

The AcidRain malware tied to the Viasat satellite outage of February 24, 2022, is less certain. The UK blamed Russia for that attack. SentinelOne found, with medium confidence, similarities to the VPNFilter malware linked to Sandworm, but said it could not make a definite link.

### December 2023 — Kyivstar

An attack knocked out Kyivstar, a Ukrainian mobile operator with 24 million customers. Ukraine's security service, the SBU, blamed Unit 74455.

### 2021-2025 — BadPilot

Microsoft described a subgroup that breaks into internet-facing systems to give the wider group access. It has worked since at least 2021 and has targeted energy, telecommunications, shipping, arms makers, and governments. By 2024 it was focused on the United States, Canada, the UK, and Australia.

### June-September 2025 — Wiper Attacks in Ukraine

ESET reported Sandworm attacks on Ukrainian grain, energy, logistics, and government organizations. At one grain company, another group, UAC-0099, got in first by phishing in July 2025, and Sandworm wiped data there in September.

### December 2025 — Poland's Energy Sector (Disputed)

On December 29, 2025, attackers hit more than 30 Polish wind and solar farms, a heat and power plant, and a manufacturer. Electricity and heat kept flowing. In January 2026, ESET attributed the DynoWiper malware to Sandworm with medium confidence, while Poland's CERT Polska linked the attack to Static Tundra, a group it ties to Russia's FSB.

Governments have since blamed the FSB, not the GRU. The UK, together with EU member states, attributed the attack to the FSB's Center 16 on July 13, 2026. Poland's foreign ministry did the same on December 14, 2026, with "a very high degree of confidence." Details are in [the attacks on Polish energy sites](/incidents/poland-energy-grid-cyberattack-2025/).

### 2026 — Fake Recruiters

CERT-UA said a campaign running since at least May 2026 had contacted Ukrainian IT staff on job sites, held video interviews, and then sent a fake VPN app. The app was built from the open-source WireGuard code and secretly ran commands.

## Technical Capabilities

**Industrial systems.** Industroyer was built to target power grids. In 2022 the group needed no custom malware for the outage itself: it ran a program that was already part of the control system.

**Wipers.** The group often spreads wipers through Active Directory Group Policy. ESET also ties ZEROLOT, Sting, and the Prestige attacks, which were disguised as ransomware, to Sandworm.

**Network devices.** VPNFilter infected home and office routers. Its replacement, Cyclops Blink, was disclosed in February 2022 and ran on WatchGuard firewalls.

**Getting in.** Microsoft lists these flaws among those used by the BadPilot subgroup:

- Microsoft Exchange (CVE-2021-34473) and Outlook (CVE-2023-23397)
- Zimbra (CVE-2022-41352)
- OpenFire (CVE-2023-32315)
- JetBrains TeamCity (CVE-2023-42793)
- ConnectWise ScreenConnect (CVE-2024-1709)
- Fortinet FortiClient EMS (CVE-2023-48788)

The subgroup then keeps access with web shells, legitimate remote management tools, and Tor hidden services.

**Defense.** Microsoft recommends patching exposed systems, phishing-resistant multifactor authentication, blocking remote management tools that are not approved, and Network Level Authentication for Remote Desktop. Operators of industrial systems should also replace control software that is out of support and watch for unexpected Group Policy changes.

## Attribution

On October 19, 2020, the U.S. Justice Department announced charges against six officers of GRU Unit 74455. The indictment covers the 2015 and 2016 attacks on Ukraine's grid, NotPetya, Olympic Destroyer, and operations against the 2017 French election, the Novichok investigations, and Georgia. The charges are allegations, and the defendants are presumed innocent unless proven guilty.

A joint advisory led by U.S. agencies in 2022 and a UK government profile updated in July 2026 also identify Sandworm as Unit 74455. The UK profile links the unit to the hacktivist groups CARR and Z-Pentest.

On December 24, 2026, this page stopped listing IsaacWiper as a Sandworm tool, because no source checked supports it, and corrected its statement that the group had definitely carried out the Viasat attack.

## MITRE ATT&CK Profile

**Initial Access**: Supply chain compromise (T1195.002), exposed servers (T1190), and phishing attachments (T1566.001).

**Execution**: PowerShell (T1059.001) and WMI (T1047).

**Persistence**: Web shells (T1505.003).

**Impact**: Wiped data (T1485) and corrupted boot records (T1561.002).

## Sources & References

- [U.S. Department of Justice: Six Russian GRU Officers Charged in Connection with Worldwide Deployment of Destructive Malware](https://www.justice.gov/opa/pr/six-russian-gru-officers-charged-connection-worldwide-deployment-destructive-malware-and) — U.S. Department of Justice, 2020-10-19
- [UK Government: Profile: GRU cyber and hybrid threat operations](https://www.gov.uk/government/publications/profile-gru-cyber-and-hybrid-threat-operations/profile-gru-cyber-and-hybrid-threat-operations) — UK Government, 2026-07-13
- [UK Government: UK and EU strike Russian cyber networks with new sanctions](https://www.gov.uk/government/news/uk-and-eu-strike-russian-cyber-networks-with-new-sanctions) — UK Government, 2026-07-13
- [Polish Ministry of Foreign Affairs: MFA Statement on Russia's hostile cyber activity](https://www.gov.pl/web/diplomacy/mfa-statement-on-russias-hostile-cyber-activity) — Polish Ministry of Foreign Affairs, 2026-12-14
- [CISA: Russian State-Sponsored and Criminal Cyber Threats to Critical Infrastructure](https://www.cisa.gov/news-events/cybersecurity-advisories/aa22-110a) — CISA, 2022-05-09
- [FBI: New Sandworm Malware Cyclops Blink Replaces VPNFilter](https://www.ic3.gov/CSA/2022/220223.pdf) — FBI, 2022-02-23
- [UK Government: Russia behind cyber-attack with Europe-wide impact an hour before Ukraine invasion](https://www.gov.uk/government/news/russia-behind-cyber-attack-with-europe-wide-impact-an-hour-before-ukraine-invasion) — UK Government, 2022-05-10
- [MITRE ATT&CK: Sandworm Team](https://attack.mitre.org/groups/G0034/) — MITRE ATT&CK, 2026-07-31
- [Columbia University SIPA: NotPetya: A Columbia University Case Study](https://sipa.columbia.edu/sites/default/files/2022-11/NotPetya%20Final.pdf) — Columbia University SIPA, 2021-01-01
- [Mandiant: Sandworm Disrupts Power in Ukraine Using a Novel Attack Against Operational Technology](https://cloud.google.com/blog/topics/threat-intelligence/sandworm-disrupts-power-ukraine-operational-technology) — Mandiant, 2023-11-09
- [Mandiant: Unearthing APT44: Russia's Notorious Cyber Sabotage Unit Sandworm](https://cloud.google.com/blog/topics/threat-intelligence/apt44-unearthing-sandworm) — Mandiant, 2024-04-17
- [ESET: TeleBots are back: Supply-chain attacks against Ukraine](https://www.welivesecurity.com/2017/06/30/telebots-back-supply-chain-attacks-against-ukraine/) — ESET, 2017-06-30
- [ESET: DynoWiper update: Technical analysis and attribution](https://www.eset.com/blog/en/research/dynowiper-update-technical-analysis-attribution/) — ESET, 2026-01-30
- [SentinelOne: AcidRain | A Modem Wiper Rains Down on Europe](https://www.sentinelone.com/labs/acidrain-a-modem-wiper-rains-down-on-europe/) — SentinelOne, 2022-03-31
- [Microsoft Security: The BadPilot campaign: Seashell Blizzard subgroup conducts multiyear global access operation](https://www.microsoft.com/en-us/security/blog/2025/02/12/the-badpilot-campaign-seashell-blizzard-subgroup-conducts-multiyear-global-access-operation/) — Microsoft Security, 2025-02-12
- [The Record: Russian hackers teamed up to wipe data at Ukrainian grain firm](https://therecord.media/ukraine-hackers-russia-grain-sandworm) — The Record, 2026-10-21
- [The Hacker News: CERT Polska Details Coordinated Cyber Attacks on 30+ Wind and Solar Farms](https://thehackernews.com/2026/01/poland-attributes-december-cyber.html) — The Hacker News, 2026-01-31
- [The Record: Russian military hackers pose as recruiters to target Ukrainian IT workers](https://therecord.media/russian-military-hackers-pose-as-recruiters-ukraine-it-workers) — The Record, 2026-08-10
