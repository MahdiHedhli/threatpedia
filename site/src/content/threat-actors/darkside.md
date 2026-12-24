---
name: "DarkSide"
aliases:
  - "DarkSide ransomware"
affiliation: "Cybercriminal (ransomware-as-a-service)"
motivation: "Financial / Ransomware Extortion"
status: "inactive"
country: "Unknown"
firstSeen: "2020"
lastSeen: "2021"
targetSectors:
  - "Energy"
  - "Financial Services"
  - "Legal"
  - "Manufacturing"
  - "Professional Services"
  - "Retail"
  - "Technology"
targetGeographies:
  - "United States"
  - "International"
tools:
  - "DarkSide ransomware"
  - "Cobalt Strike"
  - "Mimikatz"
  - "Rclone"
  - "PsExec"
  - "SMOKEDHAM"
  - "TeamViewer"
mitreMappings:
  - techniqueId: "T1566"
    techniqueName: "Phishing"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "CISA and the FBI observed DarkSide actors gaining access through phishing; Mandiant says the affiliate UNC2465 delivered its SMOKEDHAM backdoor that way."
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Mandiant says the affiliate UNC2659 exploited CVE-2021-20016 in SonicWall SMA100 VPN appliances."
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Mandiant says the affiliate UNC2628 logged in to corporate VPNs with credentials."
  - techniqueId: "T1021.001"
    techniqueName: "Remote Desktop Protocol"
    tactic: "Lateral Movement"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Mandiant records affiliates moving between systems over Remote Desktop Protocol."
  - techniqueId: "T1090.003"
    techniqueName: "Multi-hop Proxy"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "CISA and the FBI said DarkSide actors mainly used Tor for command and control."
  - techniqueId: "T1567.002"
    techniqueName: "Exfiltration to Cloud Storage"
    tactic: "Exfiltration"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Mandiant says UNC2659 used Rclone to copy hundreds of gigabytes to pCloud."
  - techniqueId: "T1486"
    techniqueName: "Data Encrypted for Impact"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "CISA, the FBI and Mandiant describe encryption with Salsa20 and RSA."
  - techniqueId: "T1490"
    techniqueName: "Inhibit System Recovery"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Mandiant documented the malware deleting volume shadow copies."
  - techniqueId: "T1489"
    techniqueName: "Service Stop"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Mandiant documented the malware stopping and deleting services from a configured list."
attributionConfidence: "A2"
attributionRationale: "The FBI named DarkSide ransomware as responsible for the Colonial Pipeline attack, and Mandiant describes a Russian-speaking operator and several affiliate groups. No public charges against a named DarkSide member were found, and the sources do not identify a state sponsor."
reviewStatus: "draft_ai"
generatedBy: "dangermouse-bot"
generatedDate: 2026-05-12
tags:
  - "ransomware"
  - "raas"
  - "darkside"
  - "colonial-pipeline"
  - "critical-infrastructure"
sources:
  - url: "https://www.ic3.gov/CSA/2021/210520.pdf"
    publisher: "CISA and FBI"
    publisherType: "government"
    reliability: "R1"
    publicationDate: "2021-05-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.fbi.gov/news/press-releases/fbi-statement-on-compromise-of-colonial-pipeline-networks"
    publisher: "FBI"
    publisherType: "government"
    reliability: "R1"
    publicationDate: "2021-05-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/opa/pr/department-justice-seizes-23-million-cryptocurrency-paid-ransomware-extortionists-darkside"
    publisher: "U.S. Department of Justice"
    publisherType: "government"
    reliability: "R1"
    publicationDate: "2021-06-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/shining-a-light-on-darkside-ransomware-operations"
    publisher: "Mandiant"
    publisherType: "vendor"
    reliability: "R1"
    publicationDate: "2021-05-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.ic3.gov/CSA/2021/211019.pdf"
    publisher: "CISA, FBI and NSA"
    publisherType: "government"
    reliability: "R1"
    publicationDate: "2021-10-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.cyberscoop.com/state-department-offers-10-million-reward-for-help-identifying-darkside-ringleaders/"
    publisher: "CyberScoop"
    publisherType: "media"
    reliability: "R2"
    publicationDate: "2021-11-04"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/fbi-blackcat-ransomware-breached-at-least-60-entities-worldwide/amp/"
    publisher: "BleepingComputer"
    publisherType: "media"
    reliability: "R2"
    publicationDate: "2022-04-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://bidenwhitehouse.archives.gov/briefing-room/press-briefings/2022/01/14/background-press-call-by-a-senior-administration-official-on-cybersecurity"
    publisher: "The White House"
    publisherType: "government"
    reliability: "R1"
    publicationDate: "2022-01-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://therecord.media/biden-official-one-of-arrested-russian-hackers-carried-out-the-colonial-pipeline-attack/"
    publisher: "The Record"
    publisherType: "media"
    reliability: "R2"
    publicationDate: "2022-01-14"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

