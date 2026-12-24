---
title: "YellowKey — Windows BitLocker Bypass (CVE-2026-45585)"
exploitId: "TP-EXP-2026-0285"
cve: "CVE-2026-45585"
type: "BitLocker / Windows Recovery Environment bypass"
platform: "Microsoft Windows 11 24H2, 25H2 and 26H1 (x64) and Windows Server 2025, before the June 2026 updates"
severity: medium
status: patched
isZeroDay: false
cisaKev: false
disclosedDate: 2026-05-12
patchDate: 2026-06-09
daysInTheWild: null
researcher: "Nightmare Eclipse (public disclosure); Microsoft credits an anonymous researcher"
confirmedBy: "Microsoft"
reviewStatus: draft_ai
generatedBy: dangermouse-bot
generatedDate: 2026-05-14
relatedIncidents: []
relatedActors: []
tags:
  - "yellowkey"
  - "cve-2026-45585"
  - "bitlocker"
  - "windows-recovery-environment"
  - "physical-access"
  - "public-poc"
  - "patched"
  - "windows-11"
  - "windows-server-2025"
sources:
  - url: "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-45585"
    publisher: "Microsoft Security Response Center"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-06-09"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2026-45585"
    publisher: "National Vulnerability Database"
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-24"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://ncsc.gov.ie/pdfs/2606160509_CVE-2026-45585.pdf"
    publisher: "National Cyber Security Centre Ireland"
    publisherType: government
    reliability: R1
    publicationDate: "2026-06-17"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://eclypsium.com/blog/yellowkey-bitlocker-bypass-windows-recovery-environment/"
    publisher: "Eclypsium"
    publisherType: research
    reliability: R2
    publicationDate: "2026-05-20"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.tenable.com/blog/microsofts-june-2026-patch-tuesday-addresses-198-cves-cve-2026-49160-cve-2026-50507"
    publisher: "Tenable"
    publisherType: vendor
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
  - url: "https://www.bleepingcomputer.com/news/microsoft/microsoft-shares-mitigation-for-yellowkey-windows-zero-day/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-05-20"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.helpnetsecurity.com/2026/05/20/yellowkey-bitlocker-mitigation-cve-2026-45585/"
    publisher: "Help Net Security"
    publisherType: media
    reliability: R2
    publicationDate: "2026-05-20"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/microsoft/microsoft-june-2026-patch-tuesday-fixes-6-zero-days-200-flaws/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-06-09"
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
  - url: "https://www.rapid7.com/blog/post/em-patch-tuesday-july-2026/"
    publisher: "Rapid7"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-07-14"
    accessDate: "2026-12-23"
    archived: false
mitreMappings:
  - techniqueId: "T1200"
    techniqueName: "Hardware Additions"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: probable
    evidence: "BleepingComputer and SecurityWeek describe a physical attacker connecting a prepared USB drive before booting the target into the Windows Recovery Environment; the EFI partition is described as an alternative location."
framework-mappings: []
---

## Severity Assessment

- Exploitability: 5/10 — A working proof of concept has been public since May 2026, but the attacker needs physical access to the device.
- Impact: 8/10 — Successful use gives access to data on a BitLocker-protected system drive.
- Weaponization Risk: 5/10 — Microsoft rates exploitation as more likely, while the physical-access requirement prevents remote use at scale.
- Patch Urgency: 7/10 — Fixes have been available since 2026-06-09. Portable devices that unlock with the TPM alone are the priority.
- Detection Coverage: 3/10 — The activity takes place in the recovery environment, outside the running operating system.

## Summary

YellowKey is a BitLocker security feature bypass in Windows, tracked as CVE-2026-45585. A researcher using the name Nightmare Eclipse published it with a proof of concept on 2026-05-12, shortly after Microsoft's May security updates. Microsoft assigned the CVE and published interim mitigations on 2026-05-19, then released security updates on 2026-06-09.

An attacker with physical access can use the Windows Recovery Environment (WinRE) to reach data on an encrypted system drive. Microsoft scores the flaw 6.8 (medium) under CVSS 3.1 and rates it Important. It states that devices using a TPM plus a startup PIN are not exploitable through this vulnerability.

The NVD record, based on Microsoft's data, lists these affected releases and first fixed builds:

