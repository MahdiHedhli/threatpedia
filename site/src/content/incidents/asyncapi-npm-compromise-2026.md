---
eventId: "TP-2026-0449"
title: "AsyncAPI npm Packages Backdoored Through a GitHub Actions Workflow"
date: 2026-07-14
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
  - "jscrambler-npm-compromise-2026"
  - "tanstack-npm-supply-chain-compromise-2026"
  - "chaindrop-npm-worm-keyv-supply-chain-compromise-2026"
tags:
  - "supply-chain"
  - "npm"
  - "asyncapi"
  - "github-actions"
  - "pull-request-target"
  - "miasma"
  - "backdoor"
  - "ci-cd"
sources:
  - url: "https://www.asyncapi.com/blog/miasma-supply-chain-attck"
    publisher: "AsyncAPI Initiative"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-07-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://microsoft.com/en-us/security/blog/2026/07/15/unpacking-asyncapi-npm-supply-chain-compromise-import-time-payload-delivery"
    publisher: "Microsoft Security Blog"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-07-15"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.stepsecurity.io/blog/compromised-next-branch-pushes-malicious-asyncapi-generator-generator-helpers-and-generator-components-to-npm"
    publisher: "StepSecurity"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-07-14"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.aikido.dev/blog/asyncapi-npm-packages-backdoored-via-github-actions"
    publisher: "Aikido Security"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-07-14"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://wiz.io/blog/m-red-team-asyncapi-supply-chain-compromise-via-github-actions"
    publisher: "Wiz"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-07-14"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://safedep.io/blog/asyncapi-generator-supply-chain-attack-miasma-rat"
    publisher: "SafeDep"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-07-14"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://securitylabs.datadoghq.com/articles/compromised-asyncapi-npm-packages/"
    publisher: "Datadog Security Labs"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-07-14"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://research.jfrog.com/post/miasma-worm-returns-to-npm/"
    publisher: "JFrog"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-07-14"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://thehackernews.com/2026/07/compromised-asyncapi-npm-packages.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-15"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1195.001"
    techniqueName: "Compromise Software Dependencies and Development Tools"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The AsyncAPI maintainers confirm that five malicious versions of four npm packages were published through the project's own release pipelines."
  - techniqueId: "T1528"
    techniqueName: "Steal Application Access Token"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The maintainers say code in a pull request took the asyncapi-bot credential from a workflow runner's environment."
  - techniqueId: "T1059.007"
    techniqueName: "JavaScript"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft describes injected JavaScript that runs when a package is imported and starts a hidden Node.js process."
  - techniqueId: "T1105"
    techniqueName: "Ingress Tool Transfer"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft and StepSecurity describe a loader that downloads the second stage, sync.js, from IPFS."
  - techniqueId: "T1008"
    techniqueName: "Fallback Channels"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft lists Nostr, Ethereum, BitTorrent DHT, libp2p and IPFS as fallbacks to the HTTP command server."
  - techniqueId: "T1543.002"
    techniqueName: "Systemd Service"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: probable
    evidence: "Microsoft describes a systemd user unit named miasma-monitor.service on Linux and says persistence is active in this build; SafeDep noted a flag that may restrict it."
---

## Summary

On July 14, 2026, an attacker published five malicious versions of four AsyncAPI packages on npm. AsyncAPI is an open-source project for describing event-driven APIs. Its packages see roughly three million downloads a week, most of them for `@asyncapi/specs`, which other tools install automatically.

The attacker did not steal an npm password or token. A weak GitHub Actions workflow exposed the credential of the project's automation account, `asyncapi-bot`. With it, the attacker pushed code to two repositories, and the project's own release pipelines published the result with valid provenance records. A fix for the workflow had been waiting for review since May.

The malicious code ran when a package was loaded, not when it was installed, so blocking npm install scripts did not stop it. It downloaded a backdoor that gives remote control of the machine. npm had removed all five versions by 11:18 UTC the same day, about four hours after the first appeared. No source gives a number of infected machines, and nobody has been named as responsible.

## Technical Analysis

### Affected Versions

| Package | Malicious version | Published (UTC) | Last clean version before it |
|---|---|---|---|
| `@asyncapi/generator-helpers` | 1.1.1 | 07:10 | 1.1.0 |
| `@asyncapi/generator-components` | 0.7.1 | 07:10 | 0.7.0 |
| `@asyncapi/generator` | 3.3.1 | 07:10 | 3.3.0 |
| `@asyncapi/specs` | 6.11.2-alpha.1 | 08:06 | 6.11.1 |
| `@asyncapi/specs` | 6.11.2 | 08:30 | 6.11.1 |

