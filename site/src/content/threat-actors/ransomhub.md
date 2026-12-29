---
name: "RansomHub"
aliases:
  - "Cyclops"
  - "Knight"
  - "Greenbottle"
affiliation: "Cybercriminal"
motivation: "Financial / Ransomware Extortion"
status: "inactive"
country: "Unknown"
firstSeen: "2024"
lastSeen: "2025-03"
targetSectors:
  - "Water and Wastewater"
  - "Information Technology"
  - "Government Services and Facilities"
  - "Healthcare and Public Health"
  - "Emergency Services"
  - "Food and Agriculture"
  - "Financial Services"
  - "Commercial Facilities"
  - "Critical Manufacturing"
  - "Transportation"
  - "Communications"
tools:
  - "RansomHub ransomware"
  - "Mimikatz"
  - "AnyDesk"
  - "Cobalt Strike"
  - "Metasploit"
  - "Rclone"
  - "WinSCP"
  - "TDSSKiller"
  - "LaZagne"
mitreMappings:
  - techniqueId: "T1566"
    techniqueName: "Phishing"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory says affiliates sent mass phishing and spear-phishing emails."
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory lists known flaws in internet-facing products that affiliates exploited."
  - techniqueId: "T1110.003"
    techniqueName: "Password Spraying"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory says affiliates sprayed passwords at accounts exposed in earlier breaches."
  - techniqueId: "T1059.001"
    techniqueName: "PowerShell"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory describes PowerShell being used to scan networks."
  - techniqueId: "T1047"
    techniqueName: "Windows Management Instrumentation"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory says affiliates used it to turn off antivirus products."
  - techniqueId: "T1685"
    techniqueName: "Disable or Modify Tools"
    tactic: "Defense Impairment"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory describes tools made to disable endpoint security software, and ThreatDown saw TDSSKiller used for the same purpose."
  - techniqueId: "T1003"
    techniqueName: "OS Credential Dumping"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory says affiliates used Mimikatz on Windows systems."
  - techniqueId: "T1486"
    techniqueName: "Data Encrypted for Impact"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory says affiliates encrypted systems after taking data."
  - techniqueId: "T1490"
    techniqueName: "Inhibit System Recovery"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory says the ransomware deletes volume shadow copies."
attributionConfidence: "A3"
attributionRationale: "The FBI, CISA, MS-ISAC, and HHS describe RansomHub as a ransomware-as-a-service variant formerly known as Cyclops and Knight. No operator has been identified by real name in the sources reviewed, and none links the group to a government."
reviewStatus: "draft_ai"
generatedBy: "dangermouse-bot"
generatedDate: 2026-05-13
tags:
  - "ransomware"
  - "raas"
  - "double-extortion"
  - "edr-evasion"
  - "data-theft"
sources:
  - url: "https://www.ic3.gov/CSA/2024/240829.pdf"
    publisher: "FBI, CISA, MS-ISAC, and HHS"
    publisherType: "government"
    reliability: "R1"
    publicationDate: "2024-08-29"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.group-ib.com/blog/ransomware-debris/"
    publisher: "Group-IB"
    publisherType: "vendor"
    reliability: "R1"
    publicationDate: "2025-04-30"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.guidepointsecurity.com/blog/ransomsnub-ransomhubs-affiliate-confusion/"
    publisher: "GuidePoint Security"
    publisherType: "vendor"
    reliability: "R1"
    publicationDate: "2025-04-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://unit42.paloaltonetworks.com/2025-ransomware-extortion-trends/"
    publisher: "Unit 42"
    publisherType: "vendor"
    reliability: "R1"
    publicationDate: "2025-04-23"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://sed-cms.broadcom.com/sites/default/files/2026-01/RWN-2026-WP100_1.pdf"
    publisher: "Symantec"
    publisherType: "vendor"
    reliability: "R1"
    publicationDate: "2026-01-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.threatdown.com/blog/new-ransomhub-attack-uses-tdskiller-and-lazagne-disables-edr/"
    publisher: "ThreatDown"
    publisherType: "vendor"
    reliability: "R2"
    publicationDate: "2024-09-09"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://techcrunch.com/2024/04/15/ransomhub-change-healthcare-stolen-patient-data"
    publisher: "TechCrunch"
    publisherType: "media"
    reliability: "R2"
    publicationDate: "2024-04-15"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://techradar.com/pro/security/halliburton-says-ransomware-attack-cost-it-usd35-million-in-losses"
    publisher: "TechRadar"
    publisherType: "media"
    reliability: "R2"
    publicationDate: "2024-11-12"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

RansomHub was a ransomware service that operated from February 2024 until it went offline around April 1, 2025. It rented its tools to affiliates, who stole data, encrypted systems, and threatened to publish what they had taken.

By August 2024 the FBI and its partners knew of at least 210 victims, many of them in critical infrastructure. In the first quarter of 2025 RansomHub had 254 posts in the leak site data that Unit 42 reviewed, more than any other group. Leak site posts are the group's own claims and do not cover every victim.

No source reviewed shows RansomHub operating after April 2025. Security companies believe that many of its affiliates moved to other groups, among them [Qilin](/threat-actors/qilin/), [Akira](/threat-actors/akira-ransomware/), and [DragonForce](/threat-actors/dragonforce/), so the people behind its attacks may still be active.

## Notable Campaigns

### 2025 -- Collapse

RansomHub's leak site and negotiation chats became unreachable between March 31 and April 1, 2025. GuidePoint reported a conflict between the administrators and some affiliates, who moved their talks with victims to other platforms. DragonForce then claimed that RansomHub had moved to its infrastructure. GuidePoint could not confirm that and said the posts might be trolling or advertising.

