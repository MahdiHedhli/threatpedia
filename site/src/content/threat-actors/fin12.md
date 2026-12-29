---
name: "FIN12"
aliases:
  - "Pistachio Tempest"
  - "DEV-0237"
  - "UNC1878"
affiliation: "Cybercriminal"
motivation: "Financial"
status: unknown
country: "Unknown"
firstSeen: "2018"
lastSeen: "2023"
targetSectors:
  - "Healthcare"
targetGeographies:
  - "North America"
  - "Europe"
  - "Asia Pacific"
tools:
  - "Ryuk"
  - "Conti"
  - "Hive"
  - "BlackCat"
  - "Nokoyawa"
  - "TrickBot"
  - "BazarLoader"
  - "Cobalt Strike"
  - "SystemBC"
mitreMappings:
  - techniqueId: "T1486"
    techniqueName: "Data Encrypted for Impact"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Mandiant, Microsoft and ANSSI describe the group deploying several ransomware families, starting with Ryuk."
  - techniqueId: "T1133"
    techniqueName: "External Remote Services"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Mandiant says some 2021 intrusions began with a login to the victim's Citrix environment."
  - techniqueId: "T1068"
    techniqueName: "Exploitation for Privilege Escalation"
    tactic: "Privilege Escalation"
    attack-version: "v19"
    confidence: confirmed
    evidence: "ANSSI recorded attempts to use CVE-2023-21746 and CVE-2022-24521 at Brest university hospital in March 2023."
  - techniqueId: "T1003"
    techniqueName: "OS Credential Dumping"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "ANSSI lists Mimikatz among the tools the group used."
  - techniqueId: "T1090"
    techniqueName: "Proxy"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "ANSSI describes SystemBC used as a SOCKS5 tunnel to the attackers' servers."
attributionConfidence: A2
attributionRationale: "Mandiant defined FIN12 in 2021, and France's ANSSI concluded in 2023 that it is the same actor Microsoft tracks as DEV-0237. Mandiant said it lacked the evidence to tie particular Russian-speaking actors to the group. No members have been publicly identified in the sources reviewed."
reviewStatus: "under_review"
generatedBy: "penfold-bot"
generatedDate: 2026-04-16
tags:
  - "cybercriminal"
  - "fin12"
  - "ransomware"
  - "healthcare"
  - "ryuk"
  - "conti"
sources:
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/fin12-ransomware-intrusion-actor-pursuing-healthcare-targets"
    publisher: "Mandiant"
    publisherType: "vendor"
    reliability: "R1"
    publicationDate: "2021-10-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.hhs.gov/sites/default/files/fin12-as-a-threat-to-healthcare-tlpwhite.pdf"
    publisher: "HHS Health Sector Cybersecurity Coordination Center"
    publisherType: "government"
    reliability: "R1"
    publicationDate: "2021-12-02"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.microsoft.com/en-us/security/blog/2022/06/13/the-many-lives-of-blackcat-ransomware/"
    publisher: "Microsoft"
    publisherType: "vendor"
    reliability: "R1"
    publicationDate: "2022-06-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cert.cyber.gouv.fr/uploads/CERTFR-2023-CTI-007.pdf"
    publisher: "ANSSI"
    publisherType: "government"
    reliability: "R1"
    publicationDate: "2023-09-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.microsoft.com/en-us/security/security-insider/pistachio-tempest"
    publisher: "Microsoft"
    publisherType: "vendor"
    reliability: "R1"
    publicationDate: "2024-01-25"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

FIN12 is Mandiant's name for a financially motivated group that breaks into large organizations and deploys ransomware supplied by others. Mandiant dates its activity to at least October 2018. It became known for speed and for a willingness to hit hospitals: almost 20 percent of the victims Mandiant observed directly were in healthcare.

The group started with Ryuk and later used Conti, Hive and other ransomware. The most recent activity found in public reporting is a March 2023 intrusion at a French hospital, which was stopped before any files were encrypted. No later activity attributed to FIN12 was found in searches made on December 24, 2026, so its current status is unknown.

*Corrected 2026-12-24: This page previously listed the group as active through 2024 and gave the alias "Pistol Tempest". Microsoft's name for it is Pistachio Tempest.*

## Notable Campaigns

### 2018 to 2021: Ryuk against large organizations

