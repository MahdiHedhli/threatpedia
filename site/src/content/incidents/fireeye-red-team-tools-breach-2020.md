---
eventId: "TP-2020-0002"
title: "FireEye Red Team Tools Breach"
date: 2020-12-08
attackType: "Espionage"
severity: critical
sector: "Technology"
geography: "Global"
threatActor: "APT29"
attributionConfidence: A1
reviewStatus: "under_review"
confidenceGrade: A
generatedBy: "dangermouse-bot"
generatedDate: 2026-04-19
cves: []
relatedSlugs:
  - "solarwinds-orion-supply-chain-compromise-2020"
  - "solarwinds-supply-chain-campaign"
  - "apt29"
tags:
  - "solarwinds"
  - "apt29"
  - "fireeye"
  - "svr"
  - "red-team"
sources:
  - url: "https://www.sec.gov/Archives/edgar/data/1370880/000137088020000037/feye-20201208.htm"
    publisher: "FireEye"
    publisherType: vendor
    reliability: R1
    publicationDate: "2020-12-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/unauthorized-access-of-fireeye-red-team-tools"
    publisher: "Mandiant"
    publisherType: vendor
    reliability: R1
    publicationDate: "2020-12-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://github.com/mandiant/red_team_tool_countermeasures/blob/master/CVEs_red_team_tools.md"
    publisher: "Mandiant"
    publisherType: vendor
    reliability: R1
    publicationDate: "2020-12-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/evasive-attacker-leverages-solarwinds-supply-chain-compromises-with-sunburst-backdoor"
    publisher: "Mandiant"
    publisherType: vendor
    reliability: R1
    publicationDate: "2020-12-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.intelligence.senate.gov/wp-content/uploads/2024/08/sites-default-files-documents-os-kmandia-022321.pdf"
    publisher: "U.S. Senate Select Committee on Intelligence"
    publisherType: government
    reliability: R1
    publicationDate: "2021-02-23"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://bidenwhitehouse.archives.gov/briefing-room/statements-releases/2021/04/15/fact-sheet-imposing-costs-for-harmful-foreign-activities-by-the-russian-government"
    publisher: "The White House"
    publisherType: government
    reliability: R1
    publicationDate: "2021-04-15"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://attack.mitre.org/campaigns/C0024/"
    publisher: "MITRE ATT&CK"
    publisherType: research
    reliability: R1
    publicationDate: "2026-07-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/the-solarwinds-cyberattack-the-hack-the-victims-and-what-we-know/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2020-12-19"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1195.002"
    techniqueName: "Compromise Software Supply Chain"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "FireEye's CEO told the Senate that the investigation led to an implant in SolarWinds Orion software updates, and BleepingComputer lists FireEye among the customers breached through it."
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "probable"
    evidence: "BleepingComputer, citing journalist Kim Zetter, says the attackers used stolen credentials to register a device with FireEye's multifactor authentication system."
  - techniqueId: "T1098.005"
    techniqueName: "Device Registration"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "FireEye's CEO said the intrusion came to light when an employee's account registered a second phone that the employee had not added."
---

## Summary

On December 8, 2020, the security company FireEye said a state-sponsored attacker had broken into its network and stolen some of its Red Team tools, the software it used to test customers' defenses. FireEye's incident response business is now Mandiant, part of Google.

FireEye's own investigation then traced the break-in to a hidden backdoor in updates for SolarWinds Orion, a network monitoring product. It made that finding public on December 13, which exposed one of the largest known supply chain espionage operations. The U.S. government later attributed that operation to Russia's Foreign Intelligence Service (SVR), also known as APT29.

## Technical Analysis

The stolen tools ranged from simple scripts that automate reconnaissance to full frameworks similar to Cobalt Strike and Metasploit. FireEye said none of them contained zero-day exploits and that they relied on well-known methods.

FireEye published detection rules on the day of the disclosure in the OpenIOC, YARA, Snort, and ClamAV formats. It counted more than 300 countermeasures in December 2020 and more than 500 by February 2021. It also published 16 CVEs, in a suggested order of priority, that customers should fix to blunt the tools. The list shows what the tools could exploit. It does not describe how FireEye was breached.

Few details of the attackers' movements inside FireEye are public. The company said they used a new combination of techniques and worked to evade security tools and forensic review.

## Attack Chain

### Stage 1: Trojanized Update

In February 2021, FireEye's chief executive, Kevin Mandia, told a Senate committee that investigators had exhausted other leads before they took apart the Orion software. They found code planted in its updates that delivered the SUNBURST backdoor. BleepingComputer lists FireEye among the SolarWinds customers breached this way.

### Stage 2: Account Misuse

An employee's account registered a second phone for two-factor codes. The employee had not done this. BleepingComputer, citing journalist Kim Zetter, says the attackers used stolen credentials to add the device.

### Stage 3: Search and Theft

The attackers took the Red Team tools. FireEye said they mainly looked for information about certain government customers.

## Impact Assessment

