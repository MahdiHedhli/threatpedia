---
campaignId: "TP-CAMP-2026-0402"
title: "PLC Attacks on U.S. Water and Energy Systems, 2026"
startDate: 2026-03-01
ongoing: true
attackType: "Industrial Control System Disruption"
severity: critical
sector: "Water and Wastewater / Energy / Government Services"
geography: "United States"
threatActor: "Unnamed Iranian-affiliated actors (March activity); July wave unattributed"
attributionConfidence: A1
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: new-threat-intel
generatedDate: 2026-12-23
cves: []
relatedIncidents: []
tags:
  - "iran"
  - "cyberav3ngers"
  - "struvite"
  - "turntag"
  - "industrial-control-systems"
  - "operational-technology"
  - "plc"
  - "rockwell-automation"
  - "schneider-electric"
  - "siemens"
  - "water-sector"
  - "energy"
  - "minnesota"
sources:
  - url: "https://www.ic3.gov/CSA/2026/260722.pdf"
    publisher: "FBI, CISA, and partner agencies"
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-22"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.fbi.gov/investigate/cyber/alerts/2026/malicious-cyber-actors-targeting-water-and-wastewater-sector-internet--facing-programmable-logic-controllers-causing-operational-disruptions"
    publisher: "FBI"
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-30"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://content.govdelivery.com/accounts/MNIT/bulletins/42281a6"
    publisher: "Minnesota IT Services"
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-28"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://mn.gov/mnit/media/blog/?id=38-762209"
    publisher: "Minnesota IT Services"
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-30"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.ic3.gov/CSA/2026/260819.pdf"
    publisher: "NSA, CISA, and partner agencies"
    publisherType: government
    reliability: R1
    publicationDate: "2026-08-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.gov.uk/government/speeches/security-minister-launches-national-cyber-action-plan"
    publisher: "UK Government"
    publisherType: government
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
  - url: "https://www.dragos.com/blog/turntag-ics-malware-struvite"
    publisher: "Dragos"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-09"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.levelblue.com/blogs/spiderlabs-blog/review-of-the-july-2026-cyberattacks-against-u.s.-water-and-wastewater-systems"
    publisher: "LevelBlue"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-08-04"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/new-turntag-ics-malware-changed-settings-in-attacks-on-water-utilities/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/10th-known-ics-malware-turntag-hit-hundreds-of-plcs/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bankinfosecurity.com/attackers-targeted-over-100-us-water-systems-in-july-hacks-a-32659"
    publisher: "BankInfoSecurity"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-26"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://therecord.media/iran-cyberattacks-water-treatment"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-05"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.cbsnews.com/news/more-states-water-systems-cyberattacks-iran-backed-hackers/"
    publisher: "CBS News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-06"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1583.003"
    techniqueName: "Virtual Private Server"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: probable
    evidence: "AA26-097A says the actors worked from leased, third-party hosted infrastructure. Unit 42 describes clusters of leased virtual servers in Europe."
  - techniqueId: "T1133"
    techniqueName: "External Remote Services"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: probable
    evidence: "AA26-097A says the actors connected to internet-facing, misconfigured PLCs with vendor programming software. The advisory itself maps this to T0883, Internet Accessible Device, in ATT&CK for ICS."
  - techniqueId: "T1219"
    techniqueName: "Remote Access Tools"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "AA26-097A maps this technique to one case in which Dropbear SSH was placed on victim modems for remote access through port 22."
  - techniqueId: "T1041"
    techniqueName: "Exfiltration Over C2 Channel"
    tactic: "Exfiltration"
    attack-version: "v19"
    confidence: confirmed
    evidence: "AA26-097A maps this technique to the copying of PLC project files to infrastructure controlled by the actors."
  - techniqueId: "T1565"
    techniqueName: "Data Manipulation"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "AA26-097A maps this technique to altered project files and to manipulated data on HMI and SCADA displays."
---

## Executive Summary

Since at least March 2026, attackers have been reaching into programmable logic controllers (PLCs) at U.S. water, energy, and local government sites over the public internet. They have altered control programs and falsified the data that operators see. The FBI, CISA, and five partner agencies assess that a group of Iranian-affiliated actors is responsible for this activity.

A larger wave hit water utilities in late July. Minnesota reported more than 30 affected community systems. CISA later counted more than 100 internet-exposed water systems targeted. Some utilities lost remote control or pressure, and at least one issued a boil-water advisory. Officials said drinking water remained safe, CBS News reported.

