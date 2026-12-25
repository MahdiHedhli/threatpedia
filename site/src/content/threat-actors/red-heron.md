---
name: "Red Heron"
aliases: []
affiliation: "Unknown (suspected Chinese-speaking, per Acronis)"
motivation: "Data Theft"
status: active
country: "Unknown"
firstSeen: "2026"
lastSeen: "2026"
targetSectors:
  - "Industrial Automation"
  - "Energy"
  - "Government"
  - "Technology"
  - "Hospitality"
  - "Financial Services"
targetGeographies:
  - "Taiwan"
  - "Canada"
  - "United States"
  - "Argentina"
  - "Sri Lanka"
tools:
  - "JITTERLY"
  - "SIXZUT"
  - "Adaptix C2"
  - "Hashcat"
mitreMappings:
  - techniqueId: "T1595.002"
    techniqueName: "Vulnerability Scanning"
    tactic: "Reconnaissance"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Acronis reports a scan of 1,386 Gitea servers in seven countries, completed on 2026-07-30."
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Acronis attributes exploitation of CVE-2026-60004 on internet-facing Gitea servers to the group."
  - techniqueId: "T1098.004"
    techniqueName: "SSH Authorized Keys"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Acronis found keys that the group had added to a Canadian victim's authorized_keys file."
  - techniqueId: "T1574.006"
    techniqueName: "Dynamic Linker Hijacking"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Acronis reports that the SIXZUT rootkit registers itself in /etc/ld.so.preload so that other programs load it."
  - techniqueId: "T1014"
    techniqueName: "Rootkit"
    tactic: "Stealth"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Acronis describes SIXZUT hiding files, processes, and network connections."
  - techniqueId: "T1110.002"
    techniqueName: "Password Cracking"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: probable
    evidence: "Acronis reports that Hashcat was installed on the group's staging server to crack password hashes taken from Gitea databases. It gives no results."
  - techniqueId: "T1021.004"
    techniqueName: "SSH"
    tactic: "Lateral Movement"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Acronis reports SSH access with root rights to a storage device in a Taiwanese network."
  - techniqueId: "T1213.003"
    techniqueName: "Code Repositories"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Acronis reports that the group copied hundreds of repositories from one Taiwanese industrial automation company."
  - techniqueId: "T1095"
    techniqueName: "Non-Application Layer Protocol"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Acronis reports that the JITTERLY implant sends encrypted messages over raw TCP."
attributionConfidence: A3
attributionRationale: "Acronis assesses with moderate confidence that Red Heron is a Chinese-speaking actor working in a PRC-linked context, and it links the group to no known actor. GreyNoise assesses a separate cluster that attacked WordPress, Zyxel, and UniFi systems as the same as or related to Red Heron. No government source reviewed names the group."
reviewStatus: "draft_ai"
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
tags:
  - "red-heron"
  - "kapibala"
  - "chinese-speaking"
  - "gitea"
  - "cve-2026-60004"
  - "cve-2026-107441"
  - "cve-2026-63030"
  - "linux-rootkit"
  - "jitterly"
  - "sixzut"
  - "taiwan"
  - "source-code-theft"
sources:
  - url: "https://www.acronis.com/en/tru/posts/red-heron-exploits-gitea-n-day-flaw-in-multinational-campaign-exposing-new-linux-rootkit/"
    publisher: "Acronis Threat Research Unit"
    publisherType: research
    reliability: R1
    publicationDate: "2026-09-13"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.greynoise.io/blog/open-season-on-kapibala-attacker-steals-government-records-wordpress-exploitation"
    publisher: "GreyNoise"
    publisherType: research
    reliability: R1
    publicationDate: "2026-09-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.virlabs.ai/blog/red-heron/"
    publisher: "VirLabs"
    publisherType: research
    reliability: R2
    publicationDate: "2026-09-25"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://blog.gitea.com/release-of-1.27.1/"
    publisher: "Gitea"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-07-27"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2026-60004"
    publisher: "National Vulnerability Database"
    publisherType: government
    reliability: R1
    publicationDate: "2026-08-27"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.zyxel.com/global/en/support/security-advisories/zyxel-security-advisory-for-out-of-bounds-write-vulnerability-in-gs1900-series-switches-11-03-2026"
    publisher: "Zyxel"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-03"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2026-7273"
    publisher: "National Vulnerability Database"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-25"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.helpnetsecurity.com/2026/11/05/zyxel-cve-2026-107441-exploit/"
    publisher: "Help Net Security"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-05"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://industrialcyber.co/ransomware/red-heron-exploits-gitea-rce-flaw-in-multinational-campaign-targeting-industrial-and-government-organizations/"
    publisher: "Industrial Cyber"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-15"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.cybersecuritydive.com/news/china-nexus-steals-thousands-documents-exploitation/830902/"
    publisher: "Cybersecurity Dive"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-21"
    accessDate: "2026-12-25"
    archived: false
