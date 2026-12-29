---
name: "BlackBasta"
aliases:
  - "Black Basta"
  - "GOLD REBELLION"
affiliation: "Cybercriminal (ransomware-as-a-service)"
motivation: "Financial"
status: "inactive"
firstSeen: "2022"
lastSeen: "2025"
country: "Unknown"
targetSectors:
  - "Healthcare"
  - "Critical Infrastructure"
  - "Manufacturing"
  - "Technology"
targetGeographies:
  - "North America"
  - "Europe"
  - "Australia"
tools:
  - "Black Basta ransomware"
  - "Qakbot"
  - "Cobalt Strike"
  - "Mimikatz"
  - "AnyDesk"
  - "Microsoft Quick Assist"
  - "Rclone"
  - "SystemBC"
mitreMappings:
  - techniqueId: "T1566"
    techniqueName: "Phishing"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The FBI, CISA, HHS and MS-ISAC said affiliates primarily used spearphishing, and from October 2024 messaged targets through Microsoft Teams."
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory says affiliates began exploiting ConnectWise ScreenConnect flaw CVE-2024-1709 in February 2024."
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory records abuse of valid credentials."
  - techniqueId: "T1219"
    techniqueName: "Remote Access Tools"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory lists AnyDesk, Quick Assist, Splashtop and ScreenConnect among the tools affiliates used."
  - techniqueId: "T1068"
    techniqueName: "Exploitation for Privilege Escalation"
    tactic: "Privilege Escalation"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory lists ZeroLogon, NoPac and PrintNightmare exploitation."
  - techniqueId: "T1486"
    techniqueName: "Data Encrypted for Impact"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory and MITRE ATT&CK describe file encryption with ChaCha20."
  - techniqueId: "T1490"
    techniqueName: "Inhibit System Recovery"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE ATT&CK records deletion of shadow copies with vssadmin.exe."
attributionConfidence: "A1"
attributionRationale: "Germany's BKA and Frankfurt prosecutors obtained an arrest warrant for a Russian national they allege founded and led Black Basta, and Ukrainian authorities searched the homes of suspected members. No conviction was found. No government source reviewed says the group acted for a state."
reviewStatus: "under_review"
generatedBy: "penfold-bot"
generatedDate: 2026-04-14
tags:
  - "financially-motivated"
  - "cybercrime"
  - "ransomware"
  - "raas"
  - "double-extortion"
sources:
  - url: "https://www.ic3.gov/CSA/2024/240511.pdf"
    publisher: "FBI"
    publisherType: "government"
    reliability: "R1"
    publicationDate: "2024-11-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bka.de/DE/Presse/Listenseite_Pressemitteilungen/2026/Presse2026/260115_PM_Black_Basta.html"
    publisher: "BKA"
    publisherType: "government"
    reliability: "R1"
    publicationDate: "2026-01-15"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cyberscoop.com/black-basta-leader-europol-most-wanted-list/"
    publisher: "CyberScoop"
    publisherType: "media"
    reliability: "R2"
    publicationDate: "2026-01-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://therecord.media/police-raid-homes-of-alleged-black-basta-hackers"
    publisher: "The Record"
    publisherType: "media"
    reliability: "R2"
    publicationDate: "2026-01-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.sophos.com/en-us/threat-profiles/gold-rebellion"
    publisher: "Sophos"
    publisherType: "vendor"
    reliability: "R1"
    publicationDate: "2026-12-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.elliptic.co/blog/black-basta-ransomware-victims-have-paid-over-100-million"
    publisher: "Elliptic"
    publisherType: "research"
    reliability: "R2"
    publicationDate: "2023-11-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://attack.mitre.org/software/S1070/"
    publisher: "MITRE ATT&CK"
    publisherType: "research"
    reliability: "R1"
    publicationDate: "2025-10-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://reliaquest.com/blog/decline-and-legacy-of-black-basta-whats-next-ransomware-phishing/"
    publisher: "ReliaQuest"
    publisherType: "vendor"
    reliability: "R2"
    publicationDate: "2025-06-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://reliaquest.com/blog/threat-spotlight-are-former-black-basta-affiliates-automating-executive-targeting/"
    publisher: "ReliaQuest"
    publisherType: "vendor"
    reliability: "R2"
    publicationDate: "2026-04-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2025/10/capita-fined-14m-for-data-breach-affecting-over-6m-people"
    publisher: "UK Information Commissioner's Office"
    publisherType: "government"
    reliability: "R1"
    publicationDate: "2025-10-15"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://therecord.media/american-dental-association-says-april-cyberattack-involved-ransomware"
    publisher: "The Record"
    publisherType: "media"
    reliability: "R2"
    publicationDate: "2022-07-29"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

