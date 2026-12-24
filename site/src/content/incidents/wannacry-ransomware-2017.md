---
eventId: TP-2017-0001
title: WannaCry Ransomware Global Outbreak
date: 2017-05-12
attackType: Ransomware
severity: critical
sector: Cross-Sector
geography: Global
threatActor: Lazarus Group
attributionConfidence: A1
reviewStatus: under_review
confidenceGrade: A
generatedBy: dangermouse-bot
generatedDate: 2026-04-16
cves:
  - CVE-2017-0144
  - CVE-2017-0145
relatedSlugs:
  - eternalblue-ms17-010-cve-2017-0144
  - lazarus-group
  - wannacry-ransomware-campaign-2017
  - notpetya-wiper-attack-2017
tags:
  - ransomware
  - wannacry
  - lazarus-group
  - north-korea
  - eternalblue
  - smb
  - nhs
  - worm
  - cve-2017-0144
sources:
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
  - url: "https://learn.microsoft.com/en-us/security-updates/securitybulletins/2017/ms17-010"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2017-03-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.microsoft.com/en-us/msrc/blog/2017/04/protecting-customers-and-evaluating-risk"
    publisher: "Microsoft Security Response Center"
    publisherType: vendor
    reliability: R1
    publicationDate: "2017-04-15"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://blog.talosintelligence.com/wannacry"
    publisher: "Cisco Talos"
    publisherType: vendor
    reliability: R1
    publicationDate: "2017-05-12"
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
  - url: "https://www.nao.org.uk/reports/investigation-wannacry-cyber-attack-and-the-nhs/"
    publisher: "UK National Audit Office"
    publisherType: government
    reliability: R1
    publicationDate: "2017-10-27"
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
  - url: "https://fortune.com/2017/05/13/ransomware-cyber-attack-wannacry/"
    publisher: "Reuters via Fortune"
    publisherType: media
    reliability: R2
    publicationDate: "2017-05-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.itpro.com/wannacry/32103/wannacry-cost-the-nhs-92-million-report-estimates"
    publisher: "ITPro"
    publisherType: media
    reliability: R2
    publicationDate: "2018-10-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/fedex-profit-takes-300-million-hit-after-malware-attack/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2017-09-20"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: T1210
    techniqueName: "Exploitation of Remote Services"
    tactic: Lateral Movement
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE and Cisco Talos describe WannaCry exploiting an SMBv1 flaw with EternalBlue to spread to other systems."
  - techniqueId: T1570
    techniqueName: "Lateral Tool Transfer"
    tactic: Lateral Movement
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE says WannaCry copies itself to remote computers after gaining access through an SMB exploit."
  - techniqueId: T1543.003
    techniqueName: "Windows Service"
    tactic: Persistence
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft and Secureworks report that the worm creates a service named mssecsvc2.0."
  - techniqueId: T1486
    techniqueName: "Data Encrypted for Impact"
    tactic: Impact
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft reports that WannaCry encrypts files, adds the .WNCRY extension, and demands payment in Bitcoin."
  - techniqueId: T1490
    techniqueName: "Inhibit System Recovery"
    tactic: Impact
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft reports that WannaCry deletes shadow copies and changes boot settings with vssadmin, wmic, bcdedit, and wbadmin."
---

## Summary

WannaCry is ransomware that spread by itself from computer to computer. The outbreak began on May 12, 2017, and reached hundreds of thousands of computers in more than 150 countries. It used EternalBlue, an exploit that the Shadow Brokers group had published a month earlier. Microsoft had released a fix two months before the outbreak.

England's National Health Service (NHS) was among the worst affected, with at least 81 of 236 trusts disrupted. Renault stopped production at several sites, and Deutsche Bahn, FedEx, and Telefónica were also hit.

The spread slowed the same day, after security researcher Marcus Hutchins registered a web address that the malware checked before running. The United States, the United Kingdom, and other governments later blamed North Korea. U.S. prosecutors have charged three North Koreans.

## Technical Analysis

WannaCry had two parts: a worm that spread it and a ransomware program that encrypted files.

**The worm.** It attacked the Windows file-sharing service, SMBv1, on TCP port 445 with [EternalBlue](/zero-days/eternalblue-ms17-010-cve-2017-0144/). The flaw is generally tracked as CVE-2017-0144. Microsoft's analysis of WannaCry names CVE-2017-0145, a related flaw fixed by the same bulletin. Microsoft said the exploit worked only on unpatched Windows 7, Windows Server 2008, and older systems.

**The kill switch.** Before doing anything else, the worm tried to reach a fixed web address. If it got an answer, it stopped. Hutchins believed this was a poorly designed way to detect analysis tools, not a deliberate off switch.