DarkSide was a ransomware-as-a-service operation. Its owners built and ran the ransomware, and affiliates broke into organizations, stole data, deployed it and kept most of the ransom. Mandiant first saw it in August 2020 and counted victims in more than 15 countries, most of them in the United States.

It is best known for the May 2021 attack on Colonial Pipeline. Within a week of that attack the operators told affiliates they had lost their servers and were closing. U.S. agencies later described the BlackMatter ransomware as a possible rebrand of DarkSide. The brand has been defunct since May 2021, and no public charges against a named DarkSide member were found as of December 24, 2026.

*Corrected 2026-12-24: DarkSide's status was changed from unknown to inactive.*

## Notable Campaigns

### May 2021: Colonial Pipeline

The ransomware hit Colonial's business IT network. CISA and the FBI saw no sign that its operational technology networks were directly affected; the company took some of them offline as a precaution. On May 10 the FBI confirmed that DarkSide ransomware was responsible.

Colonial paid about 75 bitcoins. On June 7, 2021, the Justice Department announced it had seized 63.7 of them, worth about $2.3 million at the time. More detail is on the [Colonial Pipeline page](/incidents/colonial-pipeline-darkside-ransomware-2021/).

### 2020 to 2021: Other victims

Mandiant listed financial services, legal, manufacturing, professional services, retail and technology among the sectors hit. An actor called "darksupp", who advertised the service on Russian-language forums, said affiliates could not attack hospitals, schools, universities, nonprofits, public bodies or organizations in the Commonwealth of Independent States.

## Technical Capabilities

**The service.** According to forum advertisements reviewed by Mandiant, operators kept 25 percent of ransoms under $500,000, falling to 10 percent above $5 million. Affiliates could generate Windows and Linux builds from an administration panel.

**The ransomware.** Files are encrypted with Salsa20, and each key is protected with an embedded RSA-1024 public key. It deletes volume shadow copies and stops and deletes services from a configured list. The encryption mode can be set to full, fast or automatic.

**The affiliates.** CISA and the FBI described phishing, abuse of remotely accessible accounts and systems, Remote Desktop Protocol, and Tor and Cobalt Strike for command and control. Mandiant described three of the five clusters it was tracking:

| Cluster | Active since | Methods reported |
|---|---|---|
| UNC2628 | February 2021 or earlier | VPN access with credentials, Cobalt Strike, Mimikatz, Rclone; ransomware within two to three days |
| UNC2659 | January 2021 or earlier | SonicWall SMA100 flaw CVE-2021-20016 (since patched), TeamViewer, Rclone uploads to pCloud; under 10 days from start to finish |
| UNC2465 | April 2019 or earlier | Phishing with the SMOKEDHAM backdoor, Advanced IP Scanner, BloodHound, Mimikatz, ngrok |

## Attribution

Mandiant identified at least five Russian-speaking actors who may have been affiliates. The sources reviewed do not name the people who ran the service or link it to a government.