---

## Executive Summary

Red Heron is the name that the Acronis Threat Research Unit gave in September 2026 to the operator of a campaign against Gitea, a server for hosting source code. The group started work on an exploit two days after a fix was released. It then copied source code and planted a previously unknown Linux rootkit. Acronis confirmed victims in Canada, Argentina, Taiwan, the United States, and Sri Lanka.

Acronis assesses with moderate confidence that the operator speaks Chinese and works in a context linked to China. It has not tied Red Heron to any known group.

A second set of attacks is linked to Red Heron by assessment only. GreyNoise tracked an actor that exploited WordPress, Zyxel switches, and other products from May 2026. It judges that actor to be "the same or related to" Red Heron. Acronis's report does not make that connection. The two sets of activity are kept apart below.

## Notable Campaigns

### Gitea servers, July and August 2026 (attributed by Acronis)

The group used CVE-2026-60004, a critical flaw that lets a user with write access to a repository run code on the server. Gitea allows open registration by default, so on many servers an outsider could simply create an account. Versions 1.17 through 1.27.0 are affected, and Gitea fixed the flaw in 1.27.1 on 2026-07-27.

This was not a zero-day attack. Acronis gives this order of events:

- **2026-07-28:** The advisory and a public proof of concept appear.
- **2026-07-29:** The group starts adapting that code.
- **2026-07-30:** It finishes a scan of 1,386 Gitea servers in seven countries.
- **Around 2026-07-31:** Hands-on attacks begin. The group also compiles a separate list of 477 systems in Taiwan.
- **2026-08-03:** It runs an automated version against 50 targets in Taiwan.
- **2026-08-04:** Acronis finds the group's exposed staging server, which is the basis for its report.

Records on that server showed confirmed targets in five countries. Acronis counts 11, although its table has 12 rows. They include a Canadian renewable energy company, two US municipal platforms, a US Gitea server with an election-related title, a hotel target in Taiwan, and an Argentine trading firm. The largest theft was from a Taiwanese industrial automation company, where hundreds of repositories were copied. They included software for monitoring and controlling industrial equipment. Data was also taken from a target in Qatar, which is not on Acronis's list of confirmed compromises.

In one Taiwanese network the group gained root on a three-server Proxmox cluster and started backups of its virtual machines. Acronis could not confirm that the backups finished. CISA added the Gitea flaw to its Known Exploited Vulnerabilities (KEV) catalog on 2026-08-25, before Acronis published.

Acronis also found traces of an earlier run against 18 websites, at least 17 of them using Joomla. It could not identify the flaw used.

### WordPress, Zyxel, UniFi, and others (linked by GreyNoise's assessment)

GreyNoise reported this activity on 2026-09-21 under the title Kapibala, a name that also appears in the account names and the web shell path among its indicators. It is confident that everything it saw from 2026-05-07 onward came from one actor. The main attacks were:

| Date (2026) | Target | Reported result |
|---|---|---|
| June 12 | Ubiquiti UniFi OS ([CVE-2026-34908](/zero-days/ubiquiti-unifi-os-cve-2026-34908/) and two related flaws) | A backdoor was sent to targets; no victim count given |
| July 20 | WordPress ([wp2shell](/zero-days/wordpress-core-wp2shell-cve-2026-63030/)) | At least 49 organizations in 29 countries |
| July 30 | Gitea (CVE-2026-60004) | Listed without details; one of the links to Red Heron |
| August 17 | Zyxel GS1900 switches | Data taken from 996 switches in 48 countries |

In the WordPress attacks the actor took at least 18,566 records from an unnamed Western government body. GreyNoise also lists attempts against FlowiseAI, Nuclio, SENAITE, Proxmox, and Palo Alto Networks GlobalProtect, without describing the outcome.

