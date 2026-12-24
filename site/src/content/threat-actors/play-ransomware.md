---
name: "Play Ransomware"
aliases:
  - "PLAY"
  - "Playcrypt"
  - "Balloonfly"
  - "Fiddling Scorpius"
affiliation: "Cybercriminal"
motivation: "Financial"
status: "active"
firstSeen: "2022"
lastSeen: "2026-09"
country: "Unknown"
targetSectors:
  - "Government"
  - "Healthcare"
  - "Information Technology"
  - "Telecommunications"
  - "Construction"
  - "Transportation"
targetGeographies:
  - "North America"
  - "South America"
  - "Europe"
  - "Australia"
tools:
  - "Play Ransomware"
  - "Grixba"
  - "Cobalt Strike"
  - "SystemBC"
  - "Mimikatz"
  - "PsExec"
  - "WinSCP"
mitreMappings:
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The FBI and its partners list flaws in FortiOS and Microsoft Exchange, and SimpleHelp flaws used by access brokers tied to the group. Rackspace named CVE-2022-41080 in its own case."
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The FBI and its partners say the group abuses valid accounts that were probably bought on the dark web."
  - techniqueId: "T1068"
    techniqueName: "Exploitation for Privilege Escalation"
    tactic: "Privilege Escalation"
    attack-version: "v19"
    confidence: probable
    evidence: "Symantec linked an attack that used CVE-2025-29824 before Microsoft's patch to the group. No ransomware was deployed in that attack."
  - techniqueId: "T1685"
    techniqueName: "Disable or Modify Tools"
    tactic: "Defense Impairment"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory describes GMER, IOBit, and PowerTool being used to turn off antivirus software, and scripts aimed at Microsoft Defender."
  - techniqueId: "T1003"
    techniqueName: "OS Credential Dumping"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory describes Mimikatz being used to gain domain administrator access."
  - techniqueId: "T1486"
    techniqueName: "Data Encrypted for Impact"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The group encrypts systems after it has taken data, using AES and RSA with intermittent encryption."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Victims are pressed to pay by email and telephone under threat of publication."
attributionConfidence: "A2"
attributionRationale: "The FBI, CISA, and Australia's cyber agency describe Play as a distinct group that is presumed to be closed. They name no operators and no country. Unit 42 links one Play attack to a North Korean state group with moderate confidence, without treating the two as the same."
reviewStatus: "under_review"
generatedBy: "penfold-bot"
generatedDate: "2026-04-14"
tags:
  - "financially-motivated"
  - "cybercrime"
  - "ransomware"
  - "double-extortion"
sources:
  - url: "https://www.ic3.gov/CSA/2025/250604.pdf"
    publisher: "FBI, CISA, and ASD's ACSC"
    publisherType: "government"
    reliability: "R1"
    publicationDate: "2025-06-04"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://ncsc.admin.ch/ncsc/en/home/aktuell/im-fokus/2024/bericht-datenanalyse-xplain.html"
    publisher: "Swiss National Cyber Security Centre"
    publisherType: "government"
    reliability: "R1"
    publicationDate: "2024-03-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.trendaisecurity.com/en-us/resources-insights/research/ransomware-spotlight-play"
    publisher: "Trend Micro"
    publisherType: "vendor"
    reliability: "R1"
    publicationDate: "2023-07-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://unit42.paloaltonetworks.com/north-korean-threat-group-play-ransomware/"
    publisher: "Unit 42"
    publisherType: "vendor"
    reliability: "R1"
    publicationDate: "2024-10-30"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.security.com/threat-intelligence/play-ransomware-zero-day"
    publisher: "Symantec"
    publisherType: "vendor"
    reliability: "R1"
    publicationDate: "2025-05-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.dragos.com/blog/dragos-industrial-ransomware-analysis-q3-2026"
    publisher: "Dragos"
    publisherType: "vendor"
    reliability: "R1"
    publicationDate: "2026-11-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/rackspace-confirms-play-ransomware-was-behind-recent-cyberattack/"
    publisher: "BleepingComputer"
    publisherType: "media"
    reliability: "R2"
    publicationDate: "2023-01-04"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://techcrunch.com/2023/01/06/rackspace-ransomware-data-exchange"
    publisher: "TechCrunch"
    publisherType: "media"
    reliability: "R2"
    publicationDate: "2023-01-06"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/ransomware-gang-leaks-data-stolen-from-city-of-oakland/"
    publisher: "BleepingComputer"
    publisherType: "media"
    reliability: "R2"
    publicationDate: "2023-03-04"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

