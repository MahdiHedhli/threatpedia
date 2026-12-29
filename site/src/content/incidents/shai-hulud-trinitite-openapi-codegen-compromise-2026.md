---
eventId: "TP-2026-0465"
title: "Trinitite Worm Published Through openapi-react-query-codegen Workflow"
date: 2026-08-28
attackType: "Supply Chain"
severity: high
sector: "Technology"
geography: "Global"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: "draft_ai"
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "chaindrop-npm-worm-keyv-supply-chain-compromise-2026"
  - "tanstack-npm-supply-chain-compromise-2026"
  - "asyncapi-npm-compromise-2026"
  - "mini-shai-hulud-compromised-antv-npm-packages-enable-ci-cd-credential-th-2026"
  - "teampcp"
tags:
  - "supply-chain"
  - "npm"
  - "worm"
  - "trinitite"
  - "shai-hulud"
  - "github-actions"
  - "trusted-publishing"
  - "credential-theft"
  - "ci-cd"
sources:
  - url: "https://7nohe.dev/post/npm-supply-chain-attack-postmortem/"
    publisher: "7nohe"
    publisherType: community
    reliability: R1
    publicationDate: "2026-08-29"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.stepsecurity.io/blog/7nohe-openapi-react-query-codegen-compromised-npm-publishing-workflow"
    publisher: "StepSecurity"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-08-28"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://socket.dev/blog/openapi-react-query-codegen-npm-compromise"
    publisher: "Socket"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-08-28"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.endorlabs.com/learn/trojanized-7nohe-openapi-react-query-codegen-adds-pypi-to-a-self-replicating-npm-worm"
    publisher: "Endor Labs"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-08-28"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://safedep.io/mini-shai-hulud-openapi-react-query-codegen-compromised/"
    publisher: "SafeDep"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-08-29"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.ox.security/blog/shai-hulud-trinitite-sponsored-by-preview-2-effects/"
    publisher: "OX Security"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-08-29"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://research.jfrog.com/post/shai-hulud-trinitite/"
    publisher: "JFrog Security Research"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-08-30"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.mend.io/blog/mini-shai-hulud-hits-openapi-react-query-codegen/"
    publisher: "Mend.io"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-09-01"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1195.001"
    techniqueName: "Compromise Software Dependencies and Development Tools"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The maintainer and several vendors report ten malicious npm versions published through the project's own release workflow."
  - techniqueId: "T1059.007"
    techniqueName: "JavaScript"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Endor Labs and JFrog describe a JavaScript loader that fetches the Bun runtime and runs the main payload."
  - techniqueId: "T1543.002"
    techniqueName: "Systemd Service"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "JFrog and Socket describe systemd user services on Linux that keep a token monitor running."
  - techniqueId: "T1552.001"
    techniqueName: "Credentials In Files"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Socket reports that the payload collects credentials from files, environment variables, process memory, and cloud metadata services."
  - techniqueId: "T1528"
    techniqueName: "Steal Application Access Token"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "JFrog lists GitHub, npm, PyPI, and RubyGems tokens among the targets."
  - techniqueId: "T1567.001"
    techniqueName: "Exfiltration to Code Repository"
    tactic: "Exfiltration"
    attack-version: "v19"
    confidence: confirmed
    evidence: "JFrog, Socket, and OX Security describe encrypted results committed to new public GitHub repositories."
  - techniqueId: "T1485"
    techniqueName: "Data Destruction"
    tactic: "Impact"
    attack-version: "v19"
    confidence: possible
    evidence: "JFrog says the token monitor can delete the user's home directory if a stolen GitHub token is revoked. No case of deletion was reported."
---

## Summary

On August 28, 2026, someone with no access to the project published ten malicious versions of `@7nohe/openapi-react-query-codegen`, an npm tool that generates React code from API descriptions. The attacker opened a pull request and posted a two-word comment. The project's release workflow then ran the attacker's code, with permission to publish, without checking who had written the comment.

The packages carried a credential-stealing worm of the Shai-Hulud family. Its operators labeled this version "Trinitite: Sponsored by Preview 2 Effects". It could reuse stolen credentials to infect further npm and RubyGems packages, and it had code for handling PyPI tokens. SafeDep found no other compromised package, and none of the other analyses cited here reports confirmed spread.

The versions went out within about 21 minutes. The `latest` tag pointed to malware for more than two and a half hours. The package has roughly 150,000 weekly downloads, but no source says how many people installed an infected version. The attacker has not been identified.

## Technical Analysis

**The weak workflow.** The release job ran whenever a comment on a pull request consisted of a set phrase. It did not check whether the commenter belonged to the project. It then checked out the code in the pull request, installed it, and published with permission to use npm trusted publishing, which issues short-lived credentials to approved build jobs. The maintainer says a contributor added the comment trigger, a later change made the job run pull request code, and the March 2026 move to trusted publishing gave the job publishing rights.

