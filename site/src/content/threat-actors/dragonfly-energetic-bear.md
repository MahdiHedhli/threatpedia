---
name: "Dragonfly"
aliases:
  - "Energetic Bear"
  - "Berserk Bear"
  - "Crouching Yeti"
  - "Ghost Blizzard"
  - "BROMINE"
  - "Static Tundra"
  - "DYMALLOY"
  - "IRON LIBERTY"
  - "TG-4192"
  - "TEMP.Isotope"
affiliation: "Russia (FSB Center 16, Military Unit 71330)"
motivation: "Espionage / Sabotage"
status: active
country: "Russia"
firstSeen: "2010"
lastSeen: "2026"
targetSectors:
  - "Energy"
  - "Nuclear"
  - "Aviation"
  - "Water and Wastewater"
  - "Critical Manufacturing"
  - "Oil and Gas"
  - "Electric Utilities"
  - "Government"
  - "Telecommunications"
  - "Defense Industrial Base"
  - "Healthcare"
  - "Financial Services"
  - "Education"
targetGeographies:
  - "United States"
  - "Western Europe"
  - "Turkey"
  - "Switzerland"
  - "Poland"
  - "United Kingdom"
  - "Ukraine"
tools:
  - "Havex"
  - "Oldrea"
  - "Karagany"
  - "Heriplor"
  - "Goodor"
  - "Dorshel"
  - "Phishery"
  - "SYNful Knock"
mitreMappings:
  - techniqueId: "T1195.002"
    techniqueName: "Compromise Software Supply Chain"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The 2022 U.S. release says Havex was hidden in legitimate software updates from ICS and SCADA suppliers."
  - techniqueId: "T1566.001"
    techniqueName: "Spearphishing Attachment"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE ATT&CK records malicious email attachments; the 2022 U.S. release describes spearphishing of more than 3,300 users."
  - techniqueId: "T1189"
    techniqueName: "Drive-by Compromise"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The 2022 U.S. release describes a watering-hole attack on websites used by engineers to capture login credentials."
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The July 2026 advisory maps this technique and lists CVE-2018-0171 and CVE-2008-4128 in Cisco devices."
  - techniqueId: "T1133"
    techniqueName: "External Remote Services"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The 2020 FBI and CISA advisory maps this technique, including use of VPN access."
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The 2020 FBI and CISA advisory maps this technique, including compromised Microsoft Office 365 accounts."
  - techniqueId: "T1187"
    techniqueName: "Forced Authentication"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE ATT&CK lists the technique; the 2017 campaign used documents that sent credential hashes to a remote server over SMB."
  - techniqueId: "T1221"
    techniqueName: "Template Injection"
    tactic: "Stealth"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Symantec reports 2017 emails that used the Phishery toolkit to steal credentials through template injection."
  - techniqueId: "T1016"
    techniqueName: "System Network Configuration Discovery"
    tactic: "Discovery"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE ATT&CK lists this technique for the group."
  - techniqueId: "T1602.002"
    techniqueName: "Network Device Configuration Dump"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The July 2026 advisory maps this technique and describes SNMP requests that make devices copy out their configuration."
  - techniqueId: "T1485"
    techniqueName: "Data Destruction"
    tactic: "Impact"
    attack-version: "v19"
    confidence: probable
    evidence: "CERT Polska maps this technique to the December 2025 attack in Poland. Governments attribute the attack to FSB Center 16; ESET attributes the wiper to Sandworm."
attributionConfidence: A1
attributionRationale: "A 2022 U.S. indictment names three alleged FSB Center 16 officers, and a July 2026 advisory by 19 agencies lists Dragonfly among the unit's industry names. The UK sanctioned the unit in December 2026. Governments attribute the December 2025 attack in Poland to Center 16, while ESET links the wiper used there to Sandworm with medium confidence."
reviewStatus: "draft_ai"
generatedBy: "dangermouse-bot"
generatedDate: 2026-05-10
tags:
  - "russia"
  - "state-sponsored"
  - "fsb"
  - "center-16"
  - "ics"
  - "scada"
  - "energy-sector"
  - "espionage"
  - "critical-infrastructure"
  - "havex"
  - "watering-hole"
  - "supply-chain"
  - "static-tundra"
  - "network-devices"
  - "cve-2018-0171"
  - "poland"