The two sets of events are often reported as one Iranian campaign, but the public evidence differs. No statement from a U.S. federal agency or from Minnesota found as of December 24, 2026, attributes the July wave to anyone. The UK said on December 9 that Iranian state actors were "highly likely" behind a July attack on industrial devices around the world, but it did not mention the U.S. water incidents. Dragos tracks both July waves under a separate name, STRUVITE, and has not tied that group to a state.

## Technical Analysis

### Activity attributed to Iranian-affiliated actors

Advisory AA26-097A was first published on April 7 and updated on July 22. It says the actors connected from foreign addresses and leased hosting to misconfigured PLCs exposed to the internet, using the manufacturers' own programming software. The agencies say the products are not affected by a new vulnerability.

The July update widened the list of observed targets:

- **Rockwell Automation / Allen-Bradley:** CompactLogix and Micro850
- **Schneider Electric:** Modicon M340 (BMX P34)
- **Siemens:** S7-1200

Other brands may also be targeted. The advisory lists traffic to ports 44818, 2222, 102, and 502, and to port 22 on modems. In one case the actors placed the Dropbear SSH program on a victim's modems to keep remote access.

The actors copied project files, which hold a controller's program, and modified or deleted program logic. That included Add-On Instructions, the reusable code blocks in Rockwell programs. Some changes disabled shutdown and alarm functions, so equipment could reach an unsafe state without warning staff. At one victim, a malicious project file kept the normal logic but added code that overrode the instructions for safe operating limits.

### The July water-sector wave

The FBI and EPA alert of July 30 covers incidents reported from July 27. It names a different set of devices, the Rockwell MicroLogix 1100 and 1400 series. Attackers changed device addresses and passwords, which cut operators off from their equipment. At least one organization also found altered project files. Several victims had similar network setups supplied by third parties, which helped the attackers repeat their success.

CISA said the systems hit were most often PLCs connected directly to a cellular modem, according to BankInfoSecurity.

Dragos published a further finding on December 9. It describes two waves:

- **July 26 to 27:** attackers locked operators out of MicroLogix controllers at more than 100 U.S. water utilities. Dragos's blog says nearly 2,000 controllers were affected; BleepingComputer gives 1,800 as the number targeted.
- **July 28 to 31:** a tool Dragos calls TURNTAG was run against about 300 CompactLogix controllers. It overwrites the values a controller uses to run equipment and needs neither an exploit nor credentials. About 97 percent of the targeted controllers showed altered values.

The controllers were spread over about two dozen countries, most of them in the United States. The second wave reached beyond water into oil and gas and manufacturing. BleepingComputer reports that Dragos considers most of the changes experimental.

### Who is behind it

| Source | Activity covered | What it says |
|---|---|---|
| AA26-097A | PLC disruptions since March 2026 | Assessed as a group of Iranian-affiliated actors. Cites similar earlier activity by CyberAv3ngers, which it links to the Islamic Revolutionary Guard Corps, without naming that group as the 2026 operator. |
| FBI and EPA alert | July water-sector wave | Names no actor |
| Minnesota IT Services | July incidents in Minnesota | Not attributed; has not determined that one actor was behind every incident |
| UK Security Minister | A July 2026 attack on industrial devices around the world | Says Iranian state actors "highly likely" carried it out and that a UK company was disrupted. Does not name the devices, the group, or any U.S. victim. |
| Unit 42 | Infrastructure active from early 2025 to August 2026 | Tracks the operator as TGR-STA-1128, which it equates with CyberAv3ngers. The report does not describe the July wave. |
| Dragos | Activity since March 2026, including both July waves | Tracks STRUVITE. Has not corroborated a connection to CyberAv3ngers or its related group BAUXITE. |

The UK statement may or may not refer to the same activity as the July wave against U.S. utilities; neither the UK nor Dragos has publicly connected them. Press reports go further than the U.S. agencies. The Record and CBS News cite unnamed sources who suspect Iran-backed hackers in the July attacks. CBS News adds that investigators had made no formal attribution. CyberAv3ngers is the persona behind the [2023 attacks on Unitronics controllers](/campaigns/cyberav3ngers-ics-water-sector-campaign-2023/), which compromised at least 75 devices. The [sabotage of refrigeration controllers in Europe](/campaigns/european-refrigeration-controller-sabotage-campaign-2026/) in October and November 2026 is covered separately.

