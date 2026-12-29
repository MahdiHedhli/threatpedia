---
eventId: "TP-2026-0535"
title: "MemTensor npm and PyPI Package Compromise (sckit Implant)"
date: 2026-09-23
attackType: "Supply Chain Compromise"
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
  - "tanstack-npm-supply-chain-compromise-2026"
  - "mistral-ai-python-sdk-pypi-backdoor-2026"
  - "mercor-litellm-supply-chain-breach-2026"
  - "node-ipc-npm-supply-chain-attack-2026"
tags:
  - "supply-chain"
  - "npm"
  - "pypi"
  - "ai-tooling"
  - "github-actions"
  - "credential-theft"
  - "sckit"
  - "openclaw"
sources:
  - url: "https://socket.dev/blog/memtensor-compromise"
    publisher: "Socket"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-09-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://safedep.io/memtensor-sckit-worm-npm-pypi/"
    publisher: "SafeDep"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-09-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://safedep.io/sckit-go-implant-framework/"
    publisher: "SafeDep"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-09-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.stepsecurity.io/blog/sckit-supply-chain-worm-hits-memtensor-npm-pypi-scopes"
    publisher: "StepSecurity"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-09-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.aikido.dev/blog/supplychain-local-memtensor-npm-pypi"
    publisher: "Aikido"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-09-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://registry.npmjs.org/@memtensor%2fmemos-cloud-openclaw-plugin"
    publisher: "npm Registry"
    publisherType: community
    reliability: R1
    publicationDate: "2026-10-29"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://pypi.org/pypi/MemoryOS/json"
    publisher: "PyPI"
    publisherType: community
    reliability: R1
    publicationDate: "2026-09-03"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://thehackernews.com/2026/09/compromised-memtensor-packages-deliver.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-23"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1195.001"
    techniqueName: "Compromise Software Dependencies and Development Tools"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Socket, SafeDep, StepSecurity, and Aikido found the sckit implant in official MemTensor releases on npm and PyPI."
  - techniqueId: "T1677"
    techniqueName: "Poisoned Pipeline Execution"
    tactic: "Execution"
    attack-version: "v19"
    confidence: probable
    evidence: "SafeDep traced attacker commits that made MemTensor's GitHub Actions release jobs hand their publishing tokens to the implant."
  - techniqueId: "T1552.001"
    techniqueName: "Credentials In Files"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: probable
    evidence: "Socket says the binary searches the home directory for credential files such as .npmrc and .vault-token."
  - techniqueId: "T1573.002"
    techniqueName: "Asymmetric Cryptography"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: probable
    evidence: "SafeDep's analysis of the implant describes an X25519 key exchange protecting its command-and-control messages."
---

## Summary

On September 23, 2026, an unknown attacker published malicious releases of two MemTensor packages that give artificial intelligence (AI) agents long-term memory. The affected releases were versions 0.1.21, 0.1.23, and 0.1.25 of the npm package `@memtensor/memos-cloud-openclaw-plugin`, and version 2.0.34 of the PyPI package `MemoryOS`.

Each release carried a program called `sckit`, written in Go for Windows, Linux, and macOS. It looks for developer and cloud credentials and reports to servers under `skyleen[.]fr`. It starts when the software is used, not when it is installed, so blocking install scripts does not stop it.

Security firms found code that would let the program spread to other packages. None of the reports cited here documents a case in which it did. The malicious versions are gone from both registries. No statement from MemTensor about the cause was found as of December 25, 2026.

## Technical Analysis

**Affected versions**

| Registry | Package | Malicious | Status of nearby versions |
|---|---|---|---|
| npm | `@memtensor/memos-cloud-openclaw-plugin` | 0.1.21, 0.1.23, 0.1.25 | 0.1.20 is the last stable release before the attack; 0.1.22 and 0.1.24 were reported clean |
| PyPI | `MemoryOS` | 2.0.34 | 2.0.33 is the last release before the attack |

