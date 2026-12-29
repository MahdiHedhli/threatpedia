---
name: "Cyber Army of Russia Reborn"
aliases:
  - "CARR"
  - "CyberArmyofRussia_Reborn"
  - "Cyber Army of Russia"
  - "People's Cyber Army of Russia"
  - "Z-Pentest"
  - "Z-Pentest Alliance"
  - "Z-Alliance"
affiliation: "Russia (GRU-backed, per the US Justice Department)"
motivation: "Hacktivism and sabotage in support of Russia's geopolitical interests"
status: active
country: "Russia"
firstSeen: "2022"
lastSeen: "2026"
targetSectors:
  - "Water and Wastewater"
  - "Food and Agriculture"
  - "Energy"
  - "Government"
  - "Elections"
targetGeographies:
  - "United States"
  - "Ukraine"
  - "Europe"
  - "Denmark"
  - "Norway"
  - "Canada"
tools: []
mitreMappings:
  - techniqueId: "T1595.002"
    techniqueName: "Vulnerability Scanning"
    tactic: "Reconnaissance"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory of December 2025 says these groups scan the internet for devices with open VNC ports."
  - techniqueId: "T1583.003"
    techniqueName: "Virtual Private Server"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory says the groups use temporary virtual private servers to run password-guessing tools."
  - techniqueId: "T1585.001"
    techniqueName: "Social Media Accounts"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The Justice Department says CARR regularly used Telegram to claim attacks and publish photos and videos of them."
  - techniqueId: "T1110.003"
    techniqueName: "Password Spraying"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory lists password spraying against devices that are protected by weak or default passwords."
  - techniqueId: "T1021.005"
    techniqueName: "VNC"
    tactic: "Lateral Movement"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory and CISA's bulletin say the groups connect to industrial control displays through poorly secured VNC."
  - techniqueId: "T1498"
    techniqueName: "Network Denial of Service"
    tactic: "Impact"
    attack-version: "v19"
    confidence: probable
    evidence: "The Justice Department and Treasury say CARR ran denial-of-service attacks and paid for DDoS-for-hire services; they do not specify the type of flood."
attributionConfidence: A1
attributionRationale: "The US Justice Department says the GRU founded, funded, and directed CARR. The FBI, CISA, NSA, and partners assess that GRU Unit 74455 likely supported its creation, and the UK says CARR and Z-Pentest are at least linked to that unit. Agencies differ on whether Z-Pentest is the same group or a successor formed after a split over GRU support."
reviewStatus: "draft_ai"
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
tags:
  - "cyber-army-of-russia-reborn"
  - "carr"
  - "z-pentest"
  - "hacktivism"
  - "russia"
  - "gru"
  - "operational-technology"
  - "water-sector"
  - "sanctions"
