---
eventId: TP-2015-0002
title: "Ukraine Power Grid Cyberattack"
date: 2015-12-23
attackType: Sabotage
severity: critical
sector: Energy & Utilities
geography: Ukraine
threatActor: Sandworm
attributionConfidence: A1
reviewStatus: under_review
confidenceGrade: A
generatedBy: dangermouse-bot
generatedDate: 2026-04-16
cves: []
relatedSlugs:
  - "sandworm"
  - "ukraine-power-grid-industroyer-2016"
  - "sandworm-ukraine-power-grid-campaign-2015"
  - "notpetya-wiper-attack-2017"
tags:
  - sabotage
  - critical-infrastructure
  - energy
  - power-grid
  - ukraine
  - sandworm
  - blackenergy
  - killdisk
  - ics
  - scada
  - russia
sources:
  - url: "https://nsarchive.gwu.edu/sites/default/files/documents/3891751/SANS-and-Electricity-Information-Sharing-and.pdf"
    publisher: "E-ISAC and SANS ICS"
    publisherType: research
    reliability: R1
    publicationDate: "2016-03-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cyote.inl.gov/content/uploads/24/2025/12/CyOTE-Case-Study_Ukraine-2015.pdf"
    publisher: "Idaho National Laboratory"
    publisherType: government
    reliability: R1
    publicationDate: "2022-06-30"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.boozallen.com/content/dam/boozallen/documents/2016/09/ukraine-report-when-the-lights-went-out.pdf"
    publisher: "Booz Allen Hamilton"
    publisherType: vendor
    reliability: R2
    publicationDate: "2016-09-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://attack.mitre.org/campaigns/C0028/"
    publisher: "MITRE ATT&CK"
    publisherType: research
    reliability: R1
    publicationDate: "2026-08-04"
    accessDate: "2026-12-24"
    archived: false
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
mitreMappings:
  - techniqueId: T1566.001
    techniqueName: "Spearphishing Attachment"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "E-ISAC and SANS describe Word and Excel files that carried BlackEnergy 3."
  - techniqueId: T1059.005
    techniqueName: "Visual Basic"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE ATT&CK records a VBA macro that installed BlackEnergy components."
  - techniqueId: T1133
    techniqueName: "External Remote Services"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE ATT&CK records a modified Dropbear SSH client used as a backdoor."
  - techniqueId: T1078
    techniqueName: "Valid Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Booz Allen Hamilton says the attackers used valid credentials to take over operator workstations and to reach a control application through a VPN."
  - techniqueId: T1561.002
    techniqueName: "Disk Structure Wipe"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "E-ISAC and SANS say a modified KillDisk erased the master boot record of affected systems."
---

## Summary

On December 23, 2015, attackers took over the control systems of three Ukrainian electricity distributors and switched off substations by remote control. The companies were Prykarpattyaoblenergo, Chernivtsioblenergo, and Kyivoblenergo. About 225,000 customers lost power, according to a March 2016 analysis by E-ISAC and SANS. The UK government puts the number at 230,000 people and the length of the outage at one to six hours.

The attackers also worked to slow the recovery. They wiped computers, disabled equipment used for remote control, cut backup power, and flooded a call center with calls. Crews restored the supply by closing breakers by hand.

The United States and the United Kingdom attribute the attack to Unit 74455 of Russia's military intelligence agency, the GRU, a group widely known as [Sandworm](/threat-actors/sandworm/).

## Technical Analysis

Malware gave the attackers access, but it did not switch off the power. E-ISAC and SANS concluded that the outage came from people operating the control system directly, using the same screens as the utilities' own staff.

Several tools and weaknesses made this possible:

- **BlackEnergy 3** arrived in Word and Excel files. The files used no software flaw. They asked the reader to enable macros, which then installed the malware.
- **Stolen passwords** gave access to VPN connections that led from the office network to the control network. Those VPNs appear to have had no two-factor authentication.
- **Malicious firmware** was loaded onto serial-to-Ethernet converters. This left them unusable, so operators could no longer send commands to the breakers.
- **KillDisk** erased the master boot record of Windows systems and deleted logs.

## Attack Chain

### Stage 1: Phishing

E-ISAC and SANS say the attackers appear to have been inside the networks for more than six months. Booz Allen Hamilton dates the earliest known phishing against Prykarpattyaoblenergo to May 12, 2014. The Idaho National Laboratory also says access may go back to May 2014.

### Stage 2: Passwords and Movement

