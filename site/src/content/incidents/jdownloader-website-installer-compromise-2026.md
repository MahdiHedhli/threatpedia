---
eventId: TP-2026-0317
title: "JDownloader Website Installer Compromise, May 2026"
date: 2026-05-06
attackType: supply-chain
severity: high
sector: Consumer software
geography: Global
threatActor: Unknown
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: C
generatedBy: dangermouse-bot
generatedDate: 2026-06-05
cves: []
relatedSlugs:
  - "cpuid-cpu-z-hwmonitor-supply-chain-malware-2026"
  - "daemon-daemon-tools-lite-cve-2026-8398"
tags:
  - supply-chain
  - jdownloader
  - trojanized-installer
  - cms-compromise
  - python-rat
  - linux-malware
sources:
  - url: "https://jdownloader.org/incident_8.5.2026.html?v=20260508277000"
    publisher: "JDownloader"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-05-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/jdownloader-site-hacked-to-replace-installers-with-python-rat-malware"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-05-09"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.malwarebytes.com/blog/news/2026/05/attackers-replaced-jdownloader-installer-downloads-with-malware"
    publisher: "Malwarebytes"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-05-15"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1195.002"
    techniqueName: "Compromise Software Supply Chain"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "JDownloader says attackers changed installer links on its website so that they led to malicious files."
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "BleepingComputer cites the developers as saying the attackers exploited an unpatched vulnerability in the website's content management system."
  - techniqueId: "T1204.002"
    techniqueName: "Malicious File"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The malware ran only when a user started the downloaded installer."
  - techniqueId: "T1548.001"
    techniqueName: "Setuid and Setgid"
    tactic: "Privilege Escalation"
    attack-version: "v19"
    confidence: confirmed
    evidence: "BleepingComputer found that the altered Linux script installs a file named systemd-exec as SUID-root in /usr/bin/."
---

## Summary

On May 6 and 7, 2026, attackers changed download links on the official website of JDownloader, a free download manager. Two options led to malicious files: "Download Alternative Installer" for Windows and the shell installer for Linux. Anyone who ran one of these files may have given an attacker full access to the computer.

The genuine installers were not altered. Only the links were. Updates inside the program and all other download options were not affected.

JDownloader took its website offline on May 7 and brought it back with clean links during the night of May 8 to 9. The number of victims is not known, and no one has been identified as responsible.

## Technical Analysis

**How the attackers got in.** The developers told users that the attackers exploited an unpatched vulnerability in the website's content management system. It let them change access permissions and page content without signing in. The vulnerability has not been named. JDownloader says the attackers did not reach the server's operating system or any personal data.

**Windows.** Researcher Thomas Klemenc found that the malicious files install a heavily obfuscated remote access tool written in Python. It can fetch and run further Python code from the attackers' servers.

**Linux.** BleepingComputer found that the altered script downloads an archive disguised as an SVG image from `checkinnhotels[.]com`. It then:

- installs `systemd-exec` in `/usr/bin/` with permission to run as root;
- copies the main program to `/root/.local/share/.pkg` and runs it under the name `/usr/libexec/upowerd`;
- adds `/etc/profile.d/systemd.sh` so that the malware starts again later.

What the main Linux program does is not known, because its code is hidden with a tool called Pyarmor.

## Attack Chain

### Stage 1: Test

Just before midnight UTC on May 5, the attackers tried their method on a page with few visitors.

### Stage 2: Swapped Links

Minutes later, they pointed several installer links to files of their own.

### Stage 3: The User Runs the File

Visitors who chose an affected option received malware. Genuine Windows installers are signed by AppWork GmbH, and the malicious ones were not.

### Stage 4: Remote Access

The Windows malware contacts its control servers and waits for code to run.

## Impact Assessment

BleepingComputer says JDownloader has millions of users, but only those who used one of the two affected options in the exposure window and ran the file were at risk. JDownloader gives no figure for downloads.

BleepingComputer warns that passwords on affected computers may have been stolen. No source confirms a specific theft.

## Attribution

Neither JDownloader nor the researchers named a suspect or linked the attack to a known group.

## Timeline

All times are UTC and come from JDownloader.

### 2026-05-05 — Test

At about 23:55, the attackers test their method on the website.

### 2026-05-06 — Links Changed

At about 00:01, the installer links are changed.

### 2026-05-07 — Discovery and Shutdown

JDownloader learns of the problem from a Reddit post at 17:06 and takes the server offline at 17:24.

### 2026-05-08 to 2026-05-09 — Website Restored

The website returns overnight with verified links.

## Remediation & Mitigation

- If you have a JDownloader installer from May 6 or 7, do not run it. Delete it and download a new one. JDownloader's notice lists the hashes and sizes of eight malicious files: seven for Windows and one for Linux.
- Before you run a Windows installer, open its Properties, then Digital Signatures. The signer must be AppWork GmbH.
- If you ran one of the malicious files, or cannot rule it out, reinstall the operating system. JDownloader recommends this. Restore personal files only from a backup you trust.
- Until then, change your important passwords from a different device, and do not sign in to sensitive accounts on the affected computer.
- On Linux, check for `/usr/bin/systemd-exec`, `/root/.local/share/.pkg`, and `/etc/profile.d/systemd.sh`.
- Search network logs for `parkspringshotel[.]com` and `auraguest[.]lk`, the control servers BleepingComputer lists, and for `checkinnhotels[.]com`. Malwarebytes gives the first name as `parkspringhotel[.]com`, without the second "s," so search for both.

## Sources & References

- [JDownloader: Website installer incident (May 2026)](https://jdownloader.org/incident_8.5.2026.html?v=20260508277000) — JDownloader, 2026-05-08
- [BleepingComputer: JDownloader site hacked to replace installers with Python RAT malware](https://www.bleepingcomputer.com/news/security/jdownloader-site-hacked-to-replace-installers-with-python-rat-malware) — BleepingComputer, 2026-05-09
- [Malwarebytes: Attackers replaced JDownloader installer downloads with malware](https://www.malwarebytes.com/blog/news/2026/05/attackers-replaced-jdownloader-installer-downloads-with-malware) — Malwarebytes, 2026-05-15
