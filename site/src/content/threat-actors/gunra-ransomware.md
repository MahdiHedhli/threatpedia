---
name: "Gunra"
aliases:
  - "Golden Community"
  - "Data Publish"
affiliation: "Cybercriminal (ransomware-as-a-service)"
motivation: "Financial / Extortion"
status: active
country: "Unknown"
firstSeen: "2025"
lastSeen: "2026"
targetSectors:
  - "Healthcare"
  - "Financial Services"
  - "Manufacturing"
  - "Construction"
  - "Transportation"
  - "Government"
  - "Education"
  - "Professional Services"
targetGeographies:
  - "South Korea"
  - "Brazil"
  - "Americas"
  - "Europe"
  - "Middle East"
  - "Africa"
  - "Asia-Pacific"
tools:
  - "Gunra ransomware (Windows and Linux)"
  - "Impacket"
  - "Mimikatz"
  - "Sliver"
  - "Rclone"
  - "FileZilla"
  - "OpenSSH"
  - "AnyDesk"
attributionConfidence: A2
attributionRationale: "US and South Korean agencies, Trend Micro, S2W, AhnLab, and CloudSEK describe one operation under this name. Nobody has publicly identified its operators or base. AhnLab found strong technical overlap with a state-sponsored group, identified by The Record as North Korea's Lazarus, but treats the two as apparently separate actors and says the relationship is unresolved."
reviewStatus: "draft_ai"
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
tags:
  - "ransomware"
  - "raas"
  - "gunra"
  - "golden-community"
  - "double-extortion"
  - "conti-derived"
  - "fortinet"
  - "cve-2024-55591"
  - "cve-2025-24472"
  - "mfa-bypass"
  - "south-korea"