Play, also known as Playcrypt, is a ransomware group that appeared in June 2022. It steals data, encrypts systems, and threatens to publish what it took. Its victims include businesses and critical infrastructure in North America, South America, Europe, and Australia.

The FBI said it knew of about 900 affected organizations as of May 2025. The group was still active in the third quarter of 2026, when Dragos counted 25 industrial victims, up from 22 in the second. The Dragos figure comes from public disclosures and from the group's own posts, so it includes claims that may not be confirmed.

Play does not appear to run an open affiliate program. The FBI and its partners presume that it is a closed group.

## Notable Campaigns

### 2025 -- SimpleHelp and a Windows Zero-Day

The June 2025 update of the joint FBI, CISA, and Australian advisory says that several ransomware groups exploited flaws in the SimpleHelp remote support tool, including CVE-2024-57727. Among them were access brokers tied to Play.

Symantec separately linked Play to an attack on an organization in the United States that used CVE-2025-29824. The flaw, in a Windows logging driver, gives an attacker higher privileges. The attack took place before Microsoft's patch of April 8, 2025. The attackers used Grixba, a data-gathering tool associated with Play, but no ransomware was deployed.

### 2024 -- Attack Linked to a North Korean Group

Unit 42 found that Jumpy Pisces, a North Korean state group also called Andariel, had access to a network from May to September 2024 before Play ransomware was deployed there. It believes with moderate confidence that the two worked together. It could not tell whether the North Korean group acted as an affiliate or sold its access.

### 2023 -- Xplain and Swiss Government Files

Play attacked Xplain, a supplier of software to Swiss authorities, and published about 1.3 million files on June 14, 2023. Switzerland's National Cyber Security Centre found that about 65,000 of them were relevant to the Federal Administration.

### 2023 -- City of Oakland

Ransomware hit the City of Oakland, California, on February 8, 2023. The city took its IT systems offline and declared a local state of emergency. Play claimed the attack and began to publish data in early March. The city confirmed that an outsider had taken files. In the reports reviewed here, it did not name the group.

### 2022 -- Rackspace Hosted Exchange

Rackspace confirmed that Play was behind the December 2022 attack on its Hosted Exchange email service. It gave the cause as an exploit for CVE-2022-41080, a flaw Microsoft had patched in November 2022. The exploit was new and got around the mitigations for the earlier ProxyNotShell flaws. About 30,000 customers used the service. The attackers accessed stored mailbox files of 27 of them, and Rackspace said there was no evidence that the emails were actually viewed.

## Technical Capabilities

**Getting in.** The joint advisory lists valid accounts, probably bought on the dark web, and exposed services such as RDP and VPN. It also lists flaws in FortiOS (CVE-2018-13379 and CVE-2020-12812), Microsoft Exchange (CVE-2022-41040 and CVE-2022-41082), and SimpleHelp, which access brokers tied to Play used.

**Inside the network.** The attackers map Active Directory with AdFind and gather network details with Grixba. They turn off security software with GMER, IOBit, and PowerTool. Mimikatz provides administrator credentials, PsExec helps them move between computers, and Cobalt Strike and SystemBC provide remote control.

**Theft and encryption.** Data is packed with WinRAR and sent out with WinSCP. The ransomware then encrypts files in alternating portions to save time and adds the `.PLAY` extension. A separate version attacks VMware ESXi servers.