**The Zyxel flaw was first misidentified.** GreyNoise originally named CVE-2026-7273, which Zyxel had disclosed in June, and CISA added that CVE to KEV on 2026-09-21. The security company Binarly then found that the attacker's script used a different, unpatched flaw. GreyNoise corrected its report, and the flaw is now CVE-2026-107441. Help Net Security dates the fix to 2026-10-22, about two months after the attacks that GreyNoise saw. Switches with the June update were therefore still open to the exploit. Zyxel published its advisory on 2026-11-03. It says an attacker on the local network needs no login. Firmware 2.90 Patch 3 fixes the flaw on all ten GS1900 models that the advisory lists.

### Possible earlier use against HestiaCP servers

VirLabs found further samples of the same malware. It links them to break-ins on HestiaCP servers that administrators described on a support forum, the earliest dated 2026-05-21. VirLabs suspects that these are part of the same activity but does not treat that as established. It says its evidence for shared tools is stronger than its evidence that Red Heron was responsible.

## Technical Capabilities

**Fast use of public exploits.** On Gitea the group took public code and turned it into a tool that registers accounts, runs commands, copies repositories, and removes traces. The actor that GreyNoise tracked also attacked a Zyxel flaw that the vendor had not yet fixed.

**JITTERLY.** This Linux implant accepts more than 30 commands. It runs shell commands, moves files, and tunnels traffic into the network. Acronis links its protocol to the open-source Adaptix C2 framework.

**SIXZUT.** This rootkit is carried inside JITTERLY. It loads into other programs through `/etc/ld.so.preload` and changes 15 common library functions. It hides files, processes, and connections, blocks attempts to stop the implant, and restarts it if it dies.

**Persistence and movement.** The group added SSH keys, opened backdoors on TCP ports 48931 and 48932, and used service names that resemble Linux system services. It installed Hashcat to crack password hashes from Gitea databases. In Taiwan it reached a storage device and a virtualization cluster.

**Target selection.** The group's notes, in Simplified Chinese, sort targets by sector and value. Categories include defense, elections, energy, aerospace, telecoms, and government. These show interest, not confirmed victims.

### Defensive priorities

- Update Gitea to a current release. Version 1.27.1 is the minimum for this flaw.
- Turn off open registration, and keep Gitea off the public internet or behind a VPN.
- Review Gitea accounts and repositories created since 2026-07-28. Check logs for calls to the `diffpatch` function and for `/api/v1/metrics` requests with unusual parameters.
- Look for changes to `/etc/ld.so.preload` and for `libglthread.so.2`. Check the disk from a separate, trusted system, because SIXZUT hides these from tools on the live host.
- Audit `authorized_keys` files, and look for Gitea starting shells or download tools.
- If a server was compromised, rebuild it. Replace every key, token, and password it held, including secrets inside repositories.
- Put GS1900 switches on 2.90 Patch 3, change default passwords, and block access to their management page from the internet. GreyNoise says 564 of the 996 switches still had the factory login.

### Published indicators

- Command domain: `981666[.]xyz`, including `s2.981666[.]xyz` (Acronis) and `p3.981666[.]xyz` (GreyNoise)
- Staging server: `72.11.138[.]109` (Acronis)
- JITTERLY, SHA-256 `b441f793c87e54cb7e3f7205e25442aa19920d325cb6af41d2afdc8a0b5cf54f` (Acronis)
- SIXZUT, SHA-256 `28b132ad55bd310bb5cf3ddb4ace580529ad735204a48cf388830d9039843d8e` (Acronis)
- Linked by GreyNoise's assessment: `104.225.153[.]141`, `74.48.66[.]73`, `172.245.247[.]21`

## Attribution

**Who Red Heron is.** Acronis bases its moderate-confidence view on Simplified Chinese in the group's databases and notes, on labels that record Taiwan as part of China, and on the choice of targets. A note on the Taiwan list suggests that someone else supplied it. Together with activity from a separate computer, this leads Acronis to think that several people are involved. Acronis reports no evidence that ties the group to a named agency or to a group already being tracked. No government statement naming Red Heron was found as of 2026-12-25.

