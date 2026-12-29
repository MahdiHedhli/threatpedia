---
campaignId: "TP-CAMP-2019-0001"
title: "Operation Triangulation iOS Spyware Campaign"
startDate: 2019-01-01
endDate: 2023-06-01
ongoing: false
attackType: "Mobile Spyware / Zero-Click Exploitation"
severity: high
sector: "Technology / Cross-Sector"
geography: "Global"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: "draft_ai"
confidenceGrade: B
generatedBy: "dangermouse-bot"
generatedDate: 2026-05-18
cves:
  - "CVE-2023-32434"
  - "CVE-2023-32435"
  - "CVE-2023-38606"
  - "CVE-2023-41990"
relatedIncidents: []
tags:
  - "operation-triangulation"
  - "ios"
  - "zero-click"
  - "imessage"
  - "spyware"
  - "mobile"
  - "kaspersky"
  - "apple"
  - "coruna"
sources:
  - url: "https://securelist.com/operation-triangulation/109842/"
    publisher: "Kaspersky Securelist"
    publisherType: vendor
    reliability: R1
    publicationDate: "2023-06-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://securelist.com/triangledb-triangulation-implant/110050/"
    publisher: "Kaspersky Securelist"
    publisherType: vendor
    reliability: R1
    publicationDate: "2023-06-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://securelist.com/triangulation-validators-modules/110847/"
    publisher: "Kaspersky Securelist"
    publisherType: vendor
    reliability: R1
    publicationDate: "2023-10-23"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://securelist.com/operation-triangulation-catching-wild-triangle/110916/"
    publisher: "Kaspersky Securelist"
    publisherType: vendor
    reliability: R1
    publicationDate: "2023-10-26"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://securelist.com/operation-triangulation-the-last-hardware-mystery/111669/"
    publisher: "Kaspersky Securelist"
    publisherType: vendor
    reliability: R1
    publicationDate: "2023-12-27"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://support.apple.com/en-us/103837"
    publisher: "Apple"
    publisherType: vendor
    reliability: R1
    publicationDate: "2023-06-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2023-41990"
    publisher: "National Vulnerability Database"
    publisherType: government
    reliability: R1
    publicationDate: "2026-06-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2023-32434"
    publisher: "National Vulnerability Database"
    publisherType: government
    reliability: R1
    publicationDate: "2026-06-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2023-38606"
    publisher: "National Vulnerability Database"
    publisherType: government
    reliability: R1
    publicationDate: "2026-06-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2023-32435"
    publisher: "National Vulnerability Database"
    publisherType: government
    reliability: R1
    publicationDate: "2026-06-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://attack.mitre.org/campaigns/C0054"
    publisher: "MITRE ATT&CK"
    publisherType: research
    reliability: R1
    publicationDate: "2026-07-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://therecord.media/russia-accusses-us-of-hacking-apple-devices-to-spy-on-diplomats"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2023-06-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.kaspersky.com/about/press-releases/kaspersky-identifies-coruna-exploit-kit-as-updated-version-of-operation-triangulation-framework"
    publisher: "Kaspersky"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-03-26"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://thehackernews.com/2026/03/coruna-ios-kit-reuses-2023.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-03-26"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://support.apple.com/en-us/HT213841"
    publisher: "Apple"
    publisherType: vendor
    reliability: R1
    publicationDate: "2023-07-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/apple-updates-older-ios-versions-to-patch-coruna-exploits/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-03-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://techcrunch.com/2026/03/10/us-military-contractor-likely-built-iphone-hacking-tools-used-by-russian-spies-in-ukraine/"
    publisher: "TechCrunch"
    publisherType: media
    reliability: R2
    publicationDate: "2026-03-10"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1203"
    techniqueName: "Exploitation for Client Execution"
    tactic: "Execution"
    attackVersion: "v19"
    confidence: confirmed
    evidence: "Kaspersky describes an iMessage attachment that iOS processed without any action by the user."
  - techniqueId: "T1068"
    techniqueName: "Exploitation for Privilege Escalation"
    tactic: "Privilege Escalation"
    attackVersion: "v19"
    confidence: confirmed
    evidence: "Kaspersky says a kernel exploit that reused CVE-2023-32434 and CVE-2023-38606 gained root privileges."
  - techniqueId: "T1070"
    techniqueName: "Indicator Removal"
    tactic: "Stealth"
    attackVersion: "v19"
    confidence: confirmed
    evidence: "Kaspersky says the attack deleted the original message and its attachment."
  - techniqueId: "T1555.001"
    techniqueName: "Keychain"
    tactic: "Credential Access"
    attackVersion: "v19"
    confidence: confirmed
    evidence: "Kaspersky says TriangleDB could copy credentials from the device keychain."
  - techniqueId: "T1082"
    techniqueName: "System Information Discovery"
    tactic: "Discovery"
    attackVersion: "v19"
    confidence: confirmed
    evidence: "Kaspersky says a checking program collected device details before the spyware was installed."
  - techniqueId: "T1123"
    techniqueName: "Audio Capture"
    tactic: "Collection"
    attackVersion: "v19"
    confidence: confirmed
    evidence: "Kaspersky describes a separate module that recorded from the microphone for about three hours by default."
  - techniqueId: "T1005"
    techniqueName: "Data from Local System"
    tactic: "Collection"
    attackVersion: "v19"
    confidence: confirmed
    evidence: "Kaspersky says modules took data from SMS, WhatsApp, and Telegram databases on the device."
  - techniqueId: "T1105"
    techniqueName: "Ingress Tool Transfer"
    tactic: "Command and Control"
    attackVersion: "v19"
    confidence: confirmed
    evidence: "Kaspersky says later stages of the attack and extra modules were downloaded from the attackers' servers."