sources:
  - url: "https://www.justice.gov/opa/pr/justice-department-announces-actions-combat-two-russian-state-sponsored-cyber-criminal"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2025-12-09"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.justice.gov/usao-cdca/pr/russian-national-sentenced-more-8-years-federal-prison-cyberattacks-oil-and-gas"
    publisher: "US Attorney's Office, Central District of California"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-17"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://home.treasury.gov/news/press-releases/jy2473"
    publisher: "U.S. Department of the Treasury"
    publisherType: government
    reliability: R1
    publicationDate: "2024-07-19"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://content.govdelivery.com/accounts/USDHSCISA/bulletins/3ff13dd"
    publisher: "CISA"
    publisherType: government
    reliability: R1
    publicationDate: "2025-12-09"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.cyber.gov.au/about-us/view-all-content/alerts-and-advisories/pro-russia-hacktivists-conduct-opportunistic-attacks-against-us-and-global-critical-infrastructure"
    publisher: "Australian Cyber Security Centre"
    publisherType: government
    reliability: R1
    publicationDate: "2025-12-10"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.gov.uk/government/publications/profile-gru-cyber-and-hybrid-threat-operations/profile-gru-cyber-and-hybrid-threat-operations"
    publisher: "UK Government"
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-13"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://assets.publishing.service.gov.uk/media/6a548b38a6586e258d371cf2/Sanctions_Notice__Cyber__13_July_2026.pdf"
    publisher: "UK Government"
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-13"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.fe-ddis.dk/globalassets/fe/dokumenter/2025/-russia-responsible-for-cyber-attacks-.pdf"
    publisher: "Danish Defence Intelligence Service"
    publisherType: government
    reliability: R1
    publicationDate: "2025-12-18"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.interior.gob.es/opencms/es/detalle/articulo/La-Policia-Nacional-detiene-a-un-presunto-colaborador-de-los-grupos-hacktivistas-prorrusos-CyberArmy-of-Russia-Reborn-CARR-y-Z-Pentest/"
    publisher: "Spanish Ministry of the Interior"
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-06"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/gru-rise-telegram-minions/"
    publisher: "Mandiant"
    publisherType: vendor
    reliability: R1
    publicationDate: "2022-09-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.zerofox.com/intelligence/profile-z-pentest/"
    publisher: "ZeroFox"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-11-12"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.levelblue.com/blogs/spiderlabs-blog/review-of-the-july-2026-cyberattacks-against-u.s.-water-and-wastewater-systems"
    publisher: "LevelBlue"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-08-04"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.brusselstimes.com/eu-affairs/2229926/eu-targets-russian-linked-cyber-attackers-asset-freezes-coordinated-with-uk"
    publisher: "The Brussels Times"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-14"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://therecord.media/norway-police-suspect-pro-russian-hackers-dam-sabotage"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2025-08-14"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://kyivindependent.com/how-russian-spies-revived-local-hacker-gangs-to-attack-ukraine-and-the-west/"
    publisher: "The Kyiv Independent"
    publisherType: media
    reliability: R2
    publicationDate: "2026-02-03"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://cyberscoop.com/spain-arrests-alleged-cyber-army-of-russia-reborn-member/"
    publisher: "CyberScoop"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-07"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://meduza.io/en/feature/2026/10/28/russia-linked-hackers-are-exploiting-poorly-secured-industrial-systems-to-sabotage-factories-utilities-and-food-production-across-the-west-bloomberg-reports"
    publisher: "Meduza"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-28"
    accessDate: "2026-12-25"
    archived: false
---

## Executive Summary

Cyber Army of Russia Reborn, or CARR, is a pro-Russian group that presents itself as patriotic hacktivists. It has flooded websites with traffic since 2022. In late 2023 it began breaking into the control systems of water utilities, farms, and factories, and it posted videos of the results on Telegram.

US authorities say the group was a creation of the Russian state. The Justice Department says Russia's military intelligence service, the GRU, founded, funded, and directed it.

Since September 2024 most of this activity has appeared under the name Z-Pentest. The Justice Department treats the two names as one group. A joint advisory by the FBI, CISA, NSA, and partners describes Z-Pentest as a new group formed by CARR's administrators and an administrator of [NoName057(16)](/threat-actors/noname057-16/).

The group's methods are simple, and it often exaggerates. Some of its intrusions have still caused real damage, including water spills in Texas and an ammonia leak in Los Angeles. The European Union placed Z-Pentest under sanctions in July 2026.

## Notable Campaigns

### 2022 and 2023: Leaks and Website Attacks

CARR's Telegram channel appeared around April 2022, weeks after Russia's full-scale invasion of Ukraine. It leaked data from Ukrainian organizations and claimed denial-of-service attacks on countries that supported Ukraine. The joint advisory says the group moved into industrial systems in late 2023. It claimed a break-in at a European wastewater plant in October and at two US dairy farms in November.

### January 2024: Texas Water Tanks

CARR claimed responsibility for the overflow of water storage tanks in Abernathy and Muleshoe, Texas, and posted video of the controls being changed. The US Treasury says tens of thousands of gallons were lost. It says the group also took over alarms and pumps at a US energy company. According to Treasury, a lack of technical skill kept the group from causing major damage.

