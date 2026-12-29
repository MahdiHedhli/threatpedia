---
name: "SafePay"
aliases:
  - "SafePay ransomware"
  - "SafePay team"
affiliation: "Cybercriminal (closed ransomware group)"
motivation: "Financial / Extortion"
status: active
country: "Unknown"
firstSeen: "2024"
lastSeen: "2026"
targetSectors:
  - "Manufacturing"
  - "Construction"
  - "Healthcare"
  - "Education"
  - "Financial Services"
  - "Technology"
  - "Government"
targetGeographies:
  - "United States"
  - "Germany"
  - "United Kingdom"
  - "Canada"
  - "Italy"
  - "Europe"
  - "South America"
  - "Australia"
tools:
  - "SafePay Windows encryptor"
  - "data leak site"
  - "QDoor"
  - "Mimikatz"
  - "ShareFinder.ps1"
  - "SharpShares"
  - "NetExec"
  - "PsExec"
  - "ScreenConnect"
  - "AnyDesk"
  - "TeamViewer"
  - "Rclone"
  - "FileZilla"
  - "WinSCP"
  - "WinRAR"
  - "7-Zip"
mitreMappings:
  - techniqueId: "T1133"
    techniqueName: "External Remote Services"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "FBI, CISA, and partner agencies report use of VPNs and other external remote services to enter networks."
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "FBI, CISA, and partner agencies list five exploited CVEs, which affect Cisco, Veeam, and SonicWall products."
  - techniqueId: "T1110"
    techniqueName: "Brute Force"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "FBI, CISA, and partner agencies report brute force password attacks to gain account access."
  - techniqueId: "T1078.002"
    techniqueName: "Domain Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "NCC Group reports a SafePay case that involved a domain administrator account not covered by multifactor authentication."
  - techniqueId: "T1566.004"
    techniqueName: "Spearphishing Voice"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: probable
    evidence: "Barracuda and Infosecurity Magazine describe reports of callers posing as IT support after a flood of spam."
  - techniqueId: "T1136"
    techniqueName: "Create Account"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "FBI, CISA, and partner agencies report newly created accounts in victim networks."
  - techniqueId: "T1548.002"
    techniqueName: "Bypass User Account Control"
    tactic: "Privilege Escalation"
    attack-version: "v19"
    confidence: confirmed
    evidence: "FBI, CISA, and partner agencies report a User Account Control bypass, and Huntress says one was likely used in its case."
  - techniqueId: "T1685"
    techniqueName: "Disable or Modify Tools"
    tactic: "Defense Impairment"
    attack-version: "v19"
    confidence: confirmed
    evidence: "FBI, CISA, and partner agencies say the actors commonly disable security software; Huntress saw Windows Defender settings turned off."
  - techniqueId: "T1135"
    techniqueName: "Network Share Discovery"
    tactic: "Discovery"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Huntress and the joint advisory report ShareFinder.ps1 used to map network shares."
  - techniqueId: "T1021.001"
    techniqueName: "Remote Desktop Protocol"
    tactic: "Lateral Movement"
    attack-version: "v19"
    confidence: confirmed
    evidence: "NCC Group and the joint advisory report lateral movement over RDP."
  - techniqueId: "T1560.001"
    techniqueName: "Archive via Utility"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory reports WinRAR and 7-Zip used to pack data before theft."
  - techniqueId: "T1048"
    techniqueName: "Exfiltration Over Alternative Protocol"
    tactic: "Exfiltration"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory reports data theft with WinSCP and Rclone."
  - techniqueId: "T1531"
    techniqueName: "Account Access Removal"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory reports cases in which user passwords were changed to block valid logins."
  - techniqueId: "T1490"
    techniqueName: "Inhibit System Recovery"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory reports the Volume Shadow Copy Service being halted, storage devices reset, and backups deleted."
  - techniqueId: "T1486"
    techniqueName: "Data Encrypted for Impact"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory reports files encrypted with ChaCha20 and RSA, with full or partial encryption by file type and size."
attributionConfidence: A6
attributionRationale: "Government agencies and vendors agree that SafePay is a distinct ransomware operation, but none of the sources reviewed identifies its operators or their location. Code overlap with leaked LockBit Black, a Cyrillic-language check, and one analyst's view of former Conti members are leads, not proof. No arrest or indictment was found as of 2026-12-24."
reviewStatus: "draft_ai"
generatedBy: "new-threat-intel"
generatedDate: 2026-12-24
tags:
  - "safepay"
  - "ransomware"
  - "double-extortion"
  - "data-extortion"
  - "ingram-micro"
  - "conduent"
