---
name: "Kimsuky"
aliases:
  - "APT43"
  - "Black Banshee"
  - "Velvet Chollima"
  - "Emerald Sleet"
  - "THALLIUM"
  - "TA406"
  - "TA427"
  - "Springtail"
  - "Earth Kumiho"
  - "PatheticSlug"
affiliation: "North Korea (Reconnaissance General Bureau)"
motivation: "Espionage"
status: active
country: "North Korea"
firstSeen: "2012"
lastSeen: "2026"
targetSectors:
  - "Government"
  - "Think Tanks"
  - "Education"
  - "Media"
  - "Research"
  - "Business Services"
  - "Manufacturing"
  - "Defense"
  - "Technology"
targetGeographies:
  - "South Korea"
  - "Japan"
  - "United States"
  - "Europe"
  - "Russia"
tools:
  - "BabyShark"
  - "Gomir"
  - "TRANSLATEXT"
  - "MailFetch"
  - "NodeLinkRAT"
  - "QuasarRAT"
  - "AnyDesk (abused)"
  - "Mimikatz"
mitreMappings:
  - techniqueId: "T1583.001"
    techniqueName: "Domains"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Mandiant says the group registers domains with stolen personal information. MITRE ATT&CK records domains that imitate targets and trusted services."
  - techniqueId: "T1586.002"
    techniqueName: "Email Accounts"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records compromised email accounts used to send phishing messages."
  - techniqueId: "T1598.003"
    techniqueName: "Spearphishing Link"
    tactic: "Reconnaissance"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "The FBI describes emails with QR codes that led to a fake Google login page in 2025."
  - techniqueId: "T1566.001"
    techniqueName: "Spearphishing Attachment"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records emails with Word, Excel, and HWP files, and with zipped shortcut files."
  - techniqueId: "T1566.002"
    techniqueName: "Spearphishing Link"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "JPCERT/CC describes emails with links to an archive on cloud storage, seen in Japan in October 2026."
  - techniqueId: "T1684.001"
    techniqueName: "Impersonation"
    tactic: "Stealth"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "The FBI describes messages that posed as a foreign advisor, an embassy employee, and a think tank employee."
  - techniqueId: "T1204.002"
    techniqueName: "Malicious File"
    tactic: "Execution"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "JPCERT/CC describes a shortcut file disguised with a PDF icon."
  - techniqueId: "T1204.004"
    techniqueName: "Malicious Copy and Paste"
    tactic: "Execution"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "AhnLab and MITRE ATT&CK record ClickFix lures that get victims to paste and run malicious code."
  - techniqueId: "T1053.005"
    techniqueName: "Scheduled Task"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "JPCERT/CC describes a scheduled task that runs a PowerShell script to start AnyDesk."
  - techniqueId: "T1176.001"
    techniqueName: "Browser Extensions"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records Chrome extensions used to infect victims and steal passwords and cookies."
  - techniqueId: "T1114.003"
    techniqueName: "Email Forwarding Rule"
    tactic: "Collection"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "A 2023 U.S. and South Korean advisory says the group sets victims' accounts to forward all email to an address it controls."
  - techniqueId: "T1219"
    techniqueName: "Remote Access Tools"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "JPCERT/CC describes abuse of AnyDesk to control infected computers."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Mandiant says the group steals and launders cryptocurrency to pay for its infrastructure."
attributionConfidence: A1
attributionRationale: "The U.S. Treasury sanctioned Kimsuky in November 2023 as subordinate to North Korea's Reconnaissance General Bureau and listed APT43, Emerald Sleet, Velvet Chollima, TA406, and Black Banshee as industry names for it. A joint U.S. and South Korean advisory of June 2023 makes the same link to the bureau."
reviewStatus: "draft_ai"
generatedBy: "dangermouse-bot"
generatedDate: 2026-05-13
tags:
  - "nation-state"
  - "north-korea"
  - "dprk"
  - "espionage"
  - "kimsuky"
  - "apt43"
  - "korean-peninsula"
  - "nuclear"
  - "quishing"
