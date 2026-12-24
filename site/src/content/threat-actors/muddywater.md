---
name: "MuddyWater"
aliases:
  - "Earth Vetala"
  - "MERCURY"
  - "Static Kitten"
  - "Seedworm"
  - "TEMP.Zagros"
  - "Mango Sandstorm"
  - "TA450"
  - "MuddyKrill"
affiliation: "Iranian Ministry of Intelligence and Security"
motivation: "Espionage"
status: active
country: "Iran"
firstSeen: "2017"
lastSeen: "2026"
targetSectors:
  - "Government"
  - "Local Government"
  - "Telecommunications"
  - "Defense"
  - "Oil and Natural Gas"
  - "Finance"
  - "Technology"
  - "Manufacturing"
  - "Education"
targetGeographies:
  - "Middle East"
  - "Israel"
  - "Egypt"
  - "Asia"
  - "Africa"
  - "Europe"
  - "North America"
tools:
  - "POWERSTATS"
  - "PowGoop"
  - "Mori"
  - "Small Sieve"
  - "Canopy (STARWHALE)"
  - "GRAMDOOR"
  - "MuddyViper"
  - "Fooder"
  - "Dindoor"
  - "Fakeset"
  - "ScreenConnect"
  - "Rclone"
  - "LaZagne"
  - "Mimikatz"
mitreMappings:
  - techniqueId: "T1566.001"
    techniqueName: "Spearphishing Attachment"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "ESET described malicious attachments sent in August 2026 through a compromised Israeli IT vendor."
  - techniqueId: "T1566.002"
    techniqueName: "Spearphishing Link"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Mandiant described job-promotion emails with a link to an archive on a cloud storage service."
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The 2022 joint advisory lists exploitation of the Microsoft Exchange flaw CVE-2020-0688."
  - techniqueId: "T1059.001"
    techniqueName: "PowerShell"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The 2022 joint advisory describes POWERSTATS as a PowerShell backdoor."
  - techniqueId: "T1219"
    techniqueName: "Remote Access Tools"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE ATT&CK, Mandiant, and ESET all describe the use of ScreenConnect."
  - techniqueId: "T1003.001"
    techniqueName: "LSASS Memory"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Mandiant saw Windows Task Manager used to dump the memory of lsass.exe."
  - techniqueId: "T1105"
    techniqueName: "Ingress Tool Transfer"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE ATT&CK records malware used to bring more files onto victim systems."
  - techniqueId: "T1041"
    techniqueName: "Exfiltration Over C2 Channel"
    tactic: "Exfiltration"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE ATT&CK records stolen data received on command-and-control infrastructure."
  - techniqueId: "T1567.002"
    techniqueName: "Exfiltration to Cloud Storage"
    tactic: "Exfiltration"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Symantec saw an attempt to copy backups to a Wasabi storage bucket with Rclone. It could not tell whether it worked."
attributionConfidence: A1
attributionRationale: "A February 2022 advisory from the FBI, CISA, the U.S. Cyber National Mission Force, and the UK National Cyber Security Centre calls MuddyWater a subordinate element within Iran's Ministry of Intelligence and Security."
reviewStatus: "draft_ai"
generatedBy: "kernel-k"
generatedDate: 2026-05-06
tags:
  - "nation-state"
  - "iran"
  - "mois"
  - "espionage"
  - "muddywater"
  - "seedworm"
  - "temp-zagros"
sources:
  - url: "https://www.cisa.gov/news-events/cybersecurity-advisories/aa22-055a"
    publisher: "CISA"
    publisherType: government
    reliability: R1
    publicationDate: "2022-02-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.cybercom.mil/Media/News/Article/2897570/iranian-intel-cyber-suite-of-malware-uses-open-source-tools/"
    publisher: "U.S. Cyber Command"
    publisherType: government
    reliability: R1
    publicationDate: "2022-01-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://attack.mitre.org/groups/G0069/"
    publisher: "MITRE ATT&CK"
    publisherType: research
    reliability: R1
    publicationDate: "2026-07-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://learn.microsoft.com/en-us/defender-xdr/microsoft-threat-actor-naming"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://web-assets.esetstatic.com/blog/en/papers/threat-reports/eset-apt-activity-report-q2-2026-q3-2026.pdf"
    publisher: "ESET"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-28"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.security.com/threat-intelligence/iran-cyber-threat-activity-us"
    publisher: "Symantec"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-03-05"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.eset.com/us/about/newsroom/research/iran-muddywater-critical-infrastructure-israel-egypt-snake-game-eset-research/"
    publisher: "ESET"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-12-02"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/telegram-malware-iranian-espionage/"
    publisher: "Mandiant"
    publisherType: vendor
    reliability: R1
    publicationDate: "2022-02-24"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

MuddyWater is an Iranian espionage group active since at least 2017. The U.S. and UK governments say it is part of Iran's Ministry of Intelligence and Security (MOIS). It targets government, telecommunications, defense, and energy organizations in the Middle East and well beyond. Other names for it include Seedworm, Static Kitten, TEMP.Zagros, and Mango Sandstorm.

The group is active. In March 2026 Symantec reported it inside the networks of a U.S. bank, a U.S. airport, and other organizations. ESET saw it go quiet when the war with Iran began in late February and early March, then return. In August 2026 it was sending phishing emails to targets in Israel and the United States.

## Notable Campaigns

### November 2021 — Middle East Government Customer

Mandiant responded to a break-in at a government customer in the Middle East. Emails with a job-promotion lure led to an archive that installed ScreenConnect, a legitimate remote access program. Mandiant tracks the intruders as UNC3313 and assesses with moderate confidence that they are associated with MuddyWater.