Versions 0.1.22 and 0.1.24 were also published on September 23, between the malicious ones. StepSecurity found that they restored the clean contents. The reports do not establish who published them, and Socket recommends returning to 0.1.20.

**How it starts.** In the npm plugin, the program launches when the OpenClaw gateway starts and again each time the agent recalls a memory. On recall, it also receives the text of the user's prompt. Socket says importing the Python module is enough to start it. SafeDep ties the start to the library's logging setup, which almost every import reaches.

**What it looks for.** Socket lists credential files such as `.npmrc` and `.vault-token`, SSH keys, and environment variables with secret-like names. Search patterns cover AWS, GitHub, GitLab, npm, PyPI, Hugging Face, Slack, Stripe, and SendGrid secrets.

**What remains unseen.** SafeDep found that the program accepts signed modules from its server while running. It could not retrieve any, so the full set of functions is unknown. The configuration contained dates of October 22 and 23, 2026, which look like built-in expiry dates.

**Spread.** The program contains templates for adding itself to npm packages, Python packages, and GitHub Actions workflows. Aikido and SafeDep call it a worm on that basis. StepSecurity says the code does not establish that any other package was published this way. SafeDep did not know whether spreading would be automatic or need the operator's approval.

**Indicators published by the researchers**

- Domain: `skyleen[.]fr` and its subdomains, registered on September 15, 2026, according to SafeDep
- IP address: `139.84.223[.]178`, to which Aikido saw the known subdomains resolve; SafeDep later saw them resolve to `127.0.0.1`
- Directories: `.sckit/` inside the package, `~/.openclaw/.cache/runtime/`, and `~/.memos/.cache/runtime/`
- Workflow file: `runtime-update.yml`
- SHA-256 of the PyPI wheel: `39ee644406829a4b630b31759c20478bc22d576d6a59b253ed86f72c360aa5ef`
- SHA-256 of the PyPI source archive: `92b46d18fc553c494eda714f204459edb74c205bf53b18a9092bcf02c7a6c5be`

Socket's post lists hashes for the 12 platform-specific binaries.

## Attack Chain

### Stage 1: Push Access to MemTensor Repositories

The attacker pushed commits as the GitHub account `Memtensor-AI`. SafeDep considers a stolen token the most likely explanation but could not confirm it.

### Stage 2: Capture of Publishing Tokens

According to SafeDep, the commits changed the release jobs so that the npm token was passed to the implant before the publishing step. A similar change targeted the PyPI token. The npm job was then made to fail, so it published nothing itself.

### Stage 3: Malicious Releases

The npm versions appeared under the existing account `leason1974` and had no link to a source commit, unlike most earlier releases. For PyPI, SafeDep says the project's own release workflow built and uploaded the altered version from a recreated tag.

### Stage 4: Credential Collection on User Systems

Once a developer or an agent used an affected version, the program ran in the background, searched for secrets, and contacted its servers.

## Impact Assessment

Neither the researchers nor the registries gave a number of affected users, and the reports cited here name no organization that lost credentials through these packages. SafeDep found no other packages carrying the implant and says that unrelated `@memtensor` packages had no new versions that day. Its code search may have missed tags and short-lived branches.

The first malicious npm version appeared at 02:23 UTC, and the last at 04:36 UTC. Version 0.1.25 held the `latest` tag, so new installations without a pinned version would have received it. The time of removal has not been published in the sources reviewed.

Exposure goes beyond saved credentials. Prompts sent through the npm plugin while a malicious version was loaded may also have been disclosed. A stolen publishing token could let the attacker alter packages that belong to someone else.

## Attribution

The attacker has not been identified. SafeDep found no overlap in code or infrastructure with the Shai-Hulud worms or another known malware family. It also notes that the programming style is consistent with machine-written code, but says that it cannot prove this. Aikido tracks the malware as `supplychain.local`, after the name of its main Go module.

## Timeline

All times are UTC.

### 2026-08-03 — Last Stable npm Release Before the Attack

Version 0.1.20 of the npm plugin is published.