### Related Siemens warning

On August 19, the NSA, CISA, FBI, and two other agencies warned of an active threat to Siemens S7 controllers in U.S. critical infrastructure. They said threat actors were preparing capabilities against these devices, including scripts written with the help of AI. The advisory names no actor and does not mention the July attacks. Siemens told Unit 42 that it had seen no rise in attack levels against its industrial products.

## Attack Chain

These stages describe the activity in AA26-097A unless noted.

### Stage 1: Infrastructure and target discovery

The actors leased hosting abroad. Unit 42 identified more than 65 related hosts. It also recorded a scan of 16 organizations from nine of them on November 24, 2025; the targets included state and local government, healthcare, and higher education.

### Stage 2: Access to exposed controllers

The actors connected to internet-facing PLCs with vendor engineering software. They also targeted modems on port 22, and in one case installed Dropbear SSH there to get remote access.

### Stage 3: Theft of project files

Control programs were copied to infrastructure the actors controlled.

### Stage 4: Changes to logic and displays

Program logic was altered or deleted, and values on operator screens were falsified.

### Stage 5: Disruption

Some victims had operational disruption and financial loss. In the July wave, the FBI and EPA reported lost monitoring and control, loss of pressure, and flooding.

## MITRE ATT&CK Mapping

These mappings cover the activity attributed in AA26-097A, not the July wave. The advisory also lists two ATT&CK for ICS techniques: T0883, Internet Accessible Device, and T0885, Commonly Used Port.

### Resource Development

- T1583.003 - Virtual Private Server: leased hosting used to reach victims.

### Initial Access

- T1133 - External Remote Services: PLCs reachable from the internet. This is the nearest Enterprise match to T0883.

### Command and Control

- T1219 - Remote Access Tools: Dropbear SSH placed on victim modems.

### Exfiltration

- T1041 - Exfiltration Over C2 Channel: project files copied to actor-controlled systems.

### Impact

- T1565 - Data Manipulation: altered project files and falsified HMI and SCADA data.

## Timeline

### 2026-03 - Disruptions begin

AA26-097A dates the PLC disruptions to at least this month. Dragos also traces STRUVITE activity to March.

### 2026-04-07 - Joint advisory published

The first version covers Rockwell Automation controllers.

### 2026-07-22 - Advisory updated

The agencies add Schneider Electric and Siemens, new addresses, and the case of the overridden safety logic.

### 2026-07-26 - Water utilities hit

Attacks on more than 30 Minnesota community water systems take place on July 26 and 27. In Braham, controls for the well and treatment plant were disabled and the city relied on stored water until the plant was restored, according to LevelBlue.

### 2026-07-28 - TURNTAG wave begins

Dragos dates the second wave to July 28 through 31.

### 2026-07-30 - Federal alert

The FBI and EPA report incidents in at least seven states. Minnesota says it has no active requests for residents to change their water use.

### 2026-08-05 - At least 12 states affected

The Record names Minnesota, Michigan, Georgia, and South Dakota. The Clayton County Water Authority in Georgia had issued a precautionary boil-water advisory, which was lifted after testing.

### 2026-08-19 - Siemens S7 advisory

U.S. agencies warn of preparations against Siemens controllers.

### 2026-08-26 - CISA count reported

BankInfoSecurity reports CISA's figure of more than 100 targeted water systems.

### 2026-11-30 - Unit 42 report

The company describes a build-up since early 2025 of infrastructure and tools for several manufacturers' equipment, aimed at U.S. and UK water and energy organizations.

### 2026-12-09 - Dragos names STRUVITE and TURNTAG

The company publishes its account of the two July waves.

### 2026-12-09 - UK statement on a July attack

Security Minister Dan Jarvis says Iranian state actors were highly likely behind a July attack on industrial devices worldwide that disrupted a UK company. The speech does not mention the U.S. incidents.

## Remediation & Mitigation

Steps 1 to 9 draw on AA26-097A, the FBI and EPA alert, and Dragos's advice. Step 10 is a general suggestion that follows from the alert's finding about shared network setups.