sources:
  - url: "https://home.treasury.gov/news/press-releases/jy1938"
    publisher: "U.S. Department of the Treasury"
    publisherType: government
    reliability: R1
    publicationDate: "2023-11-30"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.ic3.gov/CSA/2023/230601.pdf"
    publisher: "FBI"
    publisherType: government
    reliability: R1
    publicationDate: "2023-06-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.ic3.gov/CSA/2026/260108.pdf"
    publisher: "FBI"
    publisherType: government
    reliability: R1
    publicationDate: "2026-01-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://attack.mitre.org/groups/G0094/"
    publisher: "MITRE ATT&CK"
    publisherType: research
    reliability: R1
    publicationDate: "2026-07-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/apt43-north-korea-cybercrime-espionage/"
    publisher: "Mandiant"
    publisherType: vendor
    reliability: R1
    publicationDate: "2023-03-28"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://therecord.media/kimsuky-north-korea-espionage-groupware-companies"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-22"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://blogs.jpcert.or.jp/en/2026/12/kimsuky.html"
    publisher: "JPCERT/CC"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://asec.ahnlab.com/en/97207/"
    publisher: "AhnLab"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-18"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

Kimsuky, also known as APT43 or Emerald Sleet, is a North Korean cyber-espionage group active since at least 2012. The United States says it is subordinate to the Reconnaissance General Bureau (RGB), North Korea's main foreign intelligence service.

The group wants to know what other countries think and plan about the Korean Peninsula, nuclear policy, and sanctions. It targets governments, think tanks, universities, and journalists in South Korea, Japan, the United States, Europe, and Russia. Most of its attacks start with a convincing email from someone the target might expect to hear from.

Kimsuky was active throughout 2026. The FBI warned about its phishing with QR codes in January. Researchers reported attacks on South Korean software companies in July, and Japan's computer emergency response team described attacks on Japanese organizations in October.

## Notable Campaigns

### 2014 — Korea Hydro & Nuclear Power

MITRE ATT&CK says Kimsuky was assessed to be responsible for the 2014 compromise of Korea Hydro & Nuclear Power, which runs South Korea's nuclear plants.

### 2018-2023 — Espionage Paid for With Stolen Cryptocurrency

Mandiant has tracked the group as APT43 since 2018. It said in 2023 that the group steals and launders enough cryptocurrency to buy its own infrastructure. It spends stolen coins on rented computing power and uses that to mine new coins with no link to the theft. For most of 2021, the group shifted its attention to health organizations, probably because of the pandemic.

### 2023 — Fake Journalists and Scholars

In June 2023, U.S. and South Korean agencies warned that the group posed as reporters, academics, think tank researchers, and officials. After building trust, the hackers sent malicious documents or links. They also set hacked accounts to forward all email to themselves.

### 2025 — QR Code Phishing

The FBI described four attacks in May and June 2025. Emails that seemed to come from a foreign advisor, an embassy employee, a think tank employee, and conference organizers contained QR codes. Scanning a code moves the target from a protected work computer to a phone. One code led to a fake Google login page.

### 2025-2026 — South Korean Software Vendors

The Record reported in July 2026, citing the South Korean security company ENKI WhiteHat, that Kimsuky had compromised makers of workplace collaboration software in 2025 and early 2026. One was breached through a flaw in its mail server, another by tricking an employee. The hackers altered the vendors' login pages to collect passwords. The Gomir backdoor was found on the server of one vendor's customer.

### October 2026 — Japan

JPCERT/CC described emails sent to organizations in Japan in October 2026. They linked to an archive on cloud storage that held a shortcut file posing as a PDF. Opening it installed scripts that started AnyDesk, a legitimate remote access program, and gave the hackers control of the computer.

### November 2026 — Policy, AI, and Blockchain Targets

AhnLab said that in November 2026 the group targeted policy and security specialists and companies in AI, blockchain, and logistics. It used ClickFix pages, which trick people into running a command themselves, and malware called NodeLinkRAT.