sources:
  - url: "https://www.ic3.gov/CSA/2026/261020.pdf"
    publisher: "FBI and CISA"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.maine.gov/agviewer/content/ag/985235c7-cb95-4be2-8792-a1252b4f8318/0675e1b9-a308-4b90-be71-458afcc6f542.html"
    publisher: "Maine Attorney General"
    publisherType: government
    reliability: R1
    publicationDate: "2026-01-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.huntress.com/blog/its-not-safe-to-pay-safepay"
    publisher: "Huntress"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-07-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://nccgroup.com/au/research-blog/weak-passwords-led-to-safepay-ransomware-yet-again"
    publisher: "NCC Group"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-03-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bitdefender.com/en-gb/blog/businessinsights/safepay-ransomware-attacks-ttps"
    publisher: "Bitdefender"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-09-04"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.acronis.com/en-us/tru/posts/safepay-ransomware-the-fast-rising-threat-targeting-msps/"
    publisher: "Acronis"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-07-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://blog.barracuda.com/2025/07/25/safepay--email-bombs--phone-scams--and-really-big-ransoms"
    publisher: "Barracuda"
    publisherType: vendor
    reliability: R2
    publicationDate: "2025-07-25"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://flare.io/learn/resources/safepay-ransomware-victims-analysis/"
    publisher: "Flare"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-01-05"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.breachsense.com/ransomware-reports/november-2026/"
    publisher: "Breachsense"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-12-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.breachsense.com/ransomware-groups/safepay/"
    publisher: "Breachsense"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-12-23"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.infosecurity-magazine.com/news-features/unmasking-safepay-ransomware-group"
    publisher: "Infosecurity Magazine"
    publisherType: media
    reliability: R2
    publicationDate: "2025-07-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/microlise-confirms-data-breach-as-ransomware-group-steps-forward/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2024-11-25"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/42000-impacted-by-ingram-micro-ransomware-attack/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-01-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bankinfosecurity.com/conduent-hack-victim-count-soars-by-at-least-50-a-30453"
    publisher: "BankInfoSecurity"
    publisherType: media
    reliability: R2
    publicationDate: "2026-01-06"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cybernews.com/security/safepay-alleged-apple-product-designs-bug-reports/"
    publisher: "Cybernews"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-22"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://appleinsider.com/articles/26/12/22/hackers-extorting-apple-threaten-mass-leaks-if-they-arent-paid"
    publisher: "AppleInsider"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-22"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://therecord.media/fbi-says-safepay-ransomware-gang-among-most-active-600-victims"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-20"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

SafePay is a ransomware group that has been active since the second half of 2024. It steals files, encrypts systems, and threatens to publish the stolen data on a leak site. On 2026-10-20 the FBI, CISA, the U.S. Secret Service, and police in Germany and the United Kingdom published a joint advisory. It says the group has affected at least 600 victims across several critical infrastructure sectors, and ranks it among the most active ransomware groups of 2026.

Vendors describe SafePay as a closed group. It is not known to rent its malware to affiliates, as ransomware services do. It claimed the attacks on the distributor Ingram Micro and the government contractor Conduent, but neither company's disclosure names the group.

No source reviewed identifies the people behind SafePay, and no arrest was found as of 2026-12-24. The group was still adding victims to its leak site that week.

## Notable Campaigns

### 2024: First Attacks and Microlise

Sources differ slightly on the start. The joint advisory says the group has been highly active since August 2024. Bitdefender traces it to September, and Huntress first saw it in October.

The British transport technology company Microlise disclosed an attack on 2024-10-31. SecurityWeek reported that the outage affected vehicle tracking and panic alarms used by at least two customers, DHL and Serco. Microlise confirmed that corporate data had been stolen and said no customer systems data was compromised. SafePay listed the company in November and claimed 1.2 TB of data.

### 2025: Conduent

SafePay listed [Conduent](/incidents/conduent-data-breach-2026/) on its leak site in February 2025 and threatened to publish 8.5 TB of data, according to BankInfoSecurity. The volume is the group's claim. Conduent's own regulatory filing refers only to a threat actor. The linked page covers the breach, which became one of the largest reported in U.S. healthcare.

### 2025: Ingram Micro

Files were taken from Ingram Micro on July 2 and 3, 2025, and ransomware disrupted the company's ordering systems. Operations had resumed in all regions by July 9. SafePay listed the company later that month, claimed 3.5 TB, and published data in early August, SecurityWeek reported.

In January 2026 Ingram Micro told the Maine attorney general that 42,521 people were affected. The files included employment and job applicant records, some with Social Security and passport numbers.

### 2025 to 2026: Volume

These figures come from different counts and should not be added together:

- **Joint advisory:** at least 600 victims, published 2026-10-20. The document gives no cutoff date for the count.
- **Breachsense, by year:** 361 victims listed in 2025 and about 200 in 2026 through November. November's 29 placed SafePay seventh among all groups.
- **Breachsense, total:** 660 names on the leak site as of 2026-12-23, including 38 in the previous 30 days.

