---
name: "Conti"
aliases:
  - "Conti Ransomware Group"
affiliation: "Cybercriminal (ransomware)"
motivation: "Financial / Ransomware Extortion"
status: "inactive"
country: "Russia"
firstSeen: "2019"
lastSeen: "2022"
targetSectors:
  - "Healthcare"
  - "Emergency Services"
  - "Government"
targetGeographies:
  - "United States"
  - "Ireland"
  - "Costa Rica"
  - "International"
tools:
  - "Conti ransomware"
  - "TrickBot"
  - "Cobalt Strike"
  - "Mimikatz"
  - "Rclone"
  - "Router Scan"
mitreMappings:
  - techniqueId: "T1566.001"
    techniqueName: "Spearphishing Attachment"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "CISA, the FBI and NSA list spearphishing with malicious attachments among the ways in; the Irish health service attack began with a malicious Excel file sent by email."
  - techniqueId: "T1486"
    techniqueName: "Data Encrypted for Impact"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE ATT&CK records a separate AES-256 key per file, protected by an RSA-4096 public key unique to each victim."
  - techniqueId: "T1490"
    techniqueName: "Inhibit System Recovery"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE ATT&CK records deletion of volume shadow copies with vssadmin."
  - techniqueId: "T1489"
    techniqueName: "Service Stop"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE ATT&CK records Conti stopping up to 146 security, backup, database and email services."
  - techniqueId: "T1021.002"
    techniqueName: "SMB/Windows Admin Shares"
    tactic: "Lateral Movement"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE ATT&CK records Conti spreading over SMB and encrypting files on other hosts."
  - techniqueId: "T1027"
    techniqueName: "Obfuscated Files or Information"
    tactic: "Stealth"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE ATT&CK records code obfuscation, encrypted DLLs and hidden Windows API calls."
attributionConfidence: "A1"
attributionRationale: "U.S. prosecutors have charged four Russian nationals as Conti conspirators, and a Ukrainian national who pleaded guilty was sentenced in September 2026. The four have not been tried. U.S. Treasury says members of the related Trickbot group are associated with Russian intelligence services; no source reviewed says a state directed Conti."
reviewStatus: "draft_ai"
generatedBy: "dangermouse-bot"
generatedDate: 2026-05-12
tags:
  - "ransomware"
  - "raas"
  - "russia"
  - "double-extortion"
  - "healthcare"
  - "critical-infrastructure"
sources:
  - url: "https://media.defense.gov/2021/Sep/22/2002859507/-1/-1/0/CSA_CONTI_RANSOMWARE_20210922.PDF"
    publisher: "NSA"
    publisherType: "government"
    reliability: "R1"
    publicationDate: "2022-03-09"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.aha.org/system/files/media/file/2021/05/fbi-tlp-white-report-conti-ransomware-attacks-impact-healthcare-and-first-responder-networks-5-20-21.pdf"
    publisher: "FBI"
    publisherType: "government"
    reliability: "R1"
    publicationDate: "2021-05-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/opa/pr/multiple-foreign-nationals-charged-connection-trickbot-malware-and-conti-ransomware"
    publisher: "U.S. Department of Justice"
    publisherType: "government"
    reliability: "R1"
    publicationDate: "2023-09-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/opa/pr/ukrainian-national-sentenced-four-years-prison-wire-fraud-conspiracy-connection-conti"
    publisher: "U.S. Department of Justice"
    publisherType: "government"
    reliability: "R1"
    publicationDate: "2026-09-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/usao-mdtn/conti-ransomware-2"
    publisher: "U.S. Department of Justice"
    publisherType: "government"
    reliability: "R1"
    publicationDate: "2026-11-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/opa/pr/us-and-foreign-partners-disrupt-one-worlds-largest-ransomware-networks"
    publisher: "U.S. Department of Justice"
    publisherType: "government"
    reliability: "R1"
    publicationDate: "2026-12-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://home.treasury.gov/news/press-releases/jy1714"
    publisher: "U.S. Department of the Treasury"
    publisherType: "government"
    reliability: "R1"
    publicationDate: "2023-09-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.hse.ie/eng/services/publications/conti-cyber-attack-on-the-hse-full-report.pdf"
    publisher: "Health Service Executive (Ireland)"
    publisherType: "government"
    reliability: "R1"
    publicationDate: "2021-12-03"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://attack.mitre.org/software/S0575/"
    publisher: "MITRE ATT&CK"
    publisherType: "research"
    reliability: "R1"
    publicationDate: "2025-04-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.chainalysis.com/blog/2022-crypto-crime-report-preview-ransomware/"
    publisher: "Chainalysis"
    publisherType: "research"
    reliability: "R2"
    publicationDate: "2022-02-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.rapid7.com/blog/post/2022/03/01/conti-ransomware-group-internal-chats-leaked-over-russia-ukraine-conflict/"
    publisher: "Rapid7"
    publisherType: "vendor"
    reliability: "R2"
    publicationDate: "2022-03-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://therecord.media/conti-ransomware-gang-digital-infrastructure-shut-down/"
    publisher: "The Record"
    publisherType: "media"
    reliability: "R2"
    publicationDate: "2022-05-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/alleged-conti-trickbot-gang-leader-unmasked/"
    publisher: "SecurityWeek"
    publisherType: "media"
    reliability: "R2"
    publicationDate: "2025-06-02"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

