---
exploitId: TP-EXP-2026-0001
title: BlueHammer — Microsoft Defender Local Privilege Escalation
cve: CVE-2026-33825
type: Privilege Escalation
platform: "Microsoft Defender Antimalware Platform before 4.18.26030.3011"
severity: high
status: patched
isZeroDay: true
cisaKev: true
reviewStatus: draft_ai
generatedBy: dangermouse-bot
generatedDate: 2026-04-27
relatedIncidents:
  - "bluehammer-windows-defender-zero-day-2026"
relatedActors: []
tags:
  - "bluehammer"
  - "windows-lpe"
  - "windows-defender"
  - "zero-day"
  - "public-poc"
  - "patched"
  - "toctou"
  - "path-confusion"
  - "cisa-kev"
  - "ransomware"
  - "nightmare-eclipse"
disclosedDate: 2026-04-03
patchDate: 2026-04-14
researcher: "Nightmare Eclipse, also known as Chaotic Eclipse (public disclosure); Zen Dodd and Yuanpei XU (HUST) with Diffract (credited by Microsoft)"
confirmedBy: "Microsoft (vulnerability); Huntress and CISA (exploitation)"
sources:
  - url: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-33825
    publisher: Microsoft Security Response Center
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-04-30"
    accessDate: "2026-12-24"
    archived: false
  - url: https://nvd.nist.gov/vuln/detail/CVE-2026-33825
    publisher: National Vulnerability Database
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-24"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.huntress.com/blog/nightmare-eclipse-intrusion
    publisher: Huntress
    publisherType: research
    reliability: R1
    publicationDate: "2026-04-20"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.bleepingcomputer.com/news/security/disgruntled-researcher-leaks-bluehammer-windows-zero-day-exploit/
    publisher: BleepingComputer
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-06"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.bleepingcomputer.com/news/microsoft/microsoft-april-2026-patch-tuesday-fixes-167-flaws-2-zero-days/
    publisher: BleepingComputer
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-14"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.bleepingcomputer.com/news/security/recently-leaked-windows-zero-days-now-exploited-in-attacks/
    publisher: BleepingComputer
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-17"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.bleepingcomputer.com/news/security/microsoft-warns-of-new-defender-zero-days-exploited-in-attacks/
    publisher: BleepingComputer
    publisherType: media
    reliability: R2
    publicationDate: "2026-05-21"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.bleepingcomputer.com/news/security/cisa-windows-bluehammer-flaw-now-exploited-by-ransomware-gangs/
    publisher: BleepingComputer
    publisherType: media
    reliability: R2
    publicationDate: "2026-06-30"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1068"
    techniqueName: "Exploitation for Privilege Escalation"
    tactic: "Privilege Escalation"
    attack-version: v19
    confidence: confirmed
    evidence: "Microsoft says the flaw can give a local attacker SYSTEM privileges, and Huntress saw the BlueHammer exploit used in an intrusion."
  - techniqueId: "T1003.002"
    techniqueName: "Security Account Manager"
    tactic: "Credential Access"
    attack-version: v19
    confidence: probable
    evidence: "BleepingComputer quotes analyst Will Dormann as saying the exploit gives access to the Security Account Manager database, which holds local password hashes."
---

## Severity Assessment

- **Exploitability**: 6/10 — The attacker must already be able to run code on the computer. Exploit code is public, but analyst Will Dormann said that the flaw is not easy to exploit.
- **Impact**: 8/10 — Microsoft says a successful attacker can gain SYSTEM privileges, the highest level on Windows. The CVSS 3.1 score is 7.8 (High).
- **Weaponization Risk**: 9/10 — The exploit was used before the fix, and CISA says ransomware attackers now use the flaw.
- **Patch Urgency**: 9/10 — The fix installs automatically by default, so any system without it has an update problem that needs attention.
- **Detection Coverage**: 6/10 — Microsoft Defender has a detection for the exploit, and Huntress has published indicators from one intrusion.

## Summary

BlueHammer is the public name of an exploit for a flaw in Microsoft Defender, tracked as CVE-2026-33825. It lets an attacker who already has a basic account on a Windows computer gain SYSTEM privileges.

A researcher who uses the names Nightmare Eclipse and Chaotic Eclipse published the exploit code in early April 2026, before a fix existed. The researcher was unhappy with how Microsoft had handled the disclosure, but BleepingComputer said it was unclear what led to the release. Microsoft fixed the flaw on April 14, 2026. Huntress traced use of the exploit to April 10.

CISA added the flaw to its Known Exploited Vulnerabilities (KEV) catalog on April 22, 2026, with a federal deadline of May 6. On June 30, BleepingComputer reported that CISA had updated the entry to say ransomware attackers use the flaw. No ransomware group has been named. At that time, Microsoft's advisory still did not list the flaw as exploited.

### Fixed Version

| Component | Last affected version | First fixed version |
|---|---|---|
| Microsoft Defender Antimalware Platform | 4.18.26020.6 | 4.18.26030.3011 |

This version fixes only BlueHammer. It is still open to [CVE-2026-45498](/zero-days/microsoft-defender-cve-2026-45498/), another exploited flaw, which Microsoft fixed in platform version 4.18.26040.7. Defender's scanning engine has its own version number and its own exploited flaw, [CVE-2026-41091](/zero-days/microsoft-defender-cve-2026-41091/). Update both parts to the newest versions available.