---

## Executive Summary

Operation Triangulation was a spying campaign against iPhones that needed no action from the victim. An invisible iMessage was enough. Kaspersky found it on the phones of its own employees and published its first report on June 1, 2023. The oldest traces date from 2019.

The attack combined four flaws that were unknown to Apple at the time: CVE-2023-41990, CVE-2023-32434, CVE-2023-38606, and CVE-2023-32435. It installed spyware called TriangleDB, which could copy files, passwords, and location data. Add-on modules recorded sound and took messages from chat apps.

All four flaws are fixed, but the attack code has a successor. In March 2026, Kaspersky said that Coruna, an iPhone attack kit now used by several groups, is an updated version of the same framework. Coruna reaches iOS versions up to 17.2.1, so the 2023 updates alone are no longer enough.

Neither Kaspersky nor MITRE ATT&CK names those responsible.

## Technical Analysis

Kaspersky described the order of the attack in December 2023. It was built for iOS versions up to 16.2.

1. **CVE-2023-41990.** An iMessage attachment exploits a flaw in how iOS handles TrueType fonts.
2. **CVE-2023-32434.** An integer overflow in the kernel gives access to the device's physical memory.
3. **CVE-2023-38606.** The attack writes to hardware registers that Kaspersky could not find in any public documentation. This bypasses a memory protection built into Apple's chips. Kaspersky concluded that the registers belong to the graphics processor.
4. **CVE-2023-32435.** A hidden Safari window opens a web page that checks the victim and then exploits the browser.
5. **The kernel flaws again.** CVE-2023-32434 and CVE-2023-38606 are used a second time to gain full control and load the spyware.

**Two checks before the spyware.** A script on the web page identified the browser. It drew a triangle and measured the result, which gave the campaign its name. A second program then listed running processes and installed apps, looked for signs of jailbreaking, and deleted traces of the attack.

**TriangleDB.** The spyware ran only in memory and had 24 commands. A restart removed it, but the attackers could send a new iMessage. Without a restart, it removed itself after 30 days unless the attackers extended the period.

**Modules.** These recorded from the microphone, tracked the location, copied the keychain, and read data from SMS, WhatsApp, and Telegram.

### Attribution

On June 1, 2023, Russia's FSB said that U.S. intelligence had hacked thousands of Apple phones and that Apple worked with the National Security Agency. It gave no technical details. Apple said it had never worked with any government to insert a backdoor into its products, and the NSA declined to comment.

Russia's computer security agency said that the indicators in both reports matched. Kaspersky said it could not confirm all of the FSB's findings and did not attribute the campaign.

Kaspersky believes that the same author wrote the kernel exploits in Triangulation and Coruna. That concerns the developer of the code, not the people who used it.

