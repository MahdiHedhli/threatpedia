---
campaignId: "TP-CAMP-2026-0009"
title: "Seedworm Cyber-Espionage Campaign Targeting South Korean Electronics and Global Organizations, 2026"
startDate: 2026-02-20
endDate: 2026-03-31
ongoing: false
attackType: "Cyber Espionage"
severity: high
sector: "Electronics Manufacturing"
geography: "South Korea; Global"
threatActor: "Seedworm"
attributionConfidence: A3
reviewStatus: "draft_ai"
confidenceGrade: B
generatedBy: "dangermouse-bot"
generatedDate: 2026-05-14
cves: []
relatedIncidents: []
tags:
  - "seedworm"
  - "muddywater"
  - "iran"
  - "mois"
  - "espionage"
  - "electronics"
  - "south-korea"
  - "state-sponsored"
sources:
  - url: "https://www.security.com/threat-intelligence/iran-seedworm-electronics"
    publisher: "Symantec"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-05-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://thehackernews.com/2026/05/muddywater-uses-dll-side-loading-in.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-05-26"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.ic3.gov/CSA/2022/220224.pdf"
    publisher: "Federal Bureau of Investigation"
    publisherType: government
    reliability: R1
    publicationDate: "2022-02-24"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1059.001"
    techniqueName: "PowerShell"
    tactic: "Execution"
    attackVersion: "v19"
    confidence: confirmed
    evidence: "Symantec describes PowerShell scripts used for reconnaissance and screenshots on the South Korean victim's computer."
  - techniqueId: "T1574.001"
    techniqueName: "DLL"
    tactic: "Execution"
    attackVersion: "v19"
    confidence: confirmed
    evidence: "Symantec reports that signed programs from Fortemedia (fmapp.exe) and SentinelOne (sentinelmemoryscanner.exe) were used to load malicious DLLs."
  - techniqueId: "T1547.001"
    techniqueName: "Registry Run Keys / Startup Folder"
    tactic: "Persistence"
    attackVersion: "v19"
    confidence: confirmed
    evidence: "Symantec reports a randomly named value in the user's Run registry key that started fmapp.exe at logon."
  - techniqueId: "T1003.002"
    techniqueName: "Security Account Manager"
    tactic: "Credential Access"
    attackVersion: "v19"
    confidence: confirmed
    evidence: "Symantec reports that the SAM, SECURITY, and SYSTEM registry hives were saved with reg save."
  - techniqueId: "T1056.002"
    techniqueName: "GUI Input Capture"
    tactic: "Credential Access"
    attackVersion: "v19"
    confidence: confirmed
    evidence: "Symantec describes a tool that shows a fake Windows password prompt and saves what the user types."
  - techniqueId: "T1113"
    techniqueName: "Screen Capture"
    tactic: "Collection"
    attackVersion: "v19"
    confidence: confirmed
    evidence: "Symantec reports that a PowerShell script, sp.ps1, was used to take screenshots."
  - techniqueId: "T1105"
    techniqueName: "Ingress Tool Transfer"
    tactic: "Command and Control"
    attackVersion: "v19"
    confidence: confirmed
    evidence: "Symantec reports that tools were downloaded from 179.43.177[.]220 on port 8080 and from timetrakr[.]cloud."
  - techniqueId: "T1567"
    techniqueName: "Exfiltration Over Web Service"
    tactic: "Exfiltration"
    attackVersion: "v19"
    confidence: confirmed
    evidence: "Symantec reports that data was uploaded with curl to sendit[.]sh, a public file-transfer service."
---

## Executive Summary

Seedworm, an Iranian espionage group also known as [MuddyWater](/threat-actors/muddywater/), broke into a major South Korean electronics manufacturer in February 2026. The attackers were active there for about a week, from February 20 to February 27. They stole credentials and sent data out through a public file-transfer service. Symantec, which found the activity, has not named the company or said what the data was.

The intrusion was part of a wider campaign. Symantec says the group reached at least nine organizations in nine countries on four continents in the first quarter of 2026. Other targets included government agencies and an international airport in the Middle East, manufacturers in Southeast Asia, a financial services provider in Latin America, and educational institutions.

A joint advisory by U.S. and UK agencies in 2022 identified MuddyWater as part of Iran's Ministry of Intelligence and Security (MOIS). That advisory predates this campaign and gives background on the group only.

## Technical Analysis

### Hiding Behind Signed Programs

The attackers ran two legitimate, signed programs to load their own malicious code:

| Signed program | Vendor | Malicious file loaded |
| --- | --- | --- |
| `fmapp.exe` | Fortemedia | `fmapp.dll` |
| `sentinelmemoryscanner.exe` | SentinelOne | `sentinelagentcore.dll` |

This does not mean either vendor was breached. Both malicious files contained ChromElevator, a tool that can take passwords, cookies, and payment card data from Chromium-based browsers. Symantec does not say which browser data was taken. It believes the programs were restarted later to keep a network tunnel (SOCKS5) open.

### Automation

Much of the activity was started by `node.exe`, the program that runs Node.js scripts. Symantec found a Node.js script embedded in an XML file on the computer. Commands ran at nearly fixed intervals, which suggests automation. Symantec says the group had earlier used Deno, a similar tool.

### Stealing Credentials

The attackers used several methods in a short time:

