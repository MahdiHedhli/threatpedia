---
name: "CyberAv3ngers"
aliases:
  - "Shahid Kaveh Group"
  - "CyberAveng3rs"
  - "Cyber Avengers"
  - "Storm-0784"
  - "Hydro Kitten"
  - "UNC5691"
  - "Bauxite"
  - "TGR-STA-1128"
  - "APT Iran"
  - "Soldiers of Solomon"
  - "Mr. Soul"
  - "Cyber Isnaad Front"
affiliation: "Iran (IRGC Cyber-Electronic Command, Shahid Kaveh unit)"
motivation: "Sabotage and influence operations"
status: active
country: "Iran"
firstSeen: "2023"
lastSeen: "2026"
targetSectors:
  - "Water and Wastewater"
  - "Energy"
  - "Food Retail"
  - "Fuel Distribution"
  - "Industrial Control Systems"
targetGeographies:
  - "Israel"
  - "United States"
  - "France"
tools:
  - "IOCONTROL"
  - "FOFA"
mitreMappings:
  - techniqueId: "T1596.005"
    techniqueName: "Scan Databases"
    tactic: "Reconnaissance"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The French C4 report says the unit habitually uses the FOFA scanning service, including in the October 2026 attack."
  - techniqueId: "T1595"
    techniqueName: "Active Scanning"
    tactic: "Reconnaissance"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The C4 report describes mass scanning for Schneider Electric systems over Modbus port 502 in April 2026."
  - techniqueId: "T1587.001"
    techniqueName: "Malware"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: probable
    evidence: "Claroty analyzed IOCONTROL, a custom Linux implant. The US State Department says CyberAv3ngers actors have used it."
  - techniqueId: "T1078.001"
    techniqueName: "Default Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "AA23-335A says the 2023 Unitronics devices were reached through default passwords or no password. The advisory's tables place the technique under Lateral Movement."
  - techniqueId: "T1110"
    techniqueName: "Brute Force"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "AA23-335A maps this technique to the 2023 Unitronics intrusions."
  - techniqueId: "T1037.004"
    techniqueName: "RC Scripts"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Claroty found that IOCONTROL adds an rc3.d boot script so that it runs each time the device restarts."
  - techniqueId: "T1071.005"
    techniqueName: "Publish/Subscribe Protocols"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Claroty found that IOCONTROL communicates over MQTT on port 8883."
  - techniqueId: "T1491.001"
    techniqueName: "Internal Defacement"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "AA23-335A maps this technique to the anti-Israel message left on Unitronics screens."
  - techniqueId: "T1565.001"
    techniqueName: "Stored Data Manipulation"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "AA23-335A maps this technique; the actors erased the ladder logic on Unitronics devices and loaded their own."
  - techniqueId: "T1531"
    techniqueName: "Account Access Removal"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "AA23-335A maps this technique to the 2023 Unitronics intrusions."
  - techniqueId: "T1485"
    techniqueName: "Data Destruction"
    tactic: "Impact"
    attack-version: "v19"
    confidence: possible
    evidence: "Dragos reports that BAUXITE, a group it says overlaps with CyberAv3ngers, used two wipers against Israeli targets in June 2025."
attributionConfidence: A1
attributionRationale: "US agencies tie CyberAv3ngers to the IRGC Cyber-Electronic Command and equate it with the Shahid Kaveh Group. France attributes the October 2026 refrigeration sabotage to the same unit, and the EU sanctioned it in December 2026. Iran denies the French accusation. The July 2026 attacks on US water systems are not attributed to this group by any US agency."
reviewStatus: "draft_ai"
generatedBy: "new-threat-intel"
generatedDate: 2026-12-24
tags:
  - "nation-state"
  - "iran"
  - "irgc"
  - "irgc-cec"
  - "cyberav3ngers"
  - "shahid-kaveh"
  - "industrial-control-systems"
  - "operational-technology"
  - "plc"
  - "unitronics"
  - "iocontrol"
  - "water-sector"
  - "sabotage"