Black Basta was a ransomware-as-a-service operation that posted its first victim in April 2022 and shut down in early 2025. Affiliates stole data, encrypted Windows and VMware ESXi systems, and threatened to publish what they had taken. A joint advisory from the FBI, CISA, HHS and MS-ISAC said affiliates had hit more than 500 organizations worldwide as of May 2024, in at least 12 of the 16 U.S. critical infrastructure sectors.

The group's internal chat logs were leaked in February 2025, and its leak site went offline by the end of that month. In January 2026 Germany's Federal Criminal Police Office (BKA) named a Russian national as the alleged founder and leader and put out a public appeal to find him. No arrest since that appeal was found as of December 24, 2026. Security companies still see the group's phishing methods in use, which they link to former affiliates.

*Corrected 2026-12-24: Black Basta was previously listed here as active, with the alias "GOLD BOMBARD". The operation is defunct, and no source was found for that alias; Sophos tracks the group as GOLD REBELLION.*

## Notable Campaigns

- **American Dental Association, April 2022.** The association told affected people that the attack involved ransomware. Black Basta claimed it and said it had taken financial records, W-2 forms and member information. The association did not name the attacker or say whether it paid, and the group later removed the listing.
- **Capita, March 2023.** The UK Information Commissioner's Office fined the outsourcing company £14 million in October 2025 over an attack that began on March 22, 2023, when an employee device downloaded a malicious file. Data on 6.6 million people was stolen, including pension and staff records. The regulator did not name the attacker. Elliptic lists Capita and the industrial company ABB among Black Basta's victims.
- **Ascension, 2024.** The Record names the U.S. healthcare provider as a Black Basta victim. The joint advisory warns about attacks on healthcare without naming it.
- **Email bombing and fake help desks, from May 2024.** Affiliates flooded targets with spam, then phoned as technical support and talked them into installing remote access tools. By October 2024 they were sending the messages through Microsoft Teams.

### Money

Elliptic traced at least $107 million in ransom payments between early 2022 and November 2023. The largest was $9 million and the average $1.2 million. The company calls the total a lower bound. The BKA puts criminal proceeds from March 2022 to February 2025 in the hundreds of millions, with more than €20 million of that from Germany. It counts more than 100 victims in Germany and about 600 elsewhere.

## Technical Capabilities

Spearphishing was the main way in. Affiliates also used access supplied by the Qakbot botnet, valid credentials and, from February 2024, the ConnectWise ScreenConnect flaw CVE-2024-1709. After police disrupted Qakbot in August 2023 the group changed its delivery methods; Sophos mentions DarkGate and Pikabot.

Inside a network, the joint advisory lists SoftPerfect Network Scanner, PsExec, Remote Desktop Protocol, Cobalt Strike and Mimikatz. For privilege escalation it lists ZeroLogon (CVE-2020-1472), NoPac (CVE-2021-42278 and CVE-2021-42287) and PrintNightmare (CVE-2021-34527). A tool called Backstab was used to disable endpoint protection, and Rclone and WinSCP to move data out.

The ransomware encrypts files with ChaCha20 and an RSA-4096 public key, deletes shadow copies and can restart Windows in safe mode first. Files usually gain the .basta extension. Ransom notes gave victims 10 to 12 days before publication.

## Attribution