## Exploit Chain

Microsoft describes the cause only as access control that is not detailed enough (CWE-1220). The rest comes from researchers who tested the public exploit.

### Stage 1: Existing Access

The attacker needs to run code on the computer first. In the intrusion Huntress described, someone had probably signed in to the victim's FortiGate SSL VPN with a stolen account.

### Stage 2: Race and Path Confusion

According to Dormann, the exploit combines a timing flaw with confusion over file paths.

### Stage 3: Password Database

The exploit gives access to the Security Account Manager (SAM) database, which holds the password hashes of local accounts.

### Stage 4: Higher Privileges

With that access, the attacker can reach SYSTEM privileges. On Windows Server, Dormann said, the result is elevated administrator rights.

The exploit does not always work. The researcher said that the published code has bugs, and in the case Huntress described, Defender blocked the file and the attacker got no password data.

## Detection Guidance

1. Check the platform version on every endpoint. In Windows Security, open Virus & threat protection, Settings, and About, then read "Antimalware Client Version."
2. Find out why any system has an old version. Updates normally arrive automatically, so an old version can mean that updates are failing or blocked.
3. Search Defender alerts for `Exploit:Win32/DfndrPEBluHmr.BZ`.
4. Look for programs started from user folders such as Pictures and Downloads, followed by commands that list privileges, saved credentials, or domain groups. Huntress saw this pattern.
5. Review VPN logs for one account signing in from several countries within a short time.
6. Treat any BlueHammer alert as a sign of an active intruder, even if the exploit was blocked.

## Indicators of Compromise

Huntress published these indicators from one intrusion in April 2026. The attacker also used the RedSun and UnDefend tools in that intrusion.

| Indicator | Meaning |
|---|---|
| `C:\Users\[user]\Pictures\FunnyApp.exe` | BlueHammer exploit |
| `Exploit:Win32/DfndrPEBluHmr.BZ` | Defender's detection name for it |
| `agent.exe -server staybud.dpdns[.]org:443 -hide` | Tunneling tool that Huntress calls BeigeBurrow |
| `a2b6c7a9c4490df70de3cdbfa5fc801a3e1cf6a872749259487e354de2876b7c` | SHA-256 of `agent.exe` |
| `78.29.48[.]29`, `212.232.23[.]69`, `179.43.140[.]214` | Source addresses of the unauthorized VPN sessions |

The indicators listed here before 2026-12-24 were general behaviors, and they have been replaced with the published ones above.

## Disclosure Timeline

### 2026-04-03 — Exploit Published

The researcher releases the BlueHammer code. This is BleepingComputer's date. Huntress gives April 2.

### 2026-04-10 — First Known Use

Defender blocks the exploit on a computer that Huntress later investigates.

### 2026-04-14 — Fix Released

Microsoft publishes CVE-2026-33825 and platform version 4.18.26030.3011.

### 2026-04-17 — Attacks Reported

BleepingComputer reports that Huntress has seen BlueHammer, RedSun, and UnDefend used in attacks.

### 2026-04-22 — Added to the KEV Catalog

CISA lists the flaw as exploited, with a federal deadline of May 6, 2026. BleepingComputer gives May 7.

### 2026-06-30 — Ransomware Use Reported

BleepingComputer reports that CISA has marked the flaw as used in ransomware attacks.

## Sources & References

- [Microsoft Security Response Center: Microsoft Defender Elevation of Privilege Vulnerability](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-33825) — Microsoft Security Response Center, 2026-04-30
- [National Vulnerability Database: CVE-2026-33825 Detail](https://nvd.nist.gov/vuln/detail/CVE-2026-33825) — National Vulnerability Database, 2026-07-24
- [Huntress: Nightmare-Eclipse Tooling Seen in Real-World Intrusion](https://www.huntress.com/blog/nightmare-eclipse-intrusion) — Huntress, 2026-04-20
- [BleepingComputer: Disgruntled researcher leaks "BlueHammer" Windows zero-day exploit](https://www.bleepingcomputer.com/news/security/disgruntled-researcher-leaks-bluehammer-windows-zero-day-exploit/) — BleepingComputer, 2026-04-06
- [BleepingComputer: Microsoft April 2026 Patch Tuesday fixes 167 flaws, 2 zero-days](https://www.bleepingcomputer.com/news/microsoft/microsoft-april-2026-patch-tuesday-fixes-167-flaws-2-zero-days/) — BleepingComputer, 2026-04-14
- [BleepingComputer: Recently leaked Windows zero-days now exploited in attacks](https://www.bleepingcomputer.com/news/security/recently-leaked-windows-zero-days-now-exploited-in-attacks/) — BleepingComputer, 2026-04-17
- [BleepingComputer: Microsoft warns of new Defender zero-days exploited in attacks](https://www.bleepingcomputer.com/news/security/microsoft-warns-of-new-defender-zero-days-exploited-in-attacks/) — BleepingComputer, 2026-05-21
- [BleepingComputer: CISA: Windows BlueHammer flaw now exploited by ransomware gangs](https://www.bleepingcomputer.com/news/security/cisa-windows-bluehammer-flaw-now-exploited-by-ransomware-gangs/) — BleepingComputer, 2026-06-30