**Whether the WordPress and Zyxel attacks are Red Heron.** This is GreyNoise's assessment. It rests on a shared command domain, the same malware family, attacks on Gitea in the same weeks, and similar methods. GreyNoise suspects that its actor speaks Chinese and may work in the UTC+8 time zone. It allows that the two may be related and not identical. A GreyNoise researcher told Cybersecurity Dive that it is not yet clear who benefits from the activity.

**What does not settle the question.** JITTERLY or SIXZUT on a system is not proof of Red Heron, since VirLabs could tie only the tools, not the operator, to the HestiaCP cases. Use of the Gitea flaw proves even less, because working code was public within a day.

## MITRE ATT&CK Profile

### Reconnaissance

T1595.002 - Active Scanning: Vulnerability Scanning: The group scanned 1,386 Gitea servers before attacking.

### Initial Access

T1190 - Exploit Public-Facing Application: It exploited CVE-2026-60004 on servers open to the internet.

### Persistence

T1098.004 - Account Manipulation: SSH Authorized Keys: It added its own keys on a Canadian victim's server.

### Execution

T1574.006 - Hijack Execution Flow: Dynamic Linker Hijacking: SIXZUT uses `/etc/ld.so.preload` to load into other programs.

### Stealth

T1014 - Rootkit: SIXZUT hides the implant's files, processes, and connections.

### Credential Access

T1110.002 - Brute Force: Password Cracking: Hashcat was installed to crack hashes from Gitea databases.

### Lateral Movement

T1021.004 - Remote Services: SSH: The group used SSH to reach a storage device in a Taiwanese network.

### Collection

T1213.003 - Data from Information Repositories: Code Repositories: It copied source code from several victims.

### Command and Control

T1095 - Non-Application Layer Protocol: JITTERLY talks to its server over raw TCP with encrypted messages.

## Sources & References

- [Acronis Threat Research Unit: Red Heron exploits Gitea n-day flaw in multinational campaign, exposing new Linux rootkit](https://www.acronis.com/en/tru/posts/red-heron-exploits-gitea-n-day-flaw-in-multinational-campaign-exposing-new-linux-rootkit/) — Acronis Threat Research Unit, 2026-09-13
- [GreyNoise: Open Season on Kapibala: Attacker Steals Over 18,000 Government Records Through WordPress Exploitation](https://www.greynoise.io/blog/open-season-on-kapibala-attacker-steals-government-records-wordpress-exploitation) — GreyNoise, 2026-09-21
- [VirLabs: Tracing SIXZUT and JITTERLY in the wild](https://www.virlabs.ai/blog/red-heron/) — VirLabs, 2026-09-25
- [Gitea: Gitea 1.27.1 is released](https://blog.gitea.com/release-of-1.27.1/) — Gitea, 2026-07-27
- [National Vulnerability Database: CVE-2026-60004](https://nvd.nist.gov/vuln/detail/CVE-2026-60004) — National Vulnerability Database, 2026-08-27
- [Zyxel: Zyxel security advisory for out-of-bounds write vulnerability in GS1900 series switches](https://www.zyxel.com/global/en/support/security-advisories/zyxel-security-advisory-for-out-of-bounds-write-vulnerability-in-gs1900-series-switches-11-03-2026) — Zyxel, 2026-11-03
- [National Vulnerability Database: CVE-2026-7273](https://nvd.nist.gov/vuln/detail/CVE-2026-7273) — National Vulnerability Database, 2026-10-25
- [Help Net Security: Patched Zyxel GS1900 switches remained open to in-the-wild exploit (CVE-2026-107441)](https://www.helpnetsecurity.com/2026/11/05/zyxel-cve-2026-107441-exploit/) — Help Net Security, 2026-11-05
- [Industrial Cyber: Red Heron exploits Gitea RCE flaw in multinational campaign targeting industrial and government organizations](https://industrialcyber.co/ransomware/red-heron-exploits-gitea-rce-flaw-in-multinational-campaign-targeting-industrial-and-government-organizations/) — Industrial Cyber, 2026-09-15
- [Cybersecurity Dive: China-nexus actor steals thousands of documents in monthslong exploitation campaign](https://www.cybersecuritydive.com/news/china-nexus-steals-thousands-documents-exploitation/830902/) — Cybersecurity Dive, 2026-09-21