On January 15, 2026, the BKA and the Frankfurt prosecutors' cybercrime office announced an arrest warrant for the alleged leader, whom the BKA's wanted notice identifies as Oleg Nefedov, according to The Record and CyberScoop. The allegations include forming a criminal organization abroad and large-scale extortion. He is on the Europol and Interpol wanted lists and is believed to be in Russia. No trial or conviction was found.

The same announcement described searches at the homes of two Ukrainian nationals in the Ivano-Frankivsk and Lviv regions, suspected of cracking password hashes. Another suspected member, accused of making the malware harder for antivirus products to detect, was searched and questioned near Kharkiv in August 2025.

Investigators believe the alleged leader was earlier a business partner of the [Conti](/threat-actors/conti/) group. Elliptic found links between the two groups' cryptocurrency. Sophos says it has not independently confirmed the Conti connection.

### After the shutdown

ReliaQuest judged in June 2025 that former members had most probably moved to the Cactus operation. In April 2026 it reported a new wave of email bombing followed by fake help-desk contact on Teams, aimed mostly at senior staff, and assessed with high confidence that former affiliates were behind it. It had not seen ransomware deployed in those incidents, and noted overlaps with Chaos ransomware and FIN7 tooling.

## MITRE ATT&CK Profile

- **T1566, Phishing:** Spearphishing was the main entry route; later campaigns used Teams messages and phone calls.
- **T1190, Exploit Public-Facing Application:** CVE-2024-1709 in ConnectWise ScreenConnect.
- **T1078, Valid Accounts:** Stolen or abused credentials.
- **T1219, Remote Access Tools:** AnyDesk, Quick Assist, Splashtop and ScreenConnect.
- **T1068, Exploitation for Privilege Escalation:** ZeroLogon, NoPac and PrintNightmare.
- **T1490, Inhibit System Recovery:** Shadow copies deleted before encryption.
- **T1486, Data Encrypted for Impact:** File encryption on Windows and ESXi.

## Sources & References

- [FBI: #StopRansomware: Black Basta (joint advisory AA24-131A)](https://www.ic3.gov/CSA/2024/240511.pdf) — FBI, 2024-11-08
- [BKA: Fahndung nach Kopf der Ransomware-Gruppierung „Black Basta“](https://www.bka.de/DE/Presse/Listenseite_Pressemitteilungen/2026/Presse2026/260115_PM_Black_Basta.html) — BKA, 2026-01-15
- [CyberScoop: Black Basta's alleged ringleader identified as authorities raid homes of other members](https://cyberscoop.com/black-basta-leader-europol-most-wanted-list/) — CyberScoop, 2026-01-21
- [The Record: Police raid homes of alleged Black Basta hackers](https://therecord.media/police-raid-homes-of-alleged-black-basta-hackers) — The Record, 2026-01-16
- [Sophos: GOLD REBELLION threat profile](https://www.sophos.com/en-us/threat-profiles/gold-rebellion) — Sophos, 2026-12-24
- [Elliptic: Black Basta ransomware victims have paid over $100 million](https://www.elliptic.co/blog/black-basta-ransomware-victims-have-paid-over-100-million) — Elliptic, 2023-11-20
- [MITRE ATT&CK: Black Basta, Software S1070](https://attack.mitre.org/software/S1070/) — MITRE ATT&CK, 2025-10-21
- [ReliaQuest: Gone But Not Forgotten: Black Basta’s Enduring Legacy](https://reliaquest.com/blog/decline-and-legacy-of-black-basta-whats-next-ransomware-phishing/) — ReliaQuest, 2025-06-11
- [ReliaQuest: Are Former Black Basta Affiliates Automating Executive Targeting?](https://reliaquest.com/blog/threat-spotlight-are-former-black-basta-affiliates-automating-executive-targeting/) — ReliaQuest, 2026-04-14
- [UK Information Commissioner's Office: Capita fined £14m for data breach affecting over 6m people](https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2025/10/capita-fined-14m-for-data-breach-affecting-over-6m-people) — UK Information Commissioner's Office, 2025-10-15
- [The Record: American Dental Association says April cyberattack involved ransomware](https://therecord.media/american-dental-association-says-april-cyberattack-involved-ransomware) — The Record, 2022-07-29
