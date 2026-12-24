---
eventId: TP-2026-0323
title: "Mini Shai Hulud: Compromised @antv npm Packages Enable CI/CD Credential Theft"
date: 2026-05-19
attackType: supply-chain
severity: high
sector: Software supply chain / DevOps
geography: Global
threatActor: TeamPCP
attributionConfidence: A3
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: dangermouse-bot
generatedDate: 2026-05-28
cves: []
relatedSlugs:
  - teampcp-supply-chain-campaign-2026
  - teampcp
  - tanstack-npm-supply-chain-compromise-2026
tags:
  - antv
  - npm
  - ci-cd
  - credential-theft
  - supply-chain
  - github-actions
  - worm
mitreMappings:
  - techniqueId: "T1195.001"
    techniqueName: "Compromise Software Dependencies and Development Tools"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft, Snyk and JFrog report malicious npm versions published through a compromised @antv maintainer account."
  - techniqueId: "T1003.007"
    techniqueName: "Proc Filesystem"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft says the payload located the GitHub Actions runner process through /proc and read secrets from its memory."
  - techniqueId: "T1567.001"
    techniqueName: "Exfiltration to Code Repository"
    tactic: "Exfiltration"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft describes a fallback channel that committed stolen data to GitHub repositories."
sources:
  - url: "https://www.microsoft.com/en-us/security/blog/2026/05/20/mini-shai-hulud-compromised-antv-npm-packages-enable-ci-cd-credential-theft/"
    publisher: "Microsoft Security Blog"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-05-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://socket.dev/blog/antv-packages-compromised"
    publisher: "Socket"
    publisherType: research
    reliability: R2
    publicationDate: "2026-05-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://snyk.io/blog/mini-shai-hulud-antv-npm-supply-chain-attack/"
    publisher: "Snyk"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-05-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://research.jfrog.com/post/shai-hulud-here-we-go-again-may19/"
    publisher: "JFrog Security Research"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-05-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://unit42.paloaltonetworks.com/monitoring-npm-supply-chain-attacks/"
    publisher: "Palo Alto Networks Unit 42"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-07-15"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://securityscorecard.com/blog/teampcp-part-2-the-threat-outlived-its-makers/"
    publisher: "SecurityScorecard"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-12-10"
    accessDate: "2026-12-24"
    archived: false
---

## Summary

On May 19, 2026, an attacker used the compromised npm maintainer account `atool` to publish malicious versions of more than 300 packages, many in the `@antv` data-visualization family. Widely used packages outside that scope, including `echarts-for-react` and `size-sensor`, were also affected. An install script stole credentials from build systems and developer machines.

The attack was a wave of the self-spreading Mini Shai-Hulud worm. GitHub removed 640 malicious packages and invalidated 61,274 npm access tokens, according to Microsoft. Several vendors attribute the wave to [TeamPCP](/threat-actors/teampcp/), but the worm's source code was already public, which weakens attribution based on the code alone.

## Technical Analysis

**Execution.** The malicious versions replaced `index.js` with an obfuscated file of about 499 KB and ran it through a `preinstall` hook. The script used the Bun JavaScript runtime and installed it if it was missing.

**Targets.** Microsoft lists credentials for GitHub, npm, AWS, HashiCorp Vault, Kubernetes, and 1Password. On GitHub Actions runners, the payload read secrets directly from the memory of the runner process, which bypasses log masking. It also gave itself passwordless `sudo` rights.

Microsoft's analysis says the payload stops unless it is running in GitHub Actions on Linux. Snyk and JFrog nevertheless describe persistence for developer machines, so a workstation that installed an affected version should not be assumed safe.

**Exfiltration.** Stolen data went to `t.m-kosche[.]com` over HTTPS. As a fallback, the malware committed it to GitHub repositories, including new public ones created under victims' accounts. Microsoft counted more than 2,200 such repositories.

**Spread.** The worm republished packages with stolen tokens. Microsoft says it could also forge build provenance through Sigstore. JFrog warns that valid provenance is therefore no proof that a version from this period is genuine.

**Persistence.** Snyk and JFrog describe:

- startup hooks in Claude Code settings and VS Code tasks that run when a folder is opened; JFrog also found hooks for Codex
- a background Python program stored at `~/.local/share/kitty/cat.py`, which JFrog calls `kitty-monitor` and says survives token rotation
- a `gh-token-monitor` service that checks a stolen GitHub token every 60 seconds and, according to JFrog, can delete the user's home and Documents folders if the token stops working

JFrog and Microsoft both publish a string from the malware that threatens to destroy the owner's computer if a token is invalidated.

## Attack Chain

### Stage 1: Maintainer Account Compromise

The attacker gained control of `atool`, which maintained 547 packages. JFrog names a second hijacked account, `prop`, that published six packages. None of the sources cited here explains how the accounts were taken.

### Stage 2: Mass Publication

