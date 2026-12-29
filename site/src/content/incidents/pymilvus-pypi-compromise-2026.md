---
eventId: TP-2026-0506
title: "PyMilvus 3.0.6 PyPI Release Hijacked With a Credential Stealer That Failed to Send Data"
date: 2026-12-22
attackType: "Supply Chain"
severity: high
sector: "Technology"
geography: "Global"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: A
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "microsoft-agent-framework-pypi-compromise-2026"
  - "litellm-pypi-docker-compromise-october-2026"
  - "mistral-ai-python-sdk-pypi-backdoor-2026"
  - "hashicorp-ci-compromise-hcp-terraform-suspension-2026"
tags:
  - "pymilvus"
  - "milvus"
  - "zilliz"
  - "pypi"
  - "python"
  - "supply-chain"
  - "credential-theft"
  - "github-actions"
  - "trusted-publishing"
  - "malicious-package"
sources:
  - url: "https://milvus.io/blog/pymilvus-3-0-6-security-advisory.md"
    publisher: "Milvus"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-24"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://github.com/milvus-io/pymilvus/issues/4037"
    publisher: "Upwind"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.stepsecurity.io/blog/pymilvus-compromised-pypi-3-0-6-credential-stealer"
    publisher: "StepSecurity"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://safedep.io/blog/pymilvus-pypi-compromise"
    publisher: "SafeDep"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://osv.dev/vulnerability/MAL-2026-22228"
    publisher: "OSV"
    publisherType: community
    reliability: R1
    publicationDate: "2026-12-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://pypi.org/project/pymilvus/"
    publisher: "PyPI"
    publisherType: community
    reliability: R1
    publicationDate: "2026-12-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://stepsecurity.io/blog/fivetran-ci-secret-theft-timeline"
    publisher: "StepSecurity"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-10"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://thehackernews.com/2026/12/hackers-abuse-pymilvus-release-pipeline.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-22"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1195.002"
    techniqueName: "Compromise Software Supply Chain"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Milvus says an unauthorized party published PyMilvus 3.0.6 on PyPI and 3.1.0rc122 on TestPyPI with malicious code."
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Milvus says the releases were made with one of the project's own automation accounts, which researchers identify as sre-ci-robot."
  - techniqueId: "T1552.001"
    techniqueName: "Credentials In Files"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: probable
    evidence: "The code is written to read cloud, Git, shell, and AI tool credential files. SafeDep and StepSecurity found that an error stops the collection partway."
---

## Summary

On December 22, 2026, someone used an automation account belonging to the PyMilvus project to publish a malicious version, 3.0.6, on the Python Package Index (PyPI). PyMilvus is the official Python library for Milvus, an open-source vector database often used in AI applications. A test build, 3.1.0rc122, was also placed on TestPyPI, a separate site for trial releases.

The code was written to steal credentials for cloud services, Git, and AI tools as soon as a program imported the library. **It appears to have failed.** Milvus, SafeDep, and StepSecurity each say an error stops the code before it sends anything. As of December 24, Milvus reported no evidence that data had been sent.

PyPI offered version 3.0.6 for less than 40 minutes. Milvus says version 3.0.7, released on December 23, is safe. How the attacker gained control of the account has not been explained.

## Technical Analysis

**How it was published.** The attacker did not need a PyPI password or token. The project used trusted publishing, in which PyPI accepts uploads from a named build process on GitHub. Creating a release on GitHub was enough to start that process, and no second person had to approve it. Researchers identify the account used as `sre-ci-robot`, the project's automation account on GitHub.

**What was changed.** SafeDep counted 163 lines added to the top of `pymilvus/__init__.py`. The code was not hidden. StepSecurity noted a comment in the code that described it as a supply-chain injection, with instructions in Chinese. A comment like that does not identify the author.

**What triggers it.** The code runs when a program imports `pymilvus`. Upwind found no installation hook, no second stage, and no way of surviving or spreading. This differs from the [Microsoft Agent Framework](/incidents/microsoft-agent-framework-pypi-compromise-2026/) and October [LiteLLM](/incidents/litellm-pypi-docker-compromise-october-2026/) cases, where the code ran whenever Python started.

