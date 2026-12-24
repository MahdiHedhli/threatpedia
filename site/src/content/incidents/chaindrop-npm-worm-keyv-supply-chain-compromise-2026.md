---
eventId: "TP-2026-0387"
title: "ChainDrop npm Worm Spread Through Compromised keyv Packages"
date: 2026-08-04
attackType: "Supply Chain"
severity: critical
sector: "Technology"
geography: "Global"
threatActor: "Unknown"
attributionConfidence: A5
reviewStatus: "draft_ai"
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-23
cves: []
relatedSlugs:
  - "tanstack-npm-supply-chain-compromise-2026"
  - "mini-shai-hulud-compromised-antv-npm-packages-enable-ci-cd-credential-th-2026"
tags:
  - "supply-chain"
  - "npm"
  - "worm"
  - "chaindrop"
  - "shai-hulud"
  - "keyv"
  - "github-actions"
  - "credential-theft"
  - "ci-cd"
sources:
  - url: "https://jaredwray.com/blog/keyv-and-cacheable-chaindrop-worm"
    publisher: "Jared Wray"
    publisherType: community
    reliability: R1
    publicationDate: "2026-08-31"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.csa.gov.sg/alerts-and-advisories/advisories/ad-2026-009/"
    publisher: "Cyber Security Agency of Singapore"
    publisherType: government
    reliability: R1
    publicationDate: "2026-08-06"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.microsoft.com/en-us/security/blog/2026/08/04/chaindrop-supply-chain-compromise-anatomy-self-propagating-worm/"
    publisher: "Microsoft Security Blog"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-08-04"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.stepsecurity.io/blog/chaindrop-npm-worm"
    publisher: "StepSecurity"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-08-04"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.aikido.dev/blog/keyv-and-friends-compromised-in-npm-supply-chain-attack"
    publisher: "Aikido Security"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-08-04"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://securitylabs.datadoghq.com/articles/npm-worm-compromises-popular-npm-packages/"
    publisher: "Datadog Security Labs"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-08-04"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.wiz.io/blog/keyv-and-cacheable-npm-supply-chain-attack"
    publisher: "Wiz"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-08-04"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://orca.security/resources/blog/compromised-keyv-npm-supply-chain-attack/"
    publisher: "Orca Security"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-08-05"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.elastic.co/security-labs/shai-hulud-chaindrop-npm-supply-chain"
    publisher: "Elastic Security Labs"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-08-06"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://unit42.paloaltonetworks.com/chaindrop-npm-worm-analysis/"
    publisher: "Palo Alto Networks Unit 42"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-08-06"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://blog.gitguardian.com/keyv-mini-shai-hulud/"
    publisher: "GitGuardian"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-08-07"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.zscaler.com/blogs/security-research/tracking-shai-hulud-inside-chaindrop-npm-worm"
    publisher: "Zscaler"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-08-11"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://cyberscoop.com/teampcp-cybercrime-arrests-supply-chain-attacks/"
    publisher: "CyberScoop"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-27"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://securityscorecard.com/blog/teampcp-part-2-the-threat-outlived-its-makers/"
    publisher: "SecurityScorecard"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-12-10"
    accessDate: "2026-12-23"
    archived: false