The Justice Department gives a larger total for all of CARR's water attacks: hundreds of thousands of gallons, across several states.

### November 2024: Los Angeles Meat Plant

The Justice Department says CARR attacked a meat processing plant, which spoiled meat and set off an ammonia leak. It also accuses the group of attacking US election infrastructure and the websites of nuclear regulators.

### 2024 and 2025: Water Systems in Denmark and Norway

Denmark's Defence Intelligence Service attributes a destructive attack on a Danish water utility in 2024 to Z-Pentest. It assesses that the group has links to the Russian state.

In April 2025, attackers opened the valves of a small dam in southwestern Norway for about four hours. The Record reported that Norway's security police blamed pro-Russian hackers but formally named no group. A group called Z-Alliance claimed the attack. ZeroFox lists that name as an alias of Z-Pentest.

### July 2026: Saint-Noël, Quebec

Z-Pentest claimed access to the drinking-water system of Saint-Noël on July 23. LevelBlue says the municipality confirmed an intrusion, which an operator noticed and stopped, and said water quality was not affected. No forensic evidence tying Z-Pentest to it has been made public.

### November 2026: Refrigeration Claims

Z-Pentest and NoName057(16) said they were behind attacks on supermarket refrigeration in Europe. ZeroFox says Z-Pentest withdrew its claim after France attributed the first wave to Iran. The [refrigeration controller campaign](/campaigns/european-refrigeration-controller-sabotage-campaign-2026/) is covered separately.

## Technical Capabilities

**Finding a way in.** The joint advisory describes a basic method. The attackers scan the internet for VNC, a remote-desktop tool often used to reach industrial displays. They then try default, weak, or missing passwords. No unknown software flaw is needed.

**Changing the controls.** Once connected, they use the display as an operator would. They change settings, turn off alarms, alter passwords to lock out staff, and record the screen. Operators most often lose the ability to see the process and must run it by hand for a time.

**Denial of service.** The Justice Department says CARR used Russian government money to buy access to DDoS-for-hire services. The advisory says Z-Pentest largely avoids such attacks and concentrates on industrial systems.

**Publicity.** The Justice Department says CARR at times had more than 100 members, including juveniles, and over 75,000 Telegram followers. It claimed hundreds of attacks. CISA warns that these groups often exaggerate or invent results, so a video or post alone does not prove an effect.

### Defensive priorities

The joint advisory recommends these steps for operators of industrial systems:

- Remove control systems and their displays from the public internet, and scan for exposed VNC.
- Replace default passwords, and use multifactor authentication for remote access wherever possible.
- Limit remote accounts to viewing unless control is essential.
- Separate office networks from control networks, and block traffic by default.
- Keep tested backups of control logic and display settings, and practice running by hand.
- Watch for unusual logins and for settings outside safe ranges.

## Attribution

**The GRU link.** The Justice Department says a person known as "Cyber_1ce_Killer," a name associated with at least one GRU officer, told CARR's leaders which kinds of victims to attack and paid for services. The joint advisory assesses that Unit 74455, the unit also known as [Sandworm](/threat-actors/sandworm/), likely supported CARR's creation. The UK, citing that advisory and industry reporting, says CARR and Z-Pentest are at least linked to that unit.

Mandiant reached a more cautious view in 2022. It assessed with moderate confidence that the channel's operators were coordinating with the GRU, partly because some leaks came within a day of GRU attacks on the same victims. In an update in April 2024, Mandiant tied the activity to the GRU team it calls APT44, which is Sandworm. This evidence describes support and coordination. It does not show that CARR's members are Sandworm officers.

**CARR and Z-Pentest.** The advisory says CARR's administrators grew unhappy with GRU funding and support in September 2024 and left to form Z-Pentest. ZeroFox also calls Z-Pentest a successor that evolved from CARR. The Justice Department used Z-Pentest as another name for CARR in both its December 2025 and December 2026 releases.

