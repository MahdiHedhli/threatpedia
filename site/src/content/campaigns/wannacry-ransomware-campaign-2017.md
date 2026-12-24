---
campaignId: "TP-CAMP-2017-0001"
title: "WannaCry Ransomware Campaign: Global Lazarus Group Worm Operation (2017)"
startDate: 2017-05-12
endDate: 2017-05-15
ongoing: false
attackType: "Ransomware / Self-Propagating Worm via SMB Exploitation"
severity: critical
sector: "Multi-sector — Healthcare, Telecommunications, Transportation, Finance, Education, Government"
geography: "Global"
threatActor: "Lazarus Group"
attributionConfidence: A1
reviewStatus: "draft_ai"
confidenceGrade: B
generatedBy: "new-threat-intel-automation"
generatedDate: 2026-05-06
cves:
  - "CVE-2017-0144"
  - "CVE-2017-0145"
relatedIncidents:
  - "wannacry-ransomware-2017"
tags:
  - "wannacry"
  - "wannacrypt"
  - "ransomware"
  - "lazarus-group"
  - "north-korea"
  - "eternalblue"
  - "ms17-010"
  - "smb"
  - "nhs"
  - "worm"
sources:
  - url: "https://www.justice.gov/opa/pr/north-korean-regime-backed-programmer-charged-conspiracy-conduct-multiple-cyber-attacks-and"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2018-09-06"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/archives/opa/pr/three-north-korean-military-hackers-indicted-wide-ranging-scheme-commit-cyberattacks-and"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2021-02-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://trumpwhitehouse.archives.gov/briefings-statements/press-briefing-on-the-attribution-of-the-wannacry-malware-attack-to-north-korea-121917"
    publisher: "The White House"
    publisherType: government
    reliability: R1
    publicationDate: "2017-12-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.gov.uk/government/news/foreign-office-minister-condemns-north-korean-actor-for-wannacry-attacks"
    publisher: "UK Foreign and Commonwealth Office"
    publisherType: government
    reliability: R1
    publicationDate: "2017-12-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.microsoft.com/en-us/security/blog/2017/05/12/wannacrypt-ransomware-worm-targets-out-of-date-systems/"
    publisher: "Microsoft Security Blog"
    publisherType: vendor
    reliability: R1
    publicationDate: "2017-05-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.microsoft.com/en-us/msrc/blog/2017/05/customer-guidance-for-wannacrypt-attacks"
    publisher: "Microsoft Security Response Center"
    publisherType: vendor
    reliability: R1
    publicationDate: "2017-05-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.sophos.com/en-us/research/wcry-ransomware-analysis"
    publisher: "Secureworks Counter Threat Unit"
    publisherType: vendor
    reliability: R1
    publicationDate: "2017-05-22"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://malwaretech.com/2017/05/how-to-accidentally-stop-a-global-cyber-attacks.html"
    publisher: "MalwareTech"
    publisherType: research
    reliability: R2
    publicationDate: "2017-05-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://attack.mitre.org/software/S0366/"
    publisher: "MITRE ATT&CK"
    publisherType: research
    reliability: R1
    publicationDate: "2026-10-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/wannacry-highly-likely-work-north-korean-linked-hackers-symantec-says/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2017-05-23"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.rferl.org/a/wannacry-ransomware-cyberattacks-slow-putin-warning/28489285.html"
    publisher: "Radio Free Europe/Radio Liberty"
    publisherType: media
    reliability: R2
    publicationDate: "2017-05-15"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.koreaherald.com/article/10930841"
    publisher: "The Korea Herald"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-09"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1210"
    techniqueName: "Exploitation of Remote Services"
    tactic: "Lateral Movement"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Secureworks and MITRE describe the May 2017 worm exploiting SMBv1 with EternalBlue to reach other systems."
  - techniqueId: "T1570"
    techniqueName: "Lateral Tool Transfer"
    tactic: "Lateral Movement"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE says WannaCry tries to copy itself to remote computers after gaining access through an SMB exploit."
  - techniqueId: "T1003"
    techniqueName: "OS Credential Dumping"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "SecurityWeek, citing Symantec, reports that a variant of Mimikatz was used in the February 2017 attack that preceded the global outbreak."
  - techniqueId: "T1543.003"
    techniqueName: "Windows Service"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft and MITRE report that the worm creates a service named mssecsvc2.0."
  - techniqueId: "T1486"
    techniqueName: "Data Encrypted for Impact"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Secureworks and MITRE report that WannaCry encrypts files and demands payment in Bitcoin."
  - techniqueId: "T1490"
    techniqueName: "Inhibit System Recovery"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft reports that WannaCry deletes shadow copies and backup catalogs and disables Windows recovery."
---

## Executive Summary