| Product | Fixed build |
|---|---|
| Windows 11 24H2 (x64) | 10.0.26100.8655 |
| Windows 11 25H2 (x64) | 10.0.26200.8655 |
| Windows 11 26H1 (x64) | 10.0.28000.2269 |
| Windows Server 2025, including Server Core | 10.0.26100.32995 |

The researcher's original claim, repeated by BleepingComputer and Eclypsium, also covered Windows Server 2022. Microsoft does not list that release as affected. Eclypsium reports that Windows 10 is not affected.

YellowKey is often called a zero-day because details were public for four weeks before a fix existed. No reviewed source shows it being exploited in that period, so it is not classified here as an exploited zero-day.

No confirmed use in attacks was found in the sources reviewed through 2026-12-23. Microsoft marks the flaw as publicly disclosed but not exploited, CISA's assessment in the NVD record shows proof-of-concept status, and the record carries no Known Exploited Vulnerabilities (KEV) entry. Other Windows flaws released by the same researcher, BlueHammer and RedSun, have been used in attacks; that reporting does not extend to YellowKey.

## Exploit Chain

### Stage 1: Physical Access and Preparation

The attacker needs the device in hand. Public reporting describes specially prepared files on a USB drive, with the EFI partition as an alternative location. Vulnerability analyst Will Dormann reproduced the USB method but told BleepingComputer that he could not reproduce the EFI variant.

### Stage 2: Recovery Environment Boot

The device is started into WinRE. According to Dormann and Eclypsium, the recovery image processes NTFS transaction data supplied by the attacker, which removes a file that normally controls what the recovery environment launches. Microsoft classifies the weakness as command injection (CWE-77).

### Stage 3: Access to the Unlocked Volume

The recovery environment then falls back to a command shell. On devices that use the TPM alone, the system drive has already been unlocked at that point, so its contents are readable. The encryption itself is not broken.

### Startup PIN

Microsoft says TPM+PIN blocks the vulnerability, and Dormann found that the public exploit does not work against it. The researcher claims to have an unpublished variant that defeats a PIN. No independent confirmation of that claim was found.

The researcher also described the behavior as a backdoor, and BleepingComputer reported that security researcher Kevin Beaumont agreed. Microsoft treats it as a vulnerability.

## Detection Guidance

- **Verify the fix.** Compare installed builds with the table above. Ireland's National Cyber Security Centre recommends updating vulnerable systems with the highest priority after testing.
- **Use the interim script where updates are delayed.** Microsoft's PowerShell script removes the `autofstx.exe` startup entry from the WinRE image and re-establishes BitLocker trust for WinRE. The script was revised on 2026-05-21, and Microsoft recommends that anyone who ran an earlier copy run the current one. It does not need to be reversed after updating.
- **Require TPM+PIN on exposed devices.** Microsoft's May guidance, as reported by BleepingComputer, recommended this for already encrypted devices that unlock with the TPM alone. Laptops used for travel or taken home are the clearest candidates.
- **Look for staging files.** Eclypsium advises checking attached USB media and the EFI system partition for a `System Volume Information\FsTx` directory. It cautions that detection may fail when an attacker boots from removable media.
- **Do not rely on a firmware password alone.** Kevin Beaumont suggested a BIOS password alongside a BitLocker PIN, but Eclypsium says a firmware password does not stop this attack.
- **Review custody events.** Unexplained recovery boots or periods when a device was out of its owner's control deserve attention, particularly on unpatched devices without a PIN.

The June update does not cover every BitLocker bypass released in this period. Microsoft fixed CVE-2026-50507 on the same day; Tenable links it to a separate disclosure called Bitskrieg, although Eclypsium names that CVE as the YellowKey fix. Microsoft's own advisory ties YellowKey to CVE-2026-45585. The same researcher announced a further bypass, GreatXML, the day after the June updates, according to Rapid7, which considers it very probable that CVE-2026-50661, fixed on 2026-07-14, addresses it, but Microsoft has not confirmed this. Devices should therefore have at least the July 2026 updates.

## Indicators of Compromise

No indicators from confirmed attacks have been published in the sources reviewed. Eclypsium treats the following as a sign of staging:

