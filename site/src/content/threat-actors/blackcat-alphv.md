---
name: "BlackCat / ALPHV"
aliases:
  - "ALPHV"
  - "BlackCat"
  - "Noberus"
affiliation: "Cybercriminal (ransomware-as-a-service)"
motivation: "Financial"
status: inactive
country: "Unknown"
firstSeen: "2021"
lastSeen: "2024"
targetSectors:
  - "Healthcare"
  - "Hospitality"
  - "Critical Infrastructure"
targetGeographies:
  - "United States"
  - "Global"
tools:
  - "BlackCat ransomware"
  - "Sphynx (BlackCat 2.0)"
  - "Exmatter"
  - "Eamfo"
  - "Cobalt Strike"
  - "Brute Ratel C4"
  - "Evilginx2"
  - "POORTRY"
  - "STONESTOP"
mitreMappings:
  - techniqueId: "T1566.004"
    techniqueName: "Spearphishing Voice"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "probable"
    evidence: "The joint advisory says affiliates pose as IT or helpdesk staff by phone or text message to get employee credentials."
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Mandiant saw the affiliate UNC4466 exploit exposed Veritas Backup Exec servers, and Microsoft described entry through unpatched Exchange servers."
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Microsoft lists compromised credentials among the common entry points."
  - techniqueId: "T1555"
    techniqueName: "Credentials from Password Stores"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "The joint advisory lists passwords taken from the network, deleted backup servers, and domain controllers."
  - techniqueId: "T1567.002"
    techniqueName: "Exfiltration to Cloud Storage"
    tactic: "Exfiltration"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "The joint advisory says affiliates used Mega.nz and Dropbox to move stolen data."
  - techniqueId: "T1489"
    techniqueName: "Service Stop"
    tactic: "Impact"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Microsoft describes commands that stop running services so that data can be encrypted."
  - techniqueId: "T1490"
    techniqueName: "Inhibit System Recovery"
    tactic: "Impact"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Microsoft describes deletion of volume shadow copies."
  - techniqueId: "T1486"
    techniqueName: "Data Encrypted for Impact"
    tactic: "Impact"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Microsoft and the joint advisory describe encryption of Windows, Linux, and VMware systems."
attributionConfidence: A2
attributionRationale: "The FBI, CISA, and HHS describe ALPHV/BlackCat as a ransomware-as-a-service operation run by administrators and carried out by affiliates. The FBI linked many of its developers and money launderers to DarkSide and BlackMatter. Three U.S. affiliates or helpers were sentenced in 2026. The sources checked do not show public charges against the group's own leaders."
reviewStatus: "under_review"
generatedBy: "penfold-bot"
generatedDate: 2026-04-16
tags:
  - "ransomware"
  - "raas"
  - "blackcat"
  - "alphv"
  - "healthcare"
  - "double-extortion"