WannaCry is best known for the worldwide ransomware outbreak that began on May 12, 2017. It was not the first use of the malware. Symantec found earlier versions in small, targeted attacks from February to April 2017, and U.S. prosecutors also describe two versions that came before the one in the outbreak.

What changed in May was how it spread. The earlier versions relied on stolen passwords. The May version used EternalBlue, a leaked exploit for a Windows file-sharing flaw, and moved between computers by itself. The White House said it hit hundreds of thousands of computers in more than 150 countries.

The United States and the United Kingdom blamed North Korea in December 2017. U.S. prosecutors have since charged three North Koreans. One of them, Park Jin Hyok, was still wanted as of November 2026.

This page covers the wider operation and who was behind it. The [WannaCry outbreak page](/incidents/wannacry-ransomware-2017/) has the effects on victims, including the UK's National Health Service, and published indicators.

## Technical Analysis

**Earlier versions.** SecurityWeek summarized Symantec's findings in May 2017. The February attack hit one organization and infected more than 100 computers within two minutes. The attackers used a variant of the Mimikatz password tool, and a second tool that used stolen passwords to copy WannaCry to other computers. From late March, new attacks delivered the ransomware through two backdoors, Alphanc and Bravonc.

**The May version.** Symantec considered it almost identical to the earlier ones apart from the way it spread. It attacked SMBv1, the old version of Windows file sharing, with [EternalBlue](/zero-days/eternalblue-ms17-010-cve-2017-0144/). That flaw is generally tracked as CVE-2017-0144. Microsoft's analysis of WannaCry names CVE-2017-0145, which the same bulletin fixed. Microsoft said the exploit worked only on unpatched Windows 7, Windows Server 2008, and older systems.

**Links to the Lazarus Group.** Symantec listed these connections:

- After the February attack, it found Volgmer and two variants of Destover on the victim's network. Destover is the wiping tool used against Sony Pictures.
- Alphanc is a development of Duuzer, a backdoor already tied to the group.
- Bravonc used the same control server address as samples of Duuzer and Destover.
- WannaCry shares code with Contopee, another backdoor linked to the group.

Symantec also said the attacks looked more like cybercrime than a nation-state campaign. The U.S. government later concluded that North Korea's government directed the May attack.

## Attack Chain

These stages describe the May 2017 version.

### Stage 1: Find Targets

The worm scanned the local network and random internet addresses for reachable computers. Secureworks could not determine how the first computers were infected.

### Stage 2: Break In

It looked for DoublePulsar, a backdoor from the same leak as EternalBlue. Where the backdoor was missing, it attacked with EternalBlue.

### Stage 3: Check a Web Address

Before going further, the malware tried to reach a fixed web address and stopped if it got an answer. This became known as the kill switch.

### Stage 4: Install and Spread

If there was no answer, it installed the ransomware and created a service that attacked other computers.

### Stage 5: Encrypt and Demand Payment

It encrypted files, removed backups kept by Windows, and demanded $300 or $600 in Bitcoin, depending on the variant. The price rose after a few days, and a timer said files would be unrecoverable after seven.

## MITRE ATT&CK Mapping

T1210 - Exploitation of Remote Services: The May version used EternalBlue against SMBv1.

T1570 - Lateral Tool Transfer: The worm copied itself to the computers it reached.

T1003 - OS Credential Dumping: The February attack used a variant of Mimikatz.

T1543.003 - Windows Service: The worm created a service named `mssecsvc2.0`.

T1486 - Data Encrypted for Impact: Files were encrypted for ransom.

T1490 - Inhibit System Recovery: Shadow copies and backup catalogs were deleted, and Windows recovery was disabled.

## Timeline

The start and end dates on this page cover the global outbreak only, from its first day to the day infections were reported to have slowed.

### 2017-02 — First Known Attack

An early version infects one organization, according to Symantec.

### 2017-03 — Fix Released

Microsoft releases MS17-010, which fixes the SMBv1 flaws.

### 2017-03 — Second Wave

Late in the month, a new sample infects five organizations. Attacks continue into April.

### 2017-04 — Exploits Leaked

The Shadow Brokers group publishes the tools that include EternalBlue.

### 2017-05-12 — Global Outbreak

The worm spreads worldwide. A researcher known as MalwareTech registers the address it checks, which stops that version from encrypting more computers.

### 2017-05-15 — Spread Slows

Europol says the situation in Europe seems stable, Radio Free Europe/Radio Liberty reports.

### 2017-12-19 — Governments Blame North Korea

The White House attributes the attack to North Korea and says that the UK, Australia, Canada, New Zealand, and Japan have seen its analysis. The UK says its National Cyber Security Centre considers it highly likely that the [Lazarus Group](/threat-actors/lazarus-group/) was responsible.