In March 2026, TechCrunch reported that two former employees of the U.S. defense contractor L3Harris said its Trenchant division had developed at least part of Coruna. The company did not respond to TechCrunch. Kaspersky's Boris Larin told the outlet that Kaspersky had not been able to attribute Triangulation, and that use of the same flaws is not enough to do so.

## Attack Chain

### Stage 1: Invisible Message

The device receives an iMessage with a harmful attachment and processes it without showing anything.

### Stage 2: Exploits

The attack uses the four flaws, by way of a hidden Safari window, to gain full control.

### Stage 3: Checks and Cleanup

The attackers confirm that the device is a real target and delete the original message.

### Stage 4: Spyware

TriangleDB starts in memory and contacts the attackers' server.

### Stage 5: Collection

Commands and modules gather files, passwords, messages, sound, and location.

## MITRE ATT&CK Mapping

MITRE ATT&CK lists this campaign (C0054) under its separate set of mobile techniques. The closest enterprise techniques are used here.

### Execution

T1203 - Exploitation for Client Execution: Kaspersky describes an iMessage attachment that iOS processed without any action by the user.

### Privilege Escalation

T1068 - Exploitation for Privilege Escalation: Kaspersky says a kernel exploit that reused CVE-2023-32434 and CVE-2023-38606 gained root privileges.

### Stealth

T1070 - Indicator Removal: Kaspersky says the attack deleted the original message and its attachment.

### Credential Access

T1555.001 - Keychain: Kaspersky says TriangleDB could copy credentials from the device keychain.

### Discovery

T1082 - System Information Discovery: Kaspersky says a checking program collected device details before the spyware was installed.

### Collection

T1123 - Audio Capture: Kaspersky describes a separate module that recorded from the microphone for about three hours by default.

T1005 - Data from Local System: Kaspersky says modules took data from SMS, WhatsApp, and Telegram databases on the device.

### Command and Control

T1105 - Ingress Tool Transfer: Kaspersky says later stages of the attack and extra modules were downloaded from the attackers' servers.

## Timeline

### 2019 — Oldest Traces

Kaspersky later found signs of infection from this year.

### 2023-06-01 — Disclosure

Kaspersky reported the campaign. It had noticed suspicious traffic from iPhones on its corporate Wi-Fi network. The FSB made its accusations the same day.

### 2023-06-21 — First Fixes Announced

Apple released iOS 16.5.1 with a fix for CVE-2023-32434 and credited Kaspersky researchers. Kaspersky published its analysis of TriangleDB.

### 2023-06-23 — Known Exploited List

CISA added CVE-2023-32434 and CVE-2023-32435 to its Known Exploited Vulnerabilities catalog. CVE-2023-38606 followed on July 26, 2023, and CVE-2023-41990 on January 8, 2024.

### 2023-07-24 — Last of the Four Flaws Fixed

Apple released iOS 16.6 with a fix for CVE-2023-38606 and again credited Kaspersky researchers.

### 2023-10 — Checks and Modules Described

Kaspersky explained how the attackers vetted targets and how its researchers captured the spyware.

### 2023-12-27 — Full Attack Order Published

Kaspersky described all the steps, including the undocumented hardware feature.

### 2026-03-11 — Coruna Fixes for Older Devices

Apple released iOS 15.8.7 and 16.7.15 for devices that stay on older versions.

### 2026-03-26 — Link to Coruna

Kaspersky said that Coruna is an updated version of the Triangulation framework. The Hacker News reported its use by a surveillance company's customer, in attacks on visitors to websites in Ukraine, and in a mass campaign that used fake gambling and cryptocurrency sites.

## Remediation & Mitigation

**Install the latest iOS version.** The NVD lists these first fixed versions:

- **CVE-2023-41990:** iOS 16.3 and 15.7.8
- **CVE-2023-32435:** iOS 16.4 and 15.7.7
- **CVE-2023-32434:** iOS 16.5.1 and 15.7.7
- **CVE-2023-38606:** iOS 16.6 and 15.7.8

These are minimums for the 2023 attack only. Kaspersky says Apple has also fixed the flaws used by Coruna, and advises updating at once. For devices that cannot run a current version, Apple released iOS 15.8.7 and 16.7.15 in March 2026 with fixes for flaws that Coruna uses.