mitreMappings:
  - techniqueId: "T1195.001"
    techniqueName: "Compromise Software Dependencies and Development Tools"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Malicious versions of keyv, flat-cache, cache-manager and other widely used npm dependencies were published to the registry; Microsoft counted more than 400 affected packages."
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: probable
    evidence: "The maintainer reports attacker API activity authenticated with a personal access token and believes an old full-access GitHub token was the credential used."
  - techniqueId: "T1059.007"
    techniqueName: "JavaScript"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Unit 42 describes the Bun runtime executing the JavaScript payload after an npm preinstall hook starts the loader."
  - techniqueId: "T1546"
    techniqueName: "Event Triggered Execution"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Unit 42 and Elastic describe a Claude Code SessionStart hook and a VS Code folder-open task that run the loader again when a repository is opened."
  - techniqueId: "T1552.001"
    techniqueName: "Credentials In Files"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft and Aikido describe collection from credential files, .npmrc and .env files, shell histories, SSH keys and cloud configuration."
  - techniqueId: "T1528"
    techniqueName: "Steal Application Access Token"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Unit 42 maps the theft of GitHub CLI credentials to this technique; Aikido also lists npm tokens and GitHub Actions OIDC tokens."
  - techniqueId: "T1552.005"
    techniqueName: "Cloud Instance Metadata API"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Aikido lists the EC2 and ECS metadata endpoints among the sources of AWS credentials."
  - techniqueId: "T1614.001"
    techniqueName: "System Language Discovery"
    tactic: "Discovery"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft and Unit 42 report that the payload exits on systems set to Russian."
  - techniqueId: "T1102.001"
    techniqueName: "Dead Drop Resolver"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Datadog and Elastic describe lookup of the current server address from an Ethereum smart contract, with signed GitHub commit markers as a backup."
  - techniqueId: "T1567.001"
    techniqueName: "Exfiltration to Code Repository"
    tactic: "Exfiltration"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Several vendors describe encrypted results committed to public GitHub repositories; Unit 42 found 453 matching repositories across five accounts."
---

## Summary

On August 4, 2026, an attacker with access to the GitHub account of the maintainer of `keyv` and `cacheable` released malicious versions of 11 npm packages through the projects' own release workflows. The first, `keyv@6.0.0`, appeared at 09:35 UTC. The code inside stole developer and build-system credentials and used any npm publishing rights it found to infect further packages. Security companies named the worm ChainDrop and describe it as a member of the Shai-Hulud malware family.

Within hours the worm had reached packages owned by unrelated organizations. Microsoft counted more than 400 affected packages, and Aikido listed 444 packages and 1,381 versions on August 5. Other counts are higher. Aikido put the combined monthly downloads of the affected packages at more than 2 billion, a measure of potential reach rather than of infected machines.

The maintainer, Jared Wray, says GitHub and npm stopped the spread and removed the infected releases within about seven hours. Who was behind the attack is disputed: Orca names TeamPCP and Zscaler links the malware to it, while Unit 42 says it cannot yet tell and SecurityScorecard recorded the attack as unattributed.

## Technical Analysis

**Initial access.** In an account published on August 31, the maintainer wrote that one of their machines had been infected and that it held repositories, `.env` files and an old GitHub token with full access. They thought a newer read-only token had replaced it. They believe the old token was the credential used, but say how the attacker obtained it has not been established. Passkeys and two-factor authentication were already enabled.

**Trusted publishing.** The attacker did not need an npm password. Changes pushed to the source repositories triggered the legitimate release workflows, so the poisoned releases carried valid provenance records. StepSecurity notes that provenance shows which commit was built, not whether anyone authorized that commit.

**Execution.** The malicious packages added an npm `preinstall` hook, which runs before installation finishes. A small loader fetched the Bun JavaScript runtime and started an obfuscated second stage. Microsoft and Unit 42 report that the payload exits on systems set to Russian.

**Credential theft.** Vendors list npm and GitHub tokens, AWS credentials, Kubernetes and HashiCorp Vault secrets, SSH keys, shell histories and `.env` files among the targets. On GitHub Actions runners the malware also read process memory. GitGuardian says its list of file locations had grown to 469, from 189 in earlier variants.

**Spread.** With a usable npm token, the worm listed every package that identity could publish, added its loader, raised the patch version and republished. With suitable GitHub access it committed hooks for Claude Code and Visual Studio Code to as many as 50 branches per repository. Opening such a repository could start the malware without any npm install. Unit 42 found that only the Visual Studio Code hook reached a payload in the build it studied; Elastic describes both hooks as working.

**Command and control.** The server address was read from an Ethereum smart contract, which let the operator change servers without altering the malware. Signed markers in GitHub commits served as a backup. Collected data was encrypted before it left the machine, but Microsoft and Unit 42 note that a stolen GitHub token sent through the repository channel was only Base64-encoded, so others could read it. Microsoft, Datadog and Unit 42 describe an HTTPS server as the first destination and public GitHub repositories as the fallback; Aikido describes the reverse order.