**People under sanctions.** In July 2024 the US Treasury sanctioned Yuliya Vladimirovna Pankratova, whom it calls CARR's leader and spokesperson, and Denis Olegovich Degtyarenko, whom it calls a primary hacker. The UK and EU sanctioned both on July 13, 2026. The Brussels Times reports that the EU also listed Z-Pentest itself. Sanctions are government decisions, not criminal convictions.

**US criminal case.** In December 2025 the Justice Department announced charges against Victoria Eduardovna Dubranova, a Ukrainian national extradited to the United States. She is accused of conspiring to damage computers and tamper with public water systems, and of three other offenses in the CARR case. She faces a separate NoName057(16) case.

**What is known about her plea.** The Justice Department's December 2025 announcement says she pleaded not guilty in both cases. It gave trial dates of February 3, 2026, for the NoName057(16) case and April 7, 2026, for the CARR case. No later department statement that changes the plea was found, and the court docket could not be reviewed.

Press accounts disagree. The Kyiv Independent on February 3 and CyberScoop on July 7 each said in one sentence that she had pleaded guilty in both cases, without naming a source. The Kyiv Independent's article also described both prosecutions as still to begin. On October 28, Meduza, summarizing a Bloomberg investigation, said she was in custody and denied the charges. A guilty plea is therefore not established. No report of a trial, verdict, or sentence was found as of December 25, 2026.

The State Department has offered up to $2 million for information about people associated with CARR.

**Arrest in Spain.** Spain's National Police announced on July 6, 2026, that it had arrested a man in Palencia in March after a tip from the FBI. He is suspected of supporting CARR and Z-Pentest and of helping a Ukrainian hacker linked to CARR flee to Russia. The police did not name him. CyberScoop reported at the time that he had not been formally charged. Meduza's October summary of the Bloomberg report said he had pleaded not guilty and was not in custody.

**Sector16.** This separate group appeared in January 2025 and worked with Z-Pentest. That month the two posted a video of an intrusion into the controls of oil pumps and tanks in Texas. On December 17, 2026, a US court sentenced Artem Vladimirovich Revenskii, whom prosecutors say conspired with Sector16, to 100 months in prison. He had pleaded guilty in May to conspiring to damage a protected computer and to two fraud and identity-theft charges.

## MITRE ATT&CK Profile

These mappings come from the joint advisory and US government releases. The advisory also lists techniques from the separate ATT&CK matrix for industrial systems.

### Reconnaissance

T1595.002 - Active Scanning: Vulnerability Scanning: The groups look for internet-facing devices with open VNC ports.

### Resource Development

T1583.003 - Acquire Infrastructure: Virtual Private Server: Temporary servers run the password-guessing tools.

T1585.001 - Establish Accounts: Social Media Accounts: Telegram channels carry claims, photos, and videos of attacks.

### Credential Access

T1110.003 - Brute Force: Password Spraying: Common passwords are tried against exposed devices.

### Lateral Movement

T1021.005 - Remote Services: VNC: VNC provides direct access to industrial displays.

### Impact

T1498 - Network Denial of Service: Traffic floods are used to take websites offline.

## Sources & References