The attackers collected passwords, including with a keylogger, and created their own privileged accounts. They used valid accounts to pass through the VPNs into the control networks.

### Stage 3: Opening the Breakers

At about 3:30 p.m. local time, operators at Chernivtsioblenergo saw the cursors on their control screens moving. At Kyivoblenergo, where the attack began at about 3:35 p.m., the attackers sent commands from their own copy of the control software. Seven 110 kV substations and 23 substations of 35 kV were disconnected there for three hours.

### Stage 4: Blocking Recovery

The attackers bricked the converters, ran KillDisk, and had scheduled backup power supplies to shut down. A flood of calls disabled Kyivoblenergo's call center, so customers could not report the outage.

## Impact Assessment

Power returned within hours because staff could still visit substations and work the breakers by hand. Restoring normal remote control took much longer. The Idaho National Laboratory says the companies were still operating breakers manually more than two months later.

## Attribution

Ukraine's security service, the SBU, blamed Russia immediately. The first public analyses were more cautious. E-ISAC and SANS did not address who was responsible. Booz Allen Hamilton judged in 2016 that a state-backed group was highly likely but found no conclusive proof of which one.

On October 19, 2020, the U.S. Justice Department announced charges against six GRU officers over a series of attacks that included the 2015 and 2016 attacks on Ukraine's grid. One defendant, Pavel Frolov, is alleged to have developed components of KillDisk. The charges are allegations, and the defendants are presumed innocent unless proven guilty.

## Timeline

### 2014-05-12 — Earliest Known Phishing

Booz Allen Hamilton's date for the first known malicious Office files sent to Prykarpattyaoblenergo.

### 2015-12-23 — Power Cut

Attackers open breakers at three distributors in mid-afternoon. Supply is restored within about six hours.

### 2016-03-18 — Technical Analysis Published

E-ISAC and SANS publish their analysis of the attack.

### 2016-12-17 — Second Attack on the Grid

A different attack, using the [Industroyer malware](/incidents/ukraine-power-grid-industroyer-2016/), cuts power in part of Kyiv.

### 2020-10-19 — Charges Announced

The U.S. Justice Department announces charges against six GRU officers.

## Remediation & Mitigation

The following steps address the weaknesses described above:

- Separate office networks from control networks, and limit the connections between them.
- Require multifactor authentication for every remote connection to a control network, and close connections that are not needed.
- Block macros in Office files that come from outside the organization.
- Watch for remote sessions, new privileged accounts, and firmware changes in control networks.
- Keep spare or recoverable field devices, and offline backups of control system software and settings.
- Protect the management of backup power systems, and plan another way for customers to report outages.
- Practice running the system by hand.

On December 24, 2026, this page removed claims that the attackers used PowerShell to install BlackEnergy and that the three companies ran control systems from particular named suppliers, because no source checked supports them.

## Sources & References

- [E-ISAC and SANS ICS: Analysis of the Cyber Attack on the Ukrainian Power Grid](https://nsarchive.gwu.edu/sites/default/files/documents/3891751/SANS-and-Electricity-Information-Sharing-and.pdf) — E-ISAC and SANS ICS, 2016-03-18
- [Idaho National Laboratory: Precursor Analysis Report: Ukraine Energy Sector Cyber Attack 2015](https://cyote.inl.gov/content/uploads/24/2025/12/CyOTE-Case-Study_Ukraine-2015.pdf) — Idaho National Laboratory, 2022-06-30
- [Booz Allen Hamilton: When the Lights Went Out](https://www.boozallen.com/content/dam/boozallen/documents/2016/09/ukraine-report-when-the-lights-went-out.pdf) — Booz Allen Hamilton, 2016-09-01
- [MITRE ATT&CK: 2015 Ukraine Electric Power Attack (C0028)](https://attack.mitre.org/campaigns/C0028/) — MITRE ATT&CK, 2026-08-04
- [U.S. Department of Justice: Six Russian GRU Officers Charged in Connection with Worldwide Deployment of Destructive Malware](https://www.justice.gov/opa/pr/six-russian-gru-officers-charged-connection-worldwide-deployment-destructive-malware-and) — U.S. Department of Justice, 2020-10-19
- [UK Government: Profile: GRU cyber and hybrid threat operations](https://www.gov.uk/government/publications/profile-gru-cyber-and-hybrid-threat-operations/profile-gru-cyber-and-hybrid-threat-operations) — UK Government, 2026-07-13