sources:
  - url: "https://www.ic3.gov/CSA/2026/260713.pdf"
    publisher: "NSA, CISA, and partner agencies"
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.gov.uk/government/news/uk-sanctions-russian-spies-behind-cyber-attack-on-britain"
    publisher: "UK Government"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://assets.publishing.service.gov.uk/media/6b1f89a8aa474bcabefc4704/Sanctions_Notice__Cyber__14_December_2026.pdf"
    publisher: "UK Government"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.gov.uk/government/news/uk-and-eu-strike-russian-cyber-networks-with-new-sanctions"
    publisher: "UK Government"
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.ncsc.gov.uk/news/uk-and-allies-urge-critical-sectors-to-improve-defences-against-russian-intelligence-targeting"
    publisher: "UK NCSC"
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.gov.pl/web/diplomacy/mfa-statement-on-russias-hostile-cyber-activity"
    publisher: "Polish Ministry of Foreign Affairs"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cert.pl/uploads/docs/CERT_Polska_Energy_Sector_Incident_Report_2025.pdf"
    publisher: "CERT Polska"
    publisherType: government
    reliability: R1
    publicationDate: "2026-01-30"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cert.pl/en/posts/2026/08/incident-follow-up-report-energy-sector-2025/"
    publisher: "CERT Polska"
    publisherType: government
    reliability: R1
    publicationDate: "2026-08-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/opa/pr/four-russian-government-employees-charged-two-historical-hacking-campaigns-targeting-critical"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2022-03-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.ic3.gov/PSA/2025/PSA250820"
    publisher: "Federal Bureau of Investigation"
    publisherType: government
    reliability: R1
    publicationDate: "2025-08-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://ic3.gov/CSA/2020/201022-1.pdf"
    publisher: "FBI and CISA"
    publisherType: government
    reliability: R1
    publicationDate: "2020-10-22"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://home.treasury.gov/news/press-releases/sm0312"
    publisher: "U.S. Department of the Treasury"
    publisherType: government
    reliability: R1
    publicationDate: "2018-03-15"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.cisa.gov/ncas/alerts/TA17-293A"
    publisher: "Cybersecurity and Infrastructure Security Agency"
    publisherType: government
    reliability: R1
    publicationDate: "2017-10-20"
    archived: false
  - url: "https://attack.mitre.org/groups/G0035/"
    publisher: "MITRE ATT&CK"
    publisherType: research
    reliability: R1
    publicationDate: "2026-07-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://attack.mitre.org/software/S0093/"
    publisher: "MITRE ATT&CK"
    publisherType: research
    reliability: R1
    publicationDate: "2025-04-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://blog.talosintelligence.com/static-tundra/"
    publisher: "Cisco Talos"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-08-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.eset.com/blog/en/research/dynowiper-update-technical-analysis-attribution/"
    publisher: "ESET Research"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-01-30"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.security.com/threat-intelligence/dragonfly-energy-sector-cyber-attacks"
    publisher: "Symantec"
    publisherType: vendor
    reliability: R2
    publicationDate: "2017-09-06"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://thehackernews.com/2026/01/russian-electrum-tied-to-december-2025.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-01-28"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://therecord.media/uk-blames-fsb-for-energy-cyberattack"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/dhs-fbi-warn-ongoing-apt-attack-against-critical-infrastructure/amp/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2017-10-23"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

Dragonfly, also known as Energetic Bear, Berserk Bear, Crouching Yeti, and Ghost Blizzard, is a Russian state group that has targeted energy companies and industrial control systems (ICS) since at least 2010. The United States, the United Kingdom, and Poland identify it with Center 16 of Russia's Federal Security Service (FSB), also called Military Unit 71330.

The group first became known for the `Havex` malware, which it hid in legitimate industrial software, and later for credential theft at Western energy companies. The FBI says the same unit has compromised network devices for more than a decade. A joint advisory by 19 agencies in July 2026 warned that it was still exploiting poorly configured routers worldwide.

Governments now also accuse the unit of sabotage. The UK and EU member states attributed the December 2025 attack on Poland's energy sector to Center 16 in July 2026. In December 2026 the UK said the unit was "almost certainly" behind a June 2026 attack on a British energy target and sanctioned it. The Polish case is disputed among researchers: ESET links the wiper used there to [Sandworm](/threat-actors/sandworm/), a different Russian group.

## Notable Campaigns

### 2011–2014 — Havex and the First Energy Sector Campaign