- Copies of the Windows registry hives that hold password data.
- A fake Windows password prompt that saved the user's entry to `C:\ProgramData\lopa.txt`.
- A tool that abuses Kerberos, the Windows network login system, to gain higher privileges.

## Attack Chain

These stages describe the South Korean intrusion.

### Stage 1: Initial Access Unknown

Symantec could not determine how the attackers got in, or how `node.exe` reached the computer.

### Stage 2: Reconnaissance and Tool Download

On February 20, PowerShell commands gathered information about the system. Tools were downloaded from `179.43.177[.]220` on port 8080. On February 22, the attackers fetched a screenshot script from a second host, `timetrakr[.]cloud`.

### Stage 3: Malicious Code and Persistence

The signed programs loaded the malicious files. A randomly named entry in the user's `Run` registry key started `fmapp.exe` at every logon.

### Stage 4: Credential Theft

The attackers used the methods described above. The last attempts Symantec saw were on February 26.

### Stage 5: Data Theft

On February 22, the attackers uploaded data to `sendit[.]sh`, a public file-transfer service, using `curl.exe`.

## MITRE ATT&CK Mapping

| Technique | Use in this campaign |
| --- | --- |
| T1059.001 - PowerShell | Reconnaissance and screenshot scripts |
| T1574.001 - DLL | Signed Fortemedia and SentinelOne programs loaded malicious DLLs |
| T1547.001 - Registry Run Keys / Startup Folder | A `Run` key entry restarted `fmapp.exe` at logon |
| T1003.002 - Security Account Manager | SAM, SECURITY, and SYSTEM hives saved with `reg save` |
| T1056.002 - GUI Input Capture | Fake Windows password prompt |
| T1113 - Screen Capture | The `sp.ps1` script |
| T1105 - Ingress Tool Transfer | Downloads from two attacker-run hosts |
| T1567 - Exfiltration Over Web Service | Uploads to `sendit[.]sh` |

## Timeline

### 2026-02-20 — Intrusion Begins

Symantec sees the first malicious activity at the South Korean manufacturer.

### 2026-02-22 — Data Sent Out

The attackers return, download a screenshot script, and upload data.

### 2026-02-26 — Final Credential Theft

After a gap of about 36 hours, the attackers steal credentials again and download their tools again.

### 2026-02-27 — Last Activity Seen

`fmapp.exe` is started one more time.

### 2026-05-12 — Symantec Report

Symantec publishes its findings.

## Remediation & Mitigation

### Indicators From Symantec

SHA-256 hashes:

- `c6182fd01b14d84723e3c9d11bc0e16b34de6607ccb8334fc9bb97c1b44f0cde` - `fmapp.dll`
- `0c9b911935a3705b0ad569446804d80026feb6db3884aeb240b6c76e9b8cf139` - `sentinelagentcore.dll`
- `74ab3838ebed7054b2254bf7d334c80c8b2cfec4a97d1706723f8ea55f11061f` - privilege escalation tool
- `3ee7dab4ae4f6d4f16dfabb6f38faef370411a9fc00ff035844e54703b99600a` - registry credential extractor
- `bee79c3302b1a7afc0952842d14eff83a604ef00bfdae525176c16c80b2045f7` - registry credential extractor
- `d587959841a763669279ad831b8f0379f6a7b037dffc19deab5d41f37f8b5ffc` - fake password prompt
- `b21c802775df0c0d82c8cfde299084abc624898b10258db641b820172a0ba29a` - SOCKS5 proxy tool

Attacker-run hosts:

- `179.43.177[.]220`
- `timetrakr[.]cloud`

Symantec's report lists more addresses without saying what they were used for. It also lists hashes for the two signed programs, which are legitimate files that can appear on clean computers.

### What to Look For

- `fmapp.exe` or `sentinelmemoryscanner.exe` running from an unusual folder, especially one inside a user's profile.
- `node.exe` starting command shells or PowerShell on computers where it is not normally used.
- `reg save` commands that copy the SAM, SECURITY, or SYSTEM hives.
- Uploads to `sendit[.]sh`. It is a public service, so a connection alone does not prove an intrusion.

If any of these are found, reset the credentials used on that computer, including passwords saved in browsers.

### General Defenses

The 2022 joint advisory recommends multifactor authentication, limits on administrator rights, application control, up-to-date antivirus software, prompt patching, and phishing training.

Correction, 2026-12-24: this page used to describe the file-transfer service as attacker infrastructure and credited some of its own advice, including PowerShell logging, to the 2022 advisory. Both errors have been fixed.

## Sources & References

- [Symantec: Seedworm: Iran-Linked Hackers Breached Korean Electronics Maker in Global Spying Campaign](https://www.security.com/threat-intelligence/iran-seedworm-electronics) — Symantec, 2026-05-12
- [The Hacker News: MuddyWater Uses DLL Side-Loading in Espionage Campaign Targeting 9 Countries](https://thehackernews.com/2026/05/muddywater-uses-dll-side-loading-in.html) — The Hacker News, 2026-05-26
- [Federal Bureau of Investigation: Iranian Government-Sponsored Actors Conduct Cyber Operations Against Global Government and Commercial Networks](https://www.ic3.gov/CSA/2022/220224.pdf) — Federal Bureau of Investigation, 2022-02-24
