---
eventId: "TP-2016-0001"
title: "Kyiv Power Grid Attack (Industroyer)"
date: 2016-12-17
attackType: "Sabotage"
severity: critical
sector: "Energy & Utilities"
geography: "Ukraine"
threatActor: "Sandworm"
attributionConfidence: A1
reviewStatus: "under_review"
confidenceGrade: A
generatedBy: "dangermouse-bot"
generatedDate: 2026-04-19
cves: []
relatedSlugs:
  - "ukraine-power-grid-attack-2015"
  - "sandworm-ukraine-power-grid-campaign-2015"
  - "sandworm"
tags:
  - "ukr-power-grid"
  - "industroyer"
  - "sandworm"
  - "scada"
  - "sabotage"
sources:
  - url: "https://www.justice.gov/archives/opa/pr/six-russian-gru-officers-charged-connection-worldwide-deployment-destructive-malware-and"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2020-10-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2015-5374"
    publisher: "National Vulnerability Database"
    publisherType: government
    reliability: R1
    publicationDate: "2026-06-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.eset.com/blog/en/research/industroyer-biggest-threat-industrial-control-systems-since-stuxnet/"
    publisher: "ESET"
    publisherType: vendor
    reliability: R1
    publicationDate: "2017-06-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.eset.com/blog/en/business-topics/threat-landscape/industroyer2-industroyer-reloaded/"
    publisher: "ESET"
    publisherType: vendor
    reliability: R1
    publicationDate: "2022-04-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://nsarchive.gwu.edu/sites/default/files/documents/3869008/Dragos-CRASHOVERRIDE-Analyzing-the-Threat-to.pdf"
    publisher: "Dragos"
    publisherType: vendor
    reliability: R1
    publicationDate: "2017-06-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.virusbulletin.com/uploads/pdf/conference_slides/2018/Slowik-VB2018-CRASHOVERRIDE.pdf"
    publisher: "Dragos"
    publisherType: vendor
    reliability: R1
    publicationDate: "2018-10-04"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://attack.mitre.org/campaigns/C0025/"
    publisher: "MITRE ATT&CK"
    publisherType: research
    reliability: R1
    publicationDate: "2026-07-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.gov.uk/government/publications/profile-gru-cyber-and-hybrid-threat-operations/profile-gru-cyber-and-hybrid-threat-operations"
    publisher: "UK Foreign, Commonwealth & Development Office"
    publisherType: government
    reliability: R1
    publicationDate: "2025-07-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/ukraine-power-company-confirms-hackers-caused-outage/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2017-01-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/russian-hackers-behind-ukraine-power-outage-may-have-sought-more-damage"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2019-09-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/government/cyber-attack-causes-second-power-grid-outage-in-the-ukraine-in-the-past-year/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2016-12-20"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1003.001"
    techniqueName: "LSASS Memory"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records Mimikatz use to capture and reuse legitimate credentials, and Dragos describes two Mimikatz builds."
  - techniqueId: "T1505.001"
    techniqueName: "SQL Stored Procedures"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK and Dragos describe the use of MS-SQL stored procedures, including xp_cmdshell, to run commands."
  - techniqueId: "T1554"
    techniqueName: "Compromise Host Software Binary"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK and ESET describe a trojanized copy of Windows Notepad that served as an additional backdoor."
  - techniqueId: "T1485"
    techniqueName: "Data Destruction"
    tactic: "Impact"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "ESET and Dragos describe a wiper that cleared registry values for system services and overwrote files, leaving systems unbootable."
---

## Summary

Shortly before midnight on December 17, 2016, a cyberattack cut power at the Pivnichna transmission substation outside Kyiv, Ukraine. The grid operator, Ukrenergo, switched equipment to manual control and restored supply in about 75 minutes. The UK government says a fifth of Kyiv lost power.