Breachsense counts what the group posts. Victims who paid before being listed do not appear, and a listing does not prove an attack.

### December 2026: Apple Claim

On 2026-12-21 SafePay listed Apple and claimed to hold product files and more than 5,000 records from an internal bug tracker. It set a deadline in mid-January 2027. Cybernews reviewed screenshots but no samples of the bug records. It said the images do not show where the material came from, that it could not establish whether Apple's own systems were breached, and that a supplier could be the source. Neither Cybernews nor AppleInsider had a statement from Apple as of December 22. The claim remains unverified.

## Technical Capabilities

**Getting in.** The joint advisory lists stolen credentials, brute force password attacks, phished accounts, and VPN access, often from addresses of the commercial VPN service Mullvad. It lists five exploited flaws by CVE number, the newest of them from 2024. They affect these products:

- Cisco ASA and Firepower Threat Defense: CVE-2020-3259 and CVE-2023-20269
- Veeam Backup & Replication: CVE-2023-27532 and CVE-2024-40711
- SonicWall SonicOS: CVE-2024-40766

In a case NCC Group handled, a FortiGate policy error let local accounts log in to the VPN without multifactor authentication. Weak passwords did the rest.

**Fake IT support.** Barracuda and Infosecurity Magazine describe reports of a different route. Employees receive a flood of spam, then a call or Microsoft Teams message from someone posing as IT support, who asks for remote access through a tool such as Quick Assist. The advisory does not describe this method.

**Inside the network.** The group relies mostly on common administration and file tools. Huntress saw a PowerShell script map network shares, Windows Defender settings turned off, and data packed with WinRAR. The advisory adds Mimikatz, PsExec, NetExec, and remote access software such as ScreenConnect and AnyDesk. NCC Group also found QDoor, a backdoor that tunnels traffic.

**Speed.** NCC Group's case took about two days from first access to encryption. Bitdefender cites reports of 24 hours or less.

**Encryption.** The advisory describes ChaCha20 combined with RSA. Acronis, which analyzed a sample in 2025, reported AES and RSA. Files receive a .safepay extension, and Huntress recorded a ransom note named readme_safepay.txt. The actors stop the Volume Shadow Copy Service. They also reset network storage devices to factory settings, and in some cases delete all network backups.

**Pressure.** Demands are typically based on the victim's revenue and payable in cryptocurrency. A representative of the group telephones victims to press for payment.

### Who gets listed

Flare sampled 500 leak records and found that more than 90% of the victims were small or midsize businesses. It counted 158 in the United States and 76 in Germany. Breachsense's running total has Germany first, with 124 victims, and the United States second, with 109, though it could place only 475 of 660. Manufacturing is the most common sector in its data, followed by construction and healthcare.

### Defensive priorities

- Require multifactor authentication on every VPN and administrator account, and check that local firewall accounts cannot bypass it.
- Patch VPN gateways, firewalls, and backup servers first.
- Keep offline or immutable backups that cannot be reached or reset from the production network.
- Tell staff how real IT support will contact them, and restrict remote support tools to approved ones.
- Alert on bulk archiving, share scanning, Rclone or FileZilla on servers, and security tools being turned off.

## Attribution

### Closed group, not a service

Bitdefender says SafePay does not advertise an affiliate program or sell its malware to other criminals. Barracuda also calls it a closed group. Infosecurity Magazine reports that the German security company DCSO reached the same view in May 2025. The joint advisory does not address the question.

### Code and language clues

Huntress found extensive overlap with the leaked source code of LockBit Black, and Acronis also saw many similarities. A researcher at Red Sense disagreed, telling Infosecurity Magazine that the locker was new and not derived from LockBit or Conti. Because the LockBit code leaked, overlap does not show that [LockBit](/threat-actors/lockbit/) members are involved. Bitdefender found strong evidence that the group operates independently of LockBit.

The malware will not run on systems set to certain languages. Acronis lists Russian, Ukrainian, Belarusian, and four others. Barracuda notes that such a check does not reveal where the operators are.

### Possible links to other groups

The Red Sense researcher called SafePay a post-[Conti](/threat-actors/conti/) group that may include former Conti members, and suggested that it could be part of a trio with [INC Ransom](/threat-actors/inc-ransom/) and Lynx. These views were given with moderate confidence. They are one analyst's assessment, and none of the government documents reviewed supports or repeats them. NCC Group saw only slight resemblance between its SafePay sample and [BlackSuit](/threat-actors/blacksuit-royal-lineage/) code and could not make a high-confidence attribution.

The country field stays at Unknown.

## MITRE ATT&CK Profile

### Initial Access and Credential Access

