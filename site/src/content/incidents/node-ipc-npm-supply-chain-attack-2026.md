---
eventId: TP-2026-0336
title: "node-ipc npm Package Compromise, May 2026"
date: 2026-05-14
attackType: Supply Chain
severity: high
sector: Open-source software / npm ecosystem
geography: Global
threatActor: Unknown
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: C
generatedBy: dangermouse-bot
generatedDate: 2026-06-06
generation:
  provider: openai
  model: gpt-5.3-spark
  tool: codex
  agent: dangermouse-bot
  promptProfile: threatpedia-pipeline-article
cves: []
relatedSlugs:
  - tanstack-npm-supply-chain-compromise-2026
  - axios-unc1069-compromise
tags:
  - supply-chain
  - npm
  - node-ipc
  - credential-theft
  - dns-exfiltration
  - developer-tools
sources:
  - url: "https://securitylabs.datadoghq.com/articles/node-ipc-npm-malware-analysis"
    publisher: "Datadog Security Labs"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-05-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://semgrep.dev/blog/2026/not-your-ipc-but-node-ipc-npm-hit-again-with-supply-chain-attack-but-this-time-its-not-a-worm"
    publisher: "Semgrep"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-05-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.stepsecurity.io/blog/node-ipc-npm-supply-chain-attack"
    publisher: "StepSecurity"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-05-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://socket.dev/blog/node-ipc-package-compromised"
    publisher: "Socket"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-05-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://snyk.io/blog/malicious-node-ipc-versions-published-npm/"
    publisher: "Snyk"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-05-15"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.csoonline.com/article/4171926/expired-domain-leads-to-supply-chain-attack-on-node-ipc-npm-package.html"
    publisher: "CSO Online"
    publisherType: media
    reliability: R2
    publicationDate: "2026-05-15"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.cyberscotland.com/wp-content/uploads/2026/05/SC3-Daily-Threat-Bulletin-15-May-2026.pdf"
    publisher: "CyberScotland"
    publisherType: government
    reliability: R2
    publicationDate: "2026-05-15"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://registry.npmjs.org/node-ipc"
    publisher: "npm"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-08-24"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1195.001"
    techniqueName: "Compromise Software Dependencies and Development Tools"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Datadog, Semgrep, StepSecurity, and Socket identify node-ipc versions 9.1.6, 9.2.3, and 12.0.1 as malicious npm releases containing an added credential-stealing payload."
  - techniqueId: "T1059.007"
    techniqueName: "JavaScript"
    tactic: Execution
    attack-version: "v19"
    confidence: confirmed
    evidence: "The payload was appended to the CommonJS node-ipc.cjs bundle and executed when applications loaded the package through require(\"node-ipc\")."
  - techniqueId: "T1552.001"
    techniqueName: "Credentials In Files"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Datadog and Socket list cloud, package-manager, source-control, SSH, Kubernetes, and Terraform credential files among the targets."
  - techniqueId: "T1041"
    techniqueName: "Exfiltration Over C2 Channel"
    tactic: Exfiltration
    attack-version: "v19"
    confidence: confirmed
    evidence: "Datadog, Semgrep, and Socket describe exfiltration through DNS TXT query names under bt.node.js after resolving sh.azurestaticprovider.net."
---

## Summary

On May 14, 2026, three malicious versions of the npm package `node-ipc` were published: 9.1.6, 9.2.3, and 12.0.1. Datadog, Semgrep, StepSecurity, and Socket each found an obfuscated credential stealer added to the package's CommonJS bundle, `node-ipc.cjs`. Semgrep says the versions were available for about two hours.

The code ran when an application or build process loaded the package with `require("node-ipc")`, not at installation. It collected credential files and environment variables and tried to send them out through DNS queries. The releases came from a dormant maintainer account whose email domain had expired. No threat actor has been named.

## Technical Analysis

**Trigger.** The package had no malicious install script, so blocking `preinstall` or `postinstall` hooks would not have stopped it. Socket found the payload only in the CommonJS file; projects that import the ES module entrypoint do not load it unless something else requires the CommonJS file.

**Execution.** The payload restarts itself as a detached child process with the environment variable `__ntw=1`, while the parent continues loading normally. Socket also found an added export, `__ntRun`, that could start collection a second time.

**Collection.** Datadog and Socket list these targets among others:

- AWS, Azure, Google Cloud, and Oracle Cloud credentials
- npm, Yarn, Git, GitHub CLI, and GitLab CLI credentials
- SSH keys, Kubernetes material, Terraform credentials, and `.env` files
- macOS Keychain databases, Firefox key files on macOS, and Linux keyrings

Files of up to about 4 MiB each were packed into a compressed archive under a temporary `nt-<pid>` directory, together with environment variables and the hosts file.

**Exfiltration.** The malware looked up `sh.azurestaticprovider[.]net`, a name that imitates a Microsoft Azure service, and used the address it returned as a DNS server. Data was carried in TXT queries under `bt.node.js`, with the prefixes `xh`, `xd`, and `xf` marking header, data, and footer. Lookup errors were ignored.