ESET and Dragos published analyses of the malware in June 2017. ESET named it Industroyer, and Dragos calls it CRASHOVERRIDE. It can send commands to grid equipment in the industrial protocols that the equipment already uses. The United States and the United Kingdom attribute the attack to Unit 74455 of Russia's military intelligence agency, the GRU, a group widely known as Sandworm.

## Technical Analysis

ESET describes a modular toolkit:

- a main backdoor that installs and controls the other parts and takes orders from a remote server, with traffic hidden in Tor;
- a second backdoor disguised as Windows Notepad, meant to restore access if the first is found;
- four payloads for the protocols IEC 60870-5-101, IEC 60870-5-104, IEC 61850, and OPC Data Access (OPC DA);
- a custom port scanner for mapping the network;
- a wiper that erases registry keys and overwrites files so that systems will not start;
- a denial-of-service tool for Siemens SIPROTEC protective relays.

The payloads did not need a flaw in the protocols, which were designed without security in mind. The relay tool is the exception. It uses CVE-2015-5374, in which crafted packets to UDP port 50000 can make a SIPROTEC device stop responding. A manual reboot may then be needed.

Dragos could not confirm the relay tool from its own samples in 2017. In 2019 it concluded that the tool had failed because of coding errors. Dragos researcher Joe Slowik argued that the attackers wanted to leave the relays unable to protect equipment when operators restored power, which could have caused physical damage and a much longer outage. Dragos added that it is unclear how well this would have worked even without the errors.

## Attack Chain

### Stage 1: Initial Access

The way in has not been established. Dragos found the first definite signs of activity inside the network in October 2016. It noted large phishing campaigns in Ukraine in January 2016 but did not confirm a link.

### Stage 2: Credentials and Movement

Dragos says the attackers began to manipulate industrial network devices and created their own accounts on December 1. They used Mimikatz to capture credentials. On December 12 they first reached three Microsoft SQL servers, probably data historians, and then used them to run commands and send tools to other systems.

### Stage 3: Grid Disruption

The malware carried an activation time of December 17, 2016. Its configuration listed more than 80 targets. Logs reviewed by Dragos show it changing breaker control positions through OPC DA. The public record reviewed does not show that all four protocol payloads ran that night.

### Stage 4: Wiper

After a preset delay, the wiper cleared service entries in the registry and erased files, including control system configurations. This made systems unbootable and recovery harder.

## Impact Assessment

The outage affected parts of Kyiv and the surrounding region. Ukrenergo's acting director, Vsevolod Kovalchuk, said power was back 75 minutes after it failed. Ukrenergo confirmed in January 2017 that a cyberattack was the cause and that workstations and control servers had been disrupted.

The attack was smaller than its makers seem to have planned. Dragos said they reached fewer control systems than intended and that the attempt on the protective relays failed.

## Attribution

On October 19, 2020, the U.S. Department of Justice announced charges against six officers of GRU Unit 74455. It said the group's malware included Industroyer, which caused a blackout in Ukraine. The announcement does not tie any one defendant to Industroyer. The charges are allegations, and the defendants are presumed innocent unless proven guilty.

The UK government also names Unit 74455, which it calls APT44 or Sandworm, as responsible for the 2016 outage.

In 2017 Dragos tracked the attackers as ELECTRUM and assessed with high confidence that they had direct ties to Sandworm. ESET named no one in its 2017 report. At that time it called the use of Industroyer in the blackout highly probable but unconfirmed. By 2022 it stated the connection as fact.

## Timeline

### 2016-10 — First Signs of Activity

Dragos finds the first definite indications of the attackers inside the network.

### 2016-12-01 — Accounts Created

The attackers create accounts and begin to manipulate industrial network devices.

### 2016-12-17 — Power Cut

The substation loses power at 23:53 local time. Supply is restored after about 75 minutes.

### 2017-01-19 — Cyberattack Confirmed

SecurityWeek reports that Ukrenergo's preliminary findings blame a cyberattack.

### 2017-06-12 — Malware Analysis Published

ESET and Dragos publish their reports.