**Token monitor.** Vendors disagree about a component that watches a stolen GitHub token and acts if it is revoked. Microsoft says the payload tries to install it, with a destructive handler, only in a conditional GitHub fallback path. StepSecurity and Zscaler say the worm installs it, and StepSecurity advises removing it before rotating credentials. Wiz says it is armed selectively by the control server. Unit 42 found that the installer was never called in its sample, and Datadog lists the related files as dormant.

## Attack Chain

### Stage 1: Maintainer account access

The first API request tied to the attacker, authenticated with a personal access token, came at 08:34 UTC on August 4.

### Stage 2: Poisoned source and release

Malicious files were committed to the `keyv` repository at 09:02 UTC. The project's workflow published `keyv@6.0.0` at 09:35. Nine `cacheable`-family packages followed between 10:09 and 10:14, and `ecto@5.0.1` at 10:28.

### Stage 3: Install-time execution

Developer machines and build runners that installed an affected version ran the `preinstall` hook, unless lifecycle scripts were blocked.

### Stage 4: Credential collection and exfiltration

The payload gathered secrets from files, environment variables, command-line tools, cloud services and runner memory, then sent them out in encrypted form.

### Stage 5: Self-propagation

Stolen npm tokens were used to republish other packages. StepSecurity places the first package outside the maintainer's projects at 09:38 UTC, three minutes after the first malicious `keyv` release.

## Impact Assessment

**First-wave packages.** The Cyber Security Agency of Singapore and the maintainer list the same 11 malicious versions:

- `keyv` 6.0.0
- `flat-cache` 6.1.24
- `file-entry-cache` 11.1.6
- `cacheable-request` 13.0.20
- `cacheable` 2.5.1
- `cache-manager` 7.2.10
- `@cacheable/memory` 2.2.1
- `@cacheable/node-cache` 3.1.2
- `@cacheable/utils` 2.5.1
- `@cacheable/net` 2.1.1
- `ecto` 5.0.1

The maintainer and StepSecurity both give `keyv` 5.6.0 as a clean version. They also found that several `@keyv/*` adapters published at version 6.0.0 just before `keyv` itself did not contain the payload.

**Total spread.** Published counts differ in date and method:

| Source | Packages | Versions |
| --- | --- | --- |
| Microsoft, August 4 | More than 400 | Not given |
| StepSecurity, August 4 | 444 | 2,212 |
| Aikido, August 5 | At least 444 | 1,381 |
| Orca, August 5 | At least 868 beyond the first ten | 1,381 |
| GitGuardian, August 7 | More than 800 | Thousands |
| SecurityScorecard, December 10 | 447 | 2,279 |

Orca gives the same version total as Aikido but almost twice as many packages, and GitGuardian describes its figure as reported rather than measured.

StepSecurity's list of second-wave namespaces includes `@servicetitan` (141 packages), `@onereach` (78), `@or-sdk` (74), `@ornikar` (42) and `@qlik` (28). Packages from Deliveroo and Picsart were also affected.

**Confirmed execution.** Far less is known about how many systems ran the malware. Unit 42 detected it in 10 distinct environments and found 453 public GitHub repositories, across five accounts, that matched its exfiltration pattern. Aikido counted about 1,300 public repositories carrying the worm's description text. None of the sources cited here gives a total for stolen credentials or affected organizations.

## Attribution

The Singapore government advisory names no actor. The code lineage is widely agreed: Unit 42 places it in the Shai-Hulud line, and Wiz says it draws heavily on the public Mini Shai-Hulud source code. The group [TeamPCP](/threat-actors/teampcp/) released that code in May 2026, so shared code does not identify the operator.

