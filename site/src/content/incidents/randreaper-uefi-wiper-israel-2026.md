---
eventId: TP-2026-0505
title: "RandReaper Wiper Used Against Israeli Manufacturer Targets Computers Before Windows Starts"
date: 2026-03-31
attackType: "Sabotage / Wiper"
severity: high
sector: "Construction & Manufacturing"
geography: "Israel"
threatActor: "Rusty Boots"
attributionConfidence: A4
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "stryker-handala-wiper-2026"
  - "check-point-gateway-php2shell-esxi-wiper-attacks-2026"
  - "shamoon-saudi-aramco-wiper-attack-2012"
tags:
  - "randreaper"
  - "rusty-boots"
  - "wiper"
  - "uefi"
  - "secure-boot"
  - "israel"
  - "iran-aligned"
  - "destructive-malware"
  - "manufacturing"
  - "eset"
sources:
  - url: "https://www.eset.com/blog/en/research/randreaper-uefi-wiper-targets-israeli-company/"
    publisher: "ESET"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-16"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.eset.com/us/about/newsroom/research/eset-research-randreaper-uefi-wiper-targets-israeli-company/"
    publisher: "ESET"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-16"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://eset.com/blog/en/research/eset-apt-activity-report-q4-2025-q1-2026/"
    publisher: "ESET"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-05-28"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://therecord.media/hackers-target-israeli-company-with-military-ties-iran"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-16"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://cyberscoop.com/eset-randreaper-uefi-wiper-malware-israeli-firm-iran-aligned/"
    publisher: "CyberScoop"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-16"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/randreaper-uefi-data-wiper-poses-as-windows-chkdsk-while-erasing-drives/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-16"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.helpnetsecurity.com/2026/12/17/randreaper-uefi-wiper-israeli-firm/"
    publisher: "Help Net Security"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-17"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1542.003"
    techniqueName: "Bootkit"
    tactic: "Stealth"
    attack-version: "v19"
    confidence: confirmed
    evidence: "ESET says the installer was written to replace the boot files on the EFI System Partition. A bug stopped it from finding that partition."
  - techniqueId: "T1561.001"
    techniqueName: "Disk Content Wipe"
    tactic: "Impact"
    attack-version: "v19"
    confidence: probable
    evidence: "ESET says the malware is built to overwrite attached drives. It has not confirmed that wiping completed on the victim's computers."
  - techniqueId: "T1491.001"
    techniqueName: "Internal Defacement"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The installer sets a Hebrew-language image as the desktop wallpaper, whether or not the rest of the installation works."
  - techniqueId: "T1082"
    techniqueName: "System Information Discovery"
    tactic: "Discovery"
    attack-version: "v19"
    confidence: confirmed
    evidence: "ESET says the installer checks whether the computer uses UEFI or older BIOS firmware, and the wiper checks for a processor feature it needs."
---

## Summary

In March 2026, attackers placed a previously unknown data wiper on several computers at an Israeli construction and device manufacturing company. ESET described the malware, which it named RandReaper, on December 16, 2026. It is designed to run before Windows starts, from UEFI, the firmware layer that boots modern computers.

**ESET has not confirmed that any drives were wiped.** Its researchers found the wiper on multiple machines, but not in the places from which the attackers meant it to start. They do not know how, or whether, it was run successfully. A bug in the installer stopped it from putting the wiper in position.

RandReaper has no valid digital signature. Secure Boot, which is on by default on most Windows 10 and 11 devices, should therefore block it. ESET saw no sign that the attackers got around that protection.

ESET calls the attackers Rusty Boots and suspects that they are aligned with Iran. It could not link them to any known group.

## Technical Analysis

RandReaper has two parts, both written in the Rust programming language.

**The installer.** This Windows program poses as an Outlook installer. It checks which type of firmware the computer uses and then takes one of two paths:

- On older BIOS systems, it is built to overwrite the main disk and replace the startup record with a message.
- On UEFI systems, it is meant to replace the normal boot files with the wiper. A coding error prevented it from finding the partition that holds those files, so it skipped this step.

In both cases, it changes the desktop wallpaper to an image with a Hebrew message.

**The wiper.** If started, it is designed to overwrite every drive the firmware can see, including removable ones, with random data. It relies on a processor feature to generate that data and does nothing to the drives if the feature is missing. While it works, it shows a fake Windows disk-check screen. When it ends, it shows a closing message with a drawing of a pig.

**Why the two parts matter.** Some descriptions say the malware writes zeros and others say it writes random data. They refer to different paths: the BIOS path uses zeros and the UEFI path uses random data. Neither shows that a drive was actually wiped.

ESET judged the attackers' testing to be poor, but said the malware could still have worked in the right conditions. It also said the case shows that attacking the startup process does not always require advanced skills.

## Attack Chain

### Stage 1: Initial access

Unknown. ESET could not determine how the attackers entered the company's network.

### Stage 2: Deployment

The installer and the wiper were found on multiple computers inside the network. How they were distributed has not been published.

### Stage 3: Failed installation