sources:
  - url: "https://www.ic3.gov/CSA/2026/260722.pdf"
    publisher: "FBI, CISA, and partner agencies"
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-22"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://ic3.gov/CSA/2023/231201.pdf"
    publisher: "FBI, CISA, and international partners"
    publisherType: government
    reliability: R1
    publicationDate: "2024-12-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cert.cyber.gouv.fr/uploads/CERTFR-2026-CTI-009.pdf"
    publisher: "CERT-FR"
    publisherType: government
    reliability: R1
    publicationDate: "2026-11-09"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.consilium.europa.eu/en/press/press-releases/2026/12/14/cyber-attacks-council-lists-four-iranian-individuals-and-entity-over-recent-hacks-against-france-and-the-eu/"
    publisher: "Council of the European Union"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.gov.uk/government/speeches/security-minister-launches-national-cyber-action-plan"
    publisher: "UK Government"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-09"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://home.treasury.gov/news/press-releases/jy2072"
    publisher: "U.S. Department of the Treasury"
    publisherType: government
    reliability: R1
    publicationDate: "2024-02-02"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.microsoft.com/en-us/security/security-insider/threat-landscape/iran-surges-cyber-enabled-influence-operations-in-support-of-hamas/"
    publisher: "Microsoft Threat Intelligence"
    publisherType: vendor
    reliability: R1
    publicationDate: "2024-02-26"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://openai.com/index/disrupting-malicious-uses-of-ai-cyberav3ngers/"
    publisher: "OpenAI"
    publisherType: vendor
    reliability: R2
    publicationDate: "2024-10-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://claroty.com/team82/research/inside-a-new-ot-iot-cyber-weapon-iocontrol"
    publisher: "Claroty Team82"
    publisherType: research
    reliability: R1
    publicationDate: "2024-12-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://dti.domaintools.com/research/cyberav3ngers-from-infrastructure-hacks-to-propaganda-machines-in-the-iran-israel-cyber-war"
    publisher: "DomainTools"
    publisherType: vendor
    reliability: R2
    publicationDate: "2025-06-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://dragos.com/resources/press-release/dragos-2026-year-in-review-new-ot-threats-ransomware"
    publisher: "Dragos"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-02-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.dragos.com/blog/turntag-ics-malware-struvite"
    publisher: "Dragos"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-09"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://unit42.paloaltonetworks.com/cyberav3ngers-ics-attacks/"
    publisher: "Palo Alto Networks Unit 42"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-30"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://therecord.media/water-outage-in-ireland-county-mayo"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2023-12-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://therecord.media/us-offers-reward-for-info-on-iranian-hackers-water-utilities"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2024-08-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://therecord.media/us-offers-reward-for-iran-hacker-iocontrol-malware"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2025-06-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://therecord.media/iran-cyberattacks-france-eu"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.irishtimes.com/world/middle-east/2026/11/25/the-secretive-iranian-cyber-unit-behind-europes-freezer-hacks/"
    publisher: "The Irish Times"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-25"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.rtbf.be/article/cyberattaque-de-plusieurs-frigos-dans-des-supermarches-le-ministre-quintin-rappele-a-l-ordre-apres-avoir-evoque-une-origine-iranienne-11814638"
    publisher: "RTBF"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://iranwire.com/en/news/160174-brussels-says-iran-may-be-behind-cyberattacks-on-supermarket-refrigeration-systems/"
    publisher: "IranWire"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-13"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

CyberAv3ngers is a name used by an offensive cyber unit of Iran's Islamic Revolutionary Guard Corps (IRGC). It attacks industrial control equipment and then publicizes the results. US agencies equate it with the Shahid Kaveh Group, part of the IRGC Cyber-Electronic Command (IRGC-CEC). France describes the CyberAv3ngers name as one of several personas that the unit uses to claim attacks.

The group became widely known in November 2023, when it broke into Israeli-made Unitronics controllers at US water utilities. At least 75 devices were compromised, 34 or more of them in the US water sector. France blames the same unit for [sabotaging refrigeration controllers](/campaigns/european-refrigeration-controller-sabotage-campaign-2026/) at about 700 French retail sites in October 2026. The European Union sanctioned the unit and three men on December 14, 2026.

