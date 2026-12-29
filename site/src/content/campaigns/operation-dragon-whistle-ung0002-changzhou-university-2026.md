---
campaignId: "TP-CAMP-2026-0349"
title: "Operation Dragon Whistle UNG0002 Spear-Phishing Campaign"
startDate: 2026-04-06
endDate: 2026-05-19
ongoing: false
attackType: "Spear-phishing"
severity: medium
sector: "Education / Higher Education"
geography: "China"
threatActor: "UNG0002"
attributionConfidence: A3
reviewStatus: draft_ai
confidenceGrade: C
generatedBy: dangermouse-bot
generatedDate: 2026-06-06
generation:
  provider: openai
  model: gpt-5.3-spark
  tool: codex
  agent: dangermouse-bot
  promptProfile: threatpedia-pipeline-article
cves: []
relatedIncidents: []
tags:
  - operation-dragon-whistle
  - ung0002
  - spear-phishing
  - cobalt-strike
  - bandizip
  - dll-side-loading
  - education-sector
sources:
  - url: "https://www.seqrite.com/blog/operation-dragon-whistle-ung002-targets-chinese-academia-via-weaponized-institutional-lure"
    publisher: "Seqrite"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-05-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.seqrite.com/blog/ung0002-espionage-campaigns-south-asia/"
    publisher: "Seqrite"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-07-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://news.risky.biz/risky-bulletin-microsoft-ends-sms-mfa-for-personal-accounts/"
    publisher: "Risky Bulletin"
    publisherType: media
    reliability: R2
    publicationDate: "2026-05-22"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://pe.cczu.edu.cn/2026/0428/c309a414600/page.htm"
    publisher: "Changzhou University"
    publisherType: government
    reliability: R1
    publicationDate: "2026-04-28"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1566.001"
    techniqueName: "Spearphishing Attachment"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Seqrite analyzed a phishing email with a ZIP attachment named as Changzhou University's 2026 fitness testing notice."
  - techniqueId: "T1204.002"
    techniqueName: "Malicious File"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Seqrite says the infection starts when the recipient opens a shortcut file from the ZIP archive."
  - techniqueId: "T1036.007"
    techniqueName: "Double File Extension"
    tactic: "Stealth"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Seqrite reports a .pdf.lnk file shown with a PDF icon."
  - techniqueId: "T1059.005"
    techniqueName: "Visual Basic"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Seqrite says the shortcut ran a VBScript file, chromedo.vbs, that opened the decoy PDF and started Bandizip.exe."
  - techniqueId: "T1574.001"
    techniqueName: "DLL"
    tactic: "Stealth"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Seqrite says a legitimate Bandizip.exe loaded the attackers' ark.x64.dll from the same folder."
  - techniqueId: "T1622"
    techniqueName: "Debugger Evasion"
    tactic: "Stealth"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Seqrite lists IsDebuggerPresent and CheckRemoteDebuggerPresent checks in the malicious DLL."
  - techniqueId: "T1497"
    techniqueName: "Virtualization/Sandbox Evasion"
    tactic: "Stealth"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Seqrite describes timing checks and a search for running analysis tools before the payload is decrypted."
  - techniqueId: "T1071.001"
    techniqueName: "Web Protocols"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: probable
    evidence: "Seqrite maps the Cobalt Strike Beacon's traffic to this technique and says the Beacon sets a User-Agent before contacting its server."
---

## Executive Summary

Operation Dragon Whistle is Seqrite's name for a phishing campaign aimed at students and faculty of Changzhou University in China. Seqrite published its analysis on May 20, 2026. The email carried a fake copy of a real university notice about the national student fitness test, a subject that matters to students because failing can affect graduation.

Opening the attachment started a chain that ended with Cobalt Strike Beacon, a commercial remote-control tool often abused by attackers, running only in memory. Seqrite did not report how many people received the email or whether any computer at the university was compromised.

Seqrite attributes the campaign to a group it calls UNG0002, with medium-high confidence. All technical findings here come from Seqrite. The university's own page confirms only that the real notice exists.

## Technical Analysis

**The lure.** Changzhou University's School of Physical Education published a notice on April 28, 2026, about make-up fitness tests for students in the 2022 and 2023 intakes. Seqrite describes the decoy PDF as a faithful copy of the official testing notice, including staff names, phone numbers, and a chat group number.

**The email.** It came from an account at 163.com, a free Chinese mail service, not from a university address. The attached ZIP file was named as the final version of the 2026 testing notice.

**The archive.** The visible item looked like a PDF but was a Windows shortcut ending in `.pdf.lnk`. The other files sat inside four nested folders named to look like macOS system data.

**The loader.** The attackers included a legitimate copy of the Bandizip archive program and placed a malicious library, `ark.x64.dll`, beside it. Bandizip loaded that library when it started. The library then checked for debuggers and for tools such as Wireshark, Procmon, and Fiddler, and stopped if it found any.

**The payload.** If the checks passed, the library decrypted the next stage in memory. Seqrite says that stage interfered with AMSI and ETW, two Windows features that security products use to see what programs do, and then loaded the Beacon.

