---
eventId: TP-2026-0054
title: "Mistral AI Python SDK PyPI Package v2.4.6 Backdoor"
date: 2026-05-12
attackType: "Software supply-chain compromise / malicious PyPI package publication"
severity: critical
sector: "Open-source software / AI developer tooling"
geography: Global
threatActor: TeamPCP
attributionConfidence: A3
reviewStatus: draft_ai
confidenceGrade: C
generatedBy: dangermouse-bot
generatedDate: 2026-05-13
cves: []
relatedSlugs:
  - tanstack-npm-supply-chain-compromise-2026
  - teampcp-supply-chain-campaign-2026
  - teampcp
tags:
  - supply-chain
  - pypi
  - npm
  - python
  - mistral-ai
  - malicious-package
  - developer-tools
  - credential-theft
sources:
  - url: "https://docs.mistral.ai/resources/security-advisories/MAI-2026-002"
    publisher: "Mistral AI"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-05-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://github.com/mistralai/client-python/security/advisories/GHSA-wx9m-wx4f-4cmg"
    publisher: "GitHub / Mistral AI"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-05-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://slowmist.medium.com/threat-intelligence-analysis-of-the-supply-chain-poisoning-attack-on-the-official-mistral-ai-sdk-98803747a5fa"
    publisher: "SlowMist"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-05-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://osv.dev/vulnerability/GHSA-wx9m-wx4f-4cmg"
    publisher: "OSV"
    publisherType: community
    reliability: R1
    publicationDate: "2026-05-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://digital.nhs.uk/cyber-alerts/2026/cc-4781"
    publisher: "NHS England Digital"
    publisherType: government
    reliability: R1
    publicationDate: "2026-05-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.wiz.io/blog/mini-shai-hulud-strikes-again-tanstack-more-npm-packages-compromised"
    publisher: "Wiz"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-05-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://pypi.org/pypi/mistralai/json"
    publisher: "PyPI"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-22"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/teampcp-hackers-advertise-mistral-ai-code-repos-for-sale/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-05-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.techradar.com/pro/security/mistral-denies-a-fresh-security-breach-but-the-code-on-sale-looks-a-lot-like-mays-leak"
    publisher: "TechRadar"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-22"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: T1195.001
    techniqueName: "Compromise Software Dependencies and Development Tools"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Mistral AI's advisory lists mistralai 2.4.6 on PyPI as a malicious release published in a supply-chain attack."
  - techniqueId: T1059.006
    techniqueName: "Python"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Mistral AI says code added to src/mistralai/client/__init__.py runs at import time on Linux."
  - techniqueId: T1105
    techniqueName: "Ingress Tool Transfer"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The project's security advisory says the added code uses curl to download a second file to /tmp/transformers.pyz and runs it."
  - techniqueId: T1555.005
    techniqueName: "Password Managers"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: probable
    evidence: "Wiz says the second-stage program collects credentials, including 1Password and Bitwarden vault data."
---

## Summary

On May 12, 2026, attackers published a malicious version of Mistral AI's Python library, `mistralai` 2.4.6, on PyPI, the main public registry for Python packages. It was available for three hours, from 00:05 to 03:05 UTC. On Linux, using the library in the documented way, by importing from `mistralai.client`, downloaded and started a program that steals credentials.

The release was part of the Mini Shai-Hulud campaign, which also spread through the [TanStack npm packages](/incidents/tanstack-npm-supply-chain-compromise-2026/). Nine malicious versions of three Mistral npm packages were published in the same attack, but Mistral says their code could not run. Mistral's investigation found that an affected developer device was involved and that its global infrastructure was not affected.

The [TeamPCP](/threat-actors/teampcp/) group later offered what it said were Mistral code repositories for sale. Mistral confirmed that a codebase management system had been compromised, but said its hosted services and user data were not.

## Technical Analysis

**How it ran.** The attackers added a function to `src/mistralai/client/__init__.py` that ran when that module was loaded. On Linux, it used `curl` to download a file to `/tmp/transformers.pyz` and started it as a separate background process. It did nothing on other operating systems. Downloading or installing the package did not trigger it.