Conti was a ransomware operation first observed in December 2019 that shut down in May 2022. Its operators stole data, encrypted networks and threatened to publish what they had taken. The U.S. Justice Department puts the number of victims at more than 1,000 worldwide and says the FBI estimated payments above $150 million as of January 2022.

It worked differently from most ransomware-as-a-service programs. CISA, the FBI and NSA said the developers probably paid the people who deployed the malware a wage, not a share of each ransom.

Four Russian nationals charged as members in 2023 have not been tried. A Ukrainian national, Oleksii Lytvynenko, pleaded guilty and was sentenced to four years in a U.S. prison on September 10, 2026.

*Corrected 2026-12-24: An earlier version said CISA, the FBI and NSA had attributed Conti to Russia-based criminals in advisory AA21-265A. That advisory makes no statement about Russia. The attribution below rests on U.S. charges, court documents and sanctions.*

## Notable Campaigns

### May 2021: Ireland's Health Service Executive

A malicious Excel file emailed on March 16, 2021 led to the infection of one workstation two days later. The attackers ran the ransomware at 1:00 a.m. on May 14. The health service shut down its IT systems, many hospitals canceled outpatient appointments and staff went back to paper. Management reported that 80 percent of its IT environment was encrypted. The health service and the Irish government said they would not pay. On May 20 the attackers posted a link to a decryption key, which responders confirmed worked the next day.

### 2020 to 2021: U.S. healthcare and first responders

An FBI alert dated May 20, 2021 counted at least 16 Conti attacks on U.S. healthcare and first responder networks within a year, among more than 400 victims worldwide, over 290 of them in the United States. It said recent demands had reached $25 million. A federal indictment in the Southern District of California covers the May 1, 2021 attack on Scripps Health.

### 2022: Costa Rica

Conti attacked Costa Rican government systems and demanded $20 million, which the government had not paid when the gang took its own infrastructure offline.

### Leak and shutdown

After Russia invaded Ukraine in February 2022, Conti announced support for the Russian government, then reworded the statement two days later. On February 27 a Twitter account called ContiLeaks began publishing the group's internal chats. On May 19, 2022, Conti took down its negotiation site and much of its other infrastructure. Researchers at AdvIntel expected its members to continue in smaller or existing groups.

### December 2026: Akira action

The Conti name is no longer used, but U.S. authorities say some of its people carried on. On December 14, 2026, the Justice Department announced an international operation against [Akira](/threat-actors/akira-ransomware/). It said court documents describe a Russia-based group led by former Conti leaders, and listed Conti, Karakurt and Royal among the brands the organization had used in earlier ransom notes. The announcement named none of those leaders.

## Technical Capabilities

The joint advisory lists several ways in: spearphishing with attachments or links, stolen or weak Remote Desktop Protocol credentials, phone calls, fake software promoted in search results, other malware networks and known flaws in internet-facing systems. The FBI said the actors spent between four days and three weeks inside a network, on average, before encrypting it.

Tools and flaws named in official documents include:

- **TrickBot and Cobalt Strike** for access and control (FBI).
- **Mimikatz, Windows Sysinternals and Kerberos attacks** to gather credentials (joint advisory).
- **Router Scan** to guess passwords on routers, cameras and storage devices (joint advisory).
- **Rclone** to copy data out (joint advisory).
- **PrintNightmare (CVE-2021-34527), Zerologon (CVE-2020-1472) and 2017 SMB flaws** to raise privileges and spread (joint advisory).

The ransomware uses a separate AES-256 key for each file and protects those keys with an RSA-4096 public key. It stops up to 146 security, backup, database and email services, deletes shadow copies and spreads through SMB shares.

Chainalysis calculated that Conti took at least $180 million from victims in 2021, the most of any ransomware strain that year.

## Attribution

Charges are allegations unless a guilty plea is noted. Status is as of the latest official statement found on December 24, 2026.

| Person | Alleged or admitted role | Status |
|---|---|---|
| Oleksii Lytvynenko | Joined a Conti team and was told to code a loader; personally harmed at least 12 companies | Ukrainian national. Arrested in Ireland in July 2023 and later extradited. Pleaded guilty to wire fraud conspiracy on June 10, 2026. Sentenced to four years on September 10, 2026. A sealed restitution order followed in November 2026. |
| Maksim Galochkin | Allegedly altered Conti to avoid antivirus detection; also charged over Scripps Health | Russian national. Charged September 2023; sanctioned. No arrest found. |
| Maksim Rudenskiy | Alleged developer and supervisor of other developers | Russian national. Charged September 2023; sanctioned. No arrest found. |
| Mikhail Tsarev | Alleged manager | Russian national. Charged September 2023; sanctioned. No arrest found. |
| Andrey Zhuykov | Alleged systems administrator | Russian national. Charged September 2023; sanctioned. No arrest found. |