sources:
  - url: "https://www.ic3.gov/CSA/2026/260810.pdf"
    publisher: "FBI"
    publisherType: government
    reliability: R1
    publicationDate: "2026-08-10"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://asec.ahnlab.com/en/94696/"
    publisher: "AhnLab"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-07-30"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://image.ahnlab.com/atip/content/file/20260730/%5BAhnLab%5DOperation%20Double%20Barrel%28ENG%29%282026.07.30%29.pdf"
    publisher: "AhnLab"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-07-30"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://asec.ahnlab.com/en/90791/"
    publisher: "AhnLab"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-10-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.trendmicro.com/en/research/25/g/gunra-ransomware-linux-variant.html"
    publisher: "Trend Micro"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-07-29"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://s2w.inc/en/resources/890"
    publisher: "S2W"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-07-29"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.cloudsek.com/blog/inside-gunra-raas-from-affiliate-recruitment-on-the-dark-web-to-full-technical-dissection-of-their-locker"
    publisher: "CloudSEK"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-02-11"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://brandefense.io/knowledge-hub/ransomware-groups/gunra/"
    publisher: "Brandefense"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-11-11"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://therecord.media/north-korea-hackers-ransomware"
    publisher: "The Record"
    publisherType: media
    reliability: R1
    publicationDate: "2026-07-30"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.darkreading.com/cyberattacks-data-breaches/gunra-ransomware-gang-fortinet-flaws-bypasses-mfa"
    publisher: "Dark Reading"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-11"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.koreajoongangdaily.com/korea/korea-us-issue-joint-advisory-on-gunra-ransomware-attacks/12818265"
    publisher: "Korea JoongAng Daily"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-11"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.koreatimes.co.kr/business/banking-finance/20250717/sgi-ransomware-attack-puts-lax-financial-cybersecurity-rules-under-scrutiny"
    publisher: "The Korea Times"
    publisherType: media
    reliability: R2
    publicationDate: "2025-07-17"
    accessDate: "2026-12-25"
    archived: false
  - url: "http://www.boannews.com/news/articleView.html?idxno=138237"
    publisher: "Boan News"
    publisherType: media
    reliability: R2
    publicationDate: "2025-07-18"
    accessDate: "2026-12-25"
    archived: false
  - url: "http://www.boannews.com/news/articleView.html?idxno=138537"
    publisher: "Boan News"
    publisherType: media
    reliability: R2
    publicationDate: "2025-08-05"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://databreaches.net/2025/06/04/ransomware-group-gunra-claims-to-have-exfiltrated-450-million-patient-records-from-american-hospital-dubai"
    publisher: "DataBreaches.net"
    publisherType: media
    reliability: R2
    publicationDate: "2025-06-04"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.semafor.com/article/06/11/2025/millions-of-dubai-patient-records-hacked"
    publisher: "Semafor"
    publisherType: media
    reliability: R2
    publicationDate: "2025-06-11"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory of 2026-08-10 says known flaws in internet-facing devices were the main way in, naming CVE-2024-55591 and CVE-2025-24472 in FortiOS and FortiProxy."
  - techniqueId: "T1189"
    techniqueName: "Drive-by Compromise"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "AhnLab describes a Gunra intrusion in March 2026 that began with a compromised Korean website exploiting a flaw in local financial security software."
  - techniqueId: "T1078.001"
    techniqueName: "Default Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory of 2026-08-10 describes an SSL-VPN appliance compromised through default credentials."
  - techniqueId: "T1556.006"
    techniqueName: "Multi-Factor Authentication"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory of 2026-08-10 says actors altered authentication files so that a one-time password of their choosing was always accepted."
  - techniqueId: "T1539"
    techniqueName: "Steal Web Session Cookie"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory of 2026-08-10 says stolen session cookies were used to hijack sessions."
  - techniqueId: "T1003"
    techniqueName: "OS Credential Dumping"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory of 2026-08-10 says Impacket's secretsdump.py was used against domain controllers."
  - techniqueId: "T1047"
    techniqueName: "Windows Management Instrumentation"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory of 2026-08-10 says WMI was used to delete volume shadow copies."
  - techniqueId: "T1021.001"
    techniqueName: "Remote Desktop Protocol"
    tactic: "Lateral Movement"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory of 2026-08-10 describes movement to critical systems over RDP."
  - techniqueId: "T1021.002"
    techniqueName: "SMB/Windows Admin Shares"
    tactic: "Lateral Movement"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory of 2026-08-10 describes use of Impacket's psexec.py and smbclient.py to move between hosts."
  - techniqueId: "T1070.003"
    techniqueName: "Clear Command History"
    tactic: "Stealth"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory of 2026-08-10 says command history files were cleared on victim machines."
  - techniqueId: "T1572"
    techniqueName: "Protocol Tunneling"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory of 2026-08-10 lists tunneling over OpenSSH, and AhnLab describes reverse SSH tunnels."
  - techniqueId: "T1530"
    techniqueName: "Data from Cloud Storage"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory of 2026-08-10 describes a tool used to take data from OneDrive and SharePoint."
  - techniqueId: "T1567"
    techniqueName: "Exfiltration Over Web Service"
    tactic: "Exfiltration"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory of 2026-08-10 reports stolen archives uploaded to the Mega file-sharing service."
  - techniqueId: "T1486"
    techniqueName: "Data Encrypted for Impact"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory of 2026-08-10 and vendor analyses describe file encryption on Windows and Linux."
  - techniqueId: "T1490"
    techniqueName: "Inhibit System Recovery"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory of 2026-08-10 describes deletion of shadow copies and of backup data."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory of 2026-08-10 describes ransom demands backed by a threat to publish stolen data."
---

## Executive Summary

Gunra is a ransomware operation that appeared in April 2025. It steals data, encrypts systems, and threatens to publish what it took. In January 2026 it began recruiting affiliates on underground forums as a formal ransomware-as-a-service program. The FBI and its partner agencies say it has also operated under the name Golden Community.

By the standards of the ransomware market it is small. Brandefense counted 60 leak-site listings through 2026-11-10, or about 0.2 percent of all victims it tracks. Such listings are the group's own claims and are not confirmed breaches.

Two things have drawn more attention than its size suggests. On 2026-08-10 the FBI, CISA, the NSA, the Defense Department's Cyber Crime Center, the Secret Service, and South Korea's National Police Agency issued a joint advisory, warning of attacks on government and critical infrastructure. Eleven days earlier, AhnLab had published evidence that Gunra and a state-sponsored group used the same exploit, malware, and servers in South Korea. The Record identified that group as North Korea's Lazarus. AhnLab does not say that the two are one group.

