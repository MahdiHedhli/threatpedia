---
name: "Gamaredon"
aliases:
  - "Primitive Bear"
  - "Aqua Blizzard"
  - "ACTINIUM"
  - "DEV-0157"
  - "Armageddon"
  - "Trident Ursa"
  - "Shuckworm"
  - "UAC-0010"
  - "IRON TILDEN"
  - "NastyShrew"
affiliation: "Russia (FSB Center 18)"
motivation: "Espionage"
status: active
country: "Russia"
firstSeen: "2013"
lastSeen: "2026"
targetSectors:
  - "Government"
  - "Military"
  - "Law Enforcement"
  - "Judiciary"
  - "Non-Governmental Organizations"
  - "Critical Infrastructure"
targetGeographies:
  - "Ukraine"
  - "NATO Member States"
tools:
  - "Pterodo (Pteranodon)"
  - "GammaLoad"
  - "GammaSteel"
  - "GammaWorm"
  - "PteroPSDoor"
  - "PteroVDoor"
  - "PteroBox"
  - "PteroLNK"
  - "PteroPaste"
  - "PteroOdd"
  - "PowerPunch"
  - "QuietSieve"
  - "UltraVNC"
mitreMappings:
  - techniqueId: "T1566.001"
    techniqueName: "Spearphishing Attachment"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "ESET counted 35 phishing campaigns in 2025, and MITRE ATT&CK records malicious attachments."
  - techniqueId: "T1091"
    techniqueName: "Replication Through Removable Media"
    tactic: "Lateral Movement"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Symantec and ESET describe malware that copies itself to USB drives."
  - techniqueId: "T1204.002"
    techniqueName: "Malicious File"
    tactic: "Execution"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records Office attachments with macros that the victim has to open."
  - techniqueId: "T1059.001"
    techniqueName: "PowerShell"
    tactic: "Execution"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Symantec describes a PowerShell version of GammaSteel."
  - techniqueId: "T1059.005"
    techniqueName: "Visual Basic"
    tactic: "Execution"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Microsoft and MITRE ATT&CK describe VBScript stages and macros."
  - techniqueId: "T1218.005"
    techniqueName: "Mshta"
    tactic: "Stealth"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records malicious files run with mshta.exe."
  - techniqueId: "T1053.005"
    techniqueName: "Scheduled Task"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Microsoft says the group often relies on scheduled tasks to stay on a machine."
  - techniqueId: "T1547.001"
    techniqueName: "Registry Run Keys / Startup Folder"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "ESET describes Run keys and a downloader placed in the Startup folder through a WinRAR flaw."
  - techniqueId: "T1137"
    techniqueName: "Office Application Startup"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records macros reloaded through Outlook."
  - techniqueId: "T1027.010"
    techniqueName: "Command Obfuscation"
    tactic: "Stealth"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records obfuscated or encrypted scripts."
  - techniqueId: "T1005"
    techniqueName: "Data from Local System"
    tactic: "Collection"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records files collected from infected computers."
  - techniqueId: "T1025"
    techniqueName: "Data from Removable Media"
    tactic: "Collection"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records data taken from newly attached USB drives."
  - techniqueId: "T1567.002"
    techniqueName: "Exfiltration to Cloud Storage"
    tactic: "Exfiltration"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "ESET says cloud storage became the main route for stolen files in 2025."
  - techniqueId: "T1568.001"
    techniqueName: "Fast Flux DNS"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Unit 42 says the group used fast flux DNS."
  - techniqueId: "T1102.003"
    techniqueName: "One-Way Communication"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Unit 42 and MITRE ATT&CK describe Telegram content that gives the current control address."