### 2026-09-03 — Last PyPI Release Before the Attack

`MemoryOS` 2.0.33 is published.

### 2026-09-15 — Control Domain Registered

SafeDep dates the operator's registration of `skyleen[.]fr` to this day.

### 2026-09-23, 00:48 to 02:03 — Release Pipeline Abused

The attacker repeatedly pushes and deletes a release branch in the plugin's repository.

### 2026-09-23, 02:23 — First Malicious npm Version

Version 0.1.21 is published.

### 2026-09-23, 04:17 — Public Report

An issue about the npm releases is opened on the plugin's GitHub repository.

### 2026-09-23, 04:36 — Last Malicious npm Version

Version 0.1.25 is published and becomes the default version.

### 2026-09-23, 05:25 — Malicious PyPI Version

`MemoryOS` 2.0.34 is uploaded. Security firms publish their findings the same day, and The Hacker News reports the versions removed.

### 2026-10-29 — New npm Release

Version 0.2.0 is published with a linked source commit. As of December 25, the malicious npm versions are no longer offered, and 2.0.33 is the newest `MemoryOS` release on PyPI.

## Remediation & Mitigation

**Find affected systems.** Search lockfiles, requirements files, software inventories, container images, and package caches for the versions listed above. Look for a running `sckit` process, the directories listed under the indicators, and connections to `skyleen[.]fr` since September 23, 2026.

**Clean up.** Socket and StepSecurity recommend the following:

- isolate the host or build runner and keep evidence before deleting anything;
- stop the OpenClaw gateway and any `sckit` process, then remove the package and the runtime directories;
- return to npm version 0.1.20 or PyPI version 2.0.33, or verify a later release before using it;
- from a clean system, replace every secret that the affected account could reach, starting with publishing, source-control, and cloud tokens;
- review prompts entered through the plugin for secrets.

**Check your own releases.** Teams whose publishing tokens were exposed should look for releases, workflow files, tags, and branches they did not create. SafeDep suggests searching for `runtime-update.yml` and for build steps that write a `BASH_ENV` value to the job's environment file.

**Protect release pipelines.** SafeDep says protected tags and a required reviewer on the release environment would have blocked the runs used here. As general practice, short-lived trusted publishing is safer than stored registry tokens, and a waiting period before adopting new versions gives researchers time to catch bad releases.

## Sources & References

- [Socket: MemTensor npm and PyPI Packages Compromised in Credential-Stealing Supply Chain Attack](https://socket.dev/blog/memtensor-compromise) — Socket, 2026-09-23
- [SafeDep: MemTensor npm and PyPI Packages Hit by a Go Worm](https://safedep.io/memtensor-sckit-worm-npm-pypi/) — SafeDep, 2026-09-23
- [SafeDep: sckit: A New Go Implant Framework for Supply Chain Worms](https://safedep.io/sckit-go-implant-framework/) — SafeDep, 2026-09-23
- [StepSecurity: Sckit Supply Chain Worm Hits MemTensor npm & PyPi scopes](https://www.stepsecurity.io/blog/sckit-supply-chain-worm-hits-memtensor-npm-pypi-scopes) — StepSecurity, 2026-09-23
- [Aikido: MemTensor npm and PyPI hit by "supplychain.local" malware](https://www.aikido.dev/blog/supplychain-local-memtensor-npm-pypi) — Aikido, 2026-09-23
- [npm Registry: Package record for @memtensor/memos-cloud-openclaw-plugin](https://registry.npmjs.org/@memtensor%2fmemos-cloud-openclaw-plugin) — npm Registry, 2026-10-29
- [PyPI: Package record for MemoryOS](https://pypi.org/pypi/MemoryOS/json) — PyPI, 2026-09-03
- [The Hacker News: Compromised MemTensor Packages Deliver sckit Credential Stealer via npm and PyPI](https://thehackernews.com/2026/09/compromised-memtensor-packages-deliver.html) — The Hacker News, 2026-09-23
