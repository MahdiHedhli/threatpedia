---
eventId: "TP-2026-0448"
title: "Jscrambler npm Package Compromised to Deliver Credential Stealer (July 2026)"
date: 2026-07-11
attackType: "Supply Chain Attack"
severity: high
sector: "Technology / Software Development"
geography: "Global"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "tanstack-npm-supply-chain-compromise-2026"
  - "asyncapi-npm-compromise-2026"
  - "chaindrop-npm-worm-keyv-supply-chain-compromise-2026"
tags:
  - "jscrambler"
  - "npm"
  - "supply-chain"
  - "ironworm"
  - "infostealer"
  - "credential-theft"
  - "ci-cd"
  - "rust-malware"
  - "developer-tools"
sources:
  - url: "https://jscrambler.com/blog/security-incident-postmortem-jscrambler/"
    publisher: "Jscrambler"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-07-16"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://jscrambler.com/blog/security-advisory-malicious-npm-package/"
    publisher: "Jscrambler"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-07-11"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://socket.dev/blog/jscrambler-supply-chain-attack"
    publisher: "Socket"
    publisherType: research
    reliability: R2
    publicationDate: "2026-07-11"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.stepsecurity.io/blog/jscrambler-npm-package-publishes-malicious-preinstall-binary"
    publisher: "StepSecurity"
    publisherType: research
    reliability: R2
    publicationDate: "2026-07-11"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://safedep.io/blog/jscrambler-npm-supply-chain-compromise"
    publisher: "SafeDep"
    publisherType: research
    reliability: R2
    publicationDate: "2026-07-11"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://research.jfrog.com/post/ironworm-returns-rustier-than-ever/"
    publisher: "JFrog Security Research"
    publisherType: research
    reliability: R2
    publicationDate: "2026-07-12"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://threats.wiz.io/all-incidents/jscrambler-npm-package-compromised-in-supply-chain-attack"
    publisher: "Wiz"
    publisherType: research
    reliability: R2
    publicationDate: "2026-07-15"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://bleepingcomputer.com/news/security/hackers-backdoor-jscrambler-npm-package-with-infostealer-malware"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-13"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://thehackernews.com/2026/07/compromised-jscrambler-8140-npm-release.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R3
    publicationDate: "2026-07-11"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1195.001"
    techniqueName: "Compromise Software Dependencies and Development Tools"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Jscrambler confirms that an attacker published malicious versions of its npm package with a stolen publishing token."
  - techniqueId: "T1059.007"
    techniqueName: "JavaScript"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "SafeDep and StepSecurity describe a JavaScript loader that ran through a preinstall script or on import and started the bundled program."
  - techniqueId: "T1552.001"
    techniqueName: "Credentials In Files"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Socket and JFrog list npm, cloud, SSH, and AI tool configuration files among the targets."
  - techniqueId: "T1555.003"
    techniqueName: "Credentials from Web Browsers"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "StepSecurity and SafeDep describe collection from Chromium and Firefox credential and cookie stores."
  - techniqueId: "T1543.002"
    techniqueName: "Systemd Service"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "JFrog describes persistence on Linux through a systemd service that restarts itself; Socket found systemd references in the program."
  - techniqueId: "T1090.003"
    techniqueName: "Multi-hop Proxy"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "JFrog found that commands and metadata travel over the Tor network; StepSecurity observed connections to Tor Project sites."
  - techniqueId: "T1567"
    techniqueName: "Exfiltration Over Web Service"
    tactic: "Exfiltration"
    attack-version: "v19"
    confidence: probable
    evidence: "JFrog says stolen files are uploaded in bulk to a public file-sharing site; Wiz could not independently confirm the method."
---

## Summary

On July 11, 2026, an attacker published five malicious versions of the `jscrambler` npm package over less than three hours. The package is the command-line client for Code Integrity, a product from Jscrambler, a company that sells protection for JavaScript code. The affected versions are 8.14.0, 8.16.0, 8.17.0, 8.18.0, and 8.20.0. Four related Jscrambler packages each had one release that pulled in an infected version. Version 8.22.0 is clean.

The added code started a program for Windows, macOS, or Linux that steals developer credentials, cloud keys, browser data, password vaults, and cryptocurrency wallets. JFrog identifies it as a new variant of the IronWorm malware.

Jscrambler traced the incident to a compromised developer machine and a stolen npm publishing token. It said no other product, customer data, or production system was affected, and that it had received no report of an affected customer as of July 16. npm has removed the malicious versions.

Any computer or build system that installed or ran one of these versions should be treated as compromised, and every secret on it should be replaced.

## Technical Analysis