**No stolen password.** The maintainer says no token was taken and nobody was phished. Because the project's real workflow did the publishing, the malicious versions had valid provenance records. The same was true in the [keyv attack](/incidents/chaindrop-npm-worm-keyv-supply-chain-compromise-2026/) three weeks earlier.

**Two ways to start.** According to SafeDep and Mend.io, the first four stable versions ran the worm through a native build file, `binding.gyp`, which npm processes during installation. The next four also had a `preinstall` script. JFrog, SafeDep, and Mend.io warn that turning off install scripts does not reliably stop the first method. Endor Labs recommends turning them off and also blocking automatic native builds by `node-gyp`, which closes the first route.

**Payload.** A loader downloads the Bun JavaScript runtime and uses it to run the main program. Vendors report theft of GitHub, npm, PyPI, and RubyGems tokens, along with cloud, Vault, and Kubernetes credentials. The worm also reads the memory of GitHub Actions runners to recover masked secrets. Endor Labs says it exits if it detects StepSecurity's monitoring agent.

**Spread.** With suitable tokens the worm can republish npm and RubyGems packages, change GitHub workflows, and copy itself to other computers over SSH. Endor Labs calls this the first build in the family to process PyPI tokens. The wider Mini Shai-Hulud campaign had already reached PyPI in May through a [Mistral AI package](/incidents/mistral-ai-python-sdk-pypi-backdoor-2026/).

**Token monitor.** JFrog and Socket describe a background service that checks whether a stolen GitHub token still works. JFrog says it can delete the user's home directory if the token is revoked, so it has to be removed first.

## Attack Chain

### Stage 1: Pull request and comment

A GitHub account created that morning opened pull request #215 at 19:59 UTC and commented eight seconds later.

### Stage 2: Publication by the project's workflow

The release job ran the attacker's code and published it. The first malicious version appeared at 20:00.

### Stage 3: Second round

After a second pull request, four more stable versions with an added install hook appeared between 20:19 and 20:21. The attacker rewrote both pull request branches to hide the malicious commits.

### Stage 4: Execution on install

Installing an affected version ran the worm on the developer's computer or build server.

### Stage 5: Theft and possible spread

Collected data was encrypted and committed to new public GitHub repositories. Stolen tokens could be used to infect other packages and repositories.

## Impact Assessment

**Affected versions**

| Release line | Malicious | Last clean |
| --- | --- | --- |
| 0.5 | 0.5.4, 0.5.5 | 0.5.3 |
| 1.6 | 1.6.3, 1.6.4 | 1.6.2 |
| 2.2 | 2.2.1, 2.2.2 | 2.2.0 |
| 3.0 | 3.0.3, 3.0.4 | 3.0.2 |

Two prereleases, whose version numbers begin `0.0.0-365d4eb` and `0.0.0-ec7876d`, were also malicious. The unscoped package `openapi-react-query-codegen` is a separate project, SafeDep says.

**Reach.** Socket and JFrog put weekly downloads at about 150,000, and OX Security at 128,223. These figures cover all versions and show possible exposure, not infections. Projects that accept a range of versions could have picked up a malicious one automatically.

**Known use of stolen data.** OX Security found nine public repositories with the campaign's label, all created by one user. It says they held stolen credentials.

**The project itself.** Mend.io says only the npm releases were affected and that the source repository was not altered.

## Attribution

No source cited here names a person or group. The pull requests came from the GitHub account `p00paboot`, which was later suspended. Endor Labs notes that public activity does not show who controlled it.

The code belongs to the Mini Shai-Hulud line associated with [TeamPCP](/threat-actors/teampcp/). That group released its worm's source in May 2026, so shared code is weak evidence. Australian police charged two alleged members on August 26, shortly before this attack. JFrog says the activity could reflect leftover access or someone else using the same tools, and that the payload does not settle it. OX Security leans toward copycats and points to new encryption keys. Socket says similar behavior alone does not establish a shared operator.

## Timeline

### 2026-08-28, 05:28 UTC — Attacker account created

The maintainer's postmortem gives this time for the GitHub account.

### 2026-08-28, 19:59 UTC — First pull request

The account opens pull request #215 and posts the trigger comment.

### 2026-08-28, 20:00 UTC — First malicious version

Version 0.5.4 is published.

### 2026-08-28, 20:18 UTC — Public warning

Charlie Eriksen reports the malicious releases in issue #217.

### 2026-08-28, 20:19 UTC — `latest` points to malware

Version 3.0.4 is published. The last malicious version, 0.5.5, follows about a minute later.

### 2026-08-28, 22:50 UTC — Workflow fixed

