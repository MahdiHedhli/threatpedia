---
campaignId: "TP-CAMP-2015-0001"
title: "Sandworm Ukraine Power Grid Attacks Campaign"
startDate: 2015-12-23
endDate: 2016-12-17
ongoing: false
attackType: "Sabotage"
severity: critical
sector: "Energy & Utilities"
geography: "Ukraine"
threatActor: "Sandworm"
attributionConfidence: A1
reviewStatus: "draft_human"
confidenceGrade: A
generatedBy: "kernel-k"
generatedDate: 2026-04-17
cves: []
relatedIncidents:
  - "ukraine-power-grid-attack-2015"
  - "ukraine-power-grid-industroyer-2016"
tags:
  - "sandworm"
  - "ukraine"
  - "power-grid"
  - "ics"
  - "scada"
  - "blackenergy"
  - "killdisk"
  - "industroyer"
  - "sabotage"
sources:
  - url: "https://www.justice.gov/archives/opa/pr/six-russian-gru-officers-charged-connection-worldwide-deployment-destructive-malware-and"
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
  - url: "https://nsarchive.gwu.edu/sites/default/files/documents/3891751/SANS-and-Electricity-Information-Sharing-and.pdf"
    publisher: "E-ISAC and SANS ICS"
    publisherType: research
    reliability: R1
    publicationDate: "2016-03-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://attack.mitre.org/campaigns/C0028/"
    publisher: "MITRE ATT&CK"
    publisherType: research
    reliability: R1
    publicationDate: "2026-08-04"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.eset.com/blog/en/research/industroyer-biggest-threat-industrial-control-systems-since-stuxnet/"
    publisher: "ESET"
    publisherType: vendor
    reliability: R1
    publicationDate: "2017-06-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://nsarchive.gwu.edu/sites/default/files/documents/3869008/Dragos-CRASHOVERRIDE-Analyzing-the-Threat-to.pdf"
    publisher: "Dragos"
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
  - url: "https://www.securityweek.com/ukraine-power-company-confirms-hackers-caused-outage/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2017-01-19"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1566.001"
    techniqueName: "Spearphishing Attachment"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records Microsoft Office attachments sent by email before the 2015 attack."
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records stolen valid accounts used to move through the 2015 victims' networks."
  - techniqueId: "T1133"
    techniqueName: "External Remote Services"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records stolen accounts used to enter the 2015 control networks through the VPN that grid operators used."
  - techniqueId: "T1561.002"
    techniqueName: "Disk Structure Wipe"
    tactic: "Impact"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "E-ISAC and SANS say a modified KillDisk erased the master boot record of affected systems in 2015."
  - techniqueId: "T1485"
    techniqueName: "Data Destruction"
    tactic: "Impact"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "ESET says the 2016 malware included a wiper that erased registry keys and overwrote files."
---

## Executive Summary

In December 2015 and again in December 2016, hackers cut electricity in Ukraine. The first attack hit three regional power distributors. The second hit one transmission substation near Kyiv.

The United States and the United Kingdom attribute both attacks to Unit 74455 of Russia's military intelligence agency, the GRU. The group is widely known as [Sandworm](/threat-actors/sandworm/).

The two attacks used different methods. In 2015, people took over the utilities' own control screens and opened breakers by hand. In 2016, malware called Industroyer, or CRASHOVERRIDE, was built to send those commands itself. Each attack has its own page: [2015](/incidents/ukraine-power-grid-attack-2015/) and [2016](/incidents/ukraine-power-grid-industroyer-2016/).

## Technical Analysis

**2015: people at the controls.** E-ISAC and SANS say about 225,000 customers of three companies lost power and at least 27 substations went offline. The UK government says 230,000 people were affected for between one and six hours. The attackers appear to have been inside the networks for more than six months. They used stolen accounts to enter the control networks through VPNs that seem to have had no two-factor authentication.

They also made recovery harder. They loaded malicious firmware onto serial-to-Ethernet converters, which cut off remote control of equipment. They erased the startup records of computers with a modified KillDisk, scheduled a shutdown of backup power, and flooded a call center with calls.

**2016: malware at the controls.** ESET found four components, each for a different industrial protocol: IEC 60870-5-101, IEC 60870-5-104, IEC 61850, and OPC DA. These protocols were designed without security in mind, so the malware did not need a flaw in them to give orders. It also carried a main backdoor, a second backdoor disguised as Notepad, and a wiper meant to leave computers unable to start.

Dragos says the malware cut power at a single transmission substation. The energy company said supply was restored after just over an hour. The UK government says about a fifth of Kyiv lost power. Dragos thought many parts of the attack looked like a proof of concept.

## Attack Chain

### Stage 1: Getting In

In 2015, the attackers sent Office files that installed the BlackEnergy malware. How they got in for the 2016 attack has not been established.

### Stage 2: Reaching the Control Network

In 2015, they stole passwords and used the operators' own VPN.

### Stage 3: Cutting Power

In 2015, they opened breakers through the operators' screens. In 2016, Industroyer was set to act on December 17.