FireEye said in its December 8 filing that it had seen no evidence that the attacker removed data from the main systems that hold customer information. That was an early finding, made while the investigation was still under way.

The company also said it had seen no sign of the stolen tools in use. Mandia repeated this in his February 2021 testimony. The larger effect was the discovery of the SolarWinds operation, which is covered in [SolarWinds Orion Supply Chain Compromise](/incidents/solarwinds-orion-supply-chain-compromise-2020/).

## Attribution

FireEye first said only that the attacker was a nation with top-tier offensive capabilities. On December 13, 2020, it named the cluster behind the SolarWinds operation UNC2452. In 2022, Mandiant merged UNC2452 into APT29.

On April 15, 2021, the White House named the SVR as the perpetrator of the SolarWinds operation and said the U.S. intelligence community had high confidence in that finding. The statement does not mention FireEye. The link to FireEye comes from the company's own finding that Orion was the way in.

## Timeline

### 2020-11 — Intrusion Detected

In late November, an alert about a newly registered phone leads FireEye to the intrusion.

### 2020-12-08 — Breach Disclosed

FireEye announces the theft and releases countermeasures.

### 2020-12-12 — SolarWinds Told

FireEye informs SolarWinds that Orion has been compromised.

### 2020-12-13 — Supply Chain Attack Disclosed

FireEye publishes its analysis of SUNBURST.

### 2021-02-23 — Senate Testimony

Mandia describes the investigation to the Senate Select Committee on Intelligence.

### 2021-04-15 — SVR Named

The White House attributes the SolarWinds operation to the SVR.

## Remediation & Mitigation

Organizations can still check for the 16 flaws that FireEye listed. In FireEye's order of priority, they are:

- CVE-2019-11510 (Pulse Secure SSL VPN)
- CVE-2020-1472 (Microsoft Active Directory)
- CVE-2018-13379 (Fortinet FortiGate SSL VPN)
- CVE-2018-15961 (Adobe ColdFusion)
- CVE-2019-0604 (Microsoft SharePoint)
- CVE-2019-0708 (Windows Remote Desktop Services)
- CVE-2019-11580 (Atlassian Crowd)
- CVE-2019-19781 (Citrix ADC and Gateway)
- CVE-2020-10189 (ManageEngine Desktop Central)
- CVE-2014-1812 (Windows)
- CVE-2019-3398 (Atlassian Confluence)
- CVE-2020-0688 (Microsoft Exchange)
- CVE-2016-0167 (Windows)
- CVE-2017-11774 (Microsoft Outlook)
- CVE-2018-8581 (Microsoft Exchange Server)
- CVE-2019-8394 (ManageEngine ServiceDesk Plus)

The detection rules remain in Mandiant's public GitHub repository, next to that list.

The case also shows the value of alerts on new multifactor devices. Ask the account owner to confirm each new registration, and treat an unconfirmed one as a possible intrusion.

## Sources & References

- [FireEye: Form 8-K, December 8, 2020](https://www.sec.gov/Archives/edgar/data/1370880/000137088020000037/feye-20201208.htm) — FireEye, 2020-12-08
- [Mandiant: Unauthorized Access of FireEye Red Team Tools](https://cloud.google.com/blog/topics/threat-intelligence/unauthorized-access-of-fireeye-red-team-tools) — Mandiant, 2020-12-08
- [Mandiant: Prioritized list of CVEs for the Red Team tools](https://github.com/mandiant/red_team_tool_countermeasures/blob/master/CVEs_red_team_tools.md) — Mandiant, 2020-12-08
- [Mandiant: Highly Evasive Attacker Leverages SolarWinds Supply Chain to Compromise Multiple Global Victims With SUNBURST Backdoor](https://cloud.google.com/blog/topics/threat-intelligence/evasive-attacker-leverages-solarwinds-supply-chain-compromises-with-sunburst-backdoor) — Mandiant, 2020-12-13
- [U.S. Senate Select Committee on Intelligence: Prepared Statement of Kevin Mandia, CEO of FireEye, Inc.](https://www.intelligence.senate.gov/wp-content/uploads/2024/08/sites-default-files-documents-os-kmandia-022321.pdf) — U.S. Senate Select Committee on Intelligence, 2021-02-23
- [The White House: FACT SHEET: Imposing Costs for Harmful Foreign Activities by the Russian Government](https://bidenwhitehouse.archives.gov/briefing-room/statements-releases/2021/04/15/fact-sheet-imposing-costs-for-harmful-foreign-activities-by-the-russian-government) — The White House, 2021-04-15
- [MITRE ATT&CK: SolarWinds Compromise](https://attack.mitre.org/campaigns/C0024/) — MITRE ATT&CK, 2026-07-31
- [BleepingComputer: The SolarWinds cyberattack: The hack, the victims, and what we know](https://www.bleepingcomputer.com/news/security/the-solarwinds-cyberattack-the-hack-the-victims-and-what-we-know/) — BleepingComputer, 2020-12-19