MITRE ATT&CK dates the group to at least 2010 and lists defense and aviation companies among its targets. In this first documented campaign, the group compromised suppliers of ICS software and hid `Havex` in legitimate updates. U.S. prosecutors date the scheme to 2012 through 2014 and say the malware was installed on more than 17,000 devices in the United States and elsewhere. Symantec dates the group's activity from at least 2011 and says it went quiet after being exposed in 2014.

### 2014–2017 — Dragonfly 2.0

Symantec described a second wave, which it called Dragonfly 2.0, running from at least December 2015, with activity in the United States, Turkey, and Switzerland. Screen captures taken by the attackers had file names that pointed to control systems, which Symantec read as a possible sign of access to operational systems.

U.S. prosecutors date this phase to 2014 through 2017. They say spearphishing targeted more than 3,300 users at more than 500 companies and other entities, as well as U.S. agencies such as the Nuclear Regulatory Commission. The business network of Wolf Creek Nuclear Operating Corporation in Kansas was compromised.

### 2016–2018 — U.S. Alerts on Critical Infrastructure

On October 20, 2017, the Department of Homeland Security (DHS) and the FBI issued alert TA17-293A on intrusions at energy, nuclear, water, aviation, and critical manufacturing organizations. The alert did not attribute the activity to a specific actor, SecurityWeek reported, although it pointed to Symantec's Dragonfly research.

The U.S. government blamed Russia publicly on March 15, 2018. Treasury said then that Russian government cyber actors had targeted U.S. agencies and critical infrastructure since at least March 2016. That statement named neither Dragonfly nor the FSB in connection with the campaign.

### 2020 — U.S. State and Local Government Networks

The FBI and CISA reported in October 2020 that the group had targeted dozens of state, local, territorial, and tribal government networks, along with aviation networks, since at least September of that year. Data had been taken from at least two servers as of October 1, 2020. The agencies had no evidence that the integrity of election data had been compromised or that the group had intentionally disrupted operations.

### 2015–2026 — Router and Switch Compromises

In August 2025, the FBI said Center 16 had collected configuration files from thousands of network devices tied to U.S. critical infrastructure over the previous year. It had changed settings on some devices to gain access, then looked for applications and protocols used in industrial control systems. Cisco Talos tracks this activity as Static Tundra, observed since 2015 and probably a sub-cluster of Energetic Bear.

The joint advisory of July 13, 2026, came from 19 agencies in 13 countries. It describes opportunistic scanning for devices with default or weak Simple Network Management Protocol (SNMP) settings. It lists communications, defense, energy, financial services, government, and healthcare as targeted sectors.

### December 2025 — Attack on Poland's Energy Sector

On December 29, 2025, attackers struck at least 30 wind and solar farms and a large combined heat and power plant in Poland. CERT Polska found that:

- The farms lost communication with grid operators, but kept generating electricity.
- Controllers were damaged with corrupted firmware or deleted files, and some operator computers were wiped.
- Security software at the large plant cut off the wiper after it had started on more than 100 machines. Intrusions there dated back to between March and May 2025, but CERT Polska could not fully confirm that one actor was behind all of them.
- A second, smaller plant that supplies heat to 50,000 residents was also attacked, as CERT Polska disclosed in August 2026. A steam turbine shut down briefly, but customers did not lose heat.

The UK said the attack could have cut power to 500,000 people had it succeeded. Who carried it out is discussed under Attribution.

### June 2026 — Attack on a UK Energy Target

On December 14, 2026, the UK said FSB Center 16 had almost certainly carried out an offensive cyberattack on a British energy-sector target in June 2026. It called this the first known attack of its kind on the UK by the Russian state. The government said the impact was limited and the country's energy supply was not threatened. Its announcement named neither the victim nor the method. The Russian Embassy in London called the allegations groundless, according to The Record.

## Technical Capabilities

**`Havex` / `Oldrea`**: The group's main remote access trojan in its first campaign. It opened backdoors and scanned for ICS devices, including through an OPC (OLE for Process Control) component that listed connected industrial equipment.

**`Karagany` and `Heriplor`**: Backdoors that Symantec saw in both the first and second campaigns. Symantec considers `Heriplor` exclusive to the group, while `Karagany` source code leaked on underground markets and may be used by others. The second campaign also used the `Goodor` and `Dorshel` backdoors.

**Credential theft by document**: Some 2017 emails used the public `Phishery` toolkit. Opening the attached document made the computer contact a remote server and hand over the user's credential hash.

