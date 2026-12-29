---
name: "FIN6"
aliases:
  - "ITG08"
  - "Skeleton Spider"
  - "Magecart Group 6"
  - "Storm-0538"
  - "TAAL"
  - "Camouflage Tempest"
affiliation: "Cybercriminal"
motivation: "Financial"
status: active
country: "Unknown"
firstSeen: "2015"
lastSeen: "2025"
targetSectors:
  - "Retail"
  - "Hospitality"
  - "E-commerce"
  - "Engineering"
  - "Human Resources"
targetGeographies:
  - "United States"
  - "Europe"
tools:
  - "FrameworkPOS"
  - "More_eggs"
  - "Cobalt Strike"
  - "Metasploit"
  - "Mimikatz"
  - "Windows Credential Editor"
  - "AdFind"
  - "LockerGoga"
  - "Ryuk"
mitreMappings:
  - techniqueId: "T1566.001"
    techniqueName: "Spearphishing Attachment"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records emails with malicious attachments."
  - techniqueId: "T1566.003"
    techniqueName: "Spearphishing via Service"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "DomainTools describes operators who pose as job applicants on LinkedIn and Indeed to reach recruiters."
  - techniqueId: "T1204.002"
    techniqueName: "Malicious File"
    tactic: "Execution"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "DomainTools describes a ZIP file with a disguised shortcut that installs More_eggs when opened."
  - techniqueId: "T1059.001"
    techniqueName: "PowerShell"
    tactic: "Execution"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records PowerShell used to run shellcode and to reach merchant networks."
  - techniqueId: "T1059.007"
    techniqueName: "JavaScript"
    tactic: "Execution"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records malicious JavaScript placed on online stores to steal card data."
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Mandiant describes stolen credentials used to move through a victim's network."
  - techniqueId: "T1003.001"
    techniqueName: "LSASS Memory"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records Windows Credential Editor used to dump credentials."
  - techniqueId: "T1003.003"
    techniqueName: "NTDS"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records copying of the Active Directory database."
  - techniqueId: "T1021.001"
    techniqueName: "Remote Desktop Protocol"
    tactic: "Lateral Movement"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Mandiant describes lateral movement over Remote Desktop Protocol."
  - techniqueId: "T1005"
    techniqueName: "Data from Local System"
    tactic: "Collection"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records payment card data collected from compromised systems."
  - techniqueId: "T1048.003"
    techniqueName: "Exfiltration Over Unencrypted Non-C2 Protocol"
    tactic: "Exfiltration"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records stolen card data sent to remote servers in HTTP POST requests."
  - techniqueId: "T1685"
    techniqueName: "Disable or Modify Tools"
    tactic: "Defense Impairment"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records a script called kill.bat used to disable antivirus software."
attributionConfidence: A2
attributionRationale: "FireEye, IBM, CrowdStrike, Microsoft, and MITRE ATT&CK all track this criminal group, mostly from their own investigations. None of the sources cited names its members or its country."
reviewStatus: "draft_ai"
generatedBy: "dangermouse-bot"
generatedDate: 2026-05-08
tags:
  - "cybercriminal"
  - "fin6"
  - "payment-card-theft"
  - "pos-malware"
  - "more-eggs"
  - "fake-resumes"
sources:
  - url: "https://attack.mitre.org/groups/G0037/"
    publisher: "MITRE ATT&CK"
    publisherType: research
    reliability: R1
    publicationDate: "2026-07-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/pick-six-intercepting-a-fin6-intrusion"
    publisher: "Mandiant"
    publisherType: vendor
    reliability: R1
    publicationDate: "2019-04-05"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://socprime.com/news/fin6-uses-trickbots-anchor-malware-framework/"
    publisher: "SOC Prime"
    publisherType: vendor
    reliability: R1
    publicationDate: "2020-04-09"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.cnbc.com/2016/04/20/what-one-criminal-gang-does-with-stolen-credit-cards.html"
    publisher: "CNBC"
    publisherType: media
    reliability: R2
    publicationDate: "2016-04-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://dti.domaintools.com/research/skeleton-spider-trusted-cloud-malware-delivery"
    publisher: "DomainTools"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-06-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://therecord.media/fin6-recruitment-scam-malware-campaign"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2025-06-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://learn.microsoft.com/defender-xdr/microsoft-threat-actor-naming"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-12"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

FIN6 is a criminal group that became known for stealing payment card data from shops and hotels and selling it online. It has been active since at least 2015. CrowdStrike calls it Skeleton Spider, and IBM calls it ITG08.

The group has changed its methods several times. It moved from checkout terminals to online stores. In 2019, Mandiant linked it to ransomware attacks. In June 2025, DomainTools described FIN6 operators posing as job applicants to infect the computers of recruiters.

That 2025 campaign is the latest activity described in the sources cited here.

## Notable Campaigns

### 2014-2016 — Payment Card Theft