**Which imports triggered it.** The project's advisory says any import under `mistralai.client` started the code, and that all documented uses of the library do this. It adds that a bare `import mistralai` did not, because the top-level package is only a namespace and does not load the client module. SlowMist, which analyzed a captured copy of 2.4.6, also places the code in the client module and names `from mistralai.client import Mistral` as the trigger. The copy of the advisory in the OSV database differs: it gives `import mistralai` as the trigger and does not mention the namespace.

**How it was published.** The project's repository has no tag, commit, or release run for 2.4.6. The project's advisory says the upload bypassed the normal release process.

**What the second program did.** The project's advisory did not analyze it. Wiz and SlowMist did. Wiz found the following:

- It collected credentials, including password vault data from 1Password and Bitwarden.
- It sent the data to `83.142.209[.]194`, with GitHub as a fallback route.
- It stopped if the system used Russian language settings or had fewer than four processors. SlowMist puts the processor limit at two or fewer.
- If the time zone and language suggested Israel or Iran, it had a one-in-six chance of trying to delete all files. Wiz said modern Linux versions would block the original command, but later reported that the attackers had prepared a corrected version.

SlowMist says that on most other systems the program installed itself permanently as a service named `pgsql-monitor`, which runs a file called `pgmonitor.py`. The names imitate PostgreSQL monitoring tools.

**Download address.** The project's advisory and SlowMist give `83.142.209[.]194` as the source of the second file. Wiz gives `git-tanstack[.]com`, which it links to both this package and `guardrails-ai` 0.10.1. Check for both.

**npm packages.** These versions contained the same campaign's code, but the install script pointed to a file that was not in the package:

| Package | Malicious versions |
|---|---|
| `@mistralai/mistralai` | 2.2.2, 2.2.3, 2.2.4 |
| `@mistralai/mistralai-azure` | 1.7.1, 1.7.2, 1.7.3 |
| `@mistralai/mistralai-gcp` | 1.7.1, 1.7.2, 1.7.3 |

## Attack Chain

### Stage 1: Infection Through TanStack

Mistral says the attack began with the TanStack compromise and that an affected developer device was involved.

### Stage 2: Malicious Releases

Altered versions were published to npm at 22:45 UTC on May 11 and to PyPI at 00:05 UTC on May 12.

### Stage 3: Execution on Import

A Linux program that imported from `mistralai.client` in version 2.4.6 fetched and started the second file.

### Stage 4: Credential Theft

According to Wiz, the second program collected credentials and sent them to the attackers.

## Impact Assessment

No source gives a number of affected users. The project's advisory says to treat any Linux system that imported version 2.4.6 as potentially compromised.

**Mistral's own systems.** TeamPCP advertised nearly 450 repositories, about 5 GB, for $25,000 and threatened to release them for free if no buyer appeared. Those figures come from the group's forum post. Mistral told BleepingComputer that the affected data was not part of its core code repositories. It also said its hosted services, managed user data, and research and testing environments were not compromised.

**A second claim.** On September 16, a different seller offered what they called Mistral's full source code and said the company had been breached again. Mistral said it found no evidence of that. TechRadar reported that no one had shown files created after the May incident.

## Attribution

Wiz attributes the campaign, including this package, to TeamPCP with high confidence. TeamPCP's sale listing is a claim to have taken Mistral's code, not proof of who uploaded the package. Mistral's advisory names the Mini Shai-Hulud campaign but no group, and the NHS England alert names no attacker.

## Timeline

All times are UTC.

### 2026-05-11, 22:45 — npm Versions Published

The malicious npm versions appear. They are removed at 01:53 on May 12.

### 2026-05-12, 00:05 — PyPI Version Published

`mistralai` 2.4.6 is uploaded.

### 2026-05-12, 03:05 — PyPI Version Removed

The release is taken down. Mistral publishes its advisory the same day, and NHS England issues an alert.

### 2026-05-14 — Investigation Closed