sources:
  - url: "https://www.hhs.gov/sites/default/files/aa23-353a-stopransomware-alphv-blackcat-update.pdf"
    publisher: "U.S. Department of Health and Human Services"
    publisherType: government
    reliability: R1
    publicationDate: "2024-02-27"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.aha.org/system/files/media/file/2023/12/joint-cybersecurity-advisory-tlp-clear-stopransomware-alphv-blackcat-12-19-2023.pdf"
    publisher: "CISA"
    publisherType: government
    reliability: R1
    publicationDate: "2023-12-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/opa/pr/justice-department-disrupts-prolific-alphvblackcat-ransomware-variant"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2023-12-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/opa/pr/two-americans-plead-guilty-targeting-multiple-us-victims-using-alphv-blackcat-ransomware"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2025-12-30"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/opa/pr/two-americans-who-attacked-multiple-us-victims-using-alphv-blackcat-ransomware-sentenced"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2026-04-30"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/opa/pr/florida-ransomware-negotiator-who-extorted-and-attacked-multiple-us-victims-sentenced-prison"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-09"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.hhs.gov/sites/default/files/blackcat-alphv-iocs-alert-tlpwhite.pdf"
    publisher: "U.S. Department of Health and Human Services"
    publisherType: government
    reliability: R1
    publicationDate: "2022-04-26"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.microsoft.com/en-us/security/blog/2022/06/13/the-many-lives-of-blackcat-ransomware/"
    publisher: "Microsoft Security"
    publisherType: vendor
    reliability: R1
    publicationDate: "2022-06-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.security.com/threat-intelligence/noberus-blackcat-ransomware-ttps"
    publisher: "Symantec"
    publisherType: vendor
    reliability: R1
    publicationDate: "2022-09-22"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/alphv-ransomware-backup/"
    publisher: "Mandiant"
    publisherType: vendor
    reliability: R1
    publicationDate: "2023-04-03"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://bleepingcomputer.com/news/security/mgm-resorts-ransomware-attack-led-to-100-million-loss-data-theft/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2023-10-06"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.techtarget.com/cybersecurity/news/366552134/Caesars-Entertainment-breached-in-social-engineering-attack"
    publisher: "TechTarget"
    publisherType: media
    reliability: R2
    publicationDate: "2023-09-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://krebsonsecurity.com/2023/12/blackcat-ransomware-raises-ante-after-fbi-disruption/"
    publisher: "Krebs on Security"
    publisherType: media
    reliability: R2
    publicationDate: "2023-12-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://krebsonsecurity.com/2024/03/blackcat-ransomware-group-implodes-after-apparent-22m-ransom-payment-by-change-healthcare/"
    publisher: "Krebs on Security"
    publisherType: media
    reliability: R2
    publicationDate: "2024-03-05"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://rollcall.com/2024/05/07/change-healthcare-lacked-safeguards-even-as-it-gave-security-advice/"
    publisher: "Roll Call"
    publisherType: media
    reliability: R2
    publicationDate: "2024-05-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.pymnts.com/cybersecurity/2025/us-health-dept-says-unitedhealth-hack-impacted-192-7-million-consumers-data/"
    publisher: "PYMNTS"
    publisherType: media
    reliability: R2
    publicationDate: "2025-08-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://techcrunch.com/2024/03/28/state-department-10-million-change-healthcare-hackers"
    publisher: "TechCrunch"
    publisherType: media
    reliability: R2
    publicationDate: "2024-03-28"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

BlackCat, also called ALPHV and Noberus, was a ransomware-as-a-service operation. Its administrators built the malware and ran the leak site, and affiliates broke into victims and shared the ransom. It first appeared in November 2021 and shut down in March 2024.

By September 2023, the FBI counted more than 1,000 victims, nearly three-quarters of them in the United States. They had been asked for over $500 million and had paid nearly $300 million. The FBI disrupted the group in December 2023, but it recovered and dropped its rules against attacking hospitals. Its best-known attack, on Change Healthcare in February 2024, exposed data on about 192.7 million people.

The shutdown did not end the legal cases. In 2026, three Americans who worked in cybersecurity were sent to prison for helping BlackCat attacks.

## Notable Campaigns

### 2023 — MGM Resorts

MGM Resorts said a September 2023 attack cost its resorts about $100 million. BleepingComputer reported that the attacker was Scattered Spider, acting as a BlackCat affiliate, and that it got in through social engineering.

### December 2023 — FBI Disruption

On December 19, 2023, the U.S. Justice Department said the FBI had seized several of the group's websites and built a decryption tool. The FBI offered the tool to more than 500 victims, which the department said saved about $68 million in ransom demands. In 2026, the department put the savings at about $99 million.

BlackCat briefly took back its site. It lifted its limits on hospital targets and raised the affiliates' share to 90 percent.

### February 2024 — Change Healthcare

Attackers used stolen credentials on a Citrix portal that had no multifactor authentication. UnitedHealth Group's chief executive told Congress that he had authorized a $22 million ransom. The company's final count, posted by the U.S. health department in 2025, was about 192.7 million people.

That month the joint advisory said healthcare had been the most common victim among nearly 70 organizations leaked since mid-December 2023.

