---
campaignId: "TP-CAMP-2023-0001"
title: "CyberAv3ngers IRGC ICS and Water Sector Targeting Campaign"
startDate: 2023-11-22
endDate: 2024-01-31
ongoing: false
attackType: "ICS Exploitation / Default Credential Abuse"
severity: high
sector: "Water and Wastewater / Critical Infrastructure / Industrial Control Systems"
geography: "United States, Israel, United Kingdom, Ireland"
threatActor: "CyberAv3ngers"
attributionConfidence: A1
reviewStatus: "draft_ai"
confidenceGrade: B
generatedBy: "dangermouse-bot"
generatedDate: 2026-05-13
cves:
  - "CVE-2023-6448"
relatedIncidents: []
tags:
  - "cyberav3ngers"
  - "iran"
  - "irgc"
  - "irgc-cec"
  - "ics"
  - "scada"
  - "water-sector"
  - "unitronics"
  - "critical-infrastructure"
  - "plc"
  - "default-credentials"
sources:
  - url: "https://ic3.gov/CSA/2023/231201.pdf"
    publisher: "FBI, CISA, and international partners"
    publisherType: government
    reliability: R1
    publicationDate: "2024-12-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-335a"
    publisher: "CISA"
    publisherType: government
    reliability: R1
    publicationDate: "2023-12-01"
    accessDate: "2026-05-13"
    archived: false
  - url: "https://content.govdelivery.com/accounts/USDHSCISA/bulletins/37de3f0"
    publisher: "CISA"
    publisherType: government
    reliability: R1
    publicationDate: "2023-12-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://content.govdelivery.com/accounts/USDHSCISA/bulletins/37d467f"
    publisher: "CISA"
    publisherType: government
    reliability: R1
    publicationDate: "2023-11-28"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.ic3.gov/CSA/2026/260722.pdf"
    publisher: "FBI, CISA, and partner agencies"
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-22"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://home.treasury.gov/news/press-releases/jy2072"
    publisher: "U.S. Department of the Treasury"
    publisherType: government
    reliability: R1
    publicationDate: "2024-02-02"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2023-6448"
    publisher: "National Vulnerability Database"
    publisherType: government
    reliability: R1
    publicationDate: "2026-06-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cbsnews.com/pittsburgh/news/municipal-water-authority-of-aliquippa-hacked-iranian-backed-cyber-group"
    publisher: "CBS News Pittsburgh"
    publisherType: media
    reliability: R2
    publicationDate: "2023-11-26"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://whyy.org/articles/pennsylvania-water-authority-breach-iran-affiliated-hackers"
    publisher: "WHYY"
    publisherType: media
    reliability: R2
    publicationDate: "2023-12-02"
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
mitreMappings:
  - techniqueId: "T1078.001"
    techniqueName: "Default Accounts"
    tactic: "Initial Access"
    "attack-version": "v19"
    confidence: confirmed
    evidence: "AA23-335A says the compromised Unitronics devices used the default password or no password. The advisory's own tables place the technique under Lateral Movement."
  - techniqueId: "T1133"
    techniqueName: "External Remote Services"
    tactic: "Initial Access"
    "attack-version": "v19"
    confidence: probable
    evidence: "The devices were exposed to the internet and used the default remote communication port, TCP 20256. The advisory does not list this technique."
  - techniqueId: "T1110"
    techniqueName: "Brute Force"
    tactic: "Credential Access"
    "attack-version": "v19"
    confidence: confirmed
    evidence: "AA23-335A maps this technique, saying the actors used brute force to gain access to valid accounts."
  - techniqueId: "T1565.001"
    techniqueName: "Stored Data Manipulation"
    tactic: "Impact"
    "attack-version": "v19"
    confidence: confirmed
    evidence: "AA23-335A maps this technique; the actors erased the original ladder logic and replaced it with their own."
  - techniqueId: "T1531"
    techniqueName: "Account Access Removal"
    tactic: "Impact"
    "attack-version": "v19"
    confidence: confirmed
    evidence: "AA23-335A maps this technique to the renaming of devices, which kept operators from reaching them."
  - techniqueId: "T1491.001"
    techniqueName: "Internal Defacement"
    tactic: "Impact"
    "attack-version": "v19"
    confidence: confirmed
    evidence: "AA23-335A maps the splash page uploaded to HMI screens to this technique."
---

## Executive Summary

Between November 2023 and January 2024, actors using the name [CyberAv3ngers](/threat-actors/cyberav3ngers/) broke into Israeli-made Unitronics controllers that were exposed to the internet with default passwords or none. At least 75 devices were compromised, and at least 34 of them were in the U.S. water and wastewater sector. U.S. agencies date the first access to U.S. water facilities to November 22, 2023.

The FBI, CISA, NSA, EPA, and Israel's cyber directorate published joint advisory AA23-335A on December 1, 2023. It links the actors to Iran's Islamic Revolutionary Guard Corps (IRGC). The updated version of December 18, 2024, adds the Canadian and UK cyber agencies as authors and gives the fuller victim count used here.