attributionConfidence: A1
attributionRationale: "On November 4, 2021, the Security Service of Ukraine (SSU) said the group's members were officers of the FSB in occupied Crimea, coordinated by the FSB's 18th Center in Moscow. A Ukrainian court later convicted two members in absentia. MITRE ATT&CK records the same attribution and says independent researchers have supported it."
reviewStatus: draft_ai
generatedBy: dangermouse-bot
generatedDate: 2026-06-20
generation:
  provider: "OpenAI"
  model: "gpt-5.5"
  tool: "codex"
  agent: "dangermouse-bot"
  promptProfile: "magrathea-threat-actor-pilot"
tags:
  - "nation-state"
  - "russia"
  - "fsb"
  - "ukraine"
  - "espionage"
  - "gamaredon"
  - "armageddon"
  - "uac-0010"
sources:
  - url: "https://ssu.gov.ua/en/novyny/sbu-vstanovyla-khakeriv-fsb-yaki-zdiisnyly-ponad-5-tys-kiberatak-na-derzhavni-orhany-ukrainy"
    publisher: "Security Service of Ukraine"
    publisherType: government
    reliability: R1
    publicationDate: "2021-11-04"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://ssu.gov.ua/en/novyny/za-materialamy-sbu-zaochni-tiuremni-vyroky-otrymaly-khakery-fsb-yaki-zdiisnyly-ponad-5-tys-kiberatak-na-derzhavni-orhany-ukrainy"
    publisher: "Security Service of Ukraine"
    publisherType: government
    reliability: R1
    publicationDate: "2024-10-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://attack.mitre.org/groups/G0047/"
    publisher: "MITRE ATT&CK"
    publisherType: research
    reliability: R1
    publicationDate: "2026-10-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://web-assets.esetstatic.com/blog/en/papers/threat-reports/eset-apt-activity-report-q2-2026-q3-2026.pdf"
    publisher: "ESET"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-28"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://web-assets.esetstatic.com/wls/en/papers/white-papers/gamaredon-in-2025.pdf"
    publisher: "ESET"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-06-25"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.eset.com/us/about/newsroom/research/eset-research-gamaredon-and-turla-target-high-profile-ukrainian-entities/"
    publisher: "ESET"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-09-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://symantec-enterprise-blogs.security.com/blog-post/shuckworm-ukraine-gammasteel"
    publisher: "Symantec"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-04-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.security.com/threat-intelligence/shuckworm-russia-ukraine-military"
    publisher: "Symantec"
    publisherType: vendor
    reliability: R1
    publicationDate: "2023-06-15"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://unit42.paloaltonetworks.com/trident-ursa/"
    publisher: "Unit 42"
    publisherType: vendor
    reliability: R1
    publicationDate: "2022-12-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.microsoft.com/en-us/security/blog/2022/02/04/actinium-targets-ukrainian-organizations/"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2022-02-04"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://thehackernews.com/2026/06/gamaredon-exploits-winrar-to-deliver.html?m=0"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-06-02"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.cybersecurity-help.cz/blog/5105.html"
    publisher: "Cybersecurity Help"
    publisherType: media
    reliability: R3
    publicationDate: "2025-12-02"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://therecord.media/six-russian-hackers-sanctioned-european-council-eu-ukraine"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2024-06-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.infosecurity-magazine.com/news/ukraine-exposes-gamaredons-data/"
    publisher: "Infosecurity Magazine"
    publisherType: media
    reliability: R2
    publicationDate: "2023-07-13"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

Gamaredon is a Russian espionage group that attacks Ukraine almost exclusively. It is also known as Aqua Blizzard, Armageddon, Primitive Bear, and Shuckworm. Ukraine's security service, the SSU, says its members are officers of the FSB who work from occupied Crimea. MITRE ATT&CK dates its activity to at least 2013.

The group wants documents, mainly from the Ukrainian government and military. It relies less on hiding than on volume. It sends phishing email constantly, changes its tools and servers often, and spreads through USB drives.

It was still active in 2026, although ESET saw a sharp drop from mid-May to September. ESET suspects that Ukrainian attacks on Crimea may be one reason.

## Notable Campaigns

### 2014-2021: Ukrainian Government