**Network devices**: The group looks for devices that accept common SNMP community strings and sends requests that make them copy their configuration to a server it controls. The July 2026 advisory says these files give it credentials, and warns that some older password formats in them are insecure or readable as plain text. It also exploits CVE-2018-0171 in Cisco Smart Install and CVE-2008-4128, which affects only end-of-life Cisco devices. The FBI has tied the unit to `SYNful Knock`, a router implant publicly identified in 2015. Talos reports traffic redirection through GRE tunnels and access that lasted for years.

**Known vulnerabilities**: The 2020 advisory lists flaws in Citrix, Microsoft Exchange, Exim, Fortinet VPN, and Windows Netlogon software.

**Tools seen in Poland**: CERT Polska describes two wipers, `DynoWiper` and the PowerShell-based `LazyWiper`. Attackers entered the farms through FortiGate devices whose VPN accounts lacked multi-factor authentication, and used default credentials on industrial equipment. Because attribution of the wipers is contested, they are not listed among the group's established tools.

## Attribution

**Indictment.** On March 24, 2022, the U.S. Justice Department announced charges against three alleged officers of Center 16: Pavel Aleksandrovich Akulov, Mikhail Mikhailovich Gavrilov, and Marat Valeryevich Tyukov. A grand jury in Kansas had indicted them in August 2021 over the Havex and Dragonfly 2.0 campaigns. The charges have not been tested at trial.

**Sanctions.** The UK designated Center 16 on December 14, 2026, under its cyber sanctions regulations, with an asset freeze and a director disqualification sanction.

**One unit, several groups.** The July 2026 advisory lists Berserk Bear, Energetic Bear, Crouching Yeti, Dragonfly, Ghost Blizzard, and Static Tundra as industry names for the unit's activity, and cautions that they may not match exactly. The UK sanctions entry also lists Turla, Snake, and Venomous Bear. Researchers track [Turla](/threat-actors/turla/) as a separate group, so its operations are not included here.

**The Polish attack.** Public assessments differ:

- **Governments:** The UK and EU member states attributed the attack to Center 16 on July 13, 2026. Poland's foreign ministry did so on December 14, 2026, "with a very high degree of confidence," calling the unit Energetic Bear or Static Tundra.
- **CERT Polska:** Its January 2026 report found that the attack infrastructure largely matched Static Tundra. It called this the first publicly described destructive activity by that cluster. It saw some resemblance between `DynoWiper` and Sandworm tools, too weak to support attribution, and could not determine whether Sandworm took part.
- **ESET:** It attributes `DynoWiper` to Sandworm with medium confidence, citing similarities to an earlier wiper and to Sandworm's methods. This covers only the wiping stage. ESET had no view of the initial access and said another group may have prepared the way.
- **Dragos:** It attributed the attack with medium confidence to ELECTRUM, a group it says overlaps with Sandworm, The Hacker News reported.

ESET notes that Sandworm is commonly attributed to Unit 74455 of the GRU, Russia's military intelligence agency, which is separate from the FSB. The ESET and Dragos assessments date from January 2026, before the government statements.

## MITRE ATT&CK Profile

**Initial Access**: The group has used trojanized software updates (`T1195.002`), spearphishing attachments (`T1566.001`), compromised websites (`T1189`), and flaws in internet-facing systems (`T1190`). It also enters through VPN and other remote services (`T1133`).

**Persistence**: Stolen accounts, including Microsoft Office 365 accounts, provide continued access (`T1078`).

**Stealth and Credential Access**: Emailed documents loaded remote templates (`T1221`) that forced computers to send credential hashes to attackers (`T1187`).

**Discovery and Collection**: The group maps victim networks (`T1016`) and copies configuration files from routers and switches (`T1602.002`).

**Impact**: Data destruction (`T1485`) is mapped only to the December 2025 attack in Poland, where attribution of the wiper is disputed.

## Sources & References