T1133 (External Remote Services), T1190 (Exploit Public-Facing Application), T1110 (Brute Force), and T1078.002 (Domain Accounts) cover the VPN, firewall, and password routes. T1566.004 (Spearphishing Voice) rests on vendor and media reports, not on the joint advisory.

### Persistence, Privilege Escalation, and Defense Impairment

T1136 (Create Account), T1548.002 (Bypass User Account Control), and T1685 (Disable or Modify Tools): the actors add accounts, raise their privileges, and turn off security software.

### Discovery and Lateral Movement

T1135 (Network Share Discovery) and T1021.001 (Remote Desktop Protocol): scripts map shared folders, and RDP carries the actors between hosts.

### Collection and Exfiltration

T1560.001 (Archive via Utility) and T1048 (Exfiltration Over Alternative Protocol): data is packed and then sent out with file transfer tools.

### Impact

T1486 (Data Encrypted for Impact), T1490 (Inhibit System Recovery), and T1531 (Account Access Removal): files are encrypted, backups removed, and in some cases user passwords changed.

## Sources & References

- [FBI and CISA: #StopRansomware: SafePay Ransomware (AA26-293A)](https://www.ic3.gov/CSA/2026/261020.pdf) — FBI and CISA, 2026-10-20
- [Maine Attorney General: Data Breach Notifications, Ingram Micro Inc.](https://www.maine.gov/agviewer/content/ag/985235c7-cb95-4be2-8792-a1252b4f8318/0675e1b9-a308-4b90-be71-458afcc6f542.html) — Maine Attorney General, 2026-01-16
- [Huntress: SafePay Ransomware: How It Works & How to Stop It](https://www.huntress.com/blog/its-not-safe-to-pay-safepay) — Huntress, 2026-07-17
- [NCC Group: Weak Passwords Led to (SafePay) Ransomware…Yet Again](https://nccgroup.com/au/research-blog/weak-passwords-led-to-safepay-ransomware-yet-again) — NCC Group, 2025-03-10
- [Bitdefender: SafePay Ransomware: How a Non-RaaS Group Executes Rapid Fire Attacks](https://www.bitdefender.com/en-gb/blog/businessinsights/safepay-ransomware-attacks-ttps) — Bitdefender, 2025-09-04
- [Acronis: SafePay ransomware: The fast-rising threat targeting MSPs](https://www.acronis.com/en-us/tru/posts/safepay-ransomware-the-fast-rising-threat-targeting-msps/) — Acronis, 2025-07-08
- [Barracuda: SafePay: Email bombs, phone scams and really big ransoms](https://blog.barracuda.com/2025/07/25/safepay--email-bombs--phone-scams--and-really-big-ransoms) — Barracuda, 2025-07-25
- [Flare: SafePay Ransomware: Mapping the Real Victims Behind the Leak Sites](https://flare.io/learn/resources/safepay-ransomware-victims-analysis/) — Flare, 2026-01-05
- [Breachsense: November 2026 Ransomware Report: 977 Victims, 78 Groups](https://www.breachsense.com/ransomware-reports/november-2026/) — Breachsense, 2026-12-01
- [Breachsense: SafePay Ransomware: Victims and Activity](https://www.breachsense.com/ransomware-groups/safepay/) — Breachsense, 2026-12-23
- [Infosecurity Magazine: Unmasking the SafePay Ransomware Group](https://www.infosecurity-magazine.com/news-features/unmasking-safepay-ransomware-group) — Infosecurity Magazine, 2025-07-10
- [SecurityWeek: Microlise Confirms Data Breach as Ransomware Group Steps Forward](https://www.securityweek.com/microlise-confirms-data-breach-as-ransomware-group-steps-forward/) — SecurityWeek, 2024-11-25
- [SecurityWeek: 42,000 Impacted by Ingram Micro Ransomware Attack](https://www.securityweek.com/42000-impacted-by-ingram-micro-ransomware-attack/) — SecurityWeek, 2026-01-19
- [BankInfoSecurity: Conduent Hack Victim Count Soars by at Least 50%](https://www.bankinfosecurity.com/conduent-hack-victim-count-soars-by-at-least-50-a-30453) — BankInfoSecurity, 2026-01-06
- [Cybernews: Hackers threaten Apple design leak, claim thousands of internal bug reports](https://cybernews.com/security/safepay-alleged-apple-product-designs-bug-reports/) — Cybernews, 2026-12-22
- [AppleInsider: Hackers extorting Apple, threaten mass leaks if they aren't paid](https://appleinsider.com/articles/26/12/22/hackers-extorting-apple-threaten-mass-leaks-if-they-arent-paid) — AppleInsider, 2026-12-22
- [The Record: FBI says SafePay ransomware gang 'among most active' with more than 600 victims since 2024](https://therecord.media/fbi-says-safepay-ransomware-gang-among-most-active-600-victims) — The Record, 2026-10-20