The maintainer removes the comment trigger, points `latest` back to 3.0.2, and marks all ten versions as deprecated.

### 2026-08-28, 23:06 UTC — Full scope disclosed

The maintainer posts details in issue #217. A security advisory, GHSA-9pvf-vcx3-x239, follows before midnight.

### 2026-08-29, about 04:10 UTC — Versions removed

The maintainer and Mend.io report that npm had removed all ten versions by 04:11. SafeDep gives an earlier time, about 23:11 on August 28.

## Remediation & Mitigation

**If an affected version was installed**

- Treat the computer or build server as compromised, and isolate it.
- Look for and remove the token monitor before revoking GitHub tokens. JFrog lists services named `systemd-detect-fash` and `sysvinit-detect-fash` on Linux and matching LaunchAgents on macOS.
- From a clean computer, rotate GitHub, npm, PyPI, RubyGems, cloud, SSH, and build credentials.
- Return to a clean version, rebuild the lockfile, clear package caches, and discard anything built on an exposed runner.
- Check your own packages for unexpected releases, and your repositories for changed workflows, editor settings, or AI tool settings.

**For package maintainers**

- Do not let comments start a release. If they must, check the commenter's role before any code runs.
- Never run code from a pull request in a job that can publish or read secrets. A related weakness exposed the [AsyncAPI](/incidents/asyncapi-npm-compromise-2026/) and [TanStack](/incidents/tanstack-npm-supply-chain-compromise-2026/) projects earlier in 2026.
- Grant the `id-token: write` permission only to the publishing step's job. The maintainer now releases only when a version tag is pushed, which needs write access.
- Treat provenance as a record of where a package was built, not as proof that the release was approved.

**Published indicators**

| Type | Value | Source |
| --- | --- | --- |
| File in package root | `3FWCvzduYZg.js` | Socket, StepSecurity, JFrog |
| Temporary directory | `/tmp/trinnyyyy-*` | StepSecurity, JFrog |
| State file | `/var/tmp/.shit` | Socket, JFrog, OX Security |
| Result file name in repositories | `doubletrinnys-*` | JFrog, OX Security |
| SHA-256 of `3FWCvzduYZg.js` | `b49afb7dba04cd99b357ce7c652c823a3707f28e130bd5c6645851a7adc030d6` | Socket |
| SHA-256 of `3FWCvzduYZg.js` | `59370c67b54a0ccaedd265e2356f04540b2fba1e1845300ef6de4d5437d99380` | Socket |
| SHA-256 of `3FWCvzduYZg.js` | `b24d121667f21f492cb9db34fbfd515d5922a8dd30b9c45215c7220abbb10ca8` | StepSecurity |
| SHA-256 of `binding.gyp` | `d3246926b20a8d021ed7de0ac8e9eee1dda986088f84ba18f31cb2042a121f5d` | Socket |

## Sources & References

- [7nohe: A Comment Was Enough: Postmortem of a Supply Chain Attack on My npm Package](https://7nohe.dev/post/npm-supply-chain-attack-postmortem/) — 7nohe, 2026-08-29
- [StepSecurity: @7nohe/openapi-react-query-codegen Compromised Through an Exposed npm Publishing Workflow](https://www.stepsecurity.io/blog/7nohe-openapi-react-query-codegen-compromised-npm-publishing-workflow) — StepSecurity, 2026-08-28
- [Socket: OpenAPI React Query Codegen Compromised in Mini Shai-Hulud npm Supply Chain Attack](https://socket.dev/blog/openapi-react-query-codegen-npm-compromise) — Socket, 2026-08-28
- [Endor Labs: Mini Shai-Hulud worm hits openapi-react-query-codegen, spreads across npm, RubyGems, and PyPI](https://www.endorlabs.com/learn/trojanized-7nohe-openapi-react-query-codegen-adds-pypi-to-a-self-replicating-npm-worm) — Endor Labs, 2026-08-28
- [SafeDep: Mini Shai-Hulud Strikes Again: openapi-react-query-codegen](https://safedep.io/mini-shai-hulud-openapi-react-query-codegen-compromised/) — SafeDep, 2026-08-29
- [OX Security: Shai-Hulud - Trinitite: Sponsored by Preview 2 Effects](https://www.ox.security/blog/shai-hulud-trinitite-sponsored-by-preview-2-effects/) — OX Security, 2026-08-29
- [JFrog Security Research: Shai-Hulud Trinitite Hits @7nohe/openapi-react-query-codegen](https://research.jfrog.com/post/shai-hulud-trinitite/) — JFrog Security Research, 2026-08-30
- [Mend.io: Mini Shai-Hulud hits openapi-react-query-codegen: 10 malicious npm versions](https://www.mend.io/blog/mini-shai-hulud-hits-openapi-react-query-codegen/) — Mend.io, 2026-09-01