The best-known victim is the Municipal Water Authority of Aliquippa in Pennsylvania, which stopped pumping at a pressure station and switched to manual operation. Officials reported no known risk to its drinking water. The attackers did more than deface screens: they replaced the control programs on the devices, which could stop equipment from working as intended.

## Technical Analysis

**What was exposed.** The targets were Unitronics Vision Series programmable logic controllers (PLCs) with a built-in operator screen, known as a human-machine interface (HMI). Water utilities use them, and so do energy, food and beverage, transportation, and healthcare organizations. Unitronics devices are also sold under other brands, so an owner may not recognize the name.

**How access worked.** The agencies say the actors probably got in through devices that were reachable from the internet over the default port, TCP 20256, and had the factory password or no password. The advisory also maps brute force to the activity. The default password was later recorded as CVE-2023-6448, which affects VisiLogic software before version 9.9.00 and Vision and Samba firmware before 12.38. CISA added it to its Known Exploited Vulnerabilities catalog on December 11, 2023.

**What was changed.** The December 2024 update describes several actions on the devices:

- The original ladder logic, which is the controller's program, was erased and replaced with a program that had no inputs or outputs.
- Devices were renamed. A remote connection needs the device name, so this slowed recovery.
- The program was set to an older software version, which blocked connections from engineering workstations.
- Upload and download functions were disabled, and uploads were password-protected.
- The remote port was moved from 20256 to 20257.
- A splash page covered the operator screen, hiding readings and showing a message against Israel.

**Scale and effect.** The agencies assess that the compromises probably came in four waves. Sources describe the overall effect differently:

| Source | Statement on effect |
|---|---|
| U.S. Treasury, February 2024 | The operation did not disrupt any critical services, and incidents were fixed quickly with minimal impact |
| AA23-335A, December 2024 update | The actors changed the devices to disrupt their functions |
| Joint advisory AA26-097A, July 2026 update | The campaign caused disruptive effects |

**Claims and reality.** From September 13 to October 30, 2023, the CyberAv3ngers Telegram channel posted both real and false claims of attacks on Israeli controllers in the water, energy, shipping, and distribution sectors. The agencies say several of the group's claims about Israeli infrastructure since 2020 are false. These claims came before the confirmed compromises and are not counted among the 75 devices.

**Attribution.** The agencies describe CyberAv3ngers as a persona of cyber actors affiliated with the IRGC. The 2026 joint advisory calls it affiliated with the IRGC Cyber-Electronic Command (IRGC-CEC) and treats it as the same actor as the Shahid Kaveh Group.

## Attack Chain

### Stage 1: Finding exposed controllers

The victims' controllers were reachable from the public internet. The advisory does not say how these actors located them. An earlier CISA alert said attackers scan for TCP port 20256 and use scripts written for the Unitronics protocol to check what answers.

### Stage 2: Access with default or missing passwords

The actors connected to devices that still had the factory password or had none. The advisory also lists brute force.

### Stage 3: Replacement of the control program

The original logic was erased and an empty program loaded in its place. Other changes locked engineers out or slowed their return.

### Stage 4: Message on the screen

A splash page declared Israeli-made equipment a legal target. CyberAv3ngers also publicized attacks under its own name.

## MITRE ATT&CK Mapping

### Initial Access

T1078.001 - Valid Accounts: Default Accounts: Devices were reached with the factory password or none. The advisory lists the technique under Lateral Movement.

T1133 - External Remote Services: Controllers accepted remote connections from the internet on TCP port 20256.

### Credential Access

T1110 - Brute Force: The agencies list this technique for gaining access to valid accounts.

### Impact

T1565.001 - Data Manipulation: Stored Data Manipulation: Control programs were erased and replaced.

T1531 - Account Access Removal: The agencies apply this technique to the renaming of devices, which kept operators from reaching them.

T1491.001 - Defacement: Internal Defacement: Operator screens showed the attackers' message.

## Timeline

### 2023-09-13 — Claims Against Israeli Targets Begin

The CyberAv3ngers Telegram channel starts a run of real and false claims about Israeli controllers that lasts until October 30.

### 2023-11-22 — First Access to U.S. Water Facilities

U.S. agencies give this as the date from which the actors accessed multiple water facilities in the United States.

### 2023-11-25 — Aliquippa Finds the Intrusion

An alarm alerts the Municipal Water Authority of Aliquippa to a compromise at a booster station that regulates pressure for Raccoon and Potter Townships. Pumping there stops, and crews switch to manual operation. WHYY later reports that federal officials told the authority of four other utilities and an aquarium breached by the same group.

### 2023-12-01 — Joint Advisory AA23-335A Published

The FBI, CISA, NSA, EPA, and Israel National Cyber Directorate issue the first version. CISA had posted a shorter alert about exploited Unitronics controllers on November 28.

### 2023-12-11 — Default Password Added to the KEV Catalog

