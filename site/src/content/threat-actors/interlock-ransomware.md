---
name: "Interlock"
aliases:
  - "Interlock ransomware"
  - "Hive0163"
  - "GOLD EMBRACE"
affiliation: "Cybercriminal (ransomware group)"
motivation: "Financial / Extortion"
status: active
country: "Unknown"
firstSeen: "2024"
lastSeen: "2026"
targetSectors:
  - "Education"
  - "Healthcare"
  - "Government"
  - "Manufacturing"
  - "Construction"
targetGeographies:
  - "United States"
  - "United Kingdom"
  - "Canada"
  - "Europe"
  - "Australia"
tools:
  - "Interlock encryptors for Windows, Linux, and FreeBSD"
  - "Interlock RAT"
  - "NodeSnake"
  - "Slopoly"
  - "JunkFiction"
  - "MintLoader"
  - "Hotta Killer"
  - "Cobalt Strike"
  - "SystemBC"
  - "Lumma Stealer"
  - "Berserk Stealer"
  - "ScreenConnect"
  - "AnyDesk"
  - "PuTTY"
  - "AzCopy"
  - "Azure Storage Explorer"
  - "WinSCP"
  - "Volatility"
  - "Certify"
mitreMappings:
  - techniqueId: "T1189"
    techniqueName: "Drive-by Compromise"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "FBI, CISA, and partner agencies report initial access through drive-by downloads from compromised legitimate websites."
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Amazon observed Interlock exploiting CVE-2026-20131 in Cisco Secure Firewall Management Center from 2026-01-26."
  - techniqueId: "T1204.004"
    techniqueName: "Malicious Copy and Paste"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "FBI, CISA, and partner agencies describe ClickFix lures that have users paste and run a command; IBM and Sophos saw the same method in 2026 cases."
  - techniqueId: "T1059.001"
    techniqueName: "PowerShell"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory reports PowerShell used to run the first payload and to survey the system."
  - techniqueId: "T1547.001"
    techniqueName: "Registry Run Keys / Startup Folder"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory reports a file placed in the Windows Startup folder and a Run key named Chrome Updater."
  - techniqueId: "T1036.005"
    techniqueName: "Match Legitimate Resource Name or Location"
    tactic: "Stealth"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory reports an encryptor named conhost.exe and payloads named after browser and VPN software."
  - techniqueId: "T1685"
    techniqueName: "Disable or Modify Tools"
    tactic: "Defense Impairment"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Fortinet reports a tool called Hotta Killer that loads a vulnerable signed driver to stop security software. It did not succeed in the case described."
  - techniqueId: "T1056.001"
    techniqueName: "Keylogging"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory reports a keylogger file named klg.dll."
  - techniqueId: "T1555.003"
    techniqueName: "Credentials from Web Browsers"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory reports a credential stealer that collects logins and related URLs."
  - techniqueId: "T1558.003"
    techniqueName: "Kerberoasting"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: probable
    evidence: "The joint advisory says domain administrator accounts were compromised, possibly through Kerberoasting. Cisco Talos assessed its use with moderate confidence in a 2024 case."
  - techniqueId: "T1021.001"
    techniqueName: "Remote Desktop Protocol"
    tactic: "Lateral Movement"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory, Cisco Talos, and Fortinet report movement between hosts over RDP."
  - techniqueId: "T1219"
    techniqueName: "Remote Access Tools"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory reports AnyDesk, and Amazon and Fortinet report ScreenConnect."
  - techniqueId: "T1567.002"
    techniqueName: "Exfiltration to Cloud Storage"
    tactic: "Exfiltration"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory and Fortinet report AzCopy used to send data to Azure storage."
  - techniqueId: "T1486"
    techniqueName: "Data Encrypted for Impact"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory reports encryption with AES and RSA on Windows and Linux systems."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory reports demands for payment in Bitcoin under threat of publishing stolen data."
attributionConfidence: A6
attributionRationale: "Government agencies and vendors treat Interlock as a distinct ransomware operation, but no source reviewed identifies its operators. Amazon infers a likely UTC+3 time zone from activity times, and IBM sees a relationship with Rhysida actors whose nature it cannot establish. No arrest or indictment was found as of 2026-12-25."
reviewStatus: "draft_ai"
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
tags:
  - "interlock"
  - "ransomware"
  - "double-extortion"
  - "clickfix"
  - "nodesnake"
  - "healthcare"
  - "education"
  - "cve-2026-20131"