### 2020-10-19 — Charges Announced

The U.S. Department of Justice announces the charges against six GRU officers.

### 2022-04-08 — Industroyer2

A new variant is set to cut power in a region of Ukraine. ESET says with high confidence that it came from the same source code and that Sandworm was responsible.

## Remediation & Mitigation

Dragos gave grid operators this advice:

- Learn where IEC 104 and IEC 61850 are used, record normal traffic, and investigate new flows. Do the same for OPC, because the malware's scans would stand out.
- Keep tested, offline backups of engineering files, such as project logic and device configurations.
- Rehearse the loss of substations and a return to manual operation.
- Do not count on air gaps, one-way firewalls, or antivirus software alone.

Operators of SIPROTEC relays with EN100 Ethernet modules should check their firmware against the CVE-2015-5374 record, which lists version thresholds by module type. Siemens released fixes in July 2015.

The recorded intrusion also gives reason to watch for new privileged accounts, unexpected `xp_cmdshell` use on SQL servers that connect to control networks, and credential dumping on engineering workstations.

## Sources & References

- [U.S. Department of Justice: Six Russian GRU Officers Charged in Connection with Worldwide Deployment of Destructive Malware and Other Disruptive Actions in Cyberspace](https://www.justice.gov/archives/opa/pr/six-russian-gru-officers-charged-connection-worldwide-deployment-destructive-malware-and) — U.S. Department of Justice, 2020-10-19
- [National Vulnerability Database: CVE-2015-5374 Detail](https://nvd.nist.gov/vuln/detail/CVE-2015-5374) — National Vulnerability Database, 2026-06-17
- [ESET: Industroyer: Biggest threat to industrial control systems since Stuxnet](https://www.eset.com/blog/en/research/industroyer-biggest-threat-industrial-control-systems-since-stuxnet/) — ESET, 2017-06-12
- [ESET: Industroyer2: Industroyer reloaded](https://www.eset.com/blog/en/business-topics/threat-landscape/industroyer2-industroyer-reloaded/) — ESET, 2022-04-12
- [Dragos: CRASHOVERRIDE: Analyzing the Threat to Electric Grid Operations](https://nsarchive.gwu.edu/sites/default/files/documents/3869008/Dragos-CRASHOVERRIDE-Analyzing-the-Threat-to.pdf) — Dragos, 2017-06-12
- [Dragos: Anatomy of an Attack: Detecting and Defeating CRASHOVERRIDE (VB2018 slides)](https://www.virusbulletin.com/uploads/pdf/conference_slides/2018/Slowik-VB2018-CRASHOVERRIDE.pdf) — Dragos, 2018-10-04
- [MITRE ATT&CK: 2016 Ukraine Electric Power Attack](https://attack.mitre.org/campaigns/C0025/) — MITRE ATT&CK, 2026-07-31
- [UK Foreign, Commonwealth & Development Office: Profile: GRU cyber and hybrid threat operations](https://www.gov.uk/government/publications/profile-gru-cyber-and-hybrid-threat-operations/profile-gru-cyber-and-hybrid-threat-operations) — UK Foreign, Commonwealth & Development Office, 2025-07-18
- [SecurityWeek: Ukraine Power Company Confirms Hackers Caused Outage](https://www.securityweek.com/ukraine-power-company-confirms-hackers-caused-outage/) — SecurityWeek, 2017-01-19
- [SecurityWeek: Russian Hackers Behind Ukraine Power Outage May Have Sought More Damage](https://www.securityweek.com/russian-hackers-behind-ukraine-power-outage-may-have-sought-more-damage) — SecurityWeek, 2019-09-13
- [BleepingComputer: Cyber-Attack Causes Second Power Grid Outage in the Ukraine in the Past Year](https://www.bleepingcomputer.com/news/government/cyber-attack-causes-second-power-grid-outage-in-the-ukraine-in-the-past-year/) — BleepingComputer, 2016-12-20