## Notable Campaigns

### American Hospital Dubai, mid-2025

Gunra claimed to have stolen a patient database from American Hospital Dubai. DataBreaches.net reported the group's claim as about 450 million records and 4 terabytes, and Semafor reported a threat to release the data on 2025-06-08. Trend Micro, which did not name the hospital, put the alleged leak from a Dubai hospital at 40 terabytes. The hospital did not answer Semafor's request for comment, and no public confirmation of any of these figures was found.

### SGI Seoul Guarantee, July 2025

The South Korean surety insurer was hit on 2025-07-14. The attack disrupted the issuing of guarantees that many loans depend on, and core systems returned on 2025-07-17. S2W attributes the attack to Gunra. SGI itself told the National Assembly only that the pattern resembled Gunra's and that the attacker's identity was uncertain, according to Boan News.

Boan News also reported that South Korea's Financial Security Institute found a flaw in the malware and extracted the decryption key, so no ransom was paid. An institute official would not confirm this at the time. The same outlet reported that the attackers first got in by guessing logins on the SSH port of an SSL-VPN device.

In early August 2025 Gunra claimed to hold 13.2 terabytes of compressed data from the insurer's database and advertised for people to analyze it. That claim has not been verified publicly.

### South Korean website attacks, to March 2026

AhnLab's "Operation Double Barrel" report, issued alongside an advisory by four South Korean security and intelligence agencies on 2026-07-30, describes an intrusion in March 2026 that ended in a Gunra infection. It began when someone visited the compromised website of a Korean healthcare company, which was used to exploit a flaw in Korean financial security software on the visitor's computer. AhnLab names neither the infected organization nor the software. The state-sponsored group had used the same website in January 2026. The report also mentions Gunra attacks on a pharmaceutical company and an education company.

### Scale and reach

Published counts come from different trackers and dates, and mostly rest on the leak site.

| Source | Count | As of |
|---|---|---|
| Trend Micro | 14 victims | 2025-07-29 |
| The Record, citing the group's own claims | At least 32 victims | March 2026 |
| Brandefense | 60 listings, the first dated 2025-04-23 | 2026-11-10 |

In Brandefense's data, consulting and manufacturing each account for 10 listings and healthcare for six. Brazil has seven, with South Korea and Thailand at five each. The latest listing was dated 2026-09-04. The absence of later ones does not show that the group has stopped.

## Technical Capabilities

**Initial access.** The joint advisory says Gunra mainly exploits known flaws in internet-facing firewalls and VPN appliances. It names two authentication bypasses in Fortinet's FortiOS and FortiProxy, CVE-2024-55591 and CVE-2025-24472, both disclosed in early 2025. In these cases the attackers created an account called `forticloud-sync` with full administrative rights. South Korean police also saw exposed credentials, default passwords, and weak SSH access controls on VPN gateways being abused.

**Getting around multifactor authentication.** In one case described in the advisory, the attackers controlled an SSL-VPN appliance and used it to collect employee logins and session cookies for a virtual desktop portal. They then edited authentication files on the portal server so that a one-time password they had chosen always worked. Resetting user passwords alone would not remove that kind of change.

**Movement and theft.** The advisory lists mostly public tools: Impacket, Mimikatz, Sliver, Rclone, FileZilla, 7-Zip, AnyDesk, and OpenSSH for tunnels. A custom program, `main.exe`, copied data from OneDrive and SharePoint. Stolen files went to Mega or out over FTP, and at least one theft reached tens of terabytes. Much of the hands-on work took place between 10 p.m. and 6 a.m.

**Encryption.** The joint advisory says the malware appears to derive from, or borrow heavily from, Conti code leaked in 2022; S2W specifies Conti version 2. S2W and AhnLab found that the early Windows version encrypts files with ChaCha8, while the Linux version uses ChaCha20. CloudSEK, which obtained the affiliate program's operator guide and panel access in January 2026, describes ChaCha20 with RSA-4096, as the joint advisory does, and advertised builds for Windows, Linux, ESXi, and network storage devices.

Encrypted files usually end in `.ENCRT`. The advisory also records `.CRYPT` in one sample from July 2025 and `.GNRA` for a Linux version. Trend Micro found that the Linux build could run up to 100 encryption threads, encrypt only part of each file, and store the keys in a separate file. The sample it examined left no ransom note.

