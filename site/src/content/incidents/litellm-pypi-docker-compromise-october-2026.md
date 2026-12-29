---
eventId: TP-2026-0433
title: "LiteLLM 1.107.0 PyPI and Docker Compromise"
date: 2026-10-21
attackType: Supply Chain
severity: critical
sector: Technology / Open Source
geography: Global
threatActor: Unknown
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: A
generatedBy: new-threat-intel
generatedDate: 2026-12-24
cves: []
relatedSlugs:
  - "mercor-litellm-supply-chain-breach-2026"
  - "teampcp-supply-chain-campaign-2026"
  - "trivy-cve-2026-33634"
tags:
  - "litellm"
  - "berriai"
  - "supply-chain"
  - "pypi"
  - "docker"
  - "python"
  - "github"
  - "ci-cd"
  - "credential-theft"
  - "ai-gateway"
mitreMappings:
  - techniqueId: "T1552.001"
    techniqueName: "Credentials In Files"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "LiteLLM says the attacker used an administrative key that had been committed to a public repository on May 27, 2026. The malware also collected key and credential files from infected hosts."
  - techniqueId: "T1195.002"
    techniqueName: "Compromise Software Supply Chain"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "LiteLLM says the attacker changed its release pipeline to build from a lookalike repository, which published malicious 1.107.0 packages to PyPI, Docker Hub, and GHCR."
  - techniqueId: "T1546.018"
    techniqueName: "Python Startup Hooks"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "StepSecurity found that cook.pth and sitecustomize.py ran each time the Python interpreter started, without LiteLLM being imported."
  - techniqueId: "T1102.001"
    techniqueName: "Dead Drop Resolver"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "StepSecurity says a background process checked a GitHub location every hour for the address of a server from which to fetch more code."
  - techniqueId: "T1041"
    techniqueName: "Exfiltration Over C2 Channel"
    tactic: "Exfiltration"
    attack-version: "v19"
    confidence: probable
    evidence: "Wiz and StepSecurity say stolen data was encrypted and sent over HTTP to a server on the lookalike domain litellm[.]dev."
  - techniqueId: "T1078.004"
    techniqueName: "Cloud Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Wiz observed the attacker use AWS role credentials taken from affected build runners and Kubernetes nodes."
sources:
  - url: "https://docs.litellm.ai/blog/security-incident-oct-21-2026-attack-chain"
    publisher: "LiteLLM"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://docs.litellm.ai/blog/security-incident-oct-21-2026"
    publisher: "LiteLLM"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://docs.litellm.ai/blog/security-changes-after-oct-21-2026"
    publisher: "LiteLLM"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-30"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.stepsecurity.io/blog/litellm-1-107-0-compromised-pypi-backdoored-wheels-credential-stealer"
    publisher: "StepSecurity"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-10-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.wiz.io/blog/litellm-compromised-steals-credentials"
    publisher: "Wiz"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-10-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://socket.dev/blog/litellm-compromise"
    publisher: "Socket"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-10-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://research.jfrog.com/post/litellm-hijacked-again/"
    publisher: "JFrog"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-10-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://securityscorecard.com/blog/teampcp-part-2-the-threat-outlived-its-makers/"
    publisher: "SecurityScorecard"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-12-10"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/litellm-release-pipeline-hacked-to-distribute-info-stealer-malware/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-22"
    accessDate: "2026-12-25"
    archived: false
---

## Summary

On October 21, 2026, an attacker used LiteLLM's own release pipeline to publish a malicious version, `1.107.0`, to the Python package index PyPI and as Docker images. LiteLLM is an open-source gateway that connects applications to many AI model providers, so the systems that run it often hold valuable API keys and cloud credentials. The malware stole those secrets and could fetch more code from the attacker.

The PyPI packages were available for less than two hours and some Docker tags for about two and a half. Wiz and StepSecurity put PyPI downloads at about 49,000. That counts downloads, not victims. Wiz saw the attacker use stolen AWS credentials within hours.

LiteLLM traced the intrusion to an administrative key that was committed to a public repository on May 27 and never revoked. The attacker is unidentified.

This is the second LiteLLM compromise of 2026 and is separate from the first. In March, versions `1.82.7` and `1.82.8` were tampered with in the [TeamPCP supply-chain campaign](/campaigns/teampcp-supply-chain-campaign-2026/), which led to the [Mercor breach](/incidents/mercor-litellm-supply-chain-breach-2026/). No source reviewed links the October attacker to that group.

## Technical Analysis

### How the release was hijacked

The exposed key gave access to an internal LiteLLM service. LiteLLM says the attacker called that service on October 10 and obtained a GitHub token belonging to an owner of the project's organization. With it, the attacker ran temporary build jobs that sent out further secrets, including tokens of two other maintainers.