### March 2024 — Exit Scam

An affiliate calling itself Notchy complained that the group had kept the Change Healthcare payment. BlackCat then put up what looked like an FBI seizure notice. Researchers called the notice a copy and the closure an exit scam. The group said it had a buyer for its source code.

### 2023 — U.S. Security Workers as Affiliates

Ryan Goldberg and Kevin Martin, who both worked in incident response, pleaded guilty in December 2025 to an extortion conspiracy in which they used BlackCat against U.S. victims in 2023. Each was sentenced to four years in prison on April 30, 2026. Angelo Martino, a ransomware negotiator, was sentenced to 70 months on July 9, 2026. The Justice Department said Martino took part in the same attacks, and that BlackCat operators also paid Martino for confidential information about the negotiating positions of the employer's clients.

## Technical Capabilities

**The malware.** BlackCat was written in Rust. In 2022 the FBI described the group as the first to succeed with ransomware in that language. It encrypts Windows and Linux computers and VMware virtual machines, using AES or ChaCha20. Symantec counted four encryption modes in 2022: Full, Fast, DotPattern, and SmartPattern. The Sphynx update of February 2023 gave affiliates better ways to avoid detection.

**Getting in.** Methods varied by affiliate. The joint advisory describes calls and texts from people posing as IT staff, and Evilginx2 used to capture passwords, session cookies, and multifactor codes. Microsoft saw stolen credentials, remote desktop tools, and unpatched Exchange servers. Mandiant saw an affiliate it calls UNC4466 exploit exposed Veritas Backup Exec servers.

**Before encryption.** Affiliates stopped services and deleted shadow copies. They used POORTRY and STONESTOP to end security processes. **Exmatter** stole files by SFTP, WebDAV, or FTP, and **Eamfo** took credentials stored by Veeam backup software. Some affiliates moved data through Mega.nz and Dropbox.

**Defense.** The joint advisory recommends phishing-resistant multifactor authentication, tight control of remote access tools, network and endpoint monitoring, and staff training on fake helpdesk calls. The FBI also advises password-protected offline backups and a review of domain controllers for unknown accounts.

## Attribution

The FBI said in 2022 that many of the group's developers and money launderers were linked to DarkSide and BlackMatter. Symantec also describes BlackCat as a successor to those families. Journalists have called the group Russia-based, and it barred attacks on countries in the Commonwealth of Independent States.

The December 2023 operation did not publicly identify the operators. In 2024, the U.S. State Department offered up to $10 million for information on the group's leaders and affiliates.

**Correction, December 24, 2026.** An earlier version blamed this group for the 2023 Caesars Entertainment breach. Caesars blamed an unnamed intruder, and coverage at the time linked BlackCat only to MGM. The claim was removed. So was the alias UNC4466, which is Mandiant's name for one affiliate, not for the group.

## MITRE ATT&CK Profile

**Initial Access**: Fake helpdesk calls (T1566.004), exposed servers (T1190), and stolen logins (T1078).

**Credential Access**: Passwords taken from stores and backup servers (T1555).

**Exfiltration**: Stolen files moved to cloud storage (T1567.002).

**Impact**: Services stopped (T1489), shadow copies deleted (T1490), and files encrypted (T1486).

## Sources & References