**A flaw that may help some victims.** AhnLab showed in October 2025 that the Linux version generated its keys from the current time in seconds, which makes them guessable and recovery by brute force likely. The joint advisory also notes weak random number generation in the Linux version. AhnLab says the Windows version does not have the weakness. Whether newer Linux builds do has not been stated, so victims should keep encrypted files and ask a specialist or law enforcement before deciding anything.

**Extortion.** The note, `R3ADM3.txt`, points victims to a negotiation site and gives them five to seven days to make contact. The advisory says opening demands were often in the tens of millions of dollars. In one case the attackers also deleted backups at both the main data center and the recovery site.

### Defensive priorities

- Patch Fortinet and other VPN or firewall appliances, and look for unknown administrator accounts, `forticloud-sync` in particular. Patching does not remove accounts already added.
- Set lockout limits and change default credentials on VPN gateways, including their SSH service.
- Compare authentication files on VPN and virtual desktop servers with known-good copies, and end active sessions after an incident.
- Watch for Impacket activity, unexpected SSH tunnels, and large transfers to Mega or over FTP, especially at night.
- Review OneDrive and SharePoint logs for bulk downloads.
- Keep backups offline or immutable, with separate credentials for the recovery site.

The joint advisory publishes IP addresses, file hashes, and e-mail addresses. It warns that some are old and should be checked before they are blocked.

## Attribution

No agency or vendor cited here has named the people behind Gunra or established where they are. The joint advisory of 2026-08-10 says nothing about nationality or state backing. The Record notes that researchers had earlier made a tentative link to Eastern European operators because of the Conti code, but that code leaked publicly in 2022, so other groups could reuse it. No arrest, charge, or sanction connected to the group was found as of 2026-12-25.

### The North Korea question

AhnLab compared Gunra intrusions in South Korea with a parallel series of attacks by what it calls a state-sponsored threat group. Its report names neither the group nor a country; The Record identifies the group as North Korea's [Lazarus](/threat-actors/lazarus-group/). Both sets of attacks used:

- the same vulnerability in the same Korean financial security software;
- identical malware file names, service names, and launch arguments;
- the same SSH key fingerprint;
- overlapping download and control servers.

The end goals differed. One side planted backdoors, and the other encrypted files for money. AhnLab sees a high likelihood of a technical link but says the evidence is not enough to conclude that one actor was behind both. It considers them apparently separate actors that may have shared tools, worked together to a limited extent, or dealt through an access broker.

Calling Gunra a North Korean group therefore goes further than the published evidence.

### Naming

S2W says researchers coined "Gunra" from the start of the leak site's address, and that the group is also called "Data Publish" after the site's title. The joint advisory records Golden Community as a name the operation used while expanding its affiliate program in early 2026. South Korean police say they are investigating attacks by the group.

## MITRE ATT&CK Profile

### Initial Access

T1190 - Exploit Public-Facing Application: Known flaws in Fortinet and other edge devices are the main route.

T1189 - Drive-by Compromise: In South Korea, a compromised website was used to exploit local financial security software.

T1078.001 - Valid Accounts: Default Accounts: Default credentials gave access to an SSL-VPN appliance.

### Execution

T1047 - Windows Management Instrumentation: WMI commands delete shadow copies before encryption.

### Credential Access

T1003 - OS Credential Dumping: Credentials are taken from domain controllers with Impacket.

T1539 - Steal Web Session Cookie: Stolen cookies let the attackers take over portal sessions.

T1556.006 - Modify Authentication Process: Multi-Factor Authentication: Altered server files accept a fixed one-time password.

### Stealth

T1070.003 - Indicator Removal: Clear Command History: Command history is erased on victim systems.

### Lateral Movement

T1021.001 - Remote Services: Remote Desktop Protocol: RDP is used to reach critical systems.

T1021.002 - Remote Services: SMB/Windows Admin Shares: Impacket scripts run commands and move files between hosts.

### Collection

T1530 - Data from Cloud Storage: A custom program copies files from OneDrive and SharePoint.

### Command and Control

T1572 - Protocol Tunneling: SSH tunnels keep access open.

