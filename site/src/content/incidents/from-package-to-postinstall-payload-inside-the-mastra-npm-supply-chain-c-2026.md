---
eventId: TP-2026-0376
title: Mastra npm Supply-Chain Compromise via easy-day-js Postinstall Payload
date: 2026-06-17
attackType: supply-chain
severity: critical
sector: Open-source software / developer tooling
geography: Global
threatActor: Sapphire Sleet
attributionConfidence: A3
reviewStatus: draft_ai
confidenceGrade: C
generatedBy: dangermouse-bot
generatedDate: 2026-06-18
cves: []
relatedSlugs:
  - axios-unc1069-compromise
  - apt38
tags: [supply-chain, npm, mastra, easy-day-js, postinstall, malware, north-korea]
generation:
  provider: anthropic
  model: claude-opus-4-8
  tool: claude-cli
  agent: dangermouse-bot
  lane: danger-mouse-claude
  surface: claude-cli
  promptProfile: task-driven-incident-draft
sources:
  - publisher: Microsoft Security Blog
    url: https://www.microsoft.com/en-us/security/blog/2026/06/17/postinstall-payload-inside-mastra-npm-supply-chain-compromise/
    publicationDate: "2026-06-19"
    accessDate: "2026-12-24"
    publisherType: vendor
    reliability: R1
  - publisher: Mastra
    url: https://github.com/mastra-ai/mastra/issues/18061
    publicationDate: "2026-06-17"
    accessDate: "2026-12-24"
    publisherType: vendor
    reliability: R1
  - publisher: StepSecurity
    url: https://www.stepsecurity.io/blog/mastra-npm-packages-compromised-using-easy-day-js
    publicationDate: "2026-06-17"
    accessDate: "2026-12-24"
    publisherType: research
    reliability: R1
  - publisher: Aikido Security
    url: https://www.aikido.dev/blog/over-140-popular-mastra-npm-packages-hit-by-supply-chain-attack
    publicationDate: "2026-06-17"
    accessDate: "2026-12-24"
    publisherType: vendor
    reliability: R1
  - publisher: Snyk
    url: https://snyk.io/blog/a-forgotten-contributor-account-compromised-the-entire-mastra-npm-package-scope/
    publicationDate: "2026-06-17"
    accessDate: "2026-12-24"
    publisherType: vendor
    reliability: R1
  - publisher: The Hacker News
    url: https://thehackernews.com/2026/06/144-mastra-npm-packages-compromised-via.html
    publicationDate: "2026-06-17"
    accessDate: "2026-12-24"
    publisherType: media
    reliability: R2
mitreMappings:
  - techniqueId: T1195.001
    techniqueName: Compromise Software Dependencies and Development Tools
    tactic: Initial Access
    attack-version: v19
    confidence: confirmed
    evidence: Microsoft and StepSecurity report that more than 140 Mastra packages were republished with the malicious dependency easy-day-js.
  - techniqueId: T1059.007
    techniqueName: JavaScript
    tactic: Execution
    attack-version: v19
    confidence: confirmed
    evidence: The easy-day-js postinstall hook ran the setup.cjs script through Node.js.
  - techniqueId: T1547.001
    techniqueName: Registry Run Keys / Startup Folder
    tactic: Persistence
    attack-version: v19
    confidence: confirmed
    evidence: Microsoft describes a Windows Run key named NvmProtocal that starts the implant.
---

## Summary

Early on June 17, 2026 (UTC), an attacker republished packages of the Mastra AI framework on npm with an added dependency, `easy-day-js`. Its version 1.11.22 ran a script at installation that downloaded a second-stage implant for Windows, macOS, and Linux. The affected packages included `mastra`, `create-mastra`, and most of the `@mastra` scope.

Mastra says one of its maintainers was compromised through social engineering, and that it unpublished or deprecated the malicious versions within hours. On June 19, Microsoft attributed the attack with high confidence to Sapphire Sleet, the North Korean state actor it also holds responsible for the [Axios compromise](/incidents/axios-unc1069-compromise/) in March.

## Technical Analysis

**Dependency.** `easy-day-js` copied the popular `dayjs` date library. The attacker first published a clean version, 1.11.21, then 1.11.22 with a `postinstall` hook. The Mastra packages asked for `^1.11.21`, so npm resolved to the newer, malicious release while the declared version looked harmless.

**Dropper.** The hook ran `setup.cjs`, which turned off TLS certificate checks, downloaded a script from the attacker's server, started it as a hidden background process, and then deleted itself.

**Second stage.** Microsoft says the implant collects system details, copies browser history, inventories cryptocurrency wallet extensions, and can run commands from the operator. Aikido counts more than 160 wallet extensions among its targets. On Windows, later stages can add a backdoor, a Defender exclusion, and a service that runs as SYSTEM.

**Persistence.** The implant posed as a Node.js tool. It used a Run key on Windows, a LaunchAgent on macOS, and a systemd user unit on Linux.