Nearly 85 percent of the victims Mandiant knew of were in North America. In the first half of 2021 the group hit twice as many organizations elsewhere as in 2019 and 2020 combined, in countries including Australia, France, Ireland, Spain and the United Kingdom. The vast majority of victims had annual revenue above $300 million. The U.S. Department of Health and Human Services (HHS) put ransom demands at $1 million to $25 million.

### 2022: More ransomware brands

Microsoft said in June 2022 that the group had distributed Ryuk, Conti and Hive, and had added BlackCat from March 2022. It suspected the change followed public discussion of ways to decrypt Hive.

### March 2023: Brest university hospital

ANSSI, the French cybersecurity agency, linked FIN12 to an intrusion at the Centre Hospitalier Universitaire de Brest, reported on March 9, 2023. The hospital quickly cut its network off from the internet. The attackers did not manage to steal data or deploy ransomware.

## Technical Capabilities

**Getting in.** Until March 2020 FIN12 relied entirely on access provided through the TrickBot malware. It then added other sources, including BazarLoader, and from early 2021 some intrusions began with a login to the victim's Citrix environment. Mandiant describes a close relationship with the people behind TrickBot and BazarLoader.

**Speed.** In the first half of 2021 the average time from entry to ransomware was 2.5 days in cases with no data theft, and just under 12.5 days in cases where data was stolen. The group often skipped the data theft that most ransomware gangs use for extra pressure.

**Tools.** Cobalt Strike is a constant. At Brest, ANSSI also recorded SystemBC, a tunneling backdoor, along with Mimikatz, SharpRoast, AccountRestore, BloodHound, PingCastle and SoftPerfect Network Scanner. The attackers tried to raise their privileges with CVE-2023-21746 (LocalPotato) and CVE-2022-24521. They also tried to spread using PrintNightmare (CVE-2021-34527), BlueKeep (CVE-2019-0708) and ZeroLogon (CVE-2020-1472), without success.

**Ransomware.** Sources differ on how many families the group has used:

| Family | Basis for the link |
|---|---|
| Ryuk, Conti | Mandiant (Ryuk), Microsoft and ANSSI |
| Hive, Nokoyawa | Seen by ANSSI in French incidents; Microsoft also names both |
| BlackCat, Agenda, Mindware | Reported by Microsoft; ANSSI could not confirm |
| Play, Royal | Shared infrastructure only; ANSSI words this link cautiously |

## Attribution

ANSSI concluded that Mandiant's FIN12, earlier tracked as UNC1878, and Microsoft's DEV-0237 are the same actor. Mandiant found Russian-speaking criminals looking for Citrix access for Ryuk attacks, but said it did not have enough evidence to tie them to FIN12. The sources reviewed identify no members and no state link.

FIN12 worked closely with the TrickBot and [Conti](/threat-actors/conti/) networks. It is an intrusion group that used their services, not another name for either one.

## MITRE ATT&CK Profile

- **T1133, External Remote Services:** Logins to victims' Citrix environments.
- **T1068, Exploitation for Privilege Escalation:** Attempts with LocalPotato and CVE-2022-24521 at Brest.
- **T1003, OS Credential Dumping:** Mimikatz.
- **T1090, Proxy:** SystemBC tunnels.
- **T1486, Data Encrypted for Impact:** Ryuk, Conti, Hive and other ransomware.

## Sources & References

- [Mandiant: FIN12: The Prolific Ransomware Intrusion Threat Actor That Has Aggressively Pursued Healthcare Targets](https://cloud.google.com/blog/topics/threat-intelligence/fin12-ransomware-intrusion-actor-pursuing-healthcare-targets) — Mandiant, 2021-10-07
- [HHS Health Sector Cybersecurity Coordination Center: FIN12 as a Threat to Healthcare](https://www.hhs.gov/sites/default/files/fin12-as-a-threat-to-healthcare-tlpwhite.pdf) — HHS Health Sector Cybersecurity Coordination Center, 2021-12-02
- [Microsoft: The many lives of BlackCat ransomware](https://www.microsoft.com/en-us/security/blog/2022/06/13/the-many-lives-of-blackcat-ransomware/) — Microsoft, 2022-06-13
- [ANSSI: FIN12 : Un groupe cybercriminel aux multiples rançongiciels](https://cert.cyber.gouv.fr/uploads/CERTFR-2023-CTI-007.pdf) — ANSSI, 2023-09-18
- [Microsoft: Pistachio Tempest (threat actor profile)](https://www.microsoft.com/en-us/security/security-insider/pistachio-tempest) — Microsoft, 2024-01-25