In April 2016, FireEye said FIN6 had put malware on the point-of-sale systems of hospitality and retail companies. It linked one breach to more than 20 million stolen cards, mostly from the United States. The cards sold for an average of $21. FireEye calculated about $400 million if every card had sold at full price, but thought the real figure was lower. Some data had been on sale since 2014.

### 2018-2019 — Ransomware

In April 2019, Mandiant said it had stopped a FIN6 intrusion at an engineering company that did not handle payment cards. It linked the group to earlier intrusions, going back to July 2018, that ended with Ryuk or LockerGoga ransomware and had reportedly cost victims tens of millions of dollars. Mandiant also warned that some FIN6 members might have been carrying out these attacks on their own.

### 2020 — Online Stores and TrickBot

MITRE ATT&CK says the group put code on online stores to steal card details. It lists the group under the name Magecart Group 6 as well, citing IBM.

In April 2020, SOC Prime summarized findings by IBM X-Force that FIN6 was also using Anchor, a tool made by the TrickBot gang, in company networks.

### 2025 — Fake Job Applicants

DomainTools described operators who contacted recruiters on LinkedIn and Indeed and then sent emails that named a personal website with a resume. The address was not a clickable link, so the recruiter had to type it. The sites ran on Amazon Web Services. They gave a ZIP file with the More_eggs backdoor only to visitors who seemed to be using Windows on a home connection. Everyone else saw a harmless resume.

## Technical Capabilities

**Card theft.** MITRE ATT&CK lists FrameworkPOS as the malware the group ran on checkout systems, along with scripts that copied card data from many systems at once.

**More_eggs.** This JavaScript backdoor is made by a separate criminal seller, known as Venom Spider or Golden Chickens, and offered as a service. Finding it does not prove that FIN6 is responsible.

**Inside the network.** The group uses stolen passwords and Remote Desktop to move between computers. MITRE ATT&CK lists Cobalt Strike, Metasploit, Mimikatz, and AdFind among its tools, as well as a script that turns off antivirus software.

**Defense.** These steps answer the methods described above:

- Give recruiters a safe way to open resumes, such as a separate computer or an online viewer, and block ZIP and shortcut files from applicants.
- Block Windows Script Host where it is not needed.
- Keep payment systems on a separate network, and encrypt card data at the terminal.
- Watch the scripts on checkout pages for changes.
- Limit Remote Desktop, and require multifactor authentication for administrators.

## Attribution

Security companies track FIN6 as one group. MITRE ATT&CK credits IBM for ITG08 and Magecart Group 6, and CrowdStrike for Skeleton Spider. It also lists TAAL and Camouflage Tempest, from Microsoft's naming guidance of 2023. Microsoft's current list, dated November 2026, does not include Camouflage Tempest and gives FIN6 and Skeleton Spider as other names for Storm-0538, a label it uses for groups it is still studying.

None of these sources names members of the group or says which country they work from.

## MITRE ATT&CK Profile

**Initial Access**: Phishing attachments (T1566.001) and contact through job sites (T1566.003).

**Execution**: Malicious files (T1204.002), PowerShell (T1059.001), and JavaScript (T1059.007).

**Persistence**: Stolen accounts (T1078).

**Credential Access**: Credentials from memory (T1003.001) and from the Active Directory database (T1003.003).

**Lateral Movement**: Remote Desktop Protocol (T1021.001).

**Collection**: Payment card data from compromised systems (T1005).

**Exfiltration**: Card data sent over HTTP (T1048.003).

**Defense Impairment**: Disabled antivirus software (T1685).

## Sources & References

- [MITRE ATT&CK: FIN6 (G0037)](https://attack.mitre.org/groups/G0037/) — MITRE ATT&CK, 2026-07-31
- [Mandiant: Pick-Six: Intercepting a FIN6 Intrusion, an Actor Recently Tied to Ryuk and LockerGoga Ransomware](https://cloud.google.com/blog/topics/threat-intelligence/pick-six-intercepting-a-fin6-intrusion) — Mandiant, 2019-04-05
- [SOC Prime: FIN6 Uses TrickBot's Anchor Malware Framework](https://socprime.com/news/fin6-uses-trickbots-anchor-malware-framework/) — SOC Prime, 2020-04-09
- [CNBC: What one criminal gang does with stolen credit cards](https://www.cnbc.com/2016/04/20/what-one-criminal-gang-does-with-stolen-credit-cards.html) — CNBC, 2016-04-20
- [DomainTools: Eggs in a Cloudy Basket: Skeleton Spider's Trusted Cloud Malware Delivery](https://dti.domaintools.com/research/skeleton-spider-trusted-cloud-malware-delivery) — DomainTools, 2025-06-10
- [The Record: FIN6 cybercriminals pose as job seekers on LinkedIn to hack recruiters](https://therecord.media/fin6-recruitment-scam-malware-campaign) — The Record, 2025-06-11
- [Microsoft: How Microsoft names threat actors](https://learn.microsoft.com/defender-xdr/microsoft-threat-actor-naming) — Microsoft, 2026-11-12