**How the attacker could publish.** Jscrambler's report of July 16 says a developer's machine was compromised. It held an SSH key for GitHub and credentials for publishing to npm. The attacker gained write access to the package's GitHub repository and used an automated workflow there to extract the npm token used for releases. With that token, new versions could still be published after the developer's own credentials had been revoked. This is why infected versions kept appearing during the response.

The company reviewed its commit history and said its source code had not been altered. Outside researchers had noticed the same thing from the other side: SafeDep found no commit, tag, or release on GitHub that matched any malicious version. How the developer's machine was compromised has not been published.

**Two ways of starting.** The way the malicious code ran changed during the attack:

| Version | Published (UTC, per SafeDep) | Trigger |
|---|---|---|
| 8.14.0 | 15:12 | During installation, through a preinstall script |
| 8.16.0 | 17:26 | During installation |
| 8.17.0 | 17:41 | During installation |
| 8.18.0 | 17:46 | When the package is imported or its command is run |
| 8.20.0 | 17:53 | When the package is imported or its command is run |

The later form matters for defenders. Turning off install scripts does not stop it, and a scanner that checks only for install scripts would rate those versions as clean.

**What the program does.** The package carried a file of about 7.8 MB, `dist/intro.js`, which is a container holding three compressed programs written in Rust. A loader picked the one that fits the operating system, wrote it to the temporary folder under a random hidden name, and started it in the background. According to Socket, StepSecurity, SafeDep, and JFrog, its targets include:

- npm tokens, SSH keys, and cloud credentials, including those available through cloud metadata and secret storage services
- configuration files of AI coding tools, which can contain API keys
- browser passwords, cookies, and stored data
- password managers and cryptocurrency wallets
- messaging and gaming applications

JFrog found that the program persists through system services, scheduled jobs, or launch entries, depending on the platform. It uses the Tor network for control and sends stolen files in bulk to a public file-sharing site. Wiz said it had not been able to confirm the exfiltration method independently.

**Ability to spread.** JFrog also found a routine in the Linux version that uses stolen npm tokens to add malicious code to other packages. It established this by analyzing the program and did not report any package infected that way.

**Published indicators.** The following come from StepSecurity, SafeDep, and JFrog:

| Type | Value |
|---|---|
| Network | 37.27.122[.]124 |
| Network | 57.128.246[.]79 |
| Network | temp[.]sh, a legitimate file-sharing service used for uploads |
| Network | check.torproject[.]org and archive.torproject[.]org, legitimate Tor Project sites contacted by the program |
| SHA-256, container | a41a523ef9517aab37ed6eea0ec881821bdcb7aefcb5c5f603adc7907f868c86 |
| SHA-256, Linux | fbbcf4d8f98168f78f5c0c47a9ae56d59ec8ac84a7c9ca6b797fedfb8d62d2bd |
| SHA-256, Windows | b7ca95d1b23c8e67416a25cedf741de0917c2096bbc9d24649eea7853d054903 |
| SHA-256, macOS | c8fd47d36bdf7c825378593ab82ed8c24d1dc52e26b507812393e24e1d5201fd |

## Attack Chain

### Stage 1: Developer machine compromised

An attacker gained access to a Jscrambler developer's computer and the credentials on it.

### Stage 2: Publishing token stolen

Using write access to the GitHub repository, the attacker ran a workflow that exposed the npm release token.

### Stage 3: Malicious versions published

Five versions were uploaded directly to npm. Clean releases from Jscrambler appeared in between.

### Stage 4: Program runs on the user's system

The program started during installation, or later on when the package was imported or run.

### Stage 5: Theft and persistence

The program collected credentials and wallets, sent them out, and set itself to start again after a reboot.

## Impact Assessment

**Downloads.** Jscrambler's advisory, as updated on July 13, gave npm's count of 1,479 downloads across the affected packages. Its report of July 16 raised that to 1,614. The company cautioned that a download is not an infection, and suggested that many came from researchers looking into the incident. Socket listed about 15,800 downloads a week for the package in normal times.

**Who is exposed.** The package is used mainly on developer workstations and in automated build systems. Such systems often hold tokens that allow publishing or deployment, so one infected installation could lead to further compromises.

**Indirect installation.** People could receive the malicious code without asking for it by name. These versions of related Jscrambler packages depended on the infected 8.18.0:

| Package | Affected | Fixed |
|---|---|---|
| jscrambler-webpack-plugin | 8.6.2 | 8.6.3 |
| gulp-jscrambler | 8.6.2 | 8.6.3 |
| grunt-jscrambler | 8.5.2 | 8.5.3 |
| jscrambler-metro-plugin | 9.0.2 | 9.0.3 |

SafeDep's first analysis on July 11 described these four packages as unaffected. Jscrambler identified the affected releases on July 13, so its later list should be used.

No confirmed victim outside Jscrambler was found in the sources reviewed up to December 25, 2026.

## Attribution

