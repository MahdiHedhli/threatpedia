---
name: "Storm-1175"
aliases: []
affiliation: "Cybercriminal (former Medusa ransomware affiliate)"
motivation: "Financial"
status: active
country: "China"
firstSeen: "2023"
lastSeen: "2026-08"
targetSectors:
  - "Healthcare"
  - "Education"
  - "Professional Services"
  - "Financial Services"
  - "Transportation"
  - "Retail"
  - "Insurance"
  - "Manufacturing"
targetGeographies:
  - "United States"
  - "United Kingdom"
  - "Australia"
tools:
  - "StormEncryptor"
  - "Medusa ransomware"
  - "Mimikatz"
  - "Impacket"
  - "PsExec"
  - "PDQ Deploy"
  - "Rclone"
  - "Bandizip"
  - "Cloudflare Tunnel"
  - "Advanced IP Scanner"
  - "AnyDesk"
  - "SimpleHelp"
  - "MeshAgent"
  - "Atera"
attributionConfidence: A3
attributionRationale: "Microsoft tracks Storm-1175 as a financially motivated actor and tied it to Medusa and then to StormEncryptor. Microsoft's public list of threat actor names gives its origin as China. Recorded Future also calls it China-linked. No government has named the people behind it in the sources cited."
reviewStatus: draft_ai
generatedBy: new-threat-intel
generatedDate: 2026-12-24
tags:
  - "storm-1175"
  - "ransomware"
  - "medusa"
  - "stormencryptor"
  - "n-able"
  - "n-central"
  - "goanywhere"
  - "smartermail"
  - "double-extortion"
  - "vulnerability-exploitation"
sources:
  - url: "https://www.microsoft.com/en-us/security/blog/2026/04/06/storm-1175-focuses-gaze-on-vulnerable-web-facing-assets-in-high-tempo-medusa-ransomware-operations/"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-04-06"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://learn.microsoft.com/en-us/unified-secops/microsoft-threat-actor-naming"
    publisher: "Microsoft Learn"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://bsky.app/profile/threatintel.microsoft.com/post/3msjiybnb252n"
    publisher: "Microsoft Threat Intelligence"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-08-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.n-able.com/blog/n-central-security-update-august-2-2026"
    publisher: "N-able"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-08-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://huntress.com/blog/n-able-vulnerability-exploitation"
    publisher: "Huntress"
    publisherType: research
    reliability: R1
    publicationDate: "2026-09-06"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://microsoft.com/en-us/security/blog/2025/10/06/investigating-active-exploitation-of-cve-2025-10035-goanywhere-managed-file-transfer-vulnerability"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-10-06"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.ic3.gov/CSA/2026/260818.pdf"
    publisher: "FBI, CISA and HHS"
    publisherType: government
    reliability: R1
    publicationDate: "2026-08-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.recordedfuture.com/research/h1-2026-malware-vulnerability-trends"
    publisher: "Recorded Future"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-09-03"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/new-stormencryptor-ransomware-used-by-former-medusa-affiliate/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://thehackernews.com/2026/08/china-linked-hackers-deploy-new.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://therecord.media/china-hackers-ransomware-microsoft"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cyberscoop.com/microsoft-goanywhere-ransomware-storm-1175/"
    publisher: "CyberScoop"
    publisherType: media
    reliability: R2
    publicationDate: "2025-10-07"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft has seen the group exploit more than 16 vulnerabilities in internet-facing systems since 2023, at least three of them before public disclosure."
  - techniqueId: "T1505.003"
    techniqueName: "Web Shell"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft says the group typically drops a web shell or a remote access payload during exploitation."
  - techniqueId: "T1136"
    techniqueName: "Create Account"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft says the group usually creates a new user and adds it to the administrators group."
  - techniqueId: "T1219"
    techniqueName: "Remote Access Tools"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft lists Atera, Level, AnyDesk, SimpleHelp, MeshAgent, and other legitimate tools used by the group."
  - techniqueId: "T1003.001"
    techniqueName: "LSASS Memory"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft describes credential theft from LSASS with Impacket and Mimikatz."
  - techniqueId: "T1003.003"
    techniqueName: "NTDS"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft says the group used domain controller access to reach the NTDS.dit file."
  - techniqueId: "T1021.001"
    techniqueName: "Remote Desktop Protocol"
    tactic: "Lateral Movement"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft describes RDP movement through renamed Cloudflare tunnel programs."
  - techniqueId: "T1072"
    techniqueName: "Software Deployment Tools"
    tactic: "Lateral Movement"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft says the group used PDQ Deployer to move through networks and deliver ransomware."
  - techniqueId: "T1685"
    techniqueName: "Disable or Modify Tools"
    tactic: "Defense Impairment"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft says the group changed Defender Antivirus registry settings and excluded the whole C: drive from scans."
  - techniqueId: "T1567.002"
    techniqueName: "Exfiltration to Cloud Storage"
    tactic: "Exfiltration"
    attack-version: "v19"
    confidence: probable
    evidence: "Microsoft and Recorded Future record the use of Rclone, a program for synchronizing files with cloud storage, to take data."
  - techniqueId: "T1486"
    techniqueName: "Data Encrypted for Impact"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft says the group deployed Medusa and, from August 2, 2026, StormEncryptor."
