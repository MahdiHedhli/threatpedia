---
eventId: TP-2026-0015
title: Axios npm Package Compromise by UNC1069
date: 2026-03-31
attackType: supply-chain
severity: critical
sector: Technology / Open Source
geography: Global
threatActor: UNC1069
attributionConfidence: A2
reviewStatus: draft_ai
confidenceGrade: C
generatedBy: dangermouse-bot
generatedDate: 2026-05-06
cves: []
relatedSlugs:
  - "apt38"
  - "drift-protocol-dprk-exploit-2026"
  - "teampcp-supply-chain-campaign-2026"
  - "trivy-cve-2026-33634"
tags:
  - "npm"
  - "north-korea"
  - "open-source"
  - "rat"
  - "supply-chain"
sources:
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/north-korea-threat-actor-targets-axios-npm-package"
    publisher: "Google Cloud Blog (GTIG)"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-03-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.microsoft.com/en-us/security/blog/2026/04/01/mitigating-the-axios-npm-supply-chain-compromise/"
    publisher: "Microsoft Security Blog"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-04-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://github.com/axios/axios/issues/10636"
    publisher: "Axios Maintainers"
    publisherType: community
    reliability: R1
    publicationDate: "2026-03-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://github.com/advisories/GHSA-2x9r-6wxq-hrr7"
    publisher: "GitHub Advisory Database"
    publisherType: community
    reliability: R1
    publicationDate: "2026-03-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://snyk.io/blog/axios-npm-package-compromised-supply-chain-attack-delivers-cross-platform/"
    publisher: "Snyk"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-03-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.huntress.com/blog/supply-chain-compromise-axios-npm-package"
    publisher: "Huntress"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-03-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://openai.com/index/axios-developer-tool-compromise/"
    publisher: "OpenAI"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-04-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://therecord.media/north-korea-hackers-amazon-malware"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-30"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2026-40175"
    publisher: "National Vulnerability Database"
    publisherType: government
    reliability: R1
    publicationDate: "2026-09-09"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: T1195.001
    techniqueName: "Compromise Software Dependencies and Development Tools"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Two Axios releases on npm were published with a malicious added dependency, plain-crypto-js@4.2.1."
  - techniqueId: T1059.007
    techniqueName: "JavaScript"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Google and Microsoft say the dependency's install hook ran node setup.js during package installation."
  - techniqueId: T1547.001
    techniqueName: "Registry Run Keys / Startup Folder"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Google and Microsoft describe a MicrosoftUpdate Run key that launches a batch file at logon on Windows."
---

## Summary

On March 31, 2026, two malicious releases of the Axios JavaScript library, `axios@1.14.1` and `axios@0.30.4`, were published to npm through the compromised account of its lead maintainer. The project says they were live from 00:21 to 03:15 UTC. Both added a dependency, `plain-crypto-js@4.2.1`, whose install script fetched a remote access trojan for Windows, macOS, or Linux.

Google Threat Intelligence Group attributes the attack to UNC1069, a financially motivated North Korea-nexus actor. Microsoft attributes it to Sapphire Sleet, its name for a North Korean state actor that overlaps with UNC1069. OpenAI disclosed that a workflow in its macOS app-signing process ran one of the malicious versions.

## Technical Analysis

Microsoft says the Axios application logic was not changed. The attacker added `plain-crypto-js` as a dependency that ran only at install time: a `postinstall` hook executed `setup.js`, which Google tracks as SILKBELL. The script contacted `sfrclak[.]com` on port 8000, retrieved a payload chosen by operating system, then tried to delete itself and restore the modified `package.json`.

Google calls the backdoor WAVESHAPER.V2 and describes three variants:

- **Windows:** a PowerShell script, launched through a copy of `powershell.exe` placed at `%PROGRAMDATA%\wt.exe`. Persistence comes from `%PROGRAMDATA%\system.bat` and a Run key named `MicrosoftUpdate`.
- **macOS:** a native binary written to `/Library/Caches/com.apple.act.mond`.
- **Linux:** a Python script written to `/tmp/ld.py`.

According to Google, the backdoor beacons every 60 seconds, collects host and process details, lists files, and can run scripts and further payloads.

The maintainer's post-mortem says a targeted social-engineering campaign and remote access malware on the lead maintainer's PC gave the attacker the npm credentials. It said the exact initial access was still under investigation. Google adds that the account's email address was changed to one the attacker controlled.

## Attack Chain

### Stage 1: Maintainer Compromise

The post-mortem dates the start of the social-engineering campaign to about two weeks before March 31. The attacker obtained credentials for the maintainer's npm account.

### Stage 2: Staging the Dependency

`plain-crypto-js@4.2.0` was published on March 30. Microsoft describes it as a clean release meant to give the package a publishing history. Version 4.2.1 carried the install hook.

### Stage 3: Malicious Axios Releases

The attacker published `axios@1.14.1` at 00:21 UTC and `axios@0.30.4` at about 01:00 UTC on March 31. The maintainers say the attacker also used the compromised account to delete issues that users had opened about it.

### Stage 4: Install-Time Execution

Machines and build runners that resolved either version ran the hook automatically and downloaded the second stage.

## Impact Assessment