Its part in the [2026 attacks on US controllers](/campaigns/plc-attacks-us-water-energy-2026/) is less settled. US agencies blame Iranian-affiliated actors for activity since March and point to CyberAv3ngers as a similar earlier case, without naming it as the operator. Unit 42 does make that link. As of December 24, 2026, no US agency was found to have attributed the July wave against water utilities to anyone.

## Notable Campaigns

### Claims against Israel, 2020 to October 2023

DomainTools traces the name to 2020, when a group called Cyber Avengers claimed a power outage and rail disruption in Israel. Israeli officials put those events down to technical faults. The current spelling appeared with a new Telegram channel in September 2023. DomainTools says the channel tied itself to the 2020 claims, which does not show that the same people ran both.

Many claims from this period were false or inflated. In October 2023 the group said it had hacked Israel's Dorad power station. DomainTools, citing Kaspersky's Securelist, says its images came from a 2022 leak by Moses Staff, another Iranian persona. Microsoft says the same of power plant documents the group released. Microsoft also says the unit used customized ransomware against security cameras in Israel on October 18, 2023. Its Soldiers of Solomon persona then falsely presented the victims as an air force base.

### Unitronics controllers, November 2023 to January 2024

In the [Unitronics campaign](/campaigns/cyberav3ngers-ics-water-sector-campaign-2023/), US agencies date the first access to US water facilities to November 22, 2023. The attackers reached Unitronics controllers that were exposed to the internet and had default passwords or none. They left an anti-Israel message on the screens. They also replaced the devices' control programs with one that had no inputs or outputs, so the equipment could not work as intended. Victims were spread over several US states and other countries.

The Municipal Water Authority of Aliquippa in Pennsylvania had to switch to manual operation. Accounts of the wider effect differ in emphasis. The US Treasury said in February 2024 that the operation did not disrupt any critical services, while the 2026 joint advisory says it caused disruptive effects.

In December 2023 about 160 households in County Mayo, Ireland, lost water for two days after a similar attack. The Record said it appeared to be the work of CyberAv3ngers. The Irish government department that commented named no group.

### Fuel systems and IOCONTROL, 2023 to 2024

Claroty analyzed malware called IOCONTROL that was taken from a Gasboy fuel management system. It links the sample to CyberAv3ngers attacks on Orpak and Gasboy fuel equipment in Israel and the United States, reported between mid-October 2023 and late January 2024. The group claimed 200 gas stations; that number is its own. Claroty saw signs of renewed activity in July and August 2024. The US State Department also says CyberAv3ngers actors have used IOCONTROL.

### Sabotage claims and US controllers, March 2026 onward

A report by C4, France's interagency body for cyber threat analysis, says the unit claimed a large sabotage campaign against Israeli and US interests in March and April 2026. The equipment affected included Israeli refrigeration systems.

The table shows how each source treats the 2026 activity against controllers.

| Source | Activity | Link to CyberAv3ngers |
|---|---|---|
| US joint advisory AA26-097A | US controller disruptions since March 2026 | Assessed as Iranian-affiliated. Cites the group's 2023 campaign as similar but does not name it as the 2026 operator. |
| France (C4) | Sabotage in March and April 2026; refrigeration attack of October 11 to 12, 2026 | Says the Shahid Kaveh unit claimed the first and carried out the second |
| Unit 42 | Attacks on US water and energy control systems; servers brought online in stages from early 2025; traffic to US state government and academic industrial networks in March 2026 | Tracks the operator as TGR-STA-1128 and equates it with CyberAv3ngers and Storm-0784 |
| UK Security Minister | A July 2026 attack on industrial devices around the world | Says Iranian state actors highly likely carried it out. Names no group and no US victim. |
| Dragos | Activity since March 2026, including the July waves against US water utilities and other sites | Tracks the operator as STRUVITE. Has not corroborated a connection to CyberAv3ngers. |

### Refrigeration and hydropower in France, October 2026

On the night of October 11 to 12, defrost settings on refrigeration controllers were turned to high temperatures at about 700 French retail sites. France reported large stock losses and at least 15 fires. Schneider Electric equipment at small hydroelectric plants was hit in the same operation, with moderate effects.