- [NSA, CISA, and partner agencies: Improve Router Hygiene to Protect Against Russian State-Sponsored Targeting](https://www.ic3.gov/CSA/2026/260713.pdf) — NSA, CISA, and partner agencies, 2026-07-13
- [UK Government: UK sanctions Russian spies behind cyber-attack on Britain](https://www.gov.uk/government/news/uk-sanctions-russian-spies-behind-cyber-attack-on-britain) — UK Government, 2026-12-14
- [UK Government: Sanctions Notice: 14 December 2026, Regime: Cyber](https://assets.publishing.service.gov.uk/media/6b1f89a8aa474bcabefc4704/Sanctions_Notice__Cyber__14_December_2026.pdf) — UK Government, 2026-12-14
- [UK Government: UK and EU strike Russian cyber networks with new sanctions](https://www.gov.uk/government/news/uk-and-eu-strike-russian-cyber-networks-with-new-sanctions) — UK Government, 2026-07-13
- [UK NCSC: UK and Allies urge critical sectors to improve defences against Russian intelligence targeting](https://www.ncsc.gov.uk/news/uk-and-allies-urge-critical-sectors-to-improve-defences-against-russian-intelligence-targeting) — UK NCSC, 2026-07-13
- [Polish Ministry of Foreign Affairs: MFA Statement on Russia's hostile cyber activity](https://www.gov.pl/web/diplomacy/mfa-statement-on-russias-hostile-cyber-activity) — Polish Ministry of Foreign Affairs, 2026-12-14
- [CERT Polska: Energy Sector Incident Report – 29 December](https://cert.pl/uploads/docs/CERT_Polska_Energy_Sector_Incident_Report_2025.pdf) — CERT Polska, 2026-01-30
- [CERT Polska: Follow-Up Report of the December 2025 Energy Sector Incident](https://cert.pl/en/posts/2026/08/incident-follow-up-report-energy-sector-2025/) — CERT Polska, 2026-08-08
- [U.S. Department of Justice: Four Russian Government Employees Charged in Two Historical Hacking Campaigns Targeting Critical Infrastructure Worldwide](https://www.justice.gov/opa/pr/four-russian-government-employees-charged-two-historical-hacking-campaigns-targeting-critical) — U.S. Department of Justice, 2022-03-24
- [Federal Bureau of Investigation: Russian Government Cyber Actors Targeting Networking Devices, Critical Infrastructure](https://www.ic3.gov/PSA/2025/PSA250820) — Federal Bureau of Investigation, 2025-08-20
- [FBI and CISA: Russian State-Sponsored Advanced Persistent Threat Actor Compromises U.S. Government Targets](https://ic3.gov/CSA/2020/201022-1.pdf) — FBI and CISA, 2020-10-22
- [U.S. Department of the Treasury: Treasury Sanctions Russian Cyber Actors for Interference with the 2016 U.S. Elections and Malicious Cyber-Attacks](https://home.treasury.gov/news/press-releases/sm0312) — U.S. Department of the Treasury, 2018-03-15
- [Cybersecurity and Infrastructure Security Agency: Advanced Persistent Threat Activity Targeting Energy and Other Critical Infrastructure Sectors](https://www.cisa.gov/ncas/alerts/TA17-293A) — Cybersecurity and Infrastructure Security Agency, 2017-10-20
- [MITRE ATT&CK: Dragonfly (G0035)](https://attack.mitre.org/groups/G0035/) — MITRE ATT&CK, 2026-07-31
- [MITRE ATT&CK: Backdoor.Oldrea (S0093)](https://attack.mitre.org/software/S0093/) — MITRE ATT&CK, 2025-04-16
- [Cisco Talos: Russian state-sponsored espionage group Static Tundra compromises unpatched end-of-life network devices](https://blog.talosintelligence.com/static-tundra/) — Cisco Talos, 2025-08-20
- [ESET Research: DynoWiper update: Technical analysis and attribution](https://www.eset.com/blog/en/research/dynowiper-update-technical-analysis-attribution/) — ESET Research, 2026-01-30
- [Symantec: Dragonfly: Western energy sector targeted by sophisticated attack group](https://www.security.com/threat-intelligence/dragonfly-energy-sector-cyber-attacks) — Symantec, 2017-09-06
- [The Hacker News: Russia-Aligned ELECTRUM Tied to December 2025 Cyber Attack on Polish Power Grid](https://thehackernews.com/2026/01/russian-electrum-tied-to-december-2025.html) — The Hacker News, 2026-01-28
- [The Record: UK blames Russia's FSB for cyberattack on energy sector, sanctions spy unit](https://therecord.media/uk-blames-fsb-for-energy-cyberattack) — The Record, 2026-12-14
- [SecurityWeek: DHS, FBI Warn of Ongoing APT Attack Against Critical Infrastructure](https://www.securityweek.com/dhs-fbi-warn-ongoing-apt-attack-against-critical-infrastructure/amp/) — SecurityWeek, 2017-10-23