On October 21 the owner's token was used to override branch protection and change the release workflow so that it built from `Berri-AI/litellm`, a lookalike of the real `BerriAI/litellm`. A second maintainer's stolen token approved the production step. LiteLLM had relaxed its release rules that week so that any two engineers could start and approve a release.

LiteLLM's first notice gave a different suspected route: tokens found in logs on an internal deployment that was reachable from the internet. The company later warned that some early statements were wrong or incomplete and names its October 23 analysis as the authoritative account.

### What the malware did

The project's source code on GitHub was not altered. All seven PyPI wheels and the Docker images contained three added files, `cook.pth`, `cook.py`, and `sitecustomize.py`. Python runs them each time it starts, even if LiteLLM is never used.

One part collected cloud keys, SSH and GPG keys, Kubernetes and Vault tokens, browser logins, environment variables, and settings for AI coding tools. If it could reach a LiteLLM database, it also took the provider keys stored there. The data was encrypted and sent to `litellm[.]dev`, a domain that imitates the project.

The other part, which ran on Linux and macOS, was a background process that checked a GitHub location every hour for the address of a server that would supply more code. Wiz never saw that second-stage server active. The GitHub account behind it has been deleted.

### Indicators

Published by LiteLLM, StepSecurity, or Wiz. File hashes and the digests of the other affected images are listed in the vendors' reports.

| Type | Indicator |
| --- | --- |
| Package | `litellm==1.107.0`, all wheels |
| Docker tags | `v1.107.0`, and `latest`, `main-latest`, `main-stable` during the exposure window |
| Image digest, Docker Hub image and main GitHub registry image | `sha256:1bbcb1443bc962e45f5aad53fe3d2c30600e0379715fb6c664cdd3ac126c339e` |
| Files | `cook.pth`, `cook.py`, and an unexpected `sitecustomize.py` in any `site-packages` folder |
| Lock file | `/tmp/remote_code_loader.lock` |
| Upload marker | `/tmp/.pc_once_72129118c59f5636c0bb` |
| Domain | `litellm[.]dev`, `www.litellm[.]dev` |
| IP addresses, use of stolen AWS credentials | `168.100.8[.]57`, `165.227.201[.]8` |
| IP addresses, attack on LiteLLM | `69.48.229[.]143`, `199.91.221[.]39` |

A missing marker file does not show that a system is clean.

## Attack Chain

### Stage 1: Exposed key found

An administrative key stayed valid for more than four months after it was published by mistake. The commit was removed after about three hours, but the key was not revoked and the original commit remained viewable until October 22.

### Stage 2: GitHub tokens stolen

On October 10 the attacker used the key to obtain an organization owner's token, then drew more secrets from the build system. A second round followed on October 12.

### Stage 3: Release pipeline redirected

On October 21 the attacker changed the workflow, built from the lookalike repository, and approved the release with a stolen token.

### Stage 4: Malicious version published

Wheels appeared on PyPI at 11:39 UTC and Docker images at 11:46 UTC. The images carried a valid signature because the project's own process signed them.

### Stage 5: Secrets collected and used

Wiz saw stolen AWS credentials tested between about 16:20 and 17:01 UTC. The attacker checked which AI models the accounts could use, which Wiz considers consistent with reselling or abusing access to paid AI services. In a small number of environments, the attacker also explored permissions and resources.

## Impact Assessment

**Who was exposed.** Anyone who installed or upgraded to `litellm` 1.107.0, including as a dependency of another package, or who pulled the affected tags, during these windows on October 21:

| Registry | Exposure window (UTC) |
| --- | --- |
| PyPI | 11:39 to 13:23 |
| Docker Hub | 11:46 to 14:20 |
| GitHub Container Registry | 11:46 to 13:51 |

The windows cover the public registries only. A private mirror, build cache, or image built during them can still hold the malicious files.

On the GitHub registry, the `litellm-database` and `litellm-non_root` images were affected too. LiteLLM says customers using its private enterprise release were not.

**Known victims.** No organization was found that had publicly tied its own breach to version `1.107.0` as of December 24, 2026. LiteLLM has not published a victim count. BleepingComputer listed large companies that use LiteLLM but did not say that any of them was affected.

**LiteLLM itself.** The attacker reached other internal systems and vendor tokens, with a focus on keys for AI model providers. LiteLLM treated all its credentials as stolen.

**Trust in signatures.** A valid signature did not mean that an image was safe. LiteLLM replaced its signing key on October 23 because the old one may have been exposed.

## Attribution

LiteLLM has not named the attacker, and neither have Wiz, StepSecurity, Socket, or JFrog.

The March compromise is attributed to [TeamPCP](/threat-actors/teampcp/). JFrog said no evidence links the October attack to that group or to the earlier route in, and noted different malware and infrastructure. SecurityScorecard states that a different actor was responsible in October. The routes also differ: March is traced to a [tampered Trivy scanner](/incidents/trivy-cve-2026-33634/), October to a leaked key. StepSecurity noted that both used Python startup files.