A second wave struck several European countries on November 1 to 2. The French attribution does not cover it. Belgium's interior minister, Bernard Quintin, told parliament on November 12 that serious indications held by Belgian services suggested Iran could be behind the attack, according to RTBF. He did not accuse Iran formally. The foreign minister said it was too early to confirm Iran's involvement. Neither statement, as reported, named Shahid Kaveh.

## Technical Capabilities

**Exposed devices and simple access.** The group's best-documented intrusions needed no software flaw. In 2023 it used default or missing passwords on controllers open to the internet. The French report says the unit has held scripts since at least June 2024 that scan for, access, and control industrial equipment from Schneider Electric, Siemens, and Rockwell. It also regularly uses FOFA, a search service for internet-connected devices. In April 2026 it scanned widely for Schneider Electric systems over Modbus port 502.

**Changing what equipment does.** The 2023 attacks replaced controller programs. The 2026 attack in France changed operating settings. In both cases the attackers altered how a device behaved rather than stealing data from it.

**IOCONTROL.** Claroty describes a Linux implant for many kinds of embedded equipment: cameras, routers, firewalls, controllers, and operator panels. Affected vendors include Unitronics, Orpak, Hikvision, D-Link, Teltonika, Red Lion, Phoenix Contact, and Baicells. The malware can:

- run commands on the device and scan ports from it;
- restart with the device and delete itself on command;
- communicate over MQTT, a messaging protocol common in connected devices, on port 8883;
- look up its server through Cloudflare's encrypted DNS service, which hides the lookup.

**Wipers.** Dragos says BAUXITE, which it says overlaps with CyberAv3ngers, used two custom wipers against Israeli targets in June 2025. No source reviewed ties those wipers to the CyberAv3ngers name directly.

**Use of ChatGPT.** In October 2024 OpenAI said it had banned accounts that appeared to belong to the group. They had asked about vulnerabilities, code, and default passwords for industrial devices. OpenAI concluded that they gained no new capability.

**Publicity.** Attacks are announced under hacktivist names and amplified by IRGC-linked media. The French report says CyberbanNews, which it calls a propaganda outlet of the unit, relayed the refrigeration attack from October 13. The mix of real and false claims means that a claim alone is weak evidence of an intrusion.

### Defensive priorities

The first four points follow from the US advisories and the French case, the fifth from Claroty's analysis. The last is a general suggestion.

- Take controllers, operator panels, and refrigeration equipment off the public internet. Put remote access behind a gateway with multi-factor authentication.
- Replace default and blank passwords, including on equipment installed by contractors.
- Set physical mode switches to run where controllers have them.
- Keep offline copies of controller programs and settings, and compare running devices with them.
- On embedded Linux devices, look for unexpected MQTT traffic on port 8883, a file at /usr/bin/iocontrol, and the boot script S93InitSystemd.sh.
- Check a public claim of compromise against device logs and configuration before accepting or dismissing it.

## Attribution

**Position in the IRGC.** The US advisory first issued on April 7, 2026, and updated on July 22 treats CyberAv3ngers and the Shahid Kaveh Group as the same actor, affiliated with the IRGC-CEC. Microsoft had already linked Shahid Kaveh to its label Storm-0784 in February 2024. The French report places Shahid Kaveh inside the IRGC-CEC and lists CyberAveng3rs, Soldiers of Solomon, Mr. Soul, and Cyber Isnaad Front as personas that claim some of its attacks. The Irish Times says the unit is named after Mahmoud Kaveh, an Iranian commander who died in the Iran-Iraq War of the 1980s.

**Names.** Labels do not all describe the same thing. Some are names for a tracked cluster, and others are public personas.

| Name | Used by | Note |
|---|---|---|
| Shahid Kaveh Group | US agencies, France, EU, Microsoft | The IRGC unit |
| Storm-0784 | Microsoft | Applied to Shahid Kaveh |
| TGR-STA-1128 | Unit 42 | Equated with CyberAv3ngers |
| BAUXITE | Dragos | Reported as an overlap, not an exact match |
| Hydro Kitten, UNC5691, APT Iran | Listed by US agencies as industry or open-source names | |
| Soldiers of Solomon, Mr. Soul | US agencies, France | Personas. The 2023 advisory described Soldiers of Solomon as a separate, reportedly connected group. |
| Cyber Isnaad Front | France | Persona |