On UEFI systems, the installer could not place the wiper in the startup location. Copies were later found in unrelated folders, such as users' desktops. ESET thinks the attackers may have noticed the failure and copied the files by hand.

### Stage 4: Intended destruction

The aim was to make computers unusable. The installer changes the wallpaper even when the rest of the installation fails, so the coding error did not block that step. Whether the wiping routine ran is not known.

## Impact Assessment

ESET has not named the company or published the number of computers affected, the amount of data lost, or the length of any disruption. None of the sources reviewed carries a statement from the company or from Israeli officials.

ESET says the victim is not a major defense contractor or a critical supplier. It appears to give indirect support to Israeli military operations, which ESET believes is why it was chosen. Smaller suppliers can therefore become targets because of the customers they serve.

The likely effect of a successful run would be loss of all data on attached drives and a computer that no longer starts. Recovery would depend on offline backups and reinstallation.

## Attribution

ESET is cautious. It uses the name Rusty Boots for the attackers and describes them as a suspected Iran-aligned actor. Its reasons are the choice of target and technical similarities to destructive tools used by Iran-aligned groups. It has not tied the activity to a known group or a state agency. No government attribution was found.

One feature points the other way. ESET researcher Martin Smolár told CyberScoop that Iran-aligned groups are not usually seen attacking the stages before the operating system loads. He added that the design still fits their capabilities.

The Hebrew text and images suggest ideological hostility as part of the motive, according to ESET. No claim of responsibility is mentioned in the sources reviewed.

CyberScoop noted that the timing is close to the March 2026 [wiper attack on Stryker](/incidents/stryker-handala-wiper-2026/), which was claimed by the Iran-linked group Handala. It said it is unclear whether the two share malware.

## Timeline

### 2026-03 (middle of the month) — Rusty Boots first seen

ESET first notices the group targeting the company with a wiper that attacks the startup process. ESET's text does not say clearly whether this was RandReaper. Help Net Security describes it as an earlier tool.

### 2026-03 (late in the month) — RandReaper deployed

The wiper is placed on multiple computers at the company. ESET gives no exact day.

### 2026-05-28 — First public mention

ESET's regular report on state-aligned groups lists Rusty Boots as an unattributed cluster and mentions a wiper that attacks the startup process.

### 2026-12-16 — Full analysis published

ESET publishes the technical details, file hashes, and its assessment of the attackers.

## Remediation & Mitigation

ESET recommends four measures:

- Turn on Secure Boot wherever the hardware supports it. This should stop RandReaper from starting on UEFI systems.
- Install firmware updates promptly.
- Retire hardware that no longer receives support.
- Watch for unexpected changes to the startup files and the EFI System Partition, the small disk area that holds them.

Secure Boot does not cover the installer's path on older BIOS systems, because that part runs inside Windows. Standard measures against malware on Windows apply there.

General advice against destructive attacks also fits this case:

- Keep backups that cannot be reached from the main network, and test restoring full computers from them.
- Treat an unexpected wallpaper change on several computers as a sign of active intrusion. Isolate them before they restart.
- Check whether any computers in the fleet have Secure Boot turned off or still start in older BIOS mode.

**File indicators published by ESET:**

| File name | SHA-1 | ESET detection name |
|---|---|---|
| `uefi_eraser.efi` | `EED5DD20BA44C51D284A76604C30A731B0907B01` | EFI/Diskcoder.RandReaper.A |
| `Outlook_Installer.exe` | `F0900A55ABBC0CEACA9954127BC3BA60309AD3C6` | Win64/Diskcoder.RandReaper.A |

## Sources & References

- [ESET: RandReaper: UEFI wiper targets an Israeli company](https://www.eset.com/blog/en/research/randreaper-uefi-wiper-targets-israeli-company/) — ESET, 2026-12-16
- [ESET: ESET Research: Iran-aligned threat group targets an Israeli company with military ties](https://www.eset.com/us/about/newsroom/research/eset-research-randreaper-uefi-wiper-targets-israeli-company/) — ESET, 2026-12-16
- [ESET: ESET APT Activity Report Q4 2025–Q1 2026](https://eset.com/blog/en/research/eset-apt-activity-report-q4-2025-q1-2026/) — ESET, 2026-05-28
- [The Record: Hackers target Israeli company with military ties in destructive cyberattack](https://therecord.media/hackers-target-israeli-company-with-military-ties-iran) — The Record, 2026-12-16
- [CyberScoop: ESET identifies new wiper malware targeting Israeli critical infrastructure](https://cyberscoop.com/eset-randreaper-uefi-wiper-malware-israeli-firm-iran-aligned/) — CyberScoop, 2026-12-16
- [BleepingComputer: RandReaper UEFI data wiper poses as Windows CHKDSK while erasing drives](https://www.bleepingcomputer.com/news/security/randreaper-uefi-data-wiper-poses-as-windows-chkdsk-while-erasing-drives/) — BleepingComputer, 2026-12-16
- [Help Net Security: Iran-aligned hackers use destructive UEFI malware on Israeli firm with military ties](https://www.helpnetsecurity.com/2026/12/17/randreaper-uefi-wiper-israeli-firm/) — Help Net Security, 2026-12-17
