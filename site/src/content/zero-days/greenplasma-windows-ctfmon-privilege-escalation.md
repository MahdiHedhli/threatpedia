---
title: GreenPlasma — Windows CTFMON Privilege Escalation (CVE-2026-45586)
exploitId: TP-EXP-2026-0284
cve: CVE-2026-45586
type: Local Privilege Escalation
platform: Microsoft Windows 10, Windows 11 and Windows Server 2012 through 2025, before the June 2026 updates
severity: high
status: patched
isZeroDay: false
cisaKev: false
disclosedDate: 2026-05-12
patchDate: 2026-06-09
daysInTheWild: null
researcher: Nightmare Eclipse (public disclosure); Microsoft credits an anonymous researcher
confirmedBy: Microsoft
reviewStatus: draft_ai
generatedBy: dangermouse-bot
generatedDate: 2026-05-14
relatedIncidents: []
relatedActors: []
tags:
  - "greenplasma"
  - "cve-2026-45586"
  - "windows-lpe"
  - "ctfmon"
  - "arbitrary-section-creation"
  - "privilege-escalation"
  - "public-poc"
  - "patched"
sources:
  - url: "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-45586"
    publisher: "Microsoft Security Response Center"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-06-09"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2026-45586"
    publisher: "National Vulnerability Database"
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-23"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.levelblue.com/blogs/spiderlabs-blog/yellowkey-and-greenplasma-two-new-windows-zero-days-unveiled"
    publisher: "LevelBlue SpiderLabs"
    publisherType: research
    reliability: R2
    publicationDate: "2026-05-19"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.cybersecurity-help.cz/vdb/SB2026051378"
    publisher: "Cybersecurity Help"
    publisherType: research
    reliability: R2
    publicationDate: "2026-05-13"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://zerodayinitiative.com/blog/2026/6/9/the-june-2026-security-update-review"
    publisher: "Zero Day Initiative"
    publisherType: research
    reliability: R2
    publicationDate: "2026-06-09"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/windows-bitlocker-zero-day-gives-access-to-protected-drives-poc-released/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-05-13"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/microsoft/microsoft-june-2026-patch-tuesday-fixes-6-zero-days-200-flaws/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-06-09"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://bleepingcomputer.com/news/microsoft/microsoft-patches-yellowkey-greenplasma-miniplasma-zero-days"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-06-10"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.securityweek.com/researcher-drops-yellowkey-greenplasma-windows-zero-days/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-05-14"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://news.risky.biz/risky-bulletin-rubygems-disables-sign-ups-after-attack-on-staff/"
    publisher: "Risky Bulletin"
    publisherType: media
    reliability: R2
    publicationDate: "2026-05-13"
    accessDate: "2026-12-23"
    archived: false
mitreMappings:
  - techniqueId: "T1068"
    techniqueName: "Exploitation for Privilege Escalation"
    tactic: "Privilege Escalation"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft states that an attacker who successfully exploits CVE-2026-45586 could gain SYSTEM privileges from a local, low-privileged position."
atlasMappings: []
framework-mappings: []
---

## Severity Assessment

- Exploitability: 6/10 — A local, low-privileged account is enough, but the public code stops short of a SYSTEM shell.
- Impact: 8/10 — Successful exploitation gives SYSTEM privileges.
- Weaponization Risk: 6/10 — Microsoft rates exploitation as more likely. No confirmed use in attacks was found.
- Patch Urgency: 7/10 — Fixes have been available since 2026-06-09 for client and server releases.
- Detection Coverage: 4/10 — Published guidance is behavioral, with few specific artifacts.

## Summary

GreenPlasma is a local privilege escalation flaw in the Windows Collaborative Translation Framework, the text-input component that runs as CTFMON. It is tracked as CVE-2026-45586. A researcher using the name Nightmare Eclipse published it with partial proof-of-concept code on 2026-05-12, on the day of Microsoft's May security updates. Microsoft fixed it on 2026-06-09.

A user who already has a low-privileged account on a machine could use the flaw to gain SYSTEM privileges. Microsoft scores it 7.8 (high) under CVSS 3.1, rates it Important, and classifies it as improper link resolution before file access (CWE-59).

Microsoft's advisory does not use the name GreenPlasma. BleepingComputer identifies CVE-2026-45586 as the fix for GreenPlasma, and the component in the advisory's title, CTFMON, matches the one the researcher named. The Zero Day Initiative instead suggested that one of two BitLocker fixes released the same day appeared to address GreenPlasma, which does not fit the CTFMON description.

The affected range is wider than first reported. An early Cybersecurity Help bulletin listed Windows 11 and Windows Server 2022 and later; the NVD record also includes Windows 10 and older server releases:

| Product | Fixed build |
|---|---|
| Windows 10 1607 / Windows Server 2016 | 10.0.14393.9234 |
| Windows 10 1809 / Windows Server 2019 | 10.0.17763.8880 |
| Windows 10 21H2 | 10.0.19044.7417 |
| Windows 10 22H2 | 10.0.19045.7417 |
| Windows 11 23H2 | 10.0.22631.7219 |
| Windows 11 24H2 | 10.0.26100.8655 |
| Windows 11 25H2 | 10.0.26200.8655 |
| Windows 11 26H1 | 10.0.28000.2269 |
| Windows Server 2012 | 6.2.9200.26132 |
| Windows Server 2012 R2 | 6.3.9600.23228 |
| Windows Server 2022 | 10.0.20348.5256 |
| Windows Server 2025 | 10.0.26100.32995 |