In 2025 Germany's Federal Criminal Police Office named Vitaly Kovalev as the alleged founder and leader of the TrickBot gang, known as "Stern". No official statement cited here says that Kovalev led Conti.

The U.S. Treasury says members of the Trickbot group are associated with Russian intelligence services. It does not say that a government directed Conti's attacks. MITRE ATT&CK links Conti to the group it calls [Wizard Spider](/threat-actors/wizard-spider/).

## MITRE ATT&CK Profile

- **T1566.001, Spearphishing Attachment:** Malicious documents sent by email, as in the Irish health service attack.
- **T1021.002, SMB/Windows Admin Shares:** The ransomware spreads over SMB and encrypts remote hosts.
- **T1027, Obfuscated Files or Information:** Obfuscated code, encrypted DLLs and hidden API calls.
- **T1489, Service Stop:** Security, backup, database and email services are stopped.
- **T1490, Inhibit System Recovery:** Volume shadow copies are deleted.
- **T1486, Data Encrypted for Impact:** Files are encrypted with AES-256 and RSA-4096.

## Sources & References

- [NSA: Conti Ransomware (joint advisory AA21-265A)](https://media.defense.gov/2021/Sep/22/2002859507/-1/-1/0/CSA_CONTI_RANSOMWARE_20210922.PDF) — NSA, 2022-03-09
- [FBI: Conti Ransomware Attacks Impact Healthcare and First Responder Networks](https://www.aha.org/system/files/media/file/2021/05/fbi-tlp-white-report-conti-ransomware-attacks-impact-healthcare-and-first-responder-networks-5-20-21.pdf) — FBI, 2021-05-20
- [U.S. Department of Justice: Multiple Foreign Nationals Charged in Connection with Trickbot Malware and Conti Ransomware Conspiracies](https://www.justice.gov/opa/pr/multiple-foreign-nationals-charged-connection-trickbot-malware-and-conti-ransomware) — U.S. Department of Justice, 2023-09-07
- [U.S. Department of Justice: Ukrainian National Sentenced to Four Years in Prison for Wire Fraud Conspiracy in Connection with Conti Ransomware](https://www.justice.gov/opa/pr/ukrainian-national-sentenced-four-years-prison-wire-fraud-conspiracy-connection-conti) — U.S. Department of Justice, 2026-09-10
- [U.S. Department of Justice: Conti Ransomware (case page, Middle District of Tennessee)](https://www.justice.gov/usao-mdtn/conti-ransomware-2) — U.S. Department of Justice, 2026-11-16
- [U.S. Department of Justice: U.S. and Foreign Partners Disrupt One of the World's Largest Ransomware Networks](https://www.justice.gov/opa/pr/us-and-foreign-partners-disrupt-one-worlds-largest-ransomware-networks) — U.S. Department of Justice, 2026-12-14
- [U.S. Department of the Treasury: United States and United Kingdom Sanction Additional Members of the Russia-Based Trickbot Cybercrime Gang](https://home.treasury.gov/news/press-releases/jy1714) — U.S. Department of the Treasury, 2023-09-07
- [Health Service Executive (Ireland): Conti cyber attack on the HSE: Independent Post Incident Review](https://www.hse.ie/eng/services/publications/conti-cyber-attack-on-the-hse-full-report.pdf) — Health Service Executive (Ireland), 2021-12-03
- [MITRE ATT&CK: Conti, Software S0575](https://attack.mitre.org/software/S0575/) — MITRE ATT&CK, 2025-04-16
- [Chainalysis: As Ransomware Payments Continue to Grow, So Too Does Ransomware's Role in Geopolitical Conflict](https://www.chainalysis.com/blog/2022-crypto-crime-report-preview-ransomware/) — Chainalysis, 2022-02-10
- [Rapid7: Conti Ransomware Group Internal Chats Leaked Over Russia-Ukraine Conflict](https://www.rapid7.com/blog/post/2022/03/01/conti-ransomware-group-internal-chats-leaked-over-russia-ukraine-conflict/) — Rapid7, 2022-03-01
- [The Record: Notorious cybercrime gang Conti 'shuts down,' but its influence and talent are still out there](https://therecord.media/conti-ransomware-gang-digital-infrastructure-shut-down/) — The Record, 2022-05-20
- [SecurityWeek: Alleged Conti, TrickBot Gang Leader Unmasked](https://www.securityweek.com/alleged-conti-trickbot-gang-leader-unmasked/) — SecurityWeek, 2025-06-02