## Timeline

### 2026-05-27 — Key exposed

An administrative key is committed to a public LiteLLM repository.

### 2026-10-10 — Attacker enters

The attacker uses the key, obtains the owner's GitHub token, and extracts more secrets.

### 2026-10-21 — Malicious release

At 11:39 UTC the wheels go live. Socket's scanner flags them at 11:46, and a researcher at Upwind opens a public warning at 12:06. LiteLLM begins its response at about 13:00. PyPI quarantines the release by 13:23, and the last Docker tags are removed or redirected at 14:20.

### 2026-10-23 — Root cause published

LiteLLM publishes its analysis and changes its signing key.

### 2026-10-24 — Clean releases resume

StepSecurity dates the return of clean releases to October 24 and 25.

### 2026-10-30 — Security changes announced

LiteLLM publishes a list of 25 commitments and later updates it in place.

## Remediation & Mitigation

**If version `1.107.0` ran anywhere:**

- Treat the host and every credential it could reach as compromised. Isolate it and preserve logs.
- Do not start Python or run `pip` there first, because that runs the malware again. Rebuild from a clean image if possible. Otherwise remove `cook.pth`, `cook.py`, `sitecustomize.py`, and their compiled copies in `__pycache__` with tools that do not use Python.
- Stop any leftover background Python process.
- From a clean machine, replace cloud roles and keys, AI provider keys, LiteLLM master and virtual keys, database passwords, SSH keys, and Git and package publishing tokens.
- Search AWS CloudTrail for `GetCallerIdentity`, Bedrock model listing, and IAM enumeration from October 21 onward, especially from the addresses above.
- Block `litellm[.]dev` and look for past connections to it.

**To check exposure:** Search lock files, build logs, package caches, and private mirrors for version `1.107.0`, and compare the digests of stored and running images with the published ones. Do not rely on the GitHub source tag, which was clean.

**Versions:** LiteLLM recommended `1.106.2`, the last clean release before the attack, as the fallback. Releases signed with the new key followed on October 24, starting with `1.103.8`, `1.104.6`, `1.105.4`, and `1.106.3`. A signature made with the old key does not show that an image is safe. From `1.111.0-dev.3`, images are signed without a stored key.

**For software publishers:**

- Revoke an exposed key at once. Removing the commit is not enough.
- Do not give automation an organization owner's token. Use tokens with narrow scope and short life.
- Allow no one to bypass protection on release branches, and alert when an override is used.
- Compare each published package with its source after release. LiteLLM had planned such a check for the end of 2026.

**For users:** Pin exact versions and image digests, delay adoption of new releases, and limit outbound connections from build systems.

## Sources & References

- [LiteLLM: The attack chain behind the v1.107.0 LiteLLM release](https://docs.litellm.ai/blog/security-incident-oct-21-2026-attack-chain) — LiteLLM, 2026-10-23
- [LiteLLM: Contained: Oct 21, 2026 LiteLLM release v1.107.0 Compromised](https://docs.litellm.ai/blog/security-incident-oct-21-2026) — LiteLLM, 2026-10-21
- [LiteLLM: What we are changing after October 21](https://docs.litellm.ai/blog/security-changes-after-oct-21-2026) — LiteLLM, 2026-10-30
- [StepSecurity: litellm 1.107.0 Compromised on PyPI and Docker: Credential Stealer and Hourly Remote Code Loader](https://www.stepsecurity.io/blog/litellm-1-107-0-compromised-pypi-backdoored-wheels-credential-stealer) — StepSecurity, 2026-10-21
- [Wiz: LiteLLM Compromised, Steals Credentials](https://www.wiz.io/blog/litellm-compromised-steals-credentials) — Wiz, 2026-10-21
- [Socket: LiteLLM PyPI Package and Docker Images Compromised to Steal Cloud and AI Credentials](https://socket.dev/blog/litellm-compromise) — Socket, 2026-10-21
- [JFrog: LiteLLM 1.107.0 Compromised: Malicious Wheels Steal Credentials](https://research.jfrog.com/post/litellm-hijacked-again/) — JFrog, 2026-10-21
- [SecurityScorecard: TeamPCP Part 2: The Threat Outlived Its Makers](https://securityscorecard.com/blog/teampcp-part-2-the-threat-outlived-its-makers/) — SecurityScorecard, 2026-12-10
- [BleepingComputer: LiteLLM release pipeline hacked to distribute info-stealer malware](https://www.bleepingcomputer.com/news/security/litellm-release-pipeline-hacked-to-distribute-info-stealer-malware/) — BleepingComputer, 2026-10-22