**The ransomware.** It encrypted each file with its own AES-128 key and protected those keys with RSA-2048. It added `.WNCRY` to file names, then deleted shadow copies and changed boot settings to make recovery harder.

## Attack Chain

### Stage 1: Find Targets

Each infected computer scanned its local network and random internet addresses for SMB on port 445. Microsoft and Secureworks could not establish how the first computers were infected.

### Stage 2: Exploit

EternalBlue ran code on unpatched systems. If the DoublePulsar backdoor was already present, the worm used it. If not, it installed it.

### Stage 3: Check the Kill Switch

The worm requested the fixed address and stopped if the request succeeded.

### Stage 4: Install and Spread

It created a service named `mssecsvc2.0`, dropped the ransomware as `tasksche.exe`, and began scanning for more targets.

### Stage 5: Encrypt and Demand Payment

Files were encrypted, and a window demanded $300 or $600 in Bitcoin, depending on the variant. A timer set a deadline after which the price rose, and a second one, after seven days, for losing the files for good.

## Impact Assessment

**Scale.** The White House put the total at hundreds of thousands of computers in more than 150 countries.

**NHS in England.** The National Audit Office (NAO) reported these effects:

- At least 81 of 236 trusts were affected, and 37 of them were infected and locked out of devices.
- 595 GP practices were infected.
- 6,912 appointments were confirmed as canceled, and NHS England estimated more than 19,000 in total.
- Five hospital emergency departments had to divert patients.
- No NHS organization paid the ransom, according to the health department, NHS England, and the National Crime Agency.

In October 2018, the health department estimated the cost at £92 million, most of it for restoring systems afterward.

**Companies.** Renault halted production at sites in France and Romania to stop the spread. Nissan's plant in Sunderland, England, was affected without major impact. Deutsche Bahn's station displays showed the ransom message. FedEx said some of its Windows computers were affected.

**Ransom.** A White House official doubted that the attackers raised much money. Payments reportedly stopped once victims learned that paying did not unlock their files.

## Attribution

Several governments have attributed WannaCry to North Korea.

- **United States.** The White House publicly blamed North Korea on December 19, 2017. It said the UK, Australia, Canada, New Zealand, and Japan joined it in denouncing the attack.
- **United Kingdom.** The government said the same day that the National Cyber Security Centre considered it "highly likely" that the [Lazarus Group](/threat-actors/lazarus-group/) was responsible.
- **U.S. charges.** A criminal complaint against Park Jin Hyok was unsealed on September 6, 2018. It charges him with conspiracy to commit computer fraud and wire fraud, and alleges that he worked for Chosun Expo Joint Venture, which prosecutors call a North Korean government front company. An indictment unsealed in February 2021 added Jon Chang Hyok and Kim Il, and lists the creation of WannaCry among the alleged schemes. It alleges that all three belonged to units of the Reconnaissance General Bureau, a military intelligence agency.

The complaint ties WannaCry to other attacks blamed on the group through shared malware code and shared infrastructure, among other evidence. The charges also cover other attacks, and the defendants are presumed innocent unless proven guilty.

## Timeline

### 2017-03-14 — Fix Released

Microsoft publishes MS17-010.

### 2017-05-12 — Outbreak Begins

Cisco Talos sees a rise in scanning shortly before 09:00 UTC. Hutchins registers the kill switch address the same day.

### 2017-05-13 — Updates for Older Windows

Microsoft makes updates available to everyone for Windows XP, Windows 8, and Windows Server 2003.

### 2017-10-27 — NAO Report

The NAO publishes its findings on the NHS.

### 2017-12-19 — Governments Blame North Korea

The United States and the UK make public statements.

### 2018-09-06 — First Charges

The U.S. Department of Justice unseals the complaint against Park.

### 2021-02-17 — Further Charges

The indictment of Park, Jon, and Kim is announced.

## Remediation & Mitigation

- **Install MS17-010** or a later update on every Windows system. Isolate any that cannot be updated.
- **Turn off SMBv1** and block TCP ports 139 and 445 from the internet.
- **Do not block the kill switch addresses.** Microsoft warns against it, because the worm keeps running when it cannot reach them. It does not use proxy settings, so networks that rely on a proxy may need a local DNS record.
- **Keep offline backups** and test that they can be restored.

### Published indicators

| Indicator | Meaning |
|---|---|
| `iuqerfsodp9ifjaposdfjhgosurijfaewrwergwea[.]com` | Kill switch address; do not block |
| `ifferfsodp9ifjaposdfjhgosurijfaewrwergwea[.]com` | Second kill switch address; do not block |
| `51e4307093f8ca8854359c0ac882ddca427a813c` | SHA-1 of a sample analyzed by Microsoft |
| `e889544aff85ffaf8b0d0da705105dee7c97fe26` | SHA-1 of a sample analyzed by Microsoft |
| `mssecsvc2.0` | Service created by the worm |
| `C:\Windows\mssecsvc.exe` | Worm |
| `C:\Windows\tasksche.exe` | Ransomware program |
| `@WanaDecryptor@.exe` | Ransom window |