**What it looks for:**

- Environment variables of its own process and of the main process in a container.
- Credential files for AWS, Azure, Kubernetes, and HashiCorp Vault.
- Git credentials and shell history.
- Sign-in data for AI tools, including Claude, Codex, Gemini, OpenAI, OpenCode, and OpenClaw.

**Why it fails.** SafeDep and StepSecurity traced the failure to a mistake in the list of files to collect. Python stops with an error before the sending step. StepSecurity also found a second bug that can stop the code. SafeDep reproduced the first error and says it does not depend on which files the victim has. Both malicious versions contain the same mistake. StepSecurity warns that it would be easy to correct, so the method should be treated as a working one.

The OSV database entry, published on December 22, describes the data being sent and does not mention the error. It describes what the code was written to do.

## Attack Chain

All times are UTC on December 22, 2026, from Upwind's report unless another source is named.

### Stage 1: Control of the automation account

The method is unknown. Upwind, which reported the attack to the project, said it did not know how the account came to be used or who later reversed the change.

### Stage 2: Trial run

At 07:02, the account opened a proposed change from a branch named `probe-inject`. SafeDep says it was closed unmerged at 07:04.

### Stage 3: Direct change to the main code

At 07:06, the account pushed the malicious code straight to the project's main branch. A test build reached TestPyPI a minute later.

### Stage 4: Public release

At 07:24, the account created release 3.0.6, and the project's own process uploaded it to PyPI.

### Stage 5: Partial reversal

The code was removed from the main branch at 07:25. The package on PyPI was left in place.

## Impact Assessment

**Exposure window.** Sources give slightly different end times. SafeDep's checks show PyPI listing the version until about 07:56, or 32 minutes. StepSecurity places the removal between 07:50 and 07:59. Milvus says that both versions were gone and the account's credentials replaced by 08:02.

**Downloads.** Milvus cites public PyPI data showing 2,624 downloads of version 3.0.6. It cautions that this can include automated tools, mirrors, and repeat downloads, so it is not a count of victims. The often-quoted figure of 3.3 million downloads a month covers all versions of the library.

**Data theft.** None has been confirmed. Upwind said it was not reporting confirmed theft.

**Other ways to be affected.** Anyone who installed the library directly from the project's main branch between 07:06 and 07:25 also received the code. Upwind also found the version listed on two public mirrors, TUNA and Tencent Cloud. Packages that depend on PyMilvus, such as `langchain-milvus`, may have pulled in version 3.0.6.

**Not affected.** Milvus lists all other PyMilvus versions, the Milvus server, and its Java, Go, and Node.js libraries. Its advisory does not mention Docker images, and Upwind said it had not inspected them.

## Attribution

No source reviewed names an attacker.

**The December cases should not be read as one campaign.** Several projects had their GitHub build systems abused that month, and reports often mention them together. They include the [HashiCorp intrusion](/incidents/hashicorp-ci-compromise-hcp-terraform-suspension-2026/) on December 5 and an attack on Fivetran's Terraform provider on December 8 and 9.

StepSecurity compared the HashiCorp and Fivetran cases on December 10. It found similar methods but no shared account, server, file, or key, and it did not attribute them to the same attacker. No source reviewed links PyMilvus to either one.

The aims also differ. The HashiCorp and Fivetran attackers went after secrets held by those projects' own build systems. The PyMilvus code was aimed at people who use the library.