Group-IB saw the number of victims listed by Qilin roughly double from February 2025 and said that RansomHub members might have moved there. In a January 2026 report, Symantec said reports blamed the sudden end on internal disagreements, and that a hostile takeover by DragonForce's operator was possible.

### 2024 -- Halliburton

The energy services company Halliburton found an intruder in its systems in late August 2024 and later put its losses at $35 million. RansomHub claimed the attack. Halliburton confirmed that data was stolen.

### 2024 -- Change Healthcare Data

In April 2024 RansomHub published files stolen in the [Change Healthcare attack](/incidents/change-healthcare-ransomware-2024/) and demanded payment. The attack itself was the work of an affiliate of a different group, ALPHV, which had reportedly already received $22 million. RansomHub said that it, and not ALPHV, now had the data. Change Healthcare's parent company said there was no evidence of a new intrusion.

## Technical Capabilities

**Getting in.** Affiliates used phishing, password spraying, and known flaws in internet-facing products. The joint advisory lists flaws in Citrix, Fortinet, Apache ActiveMQ, Atlassian Confluence, and F5 products, among others.

**Inside the network.** The advisory describes new accounts, Mimikatz for credentials, Remote Desktop, and remote tools such as AnyDesk and Cobalt Strike. Affiliates turned off security software with tools made for that purpose. In September 2024 ThreatDown described an attack in which TDSSKiller, a legitimate Kaspersky program, was used to try to stop security services, and LaZagne to collect stored passwords.

**Taking data.** Methods depended on the affiliate. They included Rclone, WinSCP, PuTTY, and Amazon S3 tools.

**Encryption.** The ransomware encrypted large files in portions to save time, used a separate key for each victim, and deleted Windows shadow copies. The ransom note named no price. It gave victims an ID and an address for contact, with a deadline of three to 90 days.

**Rules for affiliates.** RansomHub took only 10% of each ransom at first and 15% from January 2025, less than the 20-30% that is usual. According to Group-IB this helped attract members of Scattered Spider and Evil Corp. Attacks on countries of the Commonwealth of Independent States, which includes Russia, and on Cuba, North Korea, and China were forbidden.

### Defensive priorities

The joint advisory recommends these steps, which also apply to the groups that took in its affiliates:

- Install updates as soon as they are released, starting with internet-facing systems.
- Require phishing-resistant multifactor authentication, especially for administrators.
- Keep offline, encrypted backups that cannot be changed.
- Divide the network and limit accounts to the access they need.

## Attribution

RansomHub was run by criminals for profit. Its administrator used the name "koley" on the RAMP forum. No source reviewed gives a real name, and no charges against its operators were found as of December 24, 2026. The group's home country is unknown.

The joint advisory says RansomHub was formerly called Cyclops and Knight. Group-IB describes the link more cautiously, as a possible purchase of Knight's source code and web application. The people behind RansomHub may therefore not be the ones who ran the earlier brands.

## MITRE ATT&CK Profile

### Initial Access

T1566 - Phishing: Affiliates sent phishing emails to gain entry.

T1190 - Exploit Public-Facing Application: They exploited known flaws in internet-facing products.

### Execution

T1059.001 - Command and Scripting Interpreter: PowerShell: PowerShell was used to scan networks.

T1047 - Windows Management Instrumentation: It was used to run commands and turn off antivirus software.

### Defense Impairment

T1685 - Disable or Modify Tools: Security software was disabled before encryption.

### Credential Access

T1110.003 - Brute Force: Password Spraying: Common passwords were tried on many accounts.

T1003 - OS Credential Dumping: Mimikatz was used to collect credentials.

### Impact

T1486 - Data Encrypted for Impact: Systems were encrypted after data was stolen.

T1490 - Inhibit System Recovery: Volume shadow copies were deleted.

## Sources & References

- [FBI, CISA, MS-ISAC, and HHS: #StopRansomware: RansomHub Ransomware](https://www.ic3.gov/CSA/2024/240829.pdf) — FBI, CISA, MS-ISAC, and HHS, 2024-08-29
- [Group-IB: Ransomware debris: an analysis of the RansomHub operation](https://www.group-ib.com/blog/ransomware-debris/) — Group-IB, 2025-04-30
- [GuidePoint Security: RansomSnub: RansomHub's Affiliate Confusion](https://www.guidepointsecurity.com/blog/ransomsnub-ransomhubs-affiliate-confusion/) — GuidePoint Security, 2025-04-08
- [Unit 42: Extortion and Ransomware Trends January-March 2025](https://unit42.paloaltonetworks.com/2025-ransomware-extortion-trends/) — Unit 42, 2025-04-23
- [Symantec: Ransomware 2026: New Actors and Threats Emerge as the Threat Landscape Evolves](https://sed-cms.broadcom.com/sites/default/files/2026-01/RWN-2026-WP100_1.pdf) — Symantec, 2026-01-14
- [ThreatDown: New RansomHub attack uses TDSSKiller and LaZagne, disables EDR](https://www.threatdown.com/blog/new-ransomhub-attack-uses-tdskiller-and-lazagne-disables-edr/) — ThreatDown, 2024-09-09
- [TechCrunch: Change Healthcare stolen patient data leaked by ransomware gang](https://techcrunch.com/2024/04/15/ransomhub-change-healthcare-stolen-patient-data) — TechCrunch, 2024-04-15
- [TechRadar: Halliburton says ransomware attack cost it $35 million in losses](https://techradar.com/pro/security/halliburton-says-ransomware-attack-cost-it-usd35-million-in-losses) — TechRadar, 2024-11-12