### January-February 2022 — Government Disclosures

U.S. Cyber Command published technical details of the group's malware in January 2022. In February the FBI, CISA, the Cyber National Mission Force, and the UK's National Cyber Security Centre issued a joint advisory. It listed telecommunications, defense, local government, and oil and natural gas targets in Asia, Africa, Europe, and North America.

### 2025 — Israel and Egypt

ESET reported in December 2025 on a campaign against Israeli organizations in technology, engineering, manufacturing, local government, and education, with one confirmed target in Egypt. The attackers used a new backdoor, MuddyViper. Some versions of its loader, Fooder, posed as the classic Snake game.

### February-March 2026 — U.S. and Canadian Networks

Symantec found activity from early February 2026 at a U.S. bank, a U.S. airport, a software company that supplies the defense and aerospace industries, and nonprofit organizations in the United States and Canada. At the software company, the Israeli operation appeared to be the target. Two new backdoors were involved, Dindoor and Fakeset. Symantec tied them to the group through reused code-signing certificates.

### August 2026 — Phishing Through an Israeli IT Vendor

ESET said the group used a compromised IT vendor in Israel to email malicious attachments to targets in Israel and the United States. Opening one installed ScreenConnect.

## Technical Capabilities

**Getting in.** Phishing is the usual start, often from hijacked accounts. The group has also exploited known flaws. The 2022 advisory names CVE-2020-0688 in Microsoft Exchange and CVE-2020-1472 in Netlogon.

**Remote access software.** MITRE ATT&CK records ScreenConnect, AteraAgent, SimpleHelp, Action1, Level, and PDQ. These are legitimate programs, so their presence alone may not raise an alarm.

**Malware in the 2022 advisory.** PowGoop is a loader. Small Sieve is a Python backdoor. Canopy is also called STARWHALE. Mori hides its traffic in DNS requests. POWERSTATS is a PowerShell backdoor.

**Newer malware.** MuddyViper runs commands, moves files, and steals Windows logins and browser data. Dindoor runs on Deno, a JavaScript runtime. Fakeset is written in Python.

**Taking data.** Symantec saw an attempt to copy backups from the software company to Wasabi cloud storage with the Rclone tool. It could not tell whether the copy succeeded.

**Defense.** The joint advisory recommends patching known exploited flaws first, requiring multifactor authentication for webmail, VPNs, and critical systems, limiting administrator rights, controlling which programs can run, and training users to report phishing. Organizations that do not use a given remote access product can block it.

## Attribution

The 2022 joint advisory calls MuddyWater a subordinate element within MOIS and says it has run broad campaigns for the ministry since about 2018. The same advisory lists Earth Vetala, MERCURY, Static Kitten, Seedworm, and TEMP.Zagros as names for the group. Microsoft's name is Mango Sandstorm. MITRE ATT&CK adds TA450 (Proofpoint) and MuddyKrill (Cloudflare).

MuddyWater sometimes works alongside other Iranian teams. ESET saw it overlap in early 2025 with Lyceum, a subgroup of [OilRig](/threat-actors/apt34-oilrig/), and suggested that MuddyWater may obtain access for other Iran-aligned groups.

**Correction, December 24, 2026.** Earlier versions of this page listed Canopy and STARWHALE as two tools and named a tool "MORIAGENT". The joint advisory treats Canopy and STARWHALE as one, and calls the DNS backdoor Mori.

## MITRE ATT&CK Profile

**Initial Access**: Phishing attachments (T1566.001), phishing links (T1566.002), and flaws in internet-facing servers (T1190).

**Execution**: PowerShell (T1059.001).

**Credential Access**: Memory of the Windows LSASS process (T1003.001).

**Command and Control**: Remote access programs (T1219) and tool downloads (T1105).

**Exfiltration**: Command-and-control channels (T1041) and cloud storage (T1567.002).

## Sources & References

- [CISA: Iranian Government-Sponsored Actors Conduct Cyber Operations Against Global Government and Commercial Networks](https://www.cisa.gov/news-events/cybersecurity-advisories/aa22-055a) — CISA, 2022-02-24
- [U.S. Cyber Command: Iranian intel cyber suite of malware uses open source tools](https://www.cybercom.mil/Media/News/Article/2897570/iranian-intel-cyber-suite-of-malware-uses-open-source-tools/) — U.S. Cyber Command, 2022-01-12
- [MITRE ATT&CK: MuddyWater](https://attack.mitre.org/groups/G0069/) — MITRE ATT&CK, 2026-07-31
- [Microsoft: How Microsoft names threat actors](https://learn.microsoft.com/en-us/defender-xdr/microsoft-threat-actor-naming) — Microsoft, 2026-11-12
- [ESET: APT Activity Report, April 2026-September 2026](https://web-assets.esetstatic.com/blog/en/papers/threat-reports/eset-apt-activity-report-q2-2026-q3-2026.pdf) — ESET, 2026-10-28
- [Symantec: Seedworm: Iranian APT on Networks of U.S. Bank, Airport, Software Company](https://www.security.com/threat-intelligence/iran-cyber-threat-activity-us) — Symantec, 2026-03-05
- [ESET: Iran's MuddyWater targets critical infrastructure in Israel and Egypt, masquerades as Snake game – ESET Research discovers](https://www.eset.com/us/about/newsroom/research/iran-muddywater-critical-infrastructure-israel-egypt-snake-game-eset-research/) — ESET, 2025-12-02
- [Mandiant: Left On Read: Telegram Malware Spotted in Latest Iranian Cyber Espionage Activity](https://cloud.google.com/blog/topics/threat-intelligence/telegram-malware-iranian-espionage/) — Mandiant, 2022-02-24