`@asyncapi/specs` carried the most risk. StepSecurity put it at 2.66 million downloads a week and noted that `@asyncapi/parser` accepts new 6.11 releases automatically.

### How the Attacker Got In

The `asyncapi/generator` repository had a workflow that built previews of its documentation. It used the `pull_request_target` trigger, which gives a workflow access to the repository's secrets, and it also ran code from outside contributors' pull requests. Anyone who opened a pull request could therefore run code next to those secrets. This is known as a "pwn request."

Aikido says a contributor reported the problem and offered a fix on May 17. The maintainers confirm that this fix, pull request 2092, was still unmerged when the attack came.

The maintainers say the stolen credential had administrative rights across the organization, and that branch protection did not bind administrators. Their account calls it a personal access token in one place and possibly a `GITHUB_TOKEN` in another. Microsoft, writing earlier, said the evidence it had did not establish how the credential was obtained.

### What the Malware Did

A loader hidden in each package started a separate Node.js process and downloaded an encrypted program, `sync.js`, from IPFS, a peer-to-peer file network. That program calls itself M-RED-TEAM and uses the campaign label `miasma-train-p1`.

It works as a remote access tool. The operator can list and copy files, run shell commands, and use the machine as a proxy. Its main server was reached over HTTP, with fallbacks that include Nostr, Ethereum, BitTorrent, and IPFS.

**Did it steal credentials by itself?** Probably not, although reports differ:

- Microsoft, Aikido, and JFrog say the code for harvesting credentials and spreading to other packages was present but switched off in this build.
- SafeDep's text says the run was limited to credential theft and contact with the server. The settings it published from the same malware show the harvesting switch (`recon`) set to off.
- Datadog describes the payload as a credential stealer and does not say whether that part was active.

This does not make an infected machine safe. The remote shell worked, and an operator could use it to take any secret on the machine.

## Attack Chain

### Stage 1: Cover

At 05:04 UTC, automated accounts began flooding the generator repository with pull requests. The maintainers believe this was meant to hide the real one.

### Stage 2: Credential Theft

Pull request 2155 arrived at 05:08. By 05:16 its code had run in the preview workflow and taken the `asyncapi-bot` credential.

### Stage 3: Poisoned Releases

The attacker pushed a malicious commit to the generator's `next` branch at 06:58. The release pipeline published three packages at 07:10. The attacker then used the same credential on the `spec-json-schemas` repository, whose pipeline published two versions of `@asyncapi/specs`.

### Stage 4: Execution on Import

Any program that loaded an affected file started the loader. Build tools, developer machines, and servers were all exposed if they did so.

### Stage 5: Backdoor

The loader saved `sync.js` in a folder named `NodeJS` and ran it. Microsoft says the backdoor set itself to restart through a Windows Run key, a Linux systemd user unit, or shell startup files on macOS.

## Impact Assessment

The first malicious version was available for a little over four hours. The maintainers give the exposure as 4 hours and 20 minutes, which matches the time from the malicious commit to the final removal.

Estimates of weekly use are close to one another: about 2.9 million downloads according to Aikido, and more than three million according to Wiz and Datadog. These figures describe normal use of the packages. They do not show how many people received a malicious version. Microsoft recorded the first download of the poisoned `@asyncapi/specs` 6.11.2 by a dependent project at 08:49, 19 minutes after its release.

Neither the maintainers nor the security companies cited here name a downstream victim.

## Attribution

No one has been identified. The word "Miasma" appears in the malware, and an earlier npm worm in June 2026 had the same name, but the link is weak:

- **SafeDep** found that the code, encryption, and control channels differ. It suggests a private version by the same operators or another group using the name.
- **Aikido** says the label could reflect reused code, imitation, or deliberate misdirection.
- **Wiz** sees little resemblance beyond the references. It notes that the way credentials were taken resembles a series of attacks called prt-scan, which has not been tied to Miasma.
- **The maintainers** use the name M-RED-TEAM to avoid confusion with the worm.

Wiz also says this attack does not appear directly connected to Shai-Hulud 2.0, which had affected `@asyncapi` packages earlier.

A similar weakness in a `pull_request_target` workflow was part of the [TanStack compromise](/incidents/tanstack-npm-supply-chain-compromise-2026/) in May. No source reviewed links the two attacks.

## Timeline

### 2026-05-17 — Fix Proposed

A contributor offers a correction for the unsafe workflow. It is not merged.

### 2026-07-14 05:08 UTC — Exploit Submitted

The malicious pull request arrives among the spam. The bot credential is taken by 05:16.

### 2026-07-14 06:12 UTC — Pull Requests Restricted