**The 9.x releases.** StepSecurity says the two 9.x versions were fabricated, since that line had never shipped a CommonJS bundle.

## Attack Chain

### Stage 1: Account Takeover

The npm account `atiertant`, one of several with publishing rights, had been inactive for years. StepSecurity found that it had never published this package before. CSO Online reports that its email domain, `atlantis-software.net`, expired in January 2025 and was registered again in May 2026. Socket and Snyk consider it likely that the new owner of the domain used it to reset the npm password. This has not been confirmed.

### Stage 2: Malicious Releases

The account published the three versions at about 14:25 UTC on May 14, according to Snyk.

### Stage 3: Loading and Collection

When a project loaded the CommonJS file, a background process gathered credentials.

### Stage 4: DNS Exfiltration

The archive was split into chunks and sent as DNS queries.

## Impact Assessment

Estimates of the package's use differ widely. StepSecurity gives more than 10 million weekly downloads, while CSO Online gives almost 700,000. Neither figure shows how many systems received a malicious version, and no victim count has been published.

Any machine or build runner that loaded one of the three versions should be treated as compromised. Installation alone, without loading the CommonJS file, was not a trigger.

## Attribution

The threat actor is unknown. Socket says the samples do not hold enough evidence to name one.

`node-ipc` was also sabotaged in 2022, when some versions overwrote files on systems located in Russia or Belarus. StepSecurity considers it most likely that a different actor, with a financial motive, was behind the 2026 releases.

## Timeline

### 2025-01 — Email Domain Expires

The domain behind the dormant maintainer's email address lapses, according to CSO Online.

### 2026-05-07 — Possible Domain Re-registration

Snyk's timeline gives this as the date when the domain may have been registered again.

### 2026-05-14 — Malicious Releases Published and Detected

Versions 9.1.6, 9.2.3, and 12.0.1 appear on npm. Socket says its scanner flagged them within about three minutes. Four security vendors publish analyses the same day.

### 2026-05-15 — Public-Sector Bulletin

CyberScotland's daily threat bulletin relays the reports.

### 2026-08-24 — New Release

The original author publishes version 14.0.0.

## Remediation & Mitigation

- Search lockfiles, caches, container layers, and build workspaces for the three versions. StepSecurity recommended going back to 9.2.1 or 12.0.0. The npm registry no longer lists the malicious versions. It shows 14.0.0, published by the original author on August 24, 2026, as the latest release and that author as the only maintainer; the analyses cited here predate that release.
- Do not treat 10.1.1, 10.1.2, 11.0.0, or 11.1.0 as clean replacements without review: Socket classifies them as malicious because of the 2022 sabotage and its `peacenotwar` dependency. StepSecurity, by contrast, calls 11.1.0 clean of the 2026 payload.
- If a malicious version was loaded, rotate every credential that the machine or runner held, including those in environment variables.
- Preserve evidence before rebuilding. Look for `nt-<pid>` directories in the temporary folder, processes with `__ntw=1`, and the string `__ntRun` in `node-ipc.cjs`.
- Block `sh.azurestaticprovider[.]net` and review DNS logs for TXT queries under `bt.node.js`. The host resolved to `37.16.75[.]69` on May 14.
- Restrict direct DNS from workstations and build systems to approved resolvers. The malware used public resolvers for its first lookup.
- Package maintainers should remove dormant accounts and check that recovery email domains are still under control.

## Sources & References

- [Datadog Security Labs: Backdoored node-ipc npm releases steal developer credentials through DNS queries](https://securitylabs.datadoghq.com/articles/node-ipc-npm-malware-analysis) — Datadog Security Labs, 2026-05-14
- [Semgrep: Not Your IPC, but node-ipc: npm Hit Again with Supply Chain Attack (But This Time It's Not a Worm)](https://semgrep.dev/blog/2026/not-your-ipc-but-node-ipc-npm-hit-again-with-supply-chain-attack-but-this-time-its-not-a-worm) — Semgrep, 2026-05-14
- [StepSecurity: Active Supply Chain Attack: Malicious node-ipc Versions Published to npm](https://www.stepsecurity.io/blog/node-ipc-npm-supply-chain-attack) — StepSecurity, 2026-05-14
- [Socket: Popular node-ipc npm Package Infected with Credential Stealer](https://socket.dev/blog/node-ipc-package-compromised) — Socket, 2026-05-14
- [Snyk: Malicious node-ipc versions published to npm in suspected maintainer account compromise](https://snyk.io/blog/malicious-node-ipc-versions-published-npm/) — Snyk, 2026-05-15
- [CSO Online: Expired domain leads to supply chain attack on node-ipc npm package](https://www.csoonline.com/article/4171926/expired-domain-leads-to-supply-chain-attack-on-node-ipc-npm-package.html) — CSO Online, 2026-05-15
- [CyberScotland: Daily Threat Bulletin](https://www.cyberscotland.com/wp-content/uploads/2026/05/SC3-Daily-Threat-Bulletin-15-May-2026.pdf) — CyberScotland, 2026-05-15
- [npm: Registry record for node-ipc](https://registry.npmjs.org/node-ipc) — npm, 2026-08-24