On May 13, 2021, a message attributed to the operators said they had lost their blog, payment and content servers and would close, citing pressure from law enforcement and the United States. Mandiant had not verified it and noted that some criminals suspected an exit scam.

In October 2021 CISA, the FBI and the NSA called BlackMatter "a possible rebrand of DarkSide". The FBI said in April 2022 that many developers and money launderers working for [BlackCat](/threat-actors/blackcat-alphv/) were linked to DarkSide and BlackMatter.

In November 2021 the U.S. State Department offered up to $10 million for information on DarkSide's leaders and up to $5 million for information leading to the arrest or conviction of affiliates. No announcement of an arrest resulting from the reward was found.

On January 14, 2022, after Russia announced the arrest of members of the REvil ransomware group, a senior U.S. administration official said one of those arrested was responsible for the Colonial Pipeline attack. The official did not name the person or mention DarkSide.

## MITRE ATT&CK Profile

Affiliates chose their own methods, so these techniques were not all used by one group.

- **T1566, Phishing:** Used for initial access, including delivery of SMOKEDHAM.
- **T1190, Exploit Public-Facing Application:** CVE-2021-20016 in SonicWall SMA100 appliances.
- **T1078, Valid Accounts:** VPN access with credentials.
- **T1021.001, Remote Desktop Protocol:** Movement between systems.
- **T1090.003, Multi-hop Proxy:** Tor for command and control.
- **T1567.002, Exfiltration to Cloud Storage:** Rclone uploads to pCloud.
- **T1486, Data Encrypted for Impact:** Salsa20 and RSA encryption of victim files.
- **T1489, Service Stop:** Listed services are stopped and deleted.
- **T1490, Inhibit System Recovery:** Volume shadow copies are deleted.

## Sources & References

- [CISA and FBI: Darkside Ransomware: Best Practices for Preventing Business Disruption from Ransomware Attacks (AA21-131A)](https://www.ic3.gov/CSA/2021/210520.pdf) — CISA and FBI, 2021-05-11
- [FBI: FBI Statement on Compromise of Colonial Pipeline Networks](https://www.fbi.gov/news/press-releases/fbi-statement-on-compromise-of-colonial-pipeline-networks) — FBI, 2021-05-10
- [U.S. Department of Justice: Department of Justice Seizes $2.3 Million in Cryptocurrency Paid to the Ransomware Extortionists Darkside](https://www.justice.gov/opa/pr/department-justice-seizes-23-million-cryptocurrency-paid-ransomware-extortionists-darkside) — U.S. Department of Justice, 2021-06-07
- [Mandiant: Shining a Light on DARKSIDE Ransomware Operations](https://cloud.google.com/blog/topics/threat-intelligence/shining-a-light-on-darkside-ransomware-operations) — Mandiant, 2021-05-11
- [CISA, FBI and NSA: BlackMatter Ransomware (AA21-291A)](https://www.ic3.gov/CSA/2021/211019.pdf) — CISA, FBI and NSA, 2021-10-18
- [CyberScoop: State Department offers $10 million reward for help identifying DarkSide ringleaders](https://www.cyberscoop.com/state-department-offers-10-million-reward-for-help-identifying-darkside-ringleaders/) — CyberScoop, 2021-11-04
- [BleepingComputer: FBI: BlackCat ransomware breached at least 60 entities worldwide](https://www.bleepingcomputer.com/news/security/fbi-blackcat-ransomware-breached-at-least-60-entities-worldwide/amp/) — BleepingComputer, 2022-04-21
- [The White House: Background Press Call by a Senior Administration Official on Cybersecurity](https://bidenwhitehouse.archives.gov/briefing-room/press-briefings/2022/01/14/background-press-call-by-a-senior-administration-official-on-cybersecurity) — The White House, 2022-01-14
- [The Record: White House: Arrested Russian hacker was behind Colonial Pipeline attack](https://therecord.media/biden-official-one-of-arrested-russian-hackers-carried-out-the-colonial-pipeline-attack/) — The Record, 2022-01-14