**Infrastructure.** The Beacon contacted `60.205.186[.]162`, an Alibaba Cloud address to which `lysander[.]asia` resolved. Seqrite says the server had been active since April 6, 2026, and was still live on May 19.

## Attack Chain

### Stage 1: Phishing Email

The recipient gets an email with a ZIP file that appears to hold the fitness testing notice.

### Stage 2: Shortcut and Script

Opening the shortcut uses `explorer.exe` to run a script named `chromedo.vbs`. The script shows the decoy PDF, waits 800 milliseconds, and starts Bandizip from a hidden folder.

### Stage 3: Malicious Library

Bandizip loads `ark.x64.dll`, which runs its checks for analysis tools.

### Stage 4: Cobalt Strike in Memory

The library decrypts and runs the next stage, which loads the Beacon. The Beacon then tries to reach its control server.

## MITRE ATT&CK Mapping

- **T1566.001 (Spearphishing Attachment):** a ZIP file posing as a university notice.
- **T1204.002 (Malicious File):** the recipient has to open the shortcut.
- **T1036.007 (Double File Extension):** the shortcut's name ends in `.pdf.lnk`.
- **T1059.005 (Visual Basic):** `chromedo.vbs` opens the decoy and starts Bandizip.
- **T1574.001 (DLL):** Bandizip loads the malicious `ark.x64.dll`.
- **T1622 (Debugger Evasion):** the library checks for debuggers.
- **T1497 (Virtualization/Sandbox Evasion):** the library checks timing and running analysis tools.
- **T1071.001 (Web Protocols):** Seqrite's mapping for the Beacon's control traffic.

### Attribution

Seqrite bases its link to UNG0002 mainly on similarities with Operation Cobalt Whisper, an earlier campaign it dates to May through September 2024. Both used malicious shortcuts, VBScript, and Cobalt Strike on Chinese cloud hosting. It also found about 20 files that abuse Bandizip in the same way, and shortcuts that share machine identifiers.

Seqrite's reports do not agree on where the group is based. In July 2025 it assessed with high confidence that UNG0002 came from South-East Asia and focused on espionage against targets in China, Hong Kong, and Pakistan, though the same report elsewhere says South Asia. Its 2026 report instead says mail and domain settings place the group's operations in China. The group's origin should be treated as unsettled. Risky Bulletin repeated Seqrite's findings and is not independent confirmation. No government attribution was found as of 2026-12-24.

## Timeline

### 2026-04-06 — Control Server Active

This is the earliest date Seqrite gives for the infrastructure. It does not say when the phishing emails were sent.

### 2026-04-28 — Real Notice Published

Changzhou University posts its notice about make-up fitness tests.

### 2026-05-19 — Server Still Live

Seqrite's last recorded observation of the control server. No source says when the campaign ended.

### 2026-05-20 — Public Report

Seqrite publishes its analysis.

## Remediation & Mitigation

Seqrite's report gives indicators but no recommendations. The steps below are general advice based on the chain it describes.

- Block or quarantine email attachments that contain shortcut (`.lnk`) or script files, including inside ZIP archives.
- Don't rely on the file name shown in Windows. A shortcut's `.lnk` ending stays hidden even when file extensions are turned on, so `notice.pdf.lnk` can look like `notice.pdf`. Check the file type in the file's properties or in the Type column.
- Tell students and staff to open testing, grading, and graduation notices from the university's website, not from an email attachment.
- Alert when `explorer.exe` starts a VBScript file, or when Bandizip runs from an unusual folder and loads `ark.x64.dll` from it.
- Search logs for `60.205.186[.]162` and `lysander[.]asia`, starting from April 6, 2026. The server was last reported live in May, and a cloud address can pass to another customer, so confirm any match with other evidence.
- Compare suspect files with the SHA-256 hashes in Seqrite's report.
- If a computer ran the shortcut, isolate it and capture its memory before shutting it down, because the final payload is not written to disk.

## Sources & References

- [Seqrite: Operation Dragon Whistle: UNG0002 Targets Chinese Academia via Weaponized Institutional Lure](https://www.seqrite.com/blog/operation-dragon-whistle-ung002-targets-chinese-academia-via-weaponized-institutional-lure) — Seqrite, 2026-05-20
- [Seqrite: UNG0002: Regional Threat Operations Tracked Across Multiple Asian Jurisdictions](https://www.seqrite.com/blog/ung0002-espionage-campaigns-south-asia/) — Seqrite, 2025-07-16
- [Risky Bulletin: Microsoft ends SMS MFA for personal accounts](https://news.risky.biz/risky-bulletin-microsoft-ends-sms-mfa-for-personal-accounts/) — Risky Bulletin, 2026-05-22
- [Changzhou University: Notice on make-up tests for the 2026 National Student Physical Health Standards (in Chinese)](https://pe.cczu.edu.cn/2026/0428/c309a414600/page.htm) — Changzhou University, 2026-04-28