---

## Executive Summary

Storm-1175 is Microsoft's name for a financially motivated group that breaks into internet-facing systems, steals data, and encrypts the victim's files. Speed is its main feature. Microsoft says it has gone from first access to ransomware within 24 hours in some cases, although many attacks took five to six days.

The group was known for using [Medusa](/threat-actors/medusa/), a ransomware service rented out to affiliates. On August 2, 2026, it began using a new strain called StormEncryptor. Microsoft described this as a shift away from Medusa and as the first activity it had seen from the group since April.

Microsoft has counted more than 16 vulnerabilities exploited by the group since 2023. At least three were used before they were publicly known. Healthcare organizations have been hit hard, along with education, professional services, and finance, in the United States, the United Kingdom, and Australia.

No report of new StormEncryptor attacks after August 2026 was found as of December 24, 2026. That may reflect a lack of public reporting rather than an end to the activity.

## Notable Campaigns

### 2023 to 2026: Fast use of new flaws

Microsoft's list of flaws exploited by the group covers many products that companies expose to the internet:

- Microsoft Exchange: [CVE-2023-21529](/zero-days/microsoft-exchange-server-cve-2023-21529/)
- PaperCut: CVE-2023-27350 and [CVE-2023-27351](/zero-days/papercut-ng-mf-cve-2023-27351/)
- Ivanti Connect Secure and Policy Secure: CVE-2023-46805 and CVE-2024-21887
- ConnectWise ScreenConnect: [CVE-2024-1708](/zero-days/connectwise-screenconnect-cve-2024-1708/) and CVE-2024-1709
- JetBrains TeamCity: CVE-2024-27198 and [CVE-2024-27199](/zero-days/jetbrains-teamcity-cve-2024-27199/)
- SimpleHelp: [CVE-2024-57726](/zero-days/simplehelp-simplehelp-cve-2024-57726/), CVE-2024-57727, and [CVE-2024-57728](/zero-days/simplehelp-simplehelp-cve-2024-57728/)
- CrushFTP: CVE-2025-31161
- Fortra GoAnywhere: CVE-2025-10035
- SmarterMail: CVE-2025-52691 and CVE-2026-23760
- BeyondTrust: CVE-2026-1731

Microsoft also mentions a flaw in SAP NetWeaver, CVE-2025-31324, which the group exploited about a day after it was disclosed. In late 2024 the group attacked Oracle WebLogic servers through a flaw Microsoft could not identify.

### September 2025: GoAnywhere

Microsoft saw the group exploiting CVE-2025-10035 in the GoAnywhere file transfer product on September 11, 2025. Fortra published its advisory a week later. In one environment the attack ended with Medusa ransomware. CyberScoop listed victims in transportation, education, retail, insurance, and manufacturing.

### Early 2026: SmarterMail

The group exploited CVE-2026-23760 in the SmarterMail email server in the week before it was made public. Microsoft suggested that this kind of early access could mean the group has better resources of its own or new help, such as from exploit brokers. It added that the flaw reportedly resembled one already disclosed, and that the group still relies mostly on known flaws.

### August 2026: StormEncryptor and N-central

Microsoft reported on August 7 that the group had started to deploy StormEncryptor on August 2. That was the day N-able released its first fix for CVE-2026-18577, a flaw that lets an attacker bypass sign-in on N-central servers. N-central is used by IT service providers to manage their customers' computers.

Microsoft said the attacks likely began with this flaw but had not confirmed it. N-able first detected an attack on the flaw on July 31. Neither N-able nor Huntress, which investigated break-ins, names an actor, so the N-central attacks as a whole should not be credited to this group. The full record is in [N-central authentication bypasses](/zero-days/n-able-n-central-cve-2026-18577/). The [Able2Shell flaws](/zero-days/n-able-n-central-able2shell-cve-2026-90436/) of November 2026 are a separate matter.

No victim of StormEncryptor has been named in the sources reviewed, and the number of organizations affected has not been disclosed.

## Technical Capabilities

**Getting in.** The group watches for new flaws in systems that face the internet and strikes in the gap between disclosure and patching. After breaking in, it usually leaves a web shell or a remote access program and creates an administrator account.

**Moving around.** It relies on legitimate software that may not look out of place: remote management tools such as Atera, AnyDesk, SimpleHelp, and MeshAgent, and Cloudflare tunnels renamed to look like Windows programs. PsExec, Impacket, and PDQ Deployer help it run commands on many computers. It has also shown that it can attack Linux systems.

**Stealing passwords.** It takes credentials from Windows memory with Impacket or Mimikatz, copies the Active Directory database from domain controllers, and uses a script to recover passwords from Veeam backup software.

**Weakening defenses.** It edits Microsoft Defender settings in the registry and excludes the C: drive from scans, so that the ransomware is not blocked.

**Theft and encryption.** Files are gathered with Bandizip and sent out with Rclone. Victims are then threatened with publication as well as the loss of their files.