1. Remove PLCs from direct internet exposure. Put remote access behind a secure gateway or jump host with multi-factor authentication.
2. Find every cellular modem at remote sites, including those installed by vendors. Secure them with strong authentication, turn on logging, and consider a private network arrangement from the carrier.
3. Set the physical mode switch on Rockwell controllers to run. Change it only for planned updates.
4. Compare the program running on each controller with a known-good copy, including Add-On Instructions. Check backups for malicious logic before restoring them.
5. Record normal controller values as well. Dragos recommends this because TURNTAG changes values.
6. Replace default and weak passwords, and turn off unused services such as Telnet, FTP, and VNC.
7. Restrict which addresses can reach PLC ports. Check logs against the addresses published in AA26-097A, but vet them before blocking, as the agencies advise.
8. Practice running the plant by hand, and test the continuity plan.
9. Plan replacements for controllers that are no longer supported.
10. Ask integrators whether other customers share the same network design, since a common setup lets one method work at many sites.

## Sources & References

- [FBI, CISA, and partner agencies: Iranian-Affiliated Cyber Actors Exploit Programmable Logic Controllers Across US Critical Infrastructure](https://www.ic3.gov/CSA/2026/260722.pdf) — FBI, CISA, and partner agencies, 2026-07-22
- [FBI: Malicious Cyber Actors Targeting Water and Wastewater Sector Internet-Facing Programmable Logic Controllers Causing Operational Disruptions](https://www.fbi.gov/investigate/cyber/alerts/2026/malicious-cyber-actors-targeting-water-and-wastewater-sector-internet--facing-programmable-logic-controllers-causing-operational-disruptions) — FBI, 2026-07-30
- [Minnesota IT Services: State partners coordinate response to cyberattack affecting Minnesota water systems](https://content.govdelivery.com/accounts/MNIT/bulletins/42281a6) — Minnesota IT Services, 2026-07-28
- [Minnesota IT Services: Minnesota continues response to cyber activity affecting community water systems](https://mn.gov/mnit/media/blog/?id=38-762209) — Minnesota IT Services, 2026-07-30
- [NSA, CISA, and partner agencies: Defending Against an Active Threat to Siemens S7 Series PLCs](https://www.ic3.gov/CSA/2026/260819.pdf) — NSA, CISA, and partner agencies, 2026-08-19
- [UK Government: Security Minister launches National Cyber Action Plan](https://www.gov.uk/government/speeches/security-minister-launches-national-cyber-action-plan) — UK Government, 2026-12-09
- [Palo Alto Networks Unit 42: The Evolution of CyberAv3ngers Water and Wastewater Systems Targeting](https://unit42.paloaltonetworks.com/cyberav3ngers-ics-attacks/) — Palo Alto Networks Unit 42, 2026-11-30
- [Dragos: TURNTAG ICS Malware: What Dragos Recommends Asset Owners Look For and Do](https://www.dragos.com/blog/turntag-ics-malware-struvite) — Dragos, 2026-12-09
- [LevelBlue: Review of the July 2026 Cyberattacks Against U.S. Water and Wastewater Systems](https://www.levelblue.com/blogs/spiderlabs-blog/review-of-the-july-2026-cyberattacks-against-u.s.-water-and-wastewater-systems) — LevelBlue, 2026-08-04
- [BleepingComputer: New TurnTag ICS malware changed settings in attacks on water utilities](https://www.bleepingcomputer.com/news/security/new-turntag-ics-malware-changed-settings-in-attacks-on-water-utilities/) — BleepingComputer, 2026-12-10
- [SecurityWeek: 10th Known ICS Malware 'Turntag' Hit Hundreds of PLCs](https://www.securityweek.com/10th-known-ics-malware-turntag-hit-hundreds-of-plcs/) — SecurityWeek, 2026-12-10
- [BankInfoSecurity: Attackers Targeted Over 100 US Water Systems in July Hacks](https://www.bankinfosecurity.com/attackers-targeted-over-100-us-water-systems-in-july-hacks-a-32659) — BankInfoSecurity, 2026-08-26
- [The Record: Cyberattacks on water systems expand to 12 states as South Dakota, Georgia announce incidents](https://therecord.media/iran-cyberattacks-water-treatment) — The Record, 2026-08-05
- [CBS News: At least 12 states report cyberattacks on water systems possibly linked to Iran-backed hackers, sources say](https://www.cbsnews.com/news/more-states-water-systems-cyberattacks-iran-backed-hackers/) — CBS News, 2026-08-06