Orca attributes the attack to TeamPCP without explaining why. Zscaler calls ChainDrop a variant of Mini Shai-Hulud linked to TeamPCP and gives no separate evidence about who ran this attack. Unit 42 says it cannot yet tell whether TeamPCP did. In December, SecurityScorecard noted that its dataset rates ChainDrop as TeamPCP with moderate confidence on the basis of Zscaler's description. Its own review put confidence in that attribution as low and recorded the worm as unattributed.

Two men accused of belonging to TeamPCP were arrested in Western Australia and charged on August 26. CyberScoop's account of the case covers earlier attacks, including the [May 2026 TanStack compromise](/incidents/tanstack-npm-supply-chain-compromise-2026/), and does not mention ChainDrop. The charges are allegations.

## Timeline

### 2026-08-04, 08:34 UTC — First attacker activity

The maintainer's logs show the first token-authenticated API request tied to the attacker.

### 2026-08-04, 09:02 UTC — Malicious commit

An install hook and payload files are added to the `keyv` repository. At 09:08 a commenter on a related pull request warns against merging or publishing, according to Datadog.

### 2026-08-04, 09:35 UTC — First malicious release

`keyv@6.0.0` is published with valid provenance. A package outside the maintainer's projects is infected at 09:38.

### 2026-08-04, 10:09–10:28 UTC — More packages poisoned

Nine `cacheable`-family packages and `ecto` are published with the payload. The first public warning in the `cacheable` repository comes at 10:17.

### 2026-08-04, 10:39 UTC — Removal begins

npm starts to remove affected versions. A clean `keyv@5.6.0` is again the default version by about 11:15.

### 2026-08-04, 12:00 UTC — Last recorded attacker activity

The final attacker-linked API request appears in the maintainer's logs. StepSecurity observes second-wave publishing until 13:20.

### 2026-08-04, 18:10 UTC — Clean defaults restored

All 11 original packages point to known-clean versions.

### 2026-08-05 — Count revised

Aikido raises its count to at least 444 packages and 1,381 versions. GitGuardian dates the last malicious package it knows of to this day, later than the maintainer's seven-hour estimate for stopping the spread.

### 2026-08-06 — Singapore advisory

The Cyber Security Agency of Singapore advises organizations to remove affected versions, rebuild systems that installed them and rotate credentials.

### 2026-08-31 — Maintainer's account published

Jared Wray describes the leftover token, the response and changes to the projects' release process.

## Remediation & Mitigation

**For anyone who installed an affected version**

- Search lockfiles, build logs, package caches and artifact stores for the versions above, then check a maintained vendor list for the second wave. Compare exact versions: SecurityScorecard found 34 listed versions still online that matched their clean releases.
- Treat the workstation or runner as compromised even if the package has since been removed, and rebuild it.
- Isolate the system and look for the token monitor before revoking GitHub tokens, given the unresolved vendor findings on what it does.
- Rotate npm, GitHub, cloud, Kubernetes, Vault and SSH credentials from a clean machine.
- Review repositories and all branches for unexpected `.claude/settings.json` and `.vscode/tasks.json` changes. Aikido and Elastic report the commit message `chore: update config`.
- Check npm accounts for unexpected patch releases, and GitHub accounts for public repositories described as "Shai-Hulud: Here We Go Again".

**Reducing exposure to similar attacks**

- Upgrade to npm 12 or later, which Elastic says blocks `preinstall` hooks by default, and set a minimum release age so that new versions are not installed at once.
- Remove long-lived tokens that can write to repositories or publish packages. Check that a replaced token has been revoked.
- Require human approval before a release is published. The maintainer now has builds staged by automation and promoted by a person with two-factor authentication.
- Do not treat valid provenance as proof that a release was authorized.

**Published indicators**