**Use Lockdown Mode if you may be a target.** Kaspersky researcher Boris Larin recommended it, along with updates, in the discussion of Coruna.

**Know the warning sign.** The 2023 malware could block iOS updates, which then failed with an error message. If you suspect an infection, get expert help before you erase the phone, because backups can hold evidence. Kaspersky's `triangle_check` tool examines device backups for traces.

**For organizations:** require current iOS versions, and keep records of network connections from phones. Kaspersky found the campaign in its network traffic, not on the devices.

Correction, 2026-12-24: until this date the page said that iOS 16.6 was the first version to fix CVE-2023-41990 and that iOS 16.5.1 was the first to fix CVE-2023-32435. Both had been fixed earlier. The page also listed the flaws in the wrong order and treated the 2023 updates as sufficient.

## Sources & References

- [Kaspersky Securelist: Operation Triangulation: iOS devices targeted with previously unknown malware](https://securelist.com/operation-triangulation/109842/) — Kaspersky Securelist, 2023-06-01
- [Kaspersky Securelist: Dissecting TriangleDB, a Triangulation spyware implant](https://securelist.com/triangledb-triangulation-implant/110050/) — Kaspersky Securelist, 2023-06-21
- [Kaspersky Securelist: The outstanding stealth of Operation Triangulation](https://securelist.com/triangulation-validators-modules/110847/) — Kaspersky Securelist, 2023-10-23
- [Kaspersky Securelist: How to catch a wild triangle](https://securelist.com/operation-triangulation-catching-wild-triangle/110916/) — Kaspersky Securelist, 2023-10-26
- [Kaspersky Securelist: Operation Triangulation: The last (hardware) mystery](https://securelist.com/operation-triangulation-the-last-hardware-mystery/111669/) — Kaspersky Securelist, 2023-12-27
- [Apple: About the security content of iOS 16.5.1 and iPadOS 16.5.1](https://support.apple.com/en-us/103837) — Apple, 2023-06-21
- [National Vulnerability Database: CVE-2023-41990](https://nvd.nist.gov/vuln/detail/CVE-2023-41990) — National Vulnerability Database, 2026-06-17
- [National Vulnerability Database: CVE-2023-32434](https://nvd.nist.gov/vuln/detail/CVE-2023-32434) — National Vulnerability Database, 2026-06-17
- [National Vulnerability Database: CVE-2023-38606](https://nvd.nist.gov/vuln/detail/CVE-2023-38606) — National Vulnerability Database, 2026-06-17
- [National Vulnerability Database: CVE-2023-32435](https://nvd.nist.gov/vuln/detail/CVE-2023-32435) — National Vulnerability Database, 2026-06-17
- [MITRE ATT&CK: Operation Triangulation, Campaign C0054](https://attack.mitre.org/campaigns/C0054) — MITRE ATT&CK, 2026-07-31
- [The Record: Russia accuses US of hacking thousands of Apple devices to spy on diplomats](https://therecord.media/russia-accusses-us-of-hacking-apple-devices-to-spy-on-diplomats) — The Record, 2023-06-01
- [Kaspersky: Kaspersky identifies Coruna exploit kit as updated version of Operation Triangulation framework](https://www.kaspersky.com/about/press-releases/kaspersky-identifies-coruna-exploit-kit-as-updated-version-of-operation-triangulation-framework) — Kaspersky, 2026-03-26
- [The Hacker News: Coruna iOS Kit Reuses 2023 Triangulation Exploit Code in Recent Mass Attacks](https://thehackernews.com/2026/03/coruna-ios-kit-reuses-2023.html) — The Hacker News, 2026-03-26
- [Apple: About the security content of iOS 16.6 and iPadOS 16.6](https://support.apple.com/en-us/HT213841) — Apple, 2023-07-24
- [SecurityWeek: Apple Updates Legacy iOS Versions to Patch Coruna Exploits](https://www.securityweek.com/apple-updates-older-ios-versions-to-patch-coruna-exploits/) — SecurityWeek, 2026-03-12
- [TechCrunch: US military contractor likely built iPhone hacking tools used by Russian spies in Ukraine](https://techcrunch.com/2026/03/10/us-military-contractor-likely-built-iphone-hacking-tools-used-by-russian-spies-in-ukraine/) — TechCrunch, 2026-03-10