**StormEncryptor.** Microsoft says the program is written in C++, adds `.encrypted` to file names, and leaves a note called `!!!README_FIRST!!!.txt` in every folder it scans. The note gives three days to make contact. In these attacks Microsoft saw AnyDesk or SimpleHelp, Advanced IP Scanner, and Mimikatz.

**Defense.** Steps based on Microsoft's advice and the group's methods:

- Patch internet-facing systems within hours or days of a serious fix. If that is not possible, take the system off the internet or put it behind a VPN.
- After patching, check for intrusion. Look for new administrator accounts, web shells, and unexpected remote access tools, since the group may have arrived before the fix.
- Approve a short list of remote management tools, require multifactor authentication for them, and investigate any others.
- Turn on tamper protection so that local administrators cannot change antivirus settings.
- Protect credentials with Credential Guard, and keep backup servers and their passwords separate from the main domain.
- Alert on Rclone, renamed Cloudflare tunnel programs, and new antivirus exclusions.

## Attribution

Almost everything known about the group comes from Microsoft. Recorded Future also calls it China-linked and ties ten vulnerabilities to its attacks with Medusa. No other vendor name was found that is stated to mean the same group.

Microsoft's public list of threat actor names gives the group's origin as China and its category as financially motivated. The Hacker News and The Record also report a link to China. Microsoft's blog post of April 2026 on the group does not mention a country, and none of the sources reviewed explains the evidence for the link. None says that the group works for the Chinese state.

The updated U.S. government advisory on Medusa cites Microsoft's April report. It does not describe Storm-1175 itself, name a country, or mention StormEncryptor. No arrest or charge tied to the group was found.

Medusa has had many affiliates, so an attack with Medusa does not by itself point to Storm-1175. Whether StormEncryptor is used by anyone else is not known.

## MITRE ATT&CK Profile

**Initial Access:** Flaws in internet-facing systems (T1190).

**Persistence:** Web shells (T1505.003) and new administrator accounts (T1136).

**Credential Access:** Windows memory (T1003.001) and the Active Directory database (T1003.003).

**Lateral Movement:** Remote desktop through tunnels (T1021.001) and PDQ Deployer (T1072).

**Command and Control:** Legitimate remote management tools (T1219).

**Defense Impairment:** Changed antivirus settings and exclusions (T1685).

**Exfiltration and Impact:** Rclone (T1567.002) and ransomware (T1486).

## Sources & References

- [Microsoft: Storm-1175 focuses gaze on vulnerable web-facing assets in high-tempo Medusa ransomware operations](https://www.microsoft.com/en-us/security/blog/2026/04/06/storm-1175-focuses-gaze-on-vulnerable-web-facing-assets-in-high-tempo-medusa-ransomware-operations/) — Microsoft, 2026-04-06
- [Microsoft Learn: How Microsoft names threat actors](https://learn.microsoft.com/en-us/unified-secops/microsoft-threat-actor-naming) — Microsoft Learn, 2026-11-12
- [Microsoft Threat Intelligence: Post on Storm-1175 and StormEncryptor](https://bsky.app/profile/threatintel.microsoft.com/post/3msjiybnb252n) — Microsoft Threat Intelligence, 2026-08-07
- [N-able: N-central Security Update – August 10, 2026](https://www.n-able.com/blog/n-central-security-update-august-2-2026) — N-able, 2026-08-10
- [Huntress: Rapid Response: Critical N-able N-central Vulnerability and Active Exploitation](https://huntress.com/blog/n-able-vulnerability-exploitation) — Huntress, 2026-09-06
- [Microsoft: Investigating active exploitation of CVE-2025-10035 GoAnywhere Managed File Transfer vulnerability](https://microsoft.com/en-us/security/blog/2025/10/06/investigating-active-exploitation-of-cve-2025-10035-goanywhere-managed-file-transfer-vulnerability) — Microsoft, 2025-10-06
- [FBI, CISA and HHS: #StopRansomware: Medusa Ransomware (updated advisory AA25-071A)](https://www.ic3.gov/CSA/2026/260818.pdf) — FBI, CISA and HHS, 2026-08-18
- [Recorded Future: H1 2026 Malware and Vulnerability Trends](https://www.recordedfuture.com/research/h1-2026-malware-vulnerability-trends) — Recorded Future, 2026-09-03
- [BleepingComputer: New StormEncryptor ransomware used by former Medusa affiliate](https://www.bleepingcomputer.com/news/security/new-stormencryptor-ransomware-used-by-former-medusa-affiliate/) — BleepingComputer, 2026-08-10
- [The Hacker News: China-Linked Hackers Deploy New StormEncryptor Ransomware, Likely via N-central Flaw](https://thehackernews.com/2026/08/china-linked-hackers-deploy-new.html) — The Hacker News, 2026-08-10
- [The Record: China-linked hackers turning popular cybersecurity tool into ransomware launchpad, Microsoft warns](https://therecord.media/china-hackers-ransomware-microsoft) — The Record, 2026-08-10
- [CyberScoop: Microsoft pins GoAnywhere zero-day attacks to ransomware affiliate Storm-1175](https://cyberscoop.com/microsoft-goanywhere-ransomware-storm-1175/) — CyberScoop, 2025-10-07