CISA lists CVE-2023-6448 and gives federal agencies until December 18 to act. On the same day, The Record reports a two-day water outage for about 160 households in County Mayo, Ireland, after an attack on a Unitronics controller. Its report blames the pro-Iran group. The Irish government department quoted there says there is no suggestion that services in Ireland were specifically targeted.

### 2024-01-31 — End of the Documented Activity

The agencies count the compromised devices over the period from November 2023 to January 2024. They give no exact end date.

### 2024-02-02 — U.S. Sanctions

The Treasury sanctions IRGC-CEC head Hamid Reza Lashgarian and five other officials over the Unitronics intrusions.

### 2024-08-08 — Reward Offer Reported

The Record reports that the State Department is offering up to $10 million for information on the same six men.

### 2024-12-18 — Advisory Updated

The agencies publish the count of at least 75 devices, 34 or more of them in the U.S. water sector, along with details of the changed control programs. They also withdraw the original indicators as outdated.

### 2026-04-07 — New Warning on Controllers

U.S. agencies warn of [new attacks on controllers by Iranian-affiliated actors](/campaigns/plc-attacks-us-water-energy-2026/). They cite the 2023 activity as a similar case but do not name CyberAv3ngers as the 2026 operator.

## Remediation & Mitigation

These steps draw on the updated advisory, with firmware version numbers from NVD. Items 5 and 8 apply its findings about changed control programs and ports.

1. Disconnect controllers from the public internet. If remote access is needed, put it behind a VPN, gateway, or firewall and require multifactor authentication for the network.
2. Replace every default or blank password, including on devices installed by contractors or sold under another brand.
3. Upgrade engineering workstations to VisiLogic 9.9.00 or later, and update Vision and Samba devices to the newest firmware for the model. NVD lists versions before 12.38 as affected.
4. Where a device must stay reachable, change its default port and name and use a firewall that detects repeated login attempts.
5. Compare the program running on each controller with a known good copy. A normal-looking screen does not prove that the logic is unchanged.
6. Keep tested offline backups of controller logic and settings, and hold spare hardware for critical functions.
7. Separate operational networks from business networks, and limit who can change a controller's operating mode.
8. Watch for unexpected logins from the internet, configuration changes, and traffic on ports 20256 and 20257.
9. Do not rely on the indicators from the first version of the advisory. The agencies removed them because they were out of date.

## Sources & References

- [FBI, CISA, and international partners: IRGC-Affiliated Cyber Actors Exploit PLCs in Multiple Sectors, Including US Water and Wastewater Systems Facilities](https://ic3.gov/CSA/2023/231201.pdf) — FBI, CISA, and international partners, 2024-12-18
- [CISA: IRGC-Affiliated Cyber Actors Exploit PLCs in Multiple Sectors, Including U.S. Water and Wastewater Systems Facilities](https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-335a) — CISA, 2023-12-01
- [CISA: CISA and Partners Release Joint Advisory on IRGC-Affiliated Cyber Actors Exploiting PLCs](https://content.govdelivery.com/accounts/USDHSCISA/bulletins/37de3f0) — CISA, 2023-12-01
- [CISA: Exploitation of Unitronics PLCs used in Water and Wastewater Systems](https://content.govdelivery.com/accounts/USDHSCISA/bulletins/37d467f) — CISA, 2023-11-28
- [FBI, CISA, and partner agencies: Iranian-Affiliated Cyber Actors Exploit Programmable Logic Controllers Across US Critical Infrastructure](https://www.ic3.gov/CSA/2026/260722.pdf) — FBI, CISA, and partner agencies, 2026-07-22
- [U.S. Department of the Treasury: Treasury Sanctions Actors Responsible for Malicious Cyber Activities on Critical Infrastructure](https://home.treasury.gov/news/press-releases/jy2072) — U.S. Department of the Treasury, 2024-02-02
- [National Vulnerability Database: CVE-2023-6448](https://nvd.nist.gov/vuln/detail/CVE-2023-6448) — National Vulnerability Database, 2026-06-17
- [CBS News Pittsburgh: Municipal Water Authority of Aliquippa hacked by Iranian-backed cyber group](https://cbsnews.com/pittsburgh/news/municipal-water-authority-of-aliquippa-hacked-iranian-backed-cyber-group) — CBS News Pittsburgh, 2023-11-26
- [WHYY: Pa. water authority one of several organizations breached by Iran-affiliated hackers, federal agencies say](https://whyy.org/articles/pennsylvania-water-authority-breach-iran-affiliated-hackers) — WHYY, 2023-12-02
- [The Record: Two-day water outage in remote Irish region caused by pro-Iran hackers](https://therecord.media/water-outage-in-ireland-county-mayo) — The Record, 2023-12-11
- [The Record: US offers $10 million for info on Iranian leaders behind CyberAv3ngers water utility attacks](https://therecord.media/us-offers-reward-for-info-on-iranian-hackers-water-utilities) — The Record, 2024-08-08