The attacker has not been identified. Jscrambler, Socket, SafeDep, and Wiz name no group.

JFrog says the program is a variant of IronWorm, which it had described a month earlier, and that its behavior resembles the Shai-Hulud family of npm worms. That is a judgment about the code, not about who used it. JFrog was the only vendor found to have published its own analysis supporting the IronWorm link.

Other npm compromises in 2026, such as those of [TanStack](/incidents/tanstack-npm-supply-chain-compromise-2026/) and [AsyncAPI](/incidents/asyncapi-npm-compromise-2026/), also involved release automation. No source reviewed connects them to this one.

## Timeline

### 2026-06-30 — Last clean release before the attack

Version 8.13.0 is published.

### 2026-07-11 — Malicious versions published

Version 8.14.0 appears at 15:12 UTC, and Socket flags it six minutes later. Jscrambler deprecates it, removes the developer's SSH key, and releases a clean 8.15.0. The attacker publishes four more infected versions between 17:26 and 17:53 UTC. The company enforces two-factor authentication for publishing, removes the stolen token, and releases 8.22.0 at 18:12 UTC. It publishes an advisory the same day.

### 2026-07-12 — IronWorm link published

JFrog publishes its analysis.

### 2026-07-13 — Malicious versions removed from npm

npm removes the infected versions. After public reports that 8.18.0 was also infected, Jscrambler extends its list and identifies the four dependent packages.

### 2026-07-16 — Cause explained

Jscrambler publishes its report on how the attack happened.

## Remediation & Mitigation

**Find out whether you are affected.** Search lock files, build logs, package caches, and private registries for the versions listed above, including the four dependent packages. Check automated builds that ran on or after July 11, 2026, and do not rely on install-script checks alone.

**If an affected version was installed or run:**

- Treat the system as compromised. Isolate it, and rebuild it from a clean state where possible.
- Replace every credential that was on it or available to the build: npm and GitHub tokens, cloud and SSH keys, API keys in AI tool settings, browser sessions, and passwords stored in the browser.
- Check npm accounts for releases you did not make.
- Move cryptocurrency to a new wallet created on a clean device.
- Look for the published indicators, for unfamiliar services, scheduled jobs, or startup entries, and for unexpected connections to Tor.

**Then update.** Install jscrambler 8.22.0 or later and the fixed versions of the related packages, after removing `node_modules` and clearing the npm cache.

**For teams that use npm packages.** Pin versions with a lock file, and set a minimum release age so that new versions are not installed within hours of publication. Give build jobs only the secrets they need, and restrict where they can connect.

**For package publishers.** Jscrambler's own list of changes is a useful model: manual approval with multi-factor authentication for releases, short-lived publishing credentials in place of stored tokens, fewer keys on developer machines, and approval by two people for critical release steps. It described the first and third as done and the others as planned.

## Sources & References

- [Jscrambler: Security Incident Postmortem: Malicious Versions of the jscrambler npm Package](https://jscrambler.com/blog/security-incident-postmortem-jscrambler/) — Jscrambler, 2026-07-16
- [Jscrambler: Security Advisory: Unauthorized Publication of a Malicious npm Package Affecting CI](https://jscrambler.com/blog/security-advisory-malicious-npm-package/) — Jscrambler, 2026-07-11
- [Socket: jscrambler npm Package Compromised in Supply Chain Attack](https://socket.dev/blog/jscrambler-supply-chain-attack) — Socket, 2026-07-11
- [StepSecurity: jscrambler npm package publishes malicious preinstall binary](https://www.stepsecurity.io/blog/jscrambler-npm-package-publishes-malicious-preinstall-binary) — StepSecurity, 2026-07-11
- [SafeDep: Official jscrambler npm Package Compromised Across Multiple Releases](https://safedep.io/blog/jscrambler-npm-supply-chain-compromise) — SafeDep, 2026-07-11
- [JFrog Security Research: IronWorm Returns as jscrambler, Rustier Than Ever](https://research.jfrog.com/post/ironworm-returns-rustier-than-ever/) — JFrog Security Research, 2026-07-12
- [Wiz: jscrambler npm package compromised in supply chain attack](https://threats.wiz.io/all-incidents/jscrambler-npm-package-compromised-in-supply-chain-attack) — Wiz, 2026-07-15
- [BleepingComputer: Hackers backdoor Jscrambler npm package with infostealer malware](https://bleepingcomputer.com/news/security/hackers-backdoor-jscrambler-npm-package-with-infostealer-malware) — BleepingComputer, 2026-07-13
- [The Hacker News: Compromised jscrambler 8.14.0 npm Release Drops Rust Infostealer During Install](https://thehackernews.com/2026/07/compromised-jscrambler-8140-npm-release.html) — The Hacker News, 2026-07-11