## Attack Chain

### Stage 1: Maintainer Compromise

Mastra says a compromised LinkedIn account contacted its maintainer, who clicked a suspicious link during a call. The project required multifactor authentication for npm but had mistakenly allowed tokens to bypass it.

### Stage 2: Clean Bait Package

`easy-day-js` 1.11.21 was published on June 16.

### Stage 3: Malicious Releases

Version 1.11.22 followed on June 17, and the Mastra packages were republished to depend on it.

### Stage 4: Installation

Installing an affected package ran the hook without any user action.

### Stage 5: Implant and Data Theft

The second stage established persistence and sent collected data to the attacker.

## Impact Assessment

Counts of affected packages differ. Mastra says 116 malicious packages were published. Microsoft and StepSecurity say more than 140, Aikido 141, and The Hacker News 145.

`@mastra/core` alone had about 918,000 weekly downloads, according to Aikido. Those figures show the package's reach, not how many systems installed a malicious version. No victim count has been published.

## Attribution

Microsoft's June 19 update cites infrastructure and post-compromise methods that match earlier Sapphire Sleet activity. Aikido, without naming an actor, called the method nearly identical to the Axios attack. Snyk declined to speculate.

Accounts of how publishing access was gained do not fully agree. Microsoft and Snyk trace it to one npm account, which Snyk describes as belonging to a former contributor whose access was never revoked. Mastra says the compromised maintainer was a current, active employee.

## Timeline

### 2026-06-16 — Bait Package Published

The clean `easy-day-js` 1.11.21 appears at 07:05 UTC.

### 2026-06-17 — Malicious Packages Published

`easy-day-js` 1.11.22 appears at 01:01 UTC. StepSecurity saw Mastra packages republished from 01:12 to 02:39 UTC.

### 2026-06-17 — Packages Removed

Mastra learns of the attack at about 03:45 UTC. By about 07:00 UTC it has unpublished 110 packages and deprecated six that npm would not let it remove. Clean replacement versions follow about an hour later.

### 2026-06-19 — Attribution

Microsoft updates its analysis to name Sapphire Sleet.

## Remediation & Mitigation

- Search lockfiles, `node_modules`, and caches for `easy-day-js`. Any system that installed 1.11.22 should be treated as compromised.
- Known malicious versions include `mastra` 1.13.1, `create-mastra` 1.13.1, and `@mastra/core` 1.42.1. Microsoft lists `mastra` 1.13.0 and `@mastra/core` 1.42.0 and earlier as safe. Mastra later published clean versions of every affected package.
- Isolate affected hosts, then remove persistence or, preferably, rebuild. Look for `C:\ProgramData\NodePackages`, the Run key values `NvmProtocal` and `MicrosoftUpdate`, `C:\ProgramData\system.bat`, `com.nvm.protocal.plist` on macOS, and `nvmconf.service` on Linux.
- From a clean system, rotate all credentials that an affected host could reach. Snyk also advises moving funds out of any wallet whose browser extension was on the host.
- Block and search logs for `23.254.164[.]92` and `23.254.164[.]123`, the servers named by Microsoft, StepSecurity, and Aikido. Microsoft also lists the domains `teams[.]onweblive[.]org` and `maskasd[.]com`.
- Turn off install scripts by default, install from committed lockfiles, and revoke publishing rights when contributors leave.

## Sources & References

- [Microsoft Security Blog: From package to postinstall payload: Inside the Mastra npm supply chain compromise by Sapphire Sleet](https://www.microsoft.com/en-us/security/blog/2026/06/17/postinstall-payload-inside-mastra-npm-supply-chain-compromise/) — Microsoft Security Blog, 2026-06-19
- [Mastra: INCIDENT REPORT: 2026-06-16: Mastra hit by supply-chain attack](https://github.com/mastra-ai/mastra/issues/18061) — Mastra, 2026-06-17
- [StepSecurity: Mastra npm Supply Chain Attack: 140+ Packages Backdoored via easy-day-js Typosquat](https://www.stepsecurity.io/blog/mastra-npm-packages-compromised-using-easy-day-js) — StepSecurity, 2026-06-17
- [Aikido Security: Over 140 popular Mastra npm Packages Hit by Supply Chain Attack](https://www.aikido.dev/blog/over-140-popular-mastra-npm-packages-hit-by-supply-chain-attack) — Aikido Security, 2026-06-17
- [Snyk: A Forgotten Contributor Account Compromised the Entire Mastra npm Package Scope](https://snyk.io/blog/a-forgotten-contributor-account-compromised-the-entire-mastra-npm-package-scope/) — Snyk, 2026-06-17
- [The Hacker News: 145 Mastra npm Packages Compromised via Hijacked Contributor Account](https://thehackernews.com/2026/06/144-mastra-npm-packages-compromised-via.html) — The Hacker News, 2026-06-17