The SSU says the group carried out more than 5,000 cyberattacks on Ukrainian government agencies and critical infrastructure after 2014. The foreign ministry and the economy ministry were hit most often.

### 2022: Full-Scale Invasion

In February 2022, Microsoft reported attacks since October 2021 on government, military, police, courts, and nonprofit groups in Ukraine, along with organizations that coordinate aid and emergency response. Unit 42 later counted more than 500 new domains used by the group in ten months. It also described a failed attempt on August 30, 2022 to break into a large oil refining company in a NATO country.

### 2023: Military Information

Symantec described attacks on Ukrainian security services, military, and government organizations, some lasting up to three months. The attackers looked for reports on deaths of service members, combat, air strikes, weapons stocks, and training. In July 2023, Ukraine's response team, CERT-UA, said the group could steal files within 30 to 50 minutes of infection.

### 2025: Western Military Mission and Work With Turla

In February and March 2025, the group attacked the military mission of a Western country based in Ukraine, probably starting from an infected USB drive. Also from February, ESET saw its tools start or install malware belonging to [Turla](/threat-actors/turla/), another FSB group. ESET has high confidence that the two cooperate.

ESET counted 35 phishing campaigns in 2025, most in the second half of the year. All were aimed at Ukrainian government and military institutions. From September 26, some used a flaw in WinRAR, CVE-2025-8088, to place a downloader in the Windows Startup folder.

### Late 2025: Reported Wiper

The security company ClearSky reported a data-destroying program called GamaWiper. It called this the first destructive operation it had seen from Gamaredon and linked it to the group with moderate confidence. MITRE ATT&CK also records that the group has deleted files and folders on victims' machines.

### 2026: WinRAR and a Worm

In January 2026, Sekoia saw the group still using WinRAR archives, now to deliver a worm called GammaWorm and the file stealer GammaSteel. ESET says that in March, April, and June, Gamaredon again installed a Turla tool, a script that checks a computer before Turla's Kazuar backdoor is added.

## Technical Capabilities

- **Phishing.** Emails carry archives, HTML and HTA files, shortcuts, or Office documents. The group also sends files through messaging apps from stolen accounts.
- **Scripts.** Most of its tools are written in PowerShell and VBScript, and they change often.
- **Spreading.** Some tools replace folders on USB and network drives with malicious shortcuts.
- **Theft.** File stealers search for documents and take screenshots. In 2025 they mostly sent files to commercial cloud storage, with the group's own servers as a fallback.
- **Finding its servers.** Malware reads the current server address from places such as Telegram channels, which makes blocking single domains less useful.

CERT-UA warned that one infected computer may hold 80 to 120 malicious files after about a week, and that it can be infected again if any of them is missed.

## Attribution

On November 4, 2021, the SSU said it had identified members of the group as officers of the FSB in Crimea, including Ukrainians who changed sides in 2014. It said the FSB's 18th Center in Moscow coordinates the work, and it notified five people that they were suspected of treason.

In June 2024, the European Union sanctioned Oleksandr Sklianko and Mykola Chernykh, whom Ukraine had linked to the group. On October 8, 2024, the SSU announced that a Ukrainian court had sentenced two members to 15 years in prison in their absence. The announcement does not name them, and the sentences start only if they are caught.

Security companies use different names for the group. Microsoft, Symantec, and Unit 42 each say that their name for it means Gamaredon. IRON TILDEN and NastyShrew come from the MITRE ATT&CK list of names for the group.

## MITRE ATT&CK Profile

- **Getting in and spreading:** phishing attachments (T1566.001) that the victim opens (T1204.002), and infected USB drives (T1091).
- **Running code:** PowerShell (T1059.001), VBScript (T1059.005), and mshta (T1218.005), with obfuscated commands (T1027.010).
- **Staying in:** scheduled tasks (T1053.005), Run keys and the Startup folder (T1547.001), and Office startup macros (T1137).
- **Theft:** files from local disks (T1005) and USB drives (T1025), sent to cloud storage (T1567.002).
- **Control:** fast flux DNS (T1568.001) and addresses posted on Telegram (T1102.003).