### Stage 4: Slowing Recovery

Both attacks used tools that wiped computers. The 2015 attack also damaged field equipment and blocked phone lines.

## MITRE ATT&CK Mapping

**T1566.001 - Spearphishing Attachment (Initial Access)**: MITRE ATT&CK records Microsoft Office attachments sent by email before the 2015 attack.

**T1078 - Valid Accounts (Initial Access)**: MITRE ATT&CK records stolen valid accounts used to move through the 2015 victims' networks.

**T1133 - External Remote Services (Initial Access)**: MITRE ATT&CK records stolen accounts used to enter the 2015 control networks through the VPN that grid operators used.

**T1561.002 - Disk Structure Wipe (Impact)**: E-ISAC and SANS say a modified KillDisk erased the master boot record of affected systems in 2015.

**T1485 - Data Destruction (Impact)**: ESET says the 2016 malware included a wiper that erased registry keys and overwrote files.

## Timeline

### 2015-12-23 — First Power Cut

Three distributors lost control of their substations. Crews restored supply by switching to manual operation.

### 2016-03-18 — First Detailed Analysis

E-ISAC and SANS described how the 2015 attack worked. They did not say who was responsible.

### 2016-12-17 — Second Power Cut

Power failed at the Pivnichna substation in the night of December 17 to 18.

### 2017-06-12 — Industroyer Described

ESET and Dragos published their findings. ESET thought it highly probable that the malware had been used in the outage but did not name a culprit. Dragos linked the attackers, which it called ELECTRUM, to Sandworm with high confidence.

### 2020-10-19 — U.S. Charges

The Justice Department charged six officers of Unit 74455 over a series of attacks. These included attacks on Ukraine's power grid, Ministry of Finance, and State Treasury Service between December 2015 and December 2016. One of them, Pavel Frolov, is alleged to have developed parts of KillDisk. The charges are allegations, and the defendants are presumed innocent unless proven guilty.

### 2022-04-08 — A Later Attempt

A new version, Industroyer2, was scheduled to cut power in a region of Ukraine. ESET attributed it to Sandworm with high confidence. It falls outside the 2015-2016 campaign but shows that the tool was reused.

## Remediation & Mitigation

E-ISAC, SANS, and Dragos drew these lessons for grid operators:

- Separate office networks from control networks.
- After a break-in, reset passwords, above all for VPN and administrator accounts.
- Know where industrial protocols are used, record normal traffic, and investigate anything new.
- Keep tested, offline backups of engineering files, such as project logic and device settings.
- Rehearse substation outages, manual operation, and recovery of the control system.
- Don't treat air gaps, one-way firewalls, or antivirus software as enough against this kind of attack.

Two more steps follow from the 2015 attack: require multifactor authentication on every remote connection to a control network, and plan another way for customers to report outages if phone lines are blocked.

On December 24, 2026, NotPetya was removed from this campaign's list of incidents. It is a separate 2017 attack that U.S. prosecutors attribute to the same unit.

## Sources & References

- [U.S. Department of Justice: Six Russian GRU Officers Charged in Connection with Worldwide Deployment of Destructive Malware and Other Disruptive Actions in Cyberspace](https://www.justice.gov/archives/opa/pr/six-russian-gru-officers-charged-connection-worldwide-deployment-destructive-malware-and) — U.S. Department of Justice, 2020-10-19
- [UK Government: Profile: GRU cyber and hybrid threat operations](https://www.gov.uk/government/publications/profile-gru-cyber-and-hybrid-threat-operations/profile-gru-cyber-and-hybrid-threat-operations) — UK Government, 2026-07-13
- [E-ISAC and SANS ICS: Analysis of the Cyber Attack on the Ukrainian Power Grid](https://nsarchive.gwu.edu/sites/default/files/documents/3891751/SANS-and-Electricity-Information-Sharing-and.pdf) — E-ISAC and SANS ICS, 2016-03-18
- [MITRE ATT&CK: 2015 Ukraine Electric Power Attack (C0028)](https://attack.mitre.org/campaigns/C0028/) — MITRE ATT&CK, 2026-08-04
- [ESET: Industroyer: Biggest threat to industrial control systems since Stuxnet](https://www.eset.com/blog/en/research/industroyer-biggest-threat-industrial-control-systems-since-stuxnet/) — ESET, 2017-06-12
- [Dragos: CRASHOVERRIDE: Analyzing the Threat to Electric Grid Operations](https://nsarchive.gwu.edu/sites/default/files/documents/3869008/Dragos-CRASHOVERRIDE-Analyzing-the-Threat-to.pdf) — Dragos, 2017-06-12
- [ESET: Industroyer2: Industroyer reloaded](https://www.eset.com/blog/en/business-topics/threat-landscape/industroyer2-industroyer-reloaded/) — ESET, 2022-04-12
- [SecurityWeek: Ukraine Power Company Confirms Hackers Caused Outage](https://www.securityweek.com/ukraine-power-company-confirms-hackers-caused-outage/) — SecurityWeek, 2017-01-19