### 2018-06-08 — Complaint Filed

U.S. prosecutors file a criminal complaint against Park in Los Angeles. It is unsealed on September 6, 2018, with one count of conspiracy to commit computer fraud and abuse and one of conspiracy to commit wire fraud.

### 2021-02-17 — Three Charged

An indictment of Park, Jon Chang Hyok, and Kim Il is announced. It says they belonged to units of the Reconnaissance General Bureau, a North Korean military intelligence agency. The defendants are presumed innocent unless proven guilty.

### 2026-11-09 — Park Still Wanted

The Korea Herald reports that the charges against Park remain unresolved.

## Remediation & Mitigation

- **Install MS17-010** or a later update on every Windows system. In May 2017 Microsoft also released updates for Windows XP, Windows 8, and Windows Server 2003.
- **Turn off SMBv1** and block incoming traffic on TCP port 445 at the network edge.
- **Do not block the kill switch addresses.** The worm continues when it cannot reach them. It does not use proxy settings, so a network that relies on a proxy may need a local DNS record.
- **Do not rely on the kill switch.** It stopped only the version that checked that address.
- **Protect passwords too.** The earlier attacks spread with stolen credentials, so the update alone would not have stopped them.

As general practice, keep offline backups and test that they can be restored.

Correction, 2026-12-24: until this date the page said that the DoublePulsar backdoor ran the ransomware through the Windows command shell and mapped that to T1059.003. It also listed T1190. Both mappings were removed because no source reviewed supports them. The page also gave September 6, 2018 as the day the complaint was filed, but that is the day it was unsealed.

## Sources & References

- [U.S. Department of Justice: North Korean Regime-Backed Programmer Charged With Conspiracy to Conduct Multiple Cyber Attacks and Intrusions](https://www.justice.gov/opa/pr/north-korean-regime-backed-programmer-charged-conspiracy-conduct-multiple-cyber-attacks-and) — U.S. Department of Justice, 2018-09-06
- [U.S. Department of Justice: Three North Korean Military Hackers Indicted in Wide-Ranging Scheme to Commit Cyberattacks and Financial Crimes Across the Globe](https://www.justice.gov/archives/opa/pr/three-north-korean-military-hackers-indicted-wide-ranging-scheme-commit-cyberattacks-and) — U.S. Department of Justice, 2021-02-17
- [The White House: Press Briefing on the Attribution of the WannaCry Malware Attack to North Korea](https://trumpwhitehouse.archives.gov/briefings-statements/press-briefing-on-the-attribution-of-the-wannacry-malware-attack-to-north-korea-121917) — The White House, 2017-12-19
- [UK Foreign and Commonwealth Office: Foreign Office Minister condemns North Korean actor for WannaCry attacks](https://www.gov.uk/government/news/foreign-office-minister-condemns-north-korean-actor-for-wannacry-attacks) — UK Foreign and Commonwealth Office, 2017-12-19
- [Microsoft Security Blog: WannaCrypt ransomware worm targets out-of-date systems](https://www.microsoft.com/en-us/security/blog/2017/05/12/wannacrypt-ransomware-worm-targets-out-of-date-systems/) — Microsoft Security Blog, 2017-05-12
- [Microsoft Security Response Center: Customer Guidance for WannaCrypt attacks](https://www.microsoft.com/en-us/msrc/blog/2017/05/customer-guidance-for-wannacrypt-attacks) — Microsoft Security Response Center, 2017-05-13
- [Secureworks Counter Threat Unit: WCry (WannaCry) Ransomware Analysis](https://www.sophos.com/en-us/research/wcry-ransomware-analysis) — Secureworks Counter Threat Unit, 2017-05-22
- [MalwareTech: How to Accidentally Stop a Global Cyber Attacks](https://malwaretech.com/2017/05/how-to-accidentally-stop-a-global-cyber-attacks.html) — MalwareTech, 2017-05-13
- [MITRE ATT&CK: WannaCry, Software S0366](https://attack.mitre.org/software/S0366/) — MITRE ATT&CK, 2026-10-07
- [SecurityWeek: WannaCry 'Highly Likely' Work of North Korean-linked Hackers, Symantec Says](https://www.securityweek.com/wannacry-highly-likely-work-north-korean-linked-hackers-symantec-says/) — SecurityWeek, 2017-05-23
- [Radio Free Europe/Radio Liberty: WannaCry Ransomware Cyberattacks Slow](https://www.rferl.org/a/wannacry-ransomware-cyberattacks-slow-putin-warning/28489285.html) — Radio Free Europe/Radio Liberty, 2017-05-15
- [The Korea Herald: FBI-wanted N. Korean hacker back in spotlight](https://www.koreaherald.com/article/10930841) — The Korea Herald, 2026-11-09