sources:
  - url: "https://www.ic3.gov/CSA/2025/250722.pdf"
    publisher: "FBI and CISA"
    publisherType: government
    reliability: R1
    publicationDate: "2025-07-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.stpaul.gov/departments/emergency-management/cyber-incident-info-hub"
    publisher: "City of Saint Paul"
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-02"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://aws.amazon.com/blogs/security/amazon-threat-intelligence-teams-identify-interlock-ransomware-campaign-targeting-enterprise-firewalls/"
    publisher: "Amazon Web Services Security Blog"
    publisherType: research
    reliability: R1
    publicationDate: "2026-03-18"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.ibm.com/think/x-force/interlock-and-rhysida-within-the-ransonware-ecosystem"
    publisher: "IBM X-Force"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-06-12"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.ibm.com/think/x-force/slopoly-start-ai-enhanced-ransomware-attacks"
    publisher: "IBM X-Force"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-03-12"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.fortinet.com/blog/threat-research/interlock-ransomware-new-techniques-same-old-tricks"
    publisher: "Fortinet"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-01-29"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.sophos.com/en-us/blog/2608-volatility-interlock"
    publisher: "Sophos"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-25"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://blog.talosintelligence.com/emerging-interlock-ransomware/"
    publisher: "Cisco Talos"
    publisherType: vendor
    reliability: R1
    publicationDate: "2024-11-07"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.aha.org/system/files/media/file/2026/08/h-isac-tlp-white-threat-actor-profile-interlock-ransomware-8-10-2026.pdf"
    publisher: "Health-ISAC"
    publisherType: community
    reliability: R1
    publicationDate: "2026-08-10"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://ransomware.socradar.io/groups/interlock"
    publisher: "SOCRadar"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-12-24"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.securityweek.com/ransomware-gang-leaks-alleged-kettering-health-data/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2025-06-05"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/davita-ransomware-attack-exposed-data-of-nearly-27-million-people/?web_view=true"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2025-08-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.infosecurity-magazine.com/news/st-paul-mayor-interlock-data-leak/"
    publisher: "Infosecurity Magazine"
    publisherType: media
    reliability: R2
    publicationDate: "2025-08-12"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.comparitech.com/news/ransomware-roundup-november-2026/"
    publisher: "Comparitech"
    publisherType: research
    reliability: R2
    publicationDate: "2026-12-02"
    accessDate: "2026-12-25"
    archived: false
---

## Executive Summary

Interlock is a ransomware group that has been active since September 2024. It steals data, encrypts systems, and threatens to publish what it took on a leak site called the Worldwide Secrets Blog. On July 22, 2025 the FBI, CISA, the U.S. Department of Health and Human Services, and MS-ISAC issued a joint advisory. It describes the group as financially motivated and opportunistic, with targets in North America and Europe.

The group stands out for how it gets in. It tricks people into running malware from hacked websites, through fake updates and fake CAPTCHA checks. In early 2026 it also used a Cisco firewall management flaw as a zero-day, according to Amazon.

Schools and healthcare providers feature heavily among its victims. Kettering Health said it had reason to believe Interlock attacked it. DaVita, whose breach affected about 2.7 million people, had not confirmed the group's claim as of August 2025. SOCRadar was still listing new victims claimed by the group in December 2026. No source reviewed identifies its members or reports an arrest.

IBM tracks the operators as Hive0163, and Sophos as GOLD EMBRACE.

## Notable Campaigns

### 2025: DaVita

Attackers were in the network of the dialysis provider DaVita from March 24 to April 12, 2025. The breach list kept by the U.S. Department of Health and Human Services shows 2,689,826 people affected, BleepingComputer reported in August 2025. Interlock claimed the attack in late April and began publishing data. It said it had taken about 1.5 terabytes. DaVita confirmed in June that leaked files were genuine, but BleepingComputer noted that it had not confirmed the group's role.

### 2025: Kettering Health

Kettering Health, an Ohio hospital network, was hit on May 20, 2025. It told SecurityWeek that it had reason to believe Interlock launched the attack. In June the group posted 941 gigabytes of data that it said came from the network.

### 2025: Saint Paul, Minnesota

The city of Saint Paul detected an intrusion on July 25, 2025 and shut down its broader network three days later. The city says it refused to pay, and that about 43 gigabytes from a Parks and Recreation drive were published on August 11. It says personal information of 12,484 people was involved. The city's own account does not name the attacker, but Infosecurity Magazine reported that the city had negotiated with Interlock and that the mayor said the group appeared to have published the data.

### 2026: Cisco Firewall Zero-Day

Amazon found that Interlock had exploited [CVE-2026-20131](/zero-days/cisco-fmc-cve-2026-20131/), a flaw in Cisco Secure Firewall Management Center, from January 26, 2026. Cisco disclosed and patched it on March 4. Amazon counts 36 days of exploitation before disclosure. It named no victims and did not say that ransomware was deployed in an intrusion that began with this flaw. The linked page has the affected versions and network indicators.