Check any computer that contacts either address for infection.

Correction, 2026-12-24: until this date the page counted FedEx's $300 million loss at TNT Express as WannaCry damage. That loss came from [NotPetya](/incidents/notpetya-wiper-attack-2017/) in June 2017. Global damage and ransom totals and a claim about Chinese gas stations were removed because no source reviewed supports them.

## Sources & References

- [Microsoft Security Blog: WannaCrypt ransomware worm targets out-of-date systems](https://www.microsoft.com/en-us/security/blog/2017/05/12/wannacrypt-ransomware-worm-targets-out-of-date-systems/) — Microsoft Security Blog, 2017-05-12
- [Microsoft Security Response Center: Customer Guidance for WannaCrypt attacks](https://www.microsoft.com/en-us/msrc/blog/2017/05/customer-guidance-for-wannacrypt-attacks) — Microsoft Security Response Center, 2017-05-13
- [Microsoft: Microsoft Security Bulletin MS17-010 - Critical](https://learn.microsoft.com/en-us/security-updates/securitybulletins/2017/ms17-010) — Microsoft, 2017-03-14
- [Microsoft Security Response Center: Protecting customers and evaluating risk](https://www.microsoft.com/en-us/msrc/blog/2017/04/protecting-customers-and-evaluating-risk) — Microsoft Security Response Center, 2017-04-15
- [Cisco Talos: Player 3 Has Entered the Game: Say Hello to 'WannaCry'](https://blog.talosintelligence.com/wannacry) — Cisco Talos, 2017-05-12
- [Secureworks Counter Threat Unit: WCry (WannaCry) Ransomware Analysis](https://www.sophos.com/en-us/research/wcry-ransomware-analysis) — Secureworks Counter Threat Unit, 2017-05-22
- [MalwareTech: How to Accidentally Stop a Global Cyber Attacks](https://malwaretech.com/2017/05/how-to-accidentally-stop-a-global-cyber-attacks.html) — MalwareTech, 2017-05-13
- [MITRE ATT&CK: WannaCry, Software S0366](https://attack.mitre.org/software/S0366/) — MITRE ATT&CK, 2026-10-07
- [UK National Audit Office: Investigation: WannaCry cyber attack and the NHS](https://www.nao.org.uk/reports/investigation-wannacry-cyber-attack-and-the-nhs/) — UK National Audit Office, 2017-10-27
- [The White House: Press Briefing on the Attribution of the WannaCry Malware Attack to North Korea](https://trumpwhitehouse.archives.gov/briefings-statements/press-briefing-on-the-attribution-of-the-wannacry-malware-attack-to-north-korea-121917) — The White House, 2017-12-19
- [UK Foreign and Commonwealth Office: Foreign Office Minister condemns North Korean actor for WannaCry attacks](https://www.gov.uk/government/news/foreign-office-minister-condemns-north-korean-actor-for-wannacry-attacks) — UK Foreign and Commonwealth Office, 2017-12-19
- [U.S. Department of Justice: North Korean Regime-Backed Programmer Charged With Conspiracy to Conduct Multiple Cyber Attacks and Intrusions](https://www.justice.gov/opa/pr/north-korean-regime-backed-programmer-charged-conspiracy-conduct-multiple-cyber-attacks-and) — U.S. Department of Justice, 2018-09-06
- [U.S. Department of Justice: Three North Korean Military Hackers Indicted in Wide-Ranging Scheme to Commit Cyberattacks and Financial Crimes Across the Globe](https://www.justice.gov/archives/opa/pr/three-north-korean-military-hackers-indicted-wide-ranging-scheme-commit-cyberattacks-and) — U.S. Department of Justice, 2021-02-17
- [Reuters via Fortune: Global Cyber Attack Slows But Experts See Risk of Fresh Strikes](https://fortune.com/2017/05/13/ransomware-cyber-attack-wannacry/) — Reuters via Fortune, 2017-05-13
- [ITPro: WannaCry cost the NHS £92 million, report estimates](https://www.itpro.com/wannacry/32103/wannacry-cost-the-nhs-92-million-report-estimates) — ITPro, 2018-10-11
- [SecurityWeek: FedEx Profit Takes $300 Million Hit After Malware Attack](https://www.securityweek.com/fedex-profit-takes-300-million-hit-after-malware-attack/) — SecurityWeek, 2017-09-20