No source reviewed connects this case to [TeamPCP](/threat-actors/teampcp/), the group that Wiz ties to the May 2026 compromise of [Mistral AI's Python library](/incidents/mistral-ai-python-sdk-pypi-backdoor-2026/).

## Timeline

### 2026-12-15 — Last release before the attack

PyMilvus 3.0.5 is published. StepSecurity checked it and found it clean.

### 2026-12-22 — Malicious releases published and removed

Version 3.0.6 reaches PyPI at 07:24 UTC. Milvus receives a report at 07:41 and says the removal is complete by 08:02. Upwind, SafeDep, and StepSecurity publish their findings.

### 2026-12-23 — Clean version released

PyMilvus 3.0.7 is published on PyPI.

### 2026-12-24 — Project advisory

Milvus publishes its account of the incident and the changes to its release process.

## Remediation & Mitigation

**Check for the malicious versions.** Look for `pymilvus` 3.0.6 or 3.1.0rc122 in lock files, container images, build logs, internal mirrors, and caches. Milvus advises using `pip show pymilvus` and not importing the library, since importing it starts the code.

**If either version is found:**

- Upgrade to 3.0.7. Early reports recommended 3.0.5 because the newer version did not yet exist.
- Rebuild affected environments and images, and clear caches and mirrors.
- Replace any credentials that the environment could reach if the library was imported, or if you are not sure. Milvus gives this advice even though the code seems to have failed.
- Search network logs from December 22 onward for the address below. Milvus says to treat a match as a compromise.

**Indicators published by Milvus, Upwind, and SafeDep:**

| Type | Indicator |
|---|---|
| Network address | `131[.]162[.]125[.]176`, port 8080 |
| Changed file, all four packages (SHA-256) | `4a15afd2e627763b22d9ccba980d8a48a32ed7169dad4df7148dab0f1e5b8bef` |
| `pymilvus-3.0.6-py3-none-any.whl` (SHA-256) | `cb09b05151f251c0daa552122b8e9a61922ff305102dc9ffdd46d9973daaed8d` |
| `pymilvus-3.0.6.tar.gz` (SHA-256) | `c85afda291f2f942f4d6972b7085cfd04837abcb6c377c01f8c2f8b5096d98ab` |
| `pymilvus-3.1.0rc122-py3-none-any.whl` (SHA-256) | `cb2b3a5202adb4697b5ec2b85310af81c3b7a9b9d92d815ec238005eefe99fc3` |
| `pymilvus-3.1.0rc122.tar.gz` (SHA-256) | `cf5bc9b43dd522ab3daa7034a44003d08ca86b3e5ac217dbd1afbe562c30f607` |

**For package users:** pin dependencies by hash, and wait a set period before installing new releases. StepSecurity recommends both.

**For package maintainers:** trusted publishing removes stored passwords, but it still trusts whoever can create a release. Milvus now requires approval from a designated maintainer for each production release, and administrators cannot bypass it. It has also restricted who can create, change, or delete release tags. StepSecurity adds that direct pushes to release branches should be blocked, including pushes by automation accounts.

## Sources & References

- [Milvus: Security Advisory: PyMilvus Python SDK Supply Chain Incident (3.0.6 and 3.1.0rc122)](https://milvus.io/blog/pymilvus-3-0-6-security-advisory.md) — Milvus, 2026-12-24
- [Upwind: pymilvus 3.0.6 on PyPI is compromised (still live, latest): credential stealer in pymilvus/__init__.py, released via sre-ci-robot](https://github.com/milvus-io/pymilvus/issues/4037) — Upwind, 2026-12-22
- [StepSecurity: pymilvus Compromised on PyPI: Version 3.0.6 Ships a Credential Stealer Through the Project's Own Release Pipeline](https://www.stepsecurity.io/blog/pymilvus-compromised-pypi-3-0-6-credential-stealer) — StepSecurity, 2026-12-22
- [SafeDep: pymilvus 3.0.6 Compromised on PyPI: 3.3M Monthly Downloads](https://safedep.io/blog/pymilvus-pypi-compromise) — SafeDep, 2026-12-22
- [OSV: MAL-2026-22228: Malicious code in pymilvus (PyPI)](https://osv.dev/vulnerability/MAL-2026-22228) — OSV, 2026-12-22
- [PyPI: pymilvus](https://pypi.org/project/pymilvus/) — PyPI, 2026-12-23
- [StepSecurity: Six Payloads, No Outside Server: How CI Secrets, Likely Including a Release-Signing Key, Left Fivetran's Terraform Provider Through GitHub](https://stepsecurity.io/blog/fivetran-ci-secret-theft-timeline) — StepSecurity, 2026-12-10
- [The Hacker News: Hackers Abuse PyMilvus Release Pipeline to Target Cloud and AI Developer Credentials](https://thehackernews.com/2026/12/hackers-abuse-pymilvus-release-pipeline.html) — The Hacker News, 2026-12-22