### Exfiltration

T1567 - Exfiltration Over Web Service: Archives have been uploaded to Mega.

### Impact

T1486 - Data Encrypted for Impact: Windows and Linux systems are encrypted.

T1490 - Inhibit System Recovery: Shadow copies and backups are deleted.

T1657 - Financial Theft: Victims are pressed to pay under threat of publication.

## Sources & References

- [FBI: #StopRansomware: Gunra Ransomware](https://www.ic3.gov/CSA/2026/260810.pdf) — FBI, 2026-08-10
- [AhnLab: [Joint Cybersecurity Advisory] Operation Double Barrel (The Relationship Between a State-Sponsored Threat Actor and the Gunra Ransomware Group)](https://asec.ahnlab.com/en/94696/) — AhnLab, 2026-07-30
- [AhnLab: Operation Double Barrel: APT Group Tracking Report](https://image.ahnlab.com/atip/content/file/20260730/%5BAhnLab%5DOperation%20Double%20Barrel%28ENG%29%282026.07.30%29.pdf) — AhnLab, 2026-07-30
- [AhnLab: Analysis of Gunra Ransomware Using Vulnerable Random Number Generation Function (Distributed for Linux Environments in ELF Format)](https://asec.ahnlab.com/en/90791/) — AhnLab, 2025-10-22
- [Trend Micro: Gunra Ransomware Group Unveils Efficient Linux Variant](https://www.trendmicro.com/en/research/25/g/gunra-ransomware-linux-variant.html) — Trend Micro, 2025-07-29
- [S2W: Gunra Ransomware Report](https://s2w.inc/en/resources/890) — S2W, 2025-07-29
- [CloudSEK: Inside Gunra RaaS: From Affiliate Recruitment on the Dark Web to Full Technical Dissection of their Locker](https://www.cloudsek.com/blog/inside-gunra-raas-from-affiliate-recruitment-on-the-dark-web-to-full-technical-dissection-of-their-locker) — CloudSEK, 2026-02-11
- [Brandefense: Gunra Ransomware: Advisory AA26-222A Profile](https://brandefense.io/knowledge-hub/ransomware-groups/gunra/) — Brandefense, 2026-11-11
- [The Record: North Korea's Lazarus Group sharing tools with ransomware hackers, South Korean agencies warn](https://therecord.media/north-korea-hackers-ransomware) — The Record, 2026-07-30
- [Dark Reading: Gunra Ransomware Gang Exploits Fortinet Flaws, Bypasses MFA](https://www.darkreading.com/cyberattacks-data-breaches/gunra-ransomware-gang-fortinet-flaws-bypasses-mfa) — Dark Reading, 2026-08-11
- [Korea JoongAng Daily: Korea, U.S. issue joint advisory on 'Gunra' ransomware attacks](https://www.koreajoongangdaily.com/korea/korea-us-issue-joint-advisory-on-gunra-ransomware-attacks/12818265) — Korea JoongAng Daily, 2026-08-11
- [The Korea Times: SGI ransomware attack puts lax financial cybersecurity rules under scrutiny](https://www.koreatimes.co.kr/business/banking-finance/20250717/sgi-ransomware-attack-puts-lax-financial-cybersecurity-rules-under-scrutiny) — The Korea Times, 2025-07-17
- [Boan News: SGI Seoul Guarantee ransomware unlocked by the Financial Security Institute, service resumed without a ransom (in Korean)](http://www.boannews.com/news/articleView.html?idxno=138237) — Boan News, 2025-07-18
- [Boan News: 13.2 TB of SGI data offered for sale after ransomware attack (in Korean)](http://www.boannews.com/news/articleView.html?idxno=138537) — Boan News, 2025-08-05
- [DataBreaches.net: Ransomware group Gunra claims to have exfiltrated 450 million patient records from American Hospital Dubai](https://databreaches.net/2025/06/04/ransomware-group-gunra-claims-to-have-exfiltrated-450-million-patient-records-from-american-hospital-dubai) — DataBreaches.net, 2025-06-04
- [Semafor: Millions of patient records hacked in Dubai](https://www.semafor.com/article/06/11/2025/millions-of-dubai-patient-records-hacked) — Semafor, 2025-06-11