GreenPlasma is often called a zero-day because details were public for four weeks before a fix existed. No reviewed source shows it being exploited in that period, so it is not classified here as an exploited zero-day.

No confirmed use in attacks was found in the sources reviewed through 2026-12-23. Microsoft marks the flaw as publicly disclosed but not exploited. CISA's assessment in the NVD record, dated 2026-06-08, lists exploitation as "none", and the record carries no Known Exploited Vulnerabilities (KEV) entry. BleepingComputer reports attacks using BlueHammer and RedSun, two other flaws released by the same researcher, but not GreenPlasma.

## Exploit Chain

### Stage 1: Local Foothold

The attacker must already be able to run code on the machine as a standard user. The flaw does not provide remote access.

### Stage 2: Section Object Creation Through CTFMON

According to the researcher's description, reported by BleepingComputer, an unprivileged user can create memory-section objects in locations that only SYSTEM should be able to write to. CTFMON runs as SYSTEM in interactive user sessions, and LevelBlue describes the technique as an abuse of that trust, not memory corruption.

### Stage 3: Elevation to SYSTEM

Microsoft confirms that successful exploitation can yield SYSTEM privileges. The researcher removed the code for this last step before publishing. LevelBlue judged that a researcher with moderate knowledge of Windows internals could still weaponize the flaw. Microsoft's scoring lists exploit code maturity as unproven.

## Detection Guidance

- **Verify the fix.** Compare installed builds with the table above and include Windows 10 and older server releases, which some early coverage left out.
- **Watch CTFMON behavior.** LevelBlue recommends looking for unexpected child processes of `ctfmon.exe`, unusual interaction with memory sections, and CTFMON crashes.
- **Check the binary.** LevelBlue also suggests recording a baseline hash for `C:\Windows\System32\ctfmon.exe` and alerting on changes. Legitimate Windows updates may alter that hash.
- **Limit local code execution.** As a general measure against this researcher's tools, LevelBlue recommends attack surface reduction rules that block programs from running in user-writable folders.
- **Investigate the initial access.** Because the flaw needs an existing foothold, a suspected case should prompt a review of how the attacker got onto the machine.

The June updates also fixed MiniPlasma, a separate privilege escalation flaw from the same researcher tracked as CVE-2020-17103, according to BleepingComputer.

## Indicators of Compromise

No indicators from confirmed attacks have been published in the sources reviewed. LevelBlue lists the following for the public proof of concept:

- Original file name `GreenPlasma.exe`. This is easily changed, so its absence means little.
- Section objects created in a namespace that standard users should not be able to reach.

## Disclosure Timeline

### 2026-05-12 — Public release

Nightmare Eclipse released GreenPlasma and a separate BitLocker bypass, YellowKey, minutes after Microsoft's May security updates, according to Risky Bulletin.

### 2026-05-13 — Early advisories

Cybersecurity Help published a bulletin that listed no CVE and no patch. BleepingComputer reported that the released code was incomplete.

### 2026-05-15 — Microsoft statement reported

SecurityWeek updated its coverage with a statement from Microsoft that it was investigating the reported flaws.

### 2026-06-09 — CVE assigned and updates released

Microsoft published CVE-2026-45586 and released fixes with its June 2026 updates.

## Sources & References

- [Microsoft Security Response Center: CVE-2026-45586 Windows Collaborative Translation Framework (CTFMON) Elevation of Privilege Vulnerability](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-45586) — Microsoft Security Response Center, 2026-06-09
- [National Vulnerability Database: CVE-2026-45586](https://nvd.nist.gov/vuln/detail/CVE-2026-45586) — National Vulnerability Database, 2026-07-23
- [LevelBlue SpiderLabs: YellowKey and GreenPlasma: Two New Windows Zero-Days Unveiled](https://www.levelblue.com/blogs/spiderlabs-blog/yellowkey-and-greenplasma-two-new-windows-zero-days-unveiled) — LevelBlue SpiderLabs, 2026-05-19
- [Cybersecurity Help: SB2026051378](https://www.cybersecurity-help.cz/vdb/SB2026051378) — Cybersecurity Help, 2026-05-13
- [Zero Day Initiative: The June 2026 Security Update Review](https://zerodayinitiative.com/blog/2026/6/9/the-june-2026-security-update-review) — Zero Day Initiative, 2026-06-09
- [BleepingComputer: Windows BitLocker zero-day gives access to protected drives, PoC released](https://www.bleepingcomputer.com/news/security/windows-bitlocker-zero-day-gives-access-to-protected-drives-poc-released/) — BleepingComputer, 2026-05-13
- [BleepingComputer: Microsoft June 2026 Patch Tuesday fixes 6 zero-days, 200 flaws](https://www.bleepingcomputer.com/news/microsoft/microsoft-june-2026-patch-tuesday-fixes-6-zero-days-200-flaws/) — BleepingComputer, 2026-06-09
- [BleepingComputer: Microsoft patches YellowKey, GreenPlasma, MiniPlasma zero-days](https://bleepingcomputer.com/news/microsoft/microsoft-patches-yellowkey-greenplasma-miniplasma-zero-days) — BleepingComputer, 2026-06-10
- [SecurityWeek: Researcher drops YellowKey, GreenPlasma Windows zero-days](https://www.securityweek.com/researcher-drops-yellowkey-greenplasma-windows-zero-days/) — SecurityWeek, 2026-05-14
- [Risky Bulletin: RubyGems disables sign-ups after attack on staff](https://news.risky.biz/risky-bulletin-rubygems-disables-sign-ups-after-attack-on-staff/) — Risky Bulletin, 2026-05-13