**Basis for the French finding.** France cites infrastructure that was also used to scout other industrial equipment, the use of FOFA, traces of Farsi, and the CyberbanNews coverage. The underlying evidence has not been published. Iran has denied any role.

**Sanctions and rewards.**

- **February 2, 2024:** The US Treasury sanctioned IRGC-CEC head Hamid Reza Lashgarian and five other officials over the Unitronics attacks: Mahdi Lashgarian, Hamid Homayunfal, Milad Mansuri, Mohammad Bagher Shirinkar, and Reza Mohammad Amin Saberian. The release does not use the name CyberAv3ngers.
- **August 2024:** The State Department offered up to $10 million for information on the same six men, this time naming the group.
- **June 2025:** A further offer of up to $10 million sought information on the persona Mr. Soul.
- **December 14, 2026:** The EU listed Shahid Kaveh, Hamid Reza Lashgarian, and two men it calls leading officers of the unit, Reza Salarvand and Mahdi Lashgarian. All face asset freezes, and the three men face travel bans.

The Paris prosecutor has opened a judicial investigation into the same three men and requested international arrest warrants.

**Other Iranian groups.** [Handala](/threat-actors/handala/) is a separate persona. It is not among the names that the US advisory or the French report gives for this unit.

## MITRE ATT&CK Profile

These mappings combine the 2023 joint advisory, the French report, and vendor analysis. They leave out the agencies' mappings for the [2026 US activity](/campaigns/plc-attacks-us-water-energy-2026/), since that advisory does not name this group as the operator.

### Reconnaissance

T1596.005 - Search Open Technical Databases: Scan Databases: The unit uses the FOFA service to find exposed equipment.

T1595 - Active Scanning: It scanned widely for Schneider Electric controllers in April 2026.

### Resource Development

T1587.001 - Develop Capabilities: Malware: IOCONTROL is a custom implant for embedded Linux devices.

### Initial Access

T1078.001 - Valid Accounts: Default Accounts: Unitronics devices were reached with factory passwords or none.

### Persistence

T1037.004 - Boot or Logon Initialization Scripts: RC Scripts: IOCONTROL restarts with the device through a boot script.

### Credential Access

T1110 - Brute Force: US agencies list this technique for the 2023 intrusions.

### Command and Control

T1071.005 - Application Layer Protocol: Publish/Subscribe Protocols: IOCONTROL takes commands over encrypted MQTT.

### Impact

T1491.001 - Defacement: Internal Defacement: Screens showed a message against Israel.

T1565.001 - Data Manipulation: Stored Data Manipulation: Original controller programs were erased and replaced.

T1531 - Account Access Removal: US agencies list this technique for the 2023 intrusions.

T1485 - Data Destruction: Two wipers used against Israeli targets in 2025, reported by Dragos for the overlapping group BAUXITE.

## Sources & References