- [U.S. Department of Health and Human Services: #StopRansomware: ALPHV Blackcat (joint advisory AA23-353A, updated)](https://www.hhs.gov/sites/default/files/aa23-353a-stopransomware-alphv-blackcat-update.pdf) — U.S. Department of Health and Human Services, 2024-02-27
- [CISA: #StopRansomware: ALPHV Blackcat (original advisory, copy hosted by the American Hospital Association)](https://www.aha.org/system/files/media/file/2023/12/joint-cybersecurity-advisory-tlp-clear-stopransomware-alphv-blackcat-12-19-2023.pdf) — CISA, 2023-12-19
- [U.S. Department of Justice: Justice Department Disrupts Prolific ALPHV/Blackcat Ransomware Variant](https://www.justice.gov/opa/pr/justice-department-disrupts-prolific-alphvblackcat-ransomware-variant) — U.S. Department of Justice, 2023-12-19
- [U.S. Department of Justice: Two Americans Plead Guilty to Targeting Multiple U.S. Victims Using ALPHV BlackCat Ransomware](https://www.justice.gov/opa/pr/two-americans-plead-guilty-targeting-multiple-us-victims-using-alphv-blackcat-ransomware) — U.S. Department of Justice, 2025-12-30
- [U.S. Department of Justice: Two Americans Who Attacked Multiple U.S. Victims Using ALPHV BlackCat Ransomware Sentenced to Prison](https://www.justice.gov/opa/pr/two-americans-who-attacked-multiple-us-victims-using-alphv-blackcat-ransomware-sentenced) — U.S. Department of Justice, 2026-04-30
- [U.S. Department of Justice: Florida Ransomware Negotiator Who Extorted and Attacked Multiple U.S. Victims Sentenced to Prison](https://www.justice.gov/opa/pr/florida-ransomware-negotiator-who-extorted-and-attacked-multiple-us-victims-sentenced-prison) — U.S. Department of Justice, 2026-07-09
- [U.S. Department of Health and Human Services: BlackCat/ALPHV Ransomware Indicators of Compromise](https://www.hhs.gov/sites/default/files/blackcat-alphv-iocs-alert-tlpwhite.pdf) — U.S. Department of Health and Human Services, 2022-04-26
- [Microsoft Security: The many lives of BlackCat ransomware](https://www.microsoft.com/en-us/security/blog/2022/06/13/the-many-lives-of-blackcat-ransomware/) — Microsoft Security, 2022-06-13
- [Symantec: Noberus Ransomware: Darkside and BlackMatter Successor Continues to Evolve its Tactics](https://www.security.com/threat-intelligence/noberus-blackcat-ransomware-ttps) — Symantec, 2022-09-22
- [Mandiant: ALPHV Ransomware Affiliate Targets Vulnerable Backup Installations to Gain Initial Access](https://cloud.google.com/blog/topics/threat-intelligence/alphv-ransomware-backup/) — Mandiant, 2023-04-03
- [BleepingComputer: MGM Resorts ransomware attack led to $100 million loss, data theft](https://bleepingcomputer.com/news/security/mgm-resorts-ransomware-attack-led-to-100-million-loss-data-theft/) — BleepingComputer, 2023-10-06
- [TechTarget: Caesars Entertainment breached in social engineering attack](https://www.techtarget.com/cybersecurity/news/366552134/Caesars-Entertainment-breached-in-social-engineering-attack) — TechTarget, 2023-09-14
- [Krebs on Security: BlackCat Ransomware Raises Ante After FBI Disruption](https://krebsonsecurity.com/2023/12/blackcat-ransomware-raises-ante-after-fbi-disruption/) — Krebs on Security, 2023-12-19
- [Krebs on Security: BlackCat Ransomware Group Implodes After Apparent $22M Payment by Change Healthcare](https://krebsonsecurity.com/2024/03/blackcat-ransomware-group-implodes-after-apparent-22m-ransom-payment-by-change-healthcare/) — Krebs on Security, 2024-03-05
- [Roll Call: Change Healthcare lacked safeguards even as it gave security advice](https://rollcall.com/2024/05/07/change-healthcare-lacked-safeguards-even-as-it-gave-security-advice/) — Roll Call, 2024-05-07
- [PYMNTS: US Health Dept Says UnitedHealth Hack Impacted 192.7 Million Consumers' Data](https://www.pymnts.com/cybersecurity/2025/us-health-dept-says-unitedhealth-hack-impacted-192-7-million-consumers-data/) — PYMNTS, 2025-08-14
- [TechCrunch: US offers $10M to help catch Change Healthcare hackers](https://techcrunch.com/2024/03/28/state-department-10-million-change-healthcare-hackers) — TechCrunch, 2024-03-28