### 2026: Local Government and Schools

Interlock claimed the April 2026 attack on [Winona County, Minnesota](/incidents/winona-county-ransomware-2026/), but the county has not named its attackers. Comparitech reported that New Plymouth School District canceled classes on November 11 and 12, 2026 after an attack that Interlock claimed.

### Volume

These counts were made in different ways and should not be added together:

- **Health-ISAC:** 51 attacks in all sectors, in an advisory of July 2025. Seven targeted the health sector.
- **IBM:** around 80 victims claimed by the group in 2025.
- **SOCRadar:** 83 victims in the 12 months to December 24, 2026, with a monthly peak of 16 in October.

IBM's figure rests on the group's own claims, and trackers such as SOCRadar generally count leak site posts. Such a listing does not prove an attack, and victims who pay early may never appear.

## Technical Capabilities

**Getting in.** The joint advisory calls Interlock's use of drive-by downloads from compromised legitimate websites unusual for a ransomware group. The downloads posed as Chrome or Edge updates, and later as VPN and security software. A second method, ClickFix, shows a fake CAPTCHA that persuades the user to paste a command into the Windows Run window. IBM and Sophos each described a 2026 intrusion that began this way. IBM also reports the use of malicious advertising and initial access brokers.

**Custom malware.** The group's main backdoors are NodeSnake and Interlock RAT. Amazon found versions in JavaScript and Java, and a web shell that stays in memory. In a case from early 2026, IBM found a script it named Slopoly, which kept the attackers connected to one server for more than a week. IBM assesses that a language model probably wrote it.

**Stealing credentials.** The joint advisory lists a browser credential stealer, a keylogger, and the commercial stealers Lumma and Berserk. In a March 2026 case, Sophos saw the group use Volatility3, a legitimate memory forensics tool, to extract password hashes. Amazon had found Volatility on an exposed Interlock server, along with Certify, which finds weaknesses in Active Directory certificate services.

**Disabling defenses.** Fortinet described a tool called Hotta Killer. It loads a signed anti-cheat driver with a known flaw, CVE-2025-61155, in order to stop security software. Fortinet, whose products were the target, says the attempt failed.

**Moving data out.** AzCopy and Azure Storage Explorer send stolen files to Azure storage, and WinSCP is also used. In the Fortinet case more than 250 gigabytes left the network.

**Encryption.** The advisory describes AES combined with RSA, and encryptors for Windows, Linux, and FreeBSD. As of July 2025 the FBI had seen only virtual machines encrypted, not physical hosts or workstations. Fortinet's case from October 2025 shows a wider reach: a Linux version encrypted disks on a Nutanix hypervisor, and a separate program encrypted Windows endpoints.

**Pressure.** The ransom note contains a code and a Tor address, with no opening demand. Payment is requested in Bitcoin. Amazon says the notes also threaten victims with fines under data protection laws.

**Speed.** Time in the network varies widely. Cisco Talos estimated about 17 days in a 2024 case. Sophos saw the attackers reach a domain controller in slightly more than 26 hours. In Fortinet's case, about six months passed between the first infection and encryption, most of it inactive.

### Defensive priorities

- Teach staff that no genuine update or CAPTCHA asks them to paste a command, and restrict the Run window and PowerShell for ordinary users where practical.
- Use DNS and web filtering to block fake update sites.
- Patch Cisco Secure Firewall Management Center and keep its web interface off the internet.
- Put endpoint detection on servers, virtual machines, and hypervisor management systems, not only on laptops. The infected laptop in Fortinet's case had none.
- Turn on driver blocklists, and alert on Volatility, WinPmem, Certify, AzCopy, or ScreenConnect where they are not normally used.
- Keep offline or immutable backups of virtual machines, and test recovery.

## Attribution

### Who runs it

No operator has been named. From activity times, Amazon assesses with 75 to 80 percent confidence that the operators work in the UTC+3 time zone. Several countries share that zone, so this does not establish a location. SOCRadar lists Russia as the source country without giving evidence on the page reviewed. The country field therefore stays at Unknown.

### Closed group or service

Health-ISAC calls Interlock a closed group, and IBM says it does not appear to sell ransomware as a service. IBM adds that identifiers inside NodeSnake may point to several affiliates.

### Relationship to Rhysida