Snyk dates the first malicious version to 01:39 UTC on May 19 and describes two bursts, the second ending at about 02:06 UTC.

### Stage 3: Install-Time Execution

Projects that resolved an affected version, directly or through another package, ran the payload during installation.

### Stage 4: Credential Theft and Spread

The payload collected secrets, sent them out, and used stolen tokens to reach further packages and repositories.

## Impact Assessment

Published counts are close but not identical:

| Source | Malicious versions | Packages |
| --- | --- | --- |
| Snyk | 637 | 323 |
| Unit 42 | 639 | 323 |
| JFrog | — | 325 |
| SecurityScorecard | 683 | 357 |

`echarts-for-react` alone had about 1.1 million weekly downloads, according to Socket. That shows potential reach, not the number of affected systems.

## Attribution

Snyk attributes the wave to TeamPCP. Unit 42 also reports the attribution of the May waves to the group, but cautions against relying on worm lineage alone after the source code was released on May 12. SecurityScorecard links the @antv wave to TeamPCP with medium confidence and dates the code release to May 11. Microsoft refers only to a threat actor.

The [TeamPCP campaign](/campaigns/teampcp-supply-chain-campaign-2026/) page covers the earlier and related waves.

## Timeline

### 2026-05-11 — TanStack Wave

An earlier wave of the same worm hits [TanStack packages](/incidents/tanstack-npm-supply-chain-compromise-2026/). The worm's source code is released publicly on May 11 or 12.

### 2026-05-19 — @antv Packages Compromised

Malicious versions are published from 01:39 UTC. Snyk puts detection at about 02:18 UTC. Socket, Snyk, and JFrog publish warnings the same day.

### 2026-05-20 — Microsoft Analysis

Microsoft publishes its analysis and says the @antv authors have reported the situation as resolved.

### 2026-12-01 — Remaining Loaders Removed

npm removes the last three malicious versions from this wave, according to SecurityScorecard. They fetched the payload from a GitHub commit, which had already been deleted, so SecurityScorecard describes them as inert by then.

## Remediation & Mitigation

Order matters if an affected version was installed, because the token monitor can react to revocation:

1. Isolate the machine or runner.
2. Stop and remove persistence: the `gh-token-monitor` service, the `kitty-monitor` service and its `kitty/cat.py` program, and any unexpected Claude Code hooks, Codex hooks, or VS Code tasks. Confirm that they are gone.
3. Only then revoke and replace every credential the system could reach, from a clean machine.

Also:

- Check lockfiles and caches for `@antv` packages and other packages maintained by `atool`. Snyk advises pinning to versions published before May 19. JFrog lists the affected versions.
- Search specifically for `jest-date-mock` 1.0.11, `size-sensor` 1.0.4, and `echarts-for-react` 3.0.7. These versions had no install hook of their own and pulled the payload through a dependency on a GitHub commit, so scanners could miss them. JFrog also lists `jest-date-mock` 1.1.11 and 1.2.11, `size-sensor` 1.1.4 and 1.2.4, and `echarts-for-react` 3.1.7 and 3.2.7 as malicious.
- Look for unexpected public repositories, workflows, and branches in GitHub accounts that the affected system could access.
- Search logs for connections to `t.m-kosche[.]com`.
- Install with `--ignore-scripts` where possible, use lockfiles, and delay adoption of new versions. Unit 42 suggests blocking versions less than 24 to 72 hours old.

## Sources & References

- [Microsoft Security Blog: Mini Shai Hulud: Compromised @antv npm packages enable CI/CD credential theft](https://www.microsoft.com/en-us/security/blog/2026/05/20/mini-shai-hulud-compromised-antv-npm-packages-enable-ci-cd-credential-theft/) — Microsoft Security Blog, 2026-05-20
- [Socket: Active Supply Chain Attack Compromises @antv Packages on npm](https://socket.dev/blog/antv-packages-compromised) — Socket, 2026-05-19
- [Snyk: Mini Shai-Hulud Hits AntV: 300+ Malicious npm Packages Published via Compromised Maintainer Account](https://snyk.io/blog/mini-shai-hulud-antv-npm-supply-chain-attack/) — Snyk, 2026-05-19
- [JFrog Security Research: Shai-Hulud Returns: npm Worm hits @antv in latest ongoing campaign](https://research.jfrog.com/post/shai-hulud-here-we-go-again-may19/) — JFrog Security Research, 2026-05-19
- [Palo Alto Networks Unit 42: The npm Threat Landscape: Attack Surface and Mitigations (Updated July 15)](https://unit42.paloaltonetworks.com/monitoring-npm-supply-chain-attacks/) — Palo Alto Networks Unit 42, 2026-07-15
- [SecurityScorecard: TeamPCP Part 2: The Threat Outlived Its Makers](https://securityscorecard.com/blog/teampcp-part-2-the-threat-outlived-its-makers/) — SecurityScorecard, 2026-12-10