| Type | Value | Source |
| --- | --- | --- |
| Domain | `npm-cache[.]com` | Microsoft, Aikido, Unit 42 |
| Domain | `awqhnjewqjkl[.]icu` | Datadog, Elastic, Unit 42 |
| Domain | `pypi-get[.]com`, `js-mirror[.]com` | Microsoft, Datadog, Unit 42 |
| Ethereum contract | `0xE1f2395ee43e45A1556EC6438a88c31B83493103` | Microsoft, Aikido, Datadog, Unit 42 |
| SHA-256, package loader | `54dc7ea54a1317cca0e890a2770630cf7fa6c97813e0cb9d2caa93012b350668` | Microsoft, Aikido |
| SHA-256, second loader | `fd3ca4007b225fdf8de7af4345a19179d5efa8c4bb9205f88cda806e5684b1eb` | Microsoft, Aikido |
| SHA-256, main payload | `9fc2570b7cef51c1b8df116d144d11ff4096357be7d2c4c6367cfc2509cf1bcc` | Microsoft, Aikido |

## Sources & References

- [Jared Wray: Keyv and Cacheable - Chaindrop Worm](https://jaredwray.com/blog/keyv-and-cacheable-chaindrop-worm) — Jared Wray, 2026-08-31
- [Cyber Security Agency of Singapore: Ongoing npm Supply Chain Attack Affecting Keyv and Related Packages ("Shai-Hulud" Worm)](https://www.csa.gov.sg/alerts-and-advisories/advisories/ad-2026-009/) — Cyber Security Agency of Singapore, 2026-08-06
- [Microsoft Security Blog: ChainDrop supply chain compromise: Anatomy of a self-propagating worm](https://www.microsoft.com/en-us/security/blog/2026/08/04/chaindrop-supply-chain-compromise-anatomy-self-propagating-worm/) — Microsoft Security Blog, 2026-08-04
- [StepSecurity: ChainDrop npm Worm: Bun-loaded CI/CD credential harvester with Ethereum dead-drop C2](https://www.stepsecurity.io/blog/chaindrop-npm-worm) — StepSecurity, 2026-08-04
- [Aikido Security: Keyv and friends compromised in active Shai-Hulud supply chain attack](https://www.aikido.dev/blog/keyv-and-friends-compromised-in-npm-supply-chain-attack) — Aikido Security, 2026-08-04
- [Datadog Security Labs: 'ChainDrop' worm compromises hundreds of popular npm packages](https://securitylabs.datadoghq.com/articles/npm-worm-compromises-popular-npm-packages/) — Datadog Security Labs, 2026-08-04
- [Wiz: keyv and cacheable npm Package Hijacked in Supply Chain Attack](https://www.wiz.io/blog/keyv-and-cacheable-npm-supply-chain-attack) — Wiz, 2026-08-04
- [Orca Security: Compromised keyv Maintainer Account Triggers Massive npm Supply Chain Attack](https://orca.security/resources/blog/compromised-keyv-npm-supply-chain-attack/) — Orca Security, 2026-08-05
- [Elastic Security Labs: Shai-Hulud strikes again: CHAINDROP worm hits 400+ npm packages](https://www.elastic.co/security-labs/shai-hulud-chaindrop-npm-supply-chain) — Elastic Security Labs, 2026-08-06
- [Palo Alto Networks Unit 42: ChainDrop: Inside a Self-Propagating npm Worm](https://unit42.paloaltonetworks.com/chaindrop-npm-worm-analysis/) — Palo Alto Networks Unit 42, 2026-08-06
- [GitGuardian: Mini Shai-Hulud's Latest Wave: 280 New Places It Hunts for Your Secrets](https://blog.gitguardian.com/keyv-mini-shai-hulud/) — GitGuardian, 2026-08-07
- [Zscaler: Tracking Shai-Hulud: Inside the ChainDrop NPM Worm](https://www.zscaler.com/blogs/security-research/tracking-shai-hulud-inside-chaindrop-npm-worm) — Zscaler, 2026-08-11
- [CyberScoop: Two alleged TeamPCP members arrested and charged after months of software supply-chain chaos](https://cyberscoop.com/teampcp-cybercrime-arrests-supply-chain-attacks/) — CyberScoop, 2026-08-27
- [SecurityScorecard: TeamPCP Part 2: The Threat Outlived Its Makers](https://securityscorecard.com/blog/teampcp-part-2-the-threat-outlived-its-makers/) — SecurityScorecard, 2026-12-10