## Technical Capabilities

**Impersonation.** The group invents people and copies real ones, especially in diplomacy and defense. It uses stolen personal information to open accounts and register domains.

**Account theft.** The FBI says stolen session tokens let the group get around multifactor authentication without causing failed-login alerts. The group then uses the hacked mailbox to send more phishing. MITRE ATT&CK also records malicious Chrome extensions that steal passwords and cookies.

**Remote control.** Besides its own malware, the group abuses ordinary remote access programs, including AnyDesk and a modified TeamViewer.

**Defense.** The FBI's advice and the methods above suggest these steps:

- Confirm unexpected requests through a second channel, above all before scanning a QR code or signing in.
- Use phishing-resistant multifactor authentication.
- Manage the phones that staff use for work, and check the links behind QR codes.
- Look for mail forwarding rules that nobody can explain.
- Block remote access programs that the organization does not use.

## Attribution

On November 30, 2023, the U.S. Treasury sanctioned Kimsuky as an entity controlled by the North Korean government and subordinate to the RGB. It gave APT43, Emerald Sleet, Velvet Chollima, TA406, and Black Banshee as industry names for the group. A joint advisory by U.S. and South Korean agencies in June 2023 also placed the group under the RGB and listed Thallium as another name.

The remaining names come from MITRE ATT&CK, which lists TA427, Springtail, Earth Kumiho, and PatheticSlug for the same group. It tracks Kimsuky separately from [APT37](/threat-actors/apt37-reaper/), [APT38](/threat-actors/apt38/), and [Lazarus Group](/threat-actors/lazarus-group/).

## MITRE ATT&CK Profile

**Reconnaissance**: QR codes and links that collect passwords (T1598.003).

**Resource Development**: Look-alike domains (T1583.001) and hacked email accounts (T1586.002).

**Initial Access**: Phishing attachments (T1566.001) and links (T1566.002).

**Stealth**: Posing as real people and institutions (T1684.001).

**Execution**: Malicious files (T1204.002) and commands that victims paste themselves (T1204.004).

**Persistence**: Scheduled tasks (T1053.005) and browser extensions (T1176.001).

**Collection**: Email forwarding rules (T1114.003).

**Command and Control**: Remote access tools (T1219).

**Impact**: Cryptocurrency theft (T1657).

## Sources & References

- [U.S. Department of the Treasury: Treasury Targets DPRK's International Agents and Illicit Cyber Intrusion Group](https://home.treasury.gov/news/press-releases/jy1938) — U.S. Department of the Treasury, 2023-11-30
- [FBI: North Korea Using Social Engineering to Enable Hacking of Think Tanks, Academia, and Media](https://www.ic3.gov/CSA/2023/230601.pdf) — FBI, 2023-06-01
- [FBI: North Korean Kimsuky Actors Leverage Malicious QR Codes in Spearphishing Campaigns Targeting U.S. Entities](https://www.ic3.gov/CSA/2026/260108.pdf) — FBI, 2026-01-08
- [MITRE ATT&CK: Kimsuky (G0094)](https://attack.mitre.org/groups/G0094/) — MITRE ATT&CK, 2026-07-31
- [Mandiant: APT43: North Korean Group Uses Cybercrime to Fund Espionage Operations](https://cloud.google.com/blog/topics/threat-intelligence/apt43-north-korea-cybercrime-espionage/) — Mandiant, 2023-03-28
- [The Record: New Kimsuky campaign compromised South Korean software vendors](https://therecord.media/kimsuky-north-korea-espionage-groupware-companies) — The Record, 2026-07-22
- [JPCERT/CC: Kimsuky Attacks Targeting Japanese Organizations in 2026](https://blogs.jpcert.or.jp/en/2026/12/kimsuky.html) — JPCERT/CC, 2026-12-08
- [AhnLab: November 2026: Major APT Group Trends](https://asec.ahnlab.com/en/97207/) — AhnLab, 2026-12-18