- [U.S. Department of Justice: Justice Department Announces Actions to Combat Two Russian State-Sponsored Cyber Criminal Hacking Groups](https://www.justice.gov/opa/pr/justice-department-announces-actions-combat-two-russian-state-sponsored-cyber-criminal) — U.S. Department of Justice, 2025-12-09
- [US Attorney's Office, Central District of California: Russian National Sentenced to More Than 8 Years in Federal Prison for Cyberattacks on Oil and Gas Infrastructure, Fraud and ID Theft](https://www.justice.gov/usao-cdca/pr/russian-national-sentenced-more-8-years-federal-prison-cyberattacks-oil-and-gas) — US Attorney's Office, Central District of California, 2026-12-17
- [U.S. Department of the Treasury: Treasury Sanctions Leader and Primary Member of the Cyber Army of Russia Reborn](https://home.treasury.gov/news/press-releases/jy2473) — U.S. Department of the Treasury, 2024-07-19
- [CISA: Opportunistic Pro-Russia Hacktivists Attack US and Global Critical Infrastructure](https://content.govdelivery.com/accounts/USDHSCISA/bulletins/3ff13dd) — CISA, 2025-12-09
- [Australian Cyber Security Centre: Pro-Russia hacktivists conduct opportunistic attacks against US and global critical infrastructure](https://www.cyber.gov.au/about-us/view-all-content/alerts-and-advisories/pro-russia-hacktivists-conduct-opportunistic-attacks-against-us-and-global-critical-infrastructure) — Australian Cyber Security Centre, 2025-12-10
- [UK Government: Profile: GRU cyber and hybrid threat operations](https://www.gov.uk/government/publications/profile-gru-cyber-and-hybrid-threat-operations/profile-gru-cyber-and-hybrid-threat-operations) — UK Government, 2026-07-13
- [UK Government: Sanctions Notice: 13 July 2026, Regime: Cyber](https://assets.publishing.service.gov.uk/media/6a548b38a6586e258d371cf2/Sanctions_Notice__Cyber__13_July_2026.pdf) — UK Government, 2026-07-13
- [Danish Defence Intelligence Service: Russia is responsible for destructive and disruptive cyberattacks against Denmark](https://www.fe-ddis.dk/globalassets/fe/dokumenter/2025/-russia-responsible-for-cyber-attacks-.pdf) — Danish Defence Intelligence Service, 2025-12-18
- [Spanish Ministry of the Interior: La Policía Nacional detiene a un presunto colaborador de los grupos hacktivistas prorrusos CyberArmy of Russia Reborn (CARR) y Z-Pentest](https://www.interior.gob.es/opencms/es/detalle/articulo/La-Policia-Nacional-detiene-a-un-presunto-colaborador-de-los-grupos-hacktivistas-prorrusos-CyberArmy-of-Russia-Reborn-CARR-y-Z-Pentest/) — Spanish Ministry of the Interior, 2026-07-06
- [Mandiant: Hacktivists Collaborate with GRU-sponsored APT28](https://cloud.google.com/blog/topics/threat-intelligence/gru-rise-telegram-minions/) — Mandiant, 2022-09-23
- [ZeroFox: Profile: Z-Pentest](https://www.zerofox.com/intelligence/profile-z-pentest/) — ZeroFox, 2026-11-12
- [LevelBlue: Review of the July 2026 Cyberattacks Against U.S. Water and Wastewater Systems](https://www.levelblue.com/blogs/spiderlabs-blog/review-of-the-july-2026-cyberattacks-against-u.s.-water-and-wastewater-systems) — LevelBlue, 2026-08-04
- [The Brussels Times: EU targets Russian-linked cyber attackers, asset freezes coordinated with UK](https://www.brusselstimes.com/eu-affairs/2229926/eu-targets-russian-linked-cyber-attackers-asset-freezes-coordinated-with-uk) — The Brussels Times, 2026-07-14
- [The Record: Norway police believe pro-Russian hackers were behind April dam sabotage](https://therecord.media/norway-police-suspect-pro-russian-hackers-dam-sabotage) — The Record, 2025-08-14
- [The Kyiv Independent: How the Kremlin drafted Russia's hackers to attack the West](https://kyivindependent.com/how-russian-spies-revived-local-hacker-gangs-to-attack-ukraine-and-the-west/) — The Kyiv Independent, 2026-02-03
- [CyberScoop: Spain arrests suspected hacker linked to Russian hacktivist campaign](https://cyberscoop.com/spain-arrests-alleged-cyber-army-of-russia-reborn-member/) — CyberScoop, 2026-07-07
- [Meduza: Russia-linked hackers are exploiting poorly secured industrial systems to sabotage factories, utilities, and food production across the West, Bloomberg reports](https://meduza.io/en/feature/2026/10/28/russia-linked-hackers-are-exploiting-poorly-secured-industrial-systems-to-sabotage-factories-utilities-and-food-production-across-the-west-bloomberg-reports) — Meduza, 2026-10-28