- A `System Volume Information\FsTx` directory on attached USB media or on the EFI system partition.

The absence of this directory does not show that a device was untouched, because an attacker can remove the USB drive after use.

## Disclosure Timeline

### 2026-05-12 — Public release

Nightmare Eclipse released YellowKey and a separate privilege escalation flaw, GreenPlasma, minutes after Microsoft's May security updates, according to Risky Bulletin.

### 2026-05-13 — Independent confirmation

BleepingComputer reported that Kevin Beaumont and Will Dormann had confirmed the exploit worked.

### 2026-05-15 — Microsoft statement reported

SecurityWeek updated its coverage with a statement from Microsoft that it was investigating the reported flaws.

### 2026-05-19 — CVE and mitigations published

Microsoft assigned CVE-2026-45585 and published interim guidance, saying the proof of concept had been released in breach of coordinated disclosure practice.

### 2026-05-21 — Mitigation script added

Microsoft replaced its manual steps with a script and revised it the same day so that it works on any system language.

### 2026-06-09 — Security updates released

Microsoft released fixes with its June 2026 updates and advised installing them as soon as possible.

### 2026-07-14 — Further BitLocker bypass fixed

Microsoft released a fix for CVE-2026-50661, a separate BitLocker bypass that Rapid7 associates with GreatXML.

## Sources & References

- [Microsoft Security Response Center: CVE-2026-45585 Windows BitLocker Security Feature Bypass Vulnerability](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-45585) — Microsoft Security Response Center, 2026-06-09
- [National Vulnerability Database: CVE-2026-45585](https://nvd.nist.gov/vuln/detail/CVE-2026-45585) — National Vulnerability Database, 2026-07-24
- [National Cyber Security Centre Ireland: YellowKey, CVE-2026-45585 (Security Feature bypass in Windows)](https://ncsc.gov.ie/pdfs/2606160509_CVE-2026-45585.pdf) — National Cyber Security Centre Ireland, 2026-06-17
- [Eclypsium: YellowKey: The Unpatched BitLocker Bypass Hidden in Windows Recovery](https://eclypsium.com/blog/yellowkey-bitlocker-bypass-windows-recovery-environment/) — Eclypsium, 2026-05-20
- [Tenable: Microsoft's June 2026 Patch Tuesday addresses 198 CVEs](https://www.tenable.com/blog/microsofts-june-2026-patch-tuesday-addresses-198-cves-cve-2026-49160-cve-2026-50507) — Tenable, 2026-06-09
- [BleepingComputer: Windows BitLocker zero-day gives access to protected drives, PoC released](https://www.bleepingcomputer.com/news/security/windows-bitlocker-zero-day-gives-access-to-protected-drives-poc-released/) — BleepingComputer, 2026-05-13
- [BleepingComputer: Microsoft shares mitigation for YellowKey Windows zero-day](https://www.bleepingcomputer.com/news/microsoft/microsoft-shares-mitigation-for-yellowkey-windows-zero-day/) — BleepingComputer, 2026-05-20
- [Help Net Security: Microsoft provides mitigation for YellowKey BitLocker bypass flaw (CVE-2026-45585)](https://www.helpnetsecurity.com/2026/05/20/yellowkey-bitlocker-mitigation-cve-2026-45585/) — Help Net Security, 2026-05-20
- [BleepingComputer: Microsoft June 2026 Patch Tuesday fixes 6 zero-days, 200 flaws](https://www.bleepingcomputer.com/news/microsoft/microsoft-june-2026-patch-tuesday-fixes-6-zero-days-200-flaws/) — BleepingComputer, 2026-06-09
- [SecurityWeek: Researcher drops YellowKey, GreenPlasma Windows zero-days](https://www.securityweek.com/researcher-drops-yellowkey-greenplasma-windows-zero-days/) — SecurityWeek, 2026-05-14
- [Risky Bulletin: RubyGems disables sign-ups after attack on staff](https://news.risky.biz/risky-bulletin-rubygems-disables-sign-ups-after-attack-on-staff/) — Risky Bulletin, 2026-05-13
- [Rapid7: Patch Tuesday - July 2026](https://www.rapid7.com/blog/post/em-patch-tuesday-july-2026/) — Rapid7, 2026-07-14