The maintainers have found the exploit and limit pull requests to members. The stolen credential still works.

### 2026-07-14 07:10 UTC — First Malicious Packages

Three generator packages are published.

### 2026-07-14 07:55 UTC — npm Contacted

After an outside researcher reports the live packages, the maintainers ask npm to remove them.

### 2026-07-14 08:30 UTC — Last Malicious Package

`@asyncapi/specs` 6.11.2 is published. The bot account loses its rights at 08:40.

### 2026-07-14 11:18 UTC — Removal Complete

npm finishes removing the five versions.

### 2026-07-21 — Maintainers' Account

The project publishes its review. It says malicious commits and release tags still remained on GitHub.

## Remediation & Mitigation

- Search lockfiles, build caches, private mirrors, and container images for the five versions. Include indirect dependencies, because `@asyncapi/specs` is usually pulled in by another package.
- Go back to the clean versions in the table above, or to a later release of the three generator packages. For `@asyncapi/specs`, 6.11.1 was still the newest regular release on npm on December 25, 2026. If another package pulls it in, npm's `overrides` setting can hold it at 6.11.1. StepSecurity advises rebuilding any lockfile created between 07:10 and 11:18 UTC on July 14.
- Look for `sync.js` in these locations:
  - Windows: `%LOCALAPPDATA%\NodeJS\`
  - macOS: `~/Library/Application Support/NodeJS/`
  - Linux: `~/.local/share/NodeJS/`
- Look for a Windows Run value or Linux user service named `miasma-monitor`. On macOS, check `.zshrc`, `.bashrc`, and `.bash_profile` for an added block that starts Node.js. Look also for connections to `85.137.53[.]71` on ports 8080, 8081, and 8091.
- If an affected version was loaded, or you cannot rule that out, isolate the machine and rebuild it. From a clean machine, replace every credential it could reach, including npm and GitHub tokens, SSH keys, cloud keys, and passwords saved in browsers. Deleting the package does not remove the backdoor.
- Do not count on `--ignore-scripts` or on provenance records. Neither would have flagged these releases. Microsoft suggests npm's `min-release-age` setting, which delays new versions.
- Maintainers of other projects should never run code from outside pull requests in a `pull_request_target` workflow. The AsyncAPI team also plans to replace personal access tokens with narrowly limited GitHub Apps and to apply branch rules to administrators.

## Sources & References

- [AsyncAPI Initiative: Miasma Supply Chain Attack on AsyncAPI via Compromised CI/CD Pipelines](https://www.asyncapi.com/blog/miasma-supply-chain-attck) — AsyncAPI Initiative, 2026-07-21
- [Microsoft Security Blog: Unpacking the AsyncAPI npm supply chain compromise and import-time payload delivery](https://microsoft.com/en-us/security/blog/2026/07/15/unpacking-asyncapi-npm-supply-chain-compromise-import-time-payload-delivery) — Microsoft Security Blog, 2026-07-15
- [StepSecurity: Coordinated AsyncAPI Supply Chain Attack: Miasma RAT Delivered via Compromised CI/CD Pipelines in Two Repositories](https://www.stepsecurity.io/blog/compromised-next-branch-pushes-malicious-asyncapi-generator-generator-helpers-and-generator-components-to-npm) — StepSecurity, 2026-07-14
- [Aikido Security: AsyncAPI npm packages backdoored via GitHub Actions](https://www.aikido.dev/blog/asyncapi-npm-packages-backdoored-via-github-actions) — Aikido Security, 2026-07-14
- [Wiz: M-Red-Team: AsyncAPI Supply Chain Compromise via GitHub Actions](https://wiz.io/blog/m-red-team-asyncapi-supply-chain-compromise-via-github-actions) — Wiz, 2026-07-14
- [SafeDep: AsyncAPI Packages Compromised with Miasma RAT](https://safedep.io/blog/asyncapi-generator-supply-chain-attack-miasma-rat) — SafeDep, 2026-07-14
- [Datadog Security Labs: Compromised AsyncAPI npm packages: inside a CI supply-chain attack](https://securitylabs.datadoghq.com/articles/compromised-asyncapi-npm-packages/) — Datadog Security Labs, 2026-07-14
- [JFrog: Miasma Worm Returns to npm](https://research.jfrog.com/post/miasma-worm-returns-to-npm/) — JFrog, 2026-07-14
- [The Hacker News: Compromised AsyncAPI npm Packages Deliver Multi-Stage Botnet Malware](https://thehackernews.com/2026/07/compromised-asyncapi-npm-packages.html) — The Hacker News, 2026-07-15