Cisco Talos assessed with low confidence in November 2024 that Interlock may have emerged from [Rhysida](/threat-actors/rhysida/) operators or developers. The joint advisory notes that outside reports describe similarities. In June 2026 IBM went further and described a relationship or lineage between the two sets of actors, based on shared malware and signs of a common codebase or common developers. It said the exact nature of the link remains unknown. The two are treated here as separate groups.

## MITRE ATT&CK Profile

### Initial Access and Execution

T1189 (Drive-by Compromise), T1204.004 (Malicious Copy and Paste), and T1059.001 (PowerShell) cover the fake update and ClickFix routes. T1190 (Exploit Public-Facing Application) covers the Cisco flaw.

### Persistence, Stealth, and Defense Impairment

T1547.001 (Registry Run Keys / Startup Folder), T1036.005 (Match Legitimate Resource Name or Location), and T1685 (Disable or Modify Tools): the malware restarts at login, takes the names of ordinary programs, and in one case tried to stop security software.

### Credential Access and Lateral Movement

T1056.001 (Keylogging) and T1555.003 (Credentials from Web Browsers) are confirmed. T1558.003 (Kerberoasting) is marked as probable: the joint advisory calls it possible, and Cisco Talos assessed it with moderate confidence. T1021.001 (Remote Desktop Protocol) carries the attackers between hosts.

### Command and Control, and Exfiltration

T1219 (Remote Access Tools) and T1567.002 (Exfiltration to Cloud Storage): legitimate remote support and Azure tools blend in with normal traffic.

### Impact

T1486 (Data Encrypted for Impact) and T1657 (Financial Theft): files are encrypted, and payment is demanded under threat of publication.

## Sources & References

- [FBI and CISA: #StopRansomware: Interlock (AA25-203A)](https://www.ic3.gov/CSA/2025/250722.pdf) — FBI and CISA, 2025-07-22
- [City of Saint Paul: Cyber Incident Info Hub](https://www.stpaul.gov/departments/emergency-management/cyber-incident-info-hub) — City of Saint Paul, 2026-07-02
- [Amazon Web Services Security Blog: Amazon threat intelligence teams identify Interlock ransomware campaign targeting enterprise firewalls](https://aws.amazon.com/blogs/security/amazon-threat-intelligence-teams-identify-interlock-ransomware-campaign-targeting-enterprise-firewalls/) — Amazon Web Services Security Blog, 2026-03-18
- [IBM X-Force: Interlock and Rhysida within the ransomware ecosystem](https://www.ibm.com/think/x-force/interlock-and-rhysida-within-the-ransonware-ecosystem) — IBM X-Force, 2026-06-12
- [IBM X-Force: A Slopoly start to AI-enhanced ransomware attacks](https://www.ibm.com/think/x-force/slopoly-start-ai-enhanced-ransomware-attacks) — IBM X-Force, 2026-03-12
- [Fortinet: Interlock Ransomware: New Techniques, Same Old Tricks](https://www.fortinet.com/blog/threat-research/interlock-ransomware-new-techniques-same-old-tricks) — Fortinet, 2026-01-29
- [Sophos: Interlock ransomware gang creates volatile situation](https://www.sophos.com/en-us/blog/2608-volatility-interlock) — Sophos, 2026-12-25
- [Cisco Talos: Unwrapping the emerging Interlock ransomware attack](https://blog.talosintelligence.com/emerging-interlock-ransomware/) — Cisco Talos, 2024-11-07
- [Health-ISAC: Threat Actor Profile: Interlock Ransomware](https://www.aha.org/system/files/media/file/2026/08/h-isac-tlp-white-threat-actor-profile-interlock-ransomware-8-10-2026.pdf) — Health-ISAC, 2026-08-10
- [SOCRadar: Interlock Ransomware Group: Victims, Leak Site, TTPs & IOCs](https://ransomware.socradar.io/groups/interlock) — SOCRadar, 2026-12-24
- [SecurityWeek: Ransomware Gang Leaks Alleged Kettering Health Data](https://www.securityweek.com/ransomware-gang-leaks-alleged-kettering-health-data/) — SecurityWeek, 2025-06-05
- [BleepingComputer: DaVita says ransomware gang stole data of nearly 2.7 million people](https://www.bleepingcomputer.com/news/security/davita-ransomware-attack-exposed-data-of-nearly-27-million-people/?web_view=true) — BleepingComputer, 2025-08-22
- [Infosecurity Magazine: St. Paul’s Mayor Confirms Interlock Data Leak](https://www.infosecurity-magazine.com/news/st-paul-mayor-interlock-data-leak/) — Infosecurity Magazine, 2025-08-12
- [Comparitech: Ransomware roundup: November 2026](https://www.comparitech.com/news/ransomware-roundup-november-2026/) — Comparitech, 2026-12-02