**Unique files.** The ransomware is recompiled for each attack, so its hash is different every time. Blocking known hashes gives little protection.

**Extortion.** The note states no price or payment instructions. It tells the victim to write to an email address created for that case. Some victims also receive phone calls that threaten publication.

### Defensive priorities

The joint advisory puts these steps first:

- Fix flaws that are known to be exploited, starting with internet-facing systems.
- Require multifactor authentication, especially for webmail, VPN, and accounts that reach critical systems.
- Keep software and firmware up to date, and check regularly for vulnerabilities.

## Attribution

No operator of Play has been named in the sources reviewed, and none of them gives a home country. Symantec tracks the operators as Balloonfly and Unit 42 tracks them as Fiddling Scorpius.

Trend Micro reported in 2023 that Play shared tactics and tools with the Hive and Nokoyawa ransomware families and some infrastructure with Quantum. It considered an affiliation with Hive and Nokoyawa likely. This does not show that Play is a new name for any of them.

The link to North Korea concerns one intrusion. Play has said on its site that it does not offer ransomware as a service.

On December 24, 2026, this page corrected the flaw used against Rackspace: earlier text named ProxyNotShell.

## MITRE ATT&CK Profile

### Initial Access

T1190 - Exploit Public-Facing Application: The group has exploited FortiOS and Exchange flaws, and access brokers tied to it have exploited SimpleHelp.

T1078 - Valid Accounts: It signs in with stolen or purchased credentials.

### Privilege Escalation

T1068 - Exploitation for Privilege Escalation: A Windows zero-day was used in a 2025 attack that Symantec linked to the group.

### Defense Impairment

T1685 - Disable or Modify Tools: Security software is turned off with several utilities.

### Credential Access

T1003 - OS Credential Dumping: Mimikatz is used to obtain administrator credentials.

### Impact

T1486 - Data Encrypted for Impact: Files are encrypted after data has been stolen.

T1657 - Financial Theft: Victims are threatened with publication if they do not pay.

## Sources & References

- [FBI, CISA, and ASD's ACSC: #StopRansomware: Play Ransomware](https://www.ic3.gov/CSA/2025/250604.pdf) — FBI, CISA, and ASD's ACSC, 2025-06-04
- [Swiss National Cyber Security Centre: Xplain hack: National Cyber Security Centre publishes data analysis report](https://ncsc.admin.ch/ncsc/en/home/aktuell/im-fokus/2024/bericht-datenanalyse-xplain.html) — Swiss National Cyber Security Centre, 2024-03-07
- [Trend Micro: Ransomware Spotlight: Play](https://www.trendaisecurity.com/en-us/resources-insights/research/ransomware-spotlight-play) — Trend Micro, 2023-07-21
- [Unit 42: Jumpy Pisces Engages in Play Ransomware](https://unit42.paloaltonetworks.com/north-korean-threat-group-play-ransomware/) — Unit 42, 2024-10-30
- [Symantec: Ransomware Attackers Leveraged Privilege Escalation Zero-day](https://www.security.com/threat-intelligence/play-ransomware-zero-day) — Symantec, 2025-05-07
- [Dragos: Industrial Ransomware Analysis for Q3 2026](https://www.dragos.com/blog/dragos-industrial-ransomware-analysis-q3-2026) — Dragos, 2026-11-16
- [BleepingComputer: Rackspace confirms Play ransomware was behind recent cyberattack](https://www.bleepingcomputer.com/news/security/rackspace-confirms-play-ransomware-was-behind-recent-cyberattack/) — BleepingComputer, 2023-01-04
- [TechCrunch: Rackspace says hackers accessed customer data during ransomware attack](https://techcrunch.com/2023/01/06/rackspace-ransomware-data-exchange) — TechCrunch, 2023-01-06
- [BleepingComputer: Ransomware gang leaks data stolen from City of Oakland](https://www.bleepingcomputer.com/news/security/ransomware-gang-leaks-data-stolen-from-city-of-oakland/) — BleepingComputer, 2023-03-04