Snyk puts Axios at more than 100 million weekly downloads. Huntress saw at least 135 endpoints among the systems it monitors contact the attacker's server, the first of them 89 seconds after the 1.14.1 release. No total count of affected machines has been published in the sources cited here. The post-mortem says users who did no fresh install between 00:21 and 03:15 UTC were not exposed.

OpenAI said on April 10 that a GitHub Actions workflow downloaded and ran Axios 1.14.1 on March 31. The workflow had access to certificate and notarization material used to sign ChatGPT Desktop, Codex, Codex CLI, and Atlas for macOS. The company said its analysis suggested the certificate was likely not exfiltrated, but it treated it as compromised, rotated it, and set revocation for May 8, 2026. It reported no evidence that user data was accessed or that its software was altered.

## Attribution

Google bases its UNC1069 attribution on the use of WAVESHAPER.V2, an updated version of a backdoor the actor used before, and on infrastructure overlaps, including connections from a VPN node UNC1069 had used. It says the group has been active since at least 2018.

Microsoft says the account that created `plain-crypto-js` was associated with Sapphire Sleet infrastructure. It lists UNC1069, BlueNoroff, STARDUST CHOLLIMA, Alluring Pisces, CageyChameleon, and CryptoCore as overlapping names.

In July 2026, The Record reported that Amazon also tied the Axios compromise to Sapphire Sleet, along with compromises of the npm packages `typo-crypto` in March 2025 and `debug` and `chalk` in September 2025.

## Timeline

### 2026-03-30 — Staging Package Published

`plain-crypto-js@4.2.0` was published to npm at 05:57 UTC.

### 2026-03-31 — Malicious Axios Versions Published

`axios@1.14.1` appeared at 00:21 UTC and `axios@0.30.4` at about 01:00 UTC.

### 2026-03-31 — Malicious Packages Removed

npm removed the Axios versions at 03:15 UTC and `plain-crypto-js` at 03:29 UTC. Google published its attribution to UNC1069 the same day.

### 2026-04-01 — Microsoft Analysis Published

Microsoft attributed the compromise to Sapphire Sleet and published mitigation guidance.

### 2026-04-10 — OpenAI Response Published

OpenAI disclosed the exposure of its macOS signing workflow and began replacing the certificate.

### 2026-07-30 — Amazon Links Earlier npm Compromises

The Record reported Amazon's attribution of three further npm package compromises to the same actor.

## Remediation & Mitigation

Search lockfiles, `node_modules`, and CI logs for `axios@1.14.1`, `axios@0.30.4`, and any version of `plain-crypto-js`. The clean versions named at the time were 1.14.0 and 0.30.3. They do not contain the malicious dependency, but both have since been overtaken by other flaws: CVE-2026-40175, for example, was fixed in 1.15.0 and 0.31.0. Move to a current release instead of pinning to them today.

If a malicious version was installed, isolate the machine and treat it as compromised. GitHub's advisory warns that removing the package may not remove everything it installed. Rebuild from a known-good state, and revoke and reissue every credential on the machine from a different computer, including secrets injected into affected CI builds. Clear npm, yarn, and pnpm caches.

Review network logs for these indicators, published by Google and Microsoft:

- `sfrclak[.]com`
- `142.11.206[.]73`, port 8000

Microsoft recommends exact version pins, ignoring install scripts where possible, and trusted publishing with OIDC in place of stored credentials. OpenAI traced its own exposure to a workflow that used a floating tag instead of a commit hash and set no minimum release age for new packages.

## Sources & References

- [Google Cloud Blog (GTIG): North Korea-Nexus Threat Actor Compromises Axios NPM Package](https://cloud.google.com/blog/topics/threat-intelligence/north-korea-threat-actor-targets-axios-npm-package) — Google Cloud Blog (GTIG), 2026-03-31
- [Microsoft Security Blog: Mitigating the Axios npm supply chain compromise](https://www.microsoft.com/en-us/security/blog/2026/04/01/mitigating-the-axios-npm-supply-chain-compromise/) — Microsoft Security Blog, 2026-04-01
- [Axios Maintainers: Post Mortem: axios npm supply chain compromise](https://github.com/axios/axios/issues/10636) — Axios Maintainers, 2026-03-31
- [GitHub Advisory Database: Malware in plain-crypto-js](https://github.com/advisories/GHSA-2x9r-6wxq-hrr7) — GitHub Advisory Database, 2026-03-31
- [Snyk: Axios npm Package Compromised: Supply Chain Attack Delivers Cross-Platform RAT](https://snyk.io/blog/axios-npm-package-compromised-supply-chain-attack-delivers-cross-platform/) — Snyk, 2026-03-31
- [Huntress: Supply Chain Compromise of axios npm Package](https://www.huntress.com/blog/supply-chain-compromise-axios-npm-package) — Huntress, 2026-03-31
- [OpenAI: Our response to the Axios developer tool compromise](https://openai.com/index/axios-developer-tool-compromise/) — OpenAI, 2026-04-10
- [The Record: North Korean hackers behind major open-source supply chain attacks, Amazon says](https://therecord.media/north-korea-hackers-amazon-malware) — The Record, 2026-07-30
- [National Vulnerability Database: CVE-2026-40175 Detail](https://nvd.nist.gov/vuln/detail/CVE-2026-40175) — National Vulnerability Database, 2026-09-09