## Sources & References

- [Security Service of Ukraine: SSU Identifies FSB Hackers Responsible for Over 5,000 Cyber Attacks Against Ukraine](https://ssu.gov.ua/en/novyny/sbu-vstanovyla-khakeriv-fsb-yaki-zdiisnyly-ponad-5-tys-kiberatak-na-derzhavni-orhany-ukrainy) — Security Service of Ukraine, 2021-11-04
- [Security Service of Ukraine: Following SSU Investigation, FSB Hackers Sentenced in Absentia for Over 5,000 Cyberattacks on Ukrainian Authorities](https://ssu.gov.ua/en/novyny/za-materialamy-sbu-zaochni-tiuremni-vyroky-otrymaly-khakery-fsb-yaki-zdiisnyly-ponad-5-tys-kiberatak-na-derzhavni-orhany-ukrainy) — Security Service of Ukraine, 2024-10-08
- [MITRE ATT&CK: Gamaredon Group (G0047)](https://attack.mitre.org/groups/G0047/) — MITRE ATT&CK, 2026-10-01
- [ESET: APT Activity Report Q2 2026-Q3 2026](https://web-assets.esetstatic.com/blog/en/papers/threat-reports/eset-apt-activity-report-q2-2026-q3-2026.pdf) — ESET, 2026-10-28
- [ESET: Gamaredon in 2025: Leveraging Tunnels, Workers, Dead Drops, and New Alliances](https://web-assets.esetstatic.com/wls/en/papers/white-papers/gamaredon-in-2025.pdf) — ESET, 2026-06-25
- [ESET: ESET Research: Russian FSB-linked Gamaredon and Turla Team Up to Target High-Profile Ukrainian Entities](https://www.eset.com/us/about/newsroom/research/eset-research-gamaredon-and-turla-target-high-profile-ukrainian-entities/) — ESET, 2025-09-19
- [Symantec: Shuckworm Targets Foreign Military Mission Based in Ukraine](https://symantec-enterprise-blogs.security.com/blog-post/shuckworm-ukraine-gammasteel) — Symantec, 2025-04-10
- [Symantec: Shuckworm: Inside Russia's Relentless Cyber Campaign Against Ukraine](https://www.security.com/threat-intelligence/shuckworm-russia-ukraine-military) — Symantec, 2023-06-15
- [Unit 42: Russia's Trident Ursa (aka Gamaredon APT) Cyber Conflict Operations Unwavering Since Invasion of Ukraine](https://unit42.paloaltonetworks.com/trident-ursa/) — Unit 42, 2022-12-20
- [Microsoft: ACTINIUM Targets Ukrainian Organizations](https://www.microsoft.com/en-us/security/blog/2022/02/04/actinium-targets-ukrainian-organizations/) — Microsoft, 2022-02-04
- [The Hacker News: Gamaredon Exploits WinRAR to Deliver GammaWorm and GammaSteel Against Ukraine](https://thehackernews.com/2026/06/gamaredon-exploits-winrar-to-deliver.html?m=0) — The Hacker News, 2026-06-02
- [Cybersecurity Help: Russia-linked Gamaredon Targets Ukraine with New GamaWiper Malware](https://www.cybersecurity-help.cz/blog/5105.html) — Cybersecurity Help, 2025-12-02
- [The Record: Russian Hackers Sanctioned by European Council for Attacks on EU and Ukraine](https://therecord.media/six-russian-hackers-sanctioned-european-council-eu-ukraine) — The Record, 2024-06-24
- [Infosecurity Magazine: Ukraine's CERT-UA Exposes Gamaredon's Rapid Data Theft Methods](https://www.infosecurity-magazine.com/news/ukraine-exposes-gamaredons-data/) — Infosecurity Magazine, 2023-07-13