Mistral closes its investigation. BleepingComputer reports TeamPCP's sale listing.

### 2026-05-25 — First New Release

Version 2.4.7 is published on PyPI, the first after the malicious one.

### 2026-09-22 — Second Breach Claim Denied

TechRadar reports Mistral's denial of a new breach.

## Remediation & Mitigation

**Check whether you had it**

- Search lockfiles, build output, container images, package caches, and private mirrors for `mistralai` 2.4.6 and the npm versions listed above. PyPI no longer offers 2.4.6, but copies may remain.
- On Linux, look for `/tmp/transformers.pyz`, a Python process running that file, or the environment variable `MISTRAL_INIT=1`. A missing file does not prove that the code never ran.
- Look for a `pgsql-monitor` service and for `pgmonitor.py`. SlowMist lists `/usr/bin/pgmonitor.py` and `/etc/systemd/system/pgsql-monitor.service` for root, and `~/.local/bin/pgmonitor.py` and `~/.config/systemd/user/pgsql-monitor.service` for other users.
- Do not clear a system only because your own code uses a bare `import mistralai`. Other installed packages may import from `mistralai.client`, so check them too.
- Search network logs from 00:05 UTC on May 12, 2026, for `83.142.209[.]194` and `git-tanstack[.]com`.

**If a Linux system imported 2.4.6**

1. Isolate it and keep evidence before cleaning it.
2. Rebuild it from a clean image.
3. From a clean computer, replace every credential the system could reach, including cloud, GitHub, package registry, and SSH credentials, and any stored in 1Password or Bitwarden vaults opened there.
4. Review cloud and GitHub audit logs for activity after the import.

**Current versions.** The project's advisory says version 2.4.5 and earlier are not known to be affected. The earlier advice to stay on 2.4.5 applied while PyPI had the project quarantined. Regular releases resumed on May 25, and 3.14.0 was the newest on December 24.

## Sources & References

- [Mistral AI: TanStack supply chain attack affecting Mistral SDK packages](https://docs.mistral.ai/resources/security-advisories/MAI-2026-002) — Mistral AI, 2026-05-14
- [GitHub / Mistral AI: Malicious dropper in mistralai 2.4.6 PyPI package](https://github.com/mistralai/client-python/security/advisories/GHSA-wx9m-wx4f-4cmg) — GitHub / Mistral AI, 2026-05-12
- [SlowMist: Analysis of the Supply Chain Poisoning Attack on the Official Mistral AI SDK](https://slowmist.medium.com/threat-intelligence-analysis-of-the-supply-chain-poisoning-attack-on-the-official-mistral-ai-sdk-98803747a5fa) — SlowMist, 2026-05-16
- [OSV: GHSA-wx9m-wx4f-4cmg: Malicious dropper in mistralai 2.4.6 PyPI package](https://osv.dev/vulnerability/GHSA-wx9m-wx4f-4cmg) — OSV, 2026-05-18
- [NHS England Digital: Supply Chain Attack Affecting Numerous npm and PyPI Packages](https://digital.nhs.uk/cyber-alerts/2026/cc-4781) — NHS England Digital, 2026-05-12
- [Wiz: Mini Shai-Hulud Strikes Again: TanStack + more npm Packages Compromised](https://www.wiz.io/blog/mini-shai-hulud-strikes-again-tanstack-more-npm-packages-compromised) — Wiz, 2026-05-12
- [PyPI: Release metadata for mistralai](https://pypi.org/pypi/mistralai/json) — PyPI, 2026-12-22
- [BleepingComputer: TeamPCP hackers advertise Mistral AI code repos for sale](https://www.bleepingcomputer.com/news/security/teampcp-hackers-advertise-mistral-ai-code-repos-for-sale/) — BleepingComputer, 2026-05-14
- [TechRadar: Mistral denies a fresh security breach, but the code on sale looks a lot like May's leak](https://www.techradar.com/pro/security/mistral-denies-a-fresh-security-breach-but-the-code-on-sale-looks-a-lot-like-mays-leak) — TechRadar, 2026-09-22