- [FBI, CISA, and partner agencies: Iranian-Affiliated Cyber Actors Exploit Programmable Logic Controllers Across US Critical Infrastructure](https://www.ic3.gov/CSA/2026/260722.pdf) — FBI, CISA, and partner agencies, 2026-07-22
- [FBI, CISA, and international partners: IRGC-Affiliated Cyber Actors Exploit PLCs in Multiple Sectors, Including US Water and Wastewater Systems Facilities](https://ic3.gov/CSA/2023/231201.pdf) — FBI, CISA, and international partners, 2024-12-18
- [CERT-FR: Activités cyber offensives menées par des acteurs iraniens liés au CGRI](https://cert.cyber.gouv.fr/uploads/CERTFR-2026-CTI-009.pdf) — CERT-FR, 2026-11-09
- [Council of the European Union: Cyber-attacks: Council lists three Iranian individuals and one entity over recent hacks against France and the EU](https://www.consilium.europa.eu/en/press/press-releases/2026/12/14/cyber-attacks-council-lists-four-iranian-individuals-and-entity-over-recent-hacks-against-france-and-the-eu/) — Council of the European Union, 2026-12-14
- [UK Government: Security Minister launches National Cyber Action Plan](https://www.gov.uk/government/speeches/security-minister-launches-national-cyber-action-plan) — UK Government, 2026-12-09
- [U.S. Department of the Treasury: Treasury Sanctions Actors Responsible for Malicious Cyber Activities on Critical Infrastructure](https://home.treasury.gov/news/press-releases/jy2072) — U.S. Department of the Treasury, 2024-02-02
- [Microsoft Threat Intelligence: Iran surges cyber-enabled influence operations in support of Hamas](https://www.microsoft.com/en-us/security/security-insider/threat-landscape/iran-surges-cyber-enabled-influence-operations-in-support-of-hamas/) — Microsoft Threat Intelligence, 2024-02-26
- [OpenAI: CyberAv3ngers: Iran-linked cyber research activity](https://openai.com/index/disrupting-malicious-uses-of-ai-cyberav3ngers/) — OpenAI, 2024-10-01
- [Claroty Team82: Inside a New OT/IoT Cyberweapon: IOCONTROL](https://claroty.com/team82/research/inside-a-new-ot-iot-cyber-weapon-iocontrol) — Claroty Team82, 2024-12-10
- [DomainTools: CyberAv3ngers: From Infrastructure Hacks to Propaganda Machines in the Iran-Israel Cyber War](https://dti.domaintools.com/research/cyberav3ngers-from-infrastructure-hacks-to-propaganda-machines-in-the-iran-israel-cyber-war) — DomainTools, 2025-06-24
- [Dragos: Dragos OT Cybersecurity Report: Adversaries Increase Real-World Impact, Map Control Loops Across Industrial Infrastructure](https://dragos.com/resources/press-release/dragos-2026-year-in-review-new-ot-threats-ransomware) — Dragos, 2026-02-17
- [Dragos: TURNTAG ICS Malware: What Dragos Recommends Asset Owners Look For and Do](https://www.dragos.com/blog/turntag-ics-malware-struvite) — Dragos, 2026-12-09
- [Palo Alto Networks Unit 42: The Evolution of CyberAv3ngers Water and Wastewater Systems Targeting](https://unit42.paloaltonetworks.com/cyberav3ngers-ics-attacks/) — Palo Alto Networks Unit 42, 2026-11-30
- [The Record: Two-day water outage in remote Irish region caused by pro-Iran hackers](https://therecord.media/water-outage-in-ireland-county-mayo) — The Record, 2023-12-11
- [The Record: US offers $10 million for info on Iranian leaders behind CyberAv3ngers water utility attacks](https://therecord.media/us-offers-reward-for-info-on-iranian-hackers-water-utilities) — The Record, 2024-08-08
- [The Record: US offering $10 million for info on Iranian hackers behind IOControl malware](https://therecord.media/us-offers-reward-for-iran-hacker-iocontrol-malware) — The Record, 2025-06-16
- [The Record: EU sanctions Iranian cyber unit over fridge sabotage attacks in France](https://therecord.media/iran-cyberattacks-france-eu) — The Record, 2026-12-14
- [The Irish Times: The secretive Iranian cyber unit behind Europe's freezer hacks](https://www.irishtimes.com/world/middle-east/2026/11/25/the-secretive-iranian-cyber-unit-behind-europes-freezer-hacks/) — The Irish Times, 2026-11-25
- [RTBF: Cyberattaque des frigos : le ministre Quintin pointe la piste iranienne, Prévot le recadre](https://www.rtbf.be/article/cyberattaque-de-plusieurs-frigos-dans-des-supermarches-le-ministre-quintin-rappele-a-l-ordre-apres-avoir-evoque-une-origine-iranienne-11814638) — RTBF, 2026-11-12
- [IranWire: Brussels Says Iran May Be Behind Cyberattacks on Supermarket Refrigeration Systems](https://iranwire.com/en/news/160174-brussels-says-iran-may-be-behind-cyberattacks-on-supermarket-refrigeration-systems/) — IranWire, 2026-11-13
