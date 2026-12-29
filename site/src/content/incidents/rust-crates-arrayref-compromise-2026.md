---
eventId: "TP-2026-0461"
title: "Rust Crates arrayref, internment and append-only-vec Hijacked"
date: 2026-08-20
attackType: "Supply Chain"
severity: high
sector: "Technology"
geography: "Global"
threatActor: "Unknown"
attributionConfidence: A4
reviewStatus: "draft_ai"
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves:
  - "CVE-2026-77651"
relatedSlugs:
  - "from-package-to-postinstall-payload-inside-the-mastra-npm-supply-chain-c-2026"
  - "axios-unc1069-compromise"
  - "sapphire-sleet-fake-video-meeting-campaign-2026"
tags:
  - "supply-chain"
  - "rust"
  - "crates-io"
  - "cargo"
  - "arrayref"
  - "internment"
  - "append-only-vec"
  - "proc-macro1"
  - "typosquatting"
  - "account-takeover"
  - "build-script"
sources:
  - url: "https://blog.rust-lang.org/2026/08/20/supply-chain-attack-on-arrayref/"
    publisher: "Rust Project"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-08-20"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://blog.rust-lang.org/2026/09/17/targeted-attacks/"
    publisher: "Rust Project"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-09-17"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://rustsec.org/advisories/RUSTSEC-2026-0260"
    publisher: "RustSec"
    publisherType: community
    reliability: R1
    publicationDate: "2026-12-24"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://rustsec.org/advisories/RUSTSEC-2026-0265"
    publisher: "RustSec"
    publisherType: community
    reliability: R1
    publicationDate: "2026-08-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.wiz.io/blog/rust-supply-chain-attack-on-arrayref-significant-overlap-with-dprk-campaigns"
    publisher: "Wiz"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-08-20"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.stepsecurity.io/blog/arrayref-rust-crate-supply-chain-attack"
    publisher: "StepSecurity"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-08-20"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://safedep.io/arrayref-proc-macro1-rust-build-time-malware/"
    publisher: "SafeDep"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-08-20"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://research.jfrog.com/post/arrayref-proc-macro1-crates-io/"
    publisher: "JFrog"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-08-20"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://gist.github.com/marius-benthin/273aa302ac9fb36e1c309a9479c5a8cf"
    publisher: "Marius Benthin"
    publisherType: research
    reliability: R2
    publicationDate: "2026-08-20"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://bleepingcomputer.com/news/security/hackers-poison-arrayref-rust-crate-to-push-infostealer-malware"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-20"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://thehackernews.com/2026/08/rust-supply-chain-attack-puts-build.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-20"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1195.001"
    techniqueName: "Compromise Software Dependencies and Development Tools"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The Rust Project confirms that malicious versions of three legitimate crates were published on crates.io with a dependency that downloaded a payload."
  - techniqueId: "T1105"
    techniqueName: "Ingress Tool Transfer"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The Rust Project says the proc-macro1 build script downloaded a malicious payload; Wiz, SafeDep, and JFrog describe a separate file for each operating system."
  - techniqueId: "T1059.001"
    techniqueName: "PowerShell"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "SafeDep and JFrog describe a PowerShell script started through a hidden VBScript launcher on Windows."
  - techniqueId: "T1547.001"
    techniqueName: "Registry Run Keys / Startup Folder"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Wiz and the published analysis of the Windows payload describe a registry Run value."
  - techniqueId: "T1543.002"
    techniqueName: "Systemd Service"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: probable
    evidence: "Wiz reports a systemd user service on Linux; other researchers did not analyze the Linux payload."
  - techniqueId: "T1217"
    techniqueName: "Browser Information Discovery"
    tactic: "Discovery"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Wiz and the published analysis of the Windows payload say it listed saved logins in Chrome, Brave, and Edge without extracting the passwords."
  - techniqueId: "T1568.002"
    techniqueName: "Domain Generation Algorithms"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Wiz describes generated fallback domains, ten for each five-day period, if the main server is unreachable."
---

## Summary

On August 20, 2026, an attacker used a legitimate maintainer's account to publish malicious versions of three Rust packages, or crates: `arrayref`, `internment`, and `append-only-vec`. Each stayed on crates.io, the official Rust registry, for between 86 and 107 minutes.

`arrayref` is a small helper library that many other projects pull in automatically. It has about 245 million downloads over its lifetime. The malicious version was downloaded 2,285 times, according to the RustSec advisory. That was less than a tenth of the crate's traffic in that period, because most projects were locked to an older version.

The malicious code ran as soon as someone built a project that included one of these versions. Running the finished program was not necessary. The code fetched a backdoor for Windows, macOS, or Linux.

The Rust Project believes the maintainer's computer or credentials were compromised and that the maintainer did nothing malicious. Security firm Wiz found infrastructure shared with attacks attributed to North Korea. The Rust Project has not named anyone as responsible.

## Technical Analysis

### Affected Versions

| Crate | Malicious version | Published (UTC) | Deleted (UTC) | Time online | Last clean version before it |
|---|---|---|---|---|---|
| `arrayref` | 0.3.10 | 07:15:00 | 08:41:40 | 86 minutes | 0.3.9 |
| `internment` | 0.8.7 | 07:34:07 | 09:04:11 | 90 minutes | 0.8.6 |
| `append-only-vec` | 0.1.9 | 07:37:49 | 09:25:24 | 107 minutes | 0.1.8 |

The Rust Project also deleted every version of six other crates: `proc-macro1`, `proc-macro-en`, `aovine`, `arone`, `aronenao`, and `tinymember`. `proc-macro1` imitated the name of `proc-macro2`, a widely used crate that was not affected. RustSec's `arrayref` advisory also carries the identifier CVE-2026-77651.

### How the Code Ran

The library code in the three crates was not changed. The attacker added `proc-macro1` as a dependency, and that crate contained a build script. Cargo, Rust's build tool, runs build scripts automatically during compilation. Wiz noted that this was the first dependency added to `arrayref` in its ten years.

The script downloaded a program that matched the computer's operating system and started it in the background. The build then finished normally, so nothing looked wrong.

### Misuse of Yanking

A maintainer can "yank" a version to warn users away from it. Within a minute of publishing `arrayref` 0.3.10, the attacker yanked the five previous versions, 0.3.5 through 0.3.9. Cargo's warnings about yanked versions then pointed developers toward the malicious one. The Rust team later reversed the yanks.

### What the Backdoor Did

Wiz describes a program that reports details of the computer and its installed applications, then waits for commands. An operator could use it to run further scripts. One command made it restart with the computer, through a registry Run key on Windows, a LaunchAgent on macOS, or a systemd user service on Linux.

Early coverage called it an infostealer. That needs qualification. Wiz corrected its own post to say the program lists saved logins in Chrome, Brave, and Edge but does not retrieve the passwords. A separate analysis of the Windows version, published on GitHub, reached the same result: it collected sites and user names. Both leave open what later scripts might have taken.

JFrog could not obtain the second-stage program at all, because the server was offline when it looked.

## Attack Chain

### Stage 1: Preparation

StepSecurity traces malicious build scripts in two of the attacker's other crates, `arone` and `aronenao`, to August 18. At 01:17 UTC on August 20, someone created a GitHub account that imitated a well-known Rust developer, followed by a matching crates.io account. A harmless copy of `proc-macro2` was uploaded as `proc-macro1` at 01:55.

### Stage 2: Account Takeover

The attacker gained control of the maintainer's crates.io account. The method has not been published. StepSecurity suggests a long-lived token or a stolen session, but only as an inference.

### Stage 3: Poisoned Releases

`proc-macro1` received its malicious version at 07:11. The three legitimate crates followed between 07:15 and 07:37.

### Stage 4: Execution During the Build

Developer machines and automated build systems that picked up a new version ran the script and downloaded the backdoor.

### Stage 5: Remote Control

The backdoor contacted a server at `23.254.167[.]107`. If its main server could not be reached, it could generate fallback domain names. Wiz found that those domains did not appear to be registered.

## Impact Assessment

The only published count is 2,285 downloads of `arrayref` 0.3.10. Downloads include mirrors and repeated automated builds, so this is not a number of infected computers. The advisory for `append-only-vec` gives no count of its own.

Other figures show how widely the crate is used, not how many people were harmed. Wiz found `arrayref` in more than 35 percent of the environments it monitors, and in about three quarters of those that use Rust. BleepingComputer lists the `blake3` hashing library, several graphical interface toolkits, and Ethereum and Solana components among the projects that use it.

Wiz mentions one victim who reported traffic to a related server. No source names an affected organization.

## Attribution

No government or Rust Project statement attributes the attack. Wiz says the infrastructure "substantially overlaps" with operations attributed to North Korean actors. Its evidence is:

- The backdoor used the same web path as malware in the [Mastra npm compromise](/incidents/from-package-to-postinstall-payload-inside-the-mastra-npm-supply-chain-c-2026/), which Microsoft attributes to Sapphire Sleet.
- One of its servers shared a certificate issuer with a server from that attack.
- A victim reported traffic to an address that also appears in Google's analysis of the [Axios npm compromise](/incidents/axios-unc1069-compromise/), which Google links to a North Korean group it calls UNC1069.
- Both sets of servers sit in the same hosting company's address range.

These links are circumstantial. SafeDep and JFrog name no actor.

On September 17, the Rust Project warned that attackers were inviting well-known Rust developers to video calls about jobs or contracts, then persuading them to install software or paste a command. It said `arrayref` had been compromised through similar attacks, and that North Korea is known to use this method. It added that it did not know whether the incidents belonged to one campaign. A similar approach is described in the [Sapphire Sleet fake video meeting campaign](/campaigns/sapphire-sleet-fake-video-meeting-campaign-2026/).

## Timeline

### 2026-08-20 01:55 UTC — Decoy Published

A clean version of `proc-macro1` appears on crates.io.

### 2026-08-20 07:15 UTC — arrayref Hijacked

Version 0.3.10 is published. The Rust Security Response Team dates the first report about `proc-macro1` to the same minute and credits the research team at Nextron Systems. StepSecurity lists a public report to RustSec at 07:54.

### 2026-08-20 08:03 UTC — Removal Begins

crates.io deletes `proc-macro1`. That stops new builds from downloading the script.

### 2026-08-20 09:25 UTC — Last Malicious Version Deleted

`append-only-vec` 0.1.9 is removed. The maintainer's account is locked as a precaution.

### 2026-09-17 — Warning to Rust Developers

The Rust Project describes the video call approach and asks crate owners to check their accounts.

## Remediation & Mitigation

- Search every `Cargo.lock` file for the three malicious versions and for any version of the six deleted crates. Include vendored code, container images, and private mirrors.
- Search `~/.cargo/registry/cache` on developer machines and build servers. Deleting a crate from crates.io does not remove copies that were already downloaded. StepSecurity warns that `cargo audit` may not flag the deleted versions.
- Review builds that ran between 07:11 and 09:25 UTC on August 20, 2026.
- Look for these files:
  - Linux and macOS: `/tmp/rust-setup`
  - Windows: `rust-setup.ps1` and `rust-setup-launch.vbs` in the `%TEMP%` folder
- Look for connections to `23.254.165[.]112` on ports 9089 and 443, `23.254.167[.]107`, and `23.254.167[.]216`.
- Treat a machine that built an affected version as compromised. Rebuild it, and from a clean machine replace every credential it could reach, including crates.io tokens, SSH and signing keys, cloud keys, and build system secrets. Rebuild any software produced on it.
- Pin `arrayref` 0.3.9, `internment` 0.8.6, or `append-only-vec` 0.1.8 if a build needs a known clean version.
- Commit lockfiles and build with `--locked`, so that new versions do not arrive unnoticed.
- Do not react to a yank warning by upgrading at once. Several stable versions yanked together deserve a closer look.
- Crate owners should use multi-factor authentication and short-lived publishing tokens with narrow rights. The Rust Project advises holding calls with new contacts only on platforms you already trust.

File hashes for `arrayref` 0.3.10 and `proc-macro1` are listed by Wiz, StepSecurity, and SafeDep.

## Sources & References

- [Rust Project: Supply chain attack on arrayref](https://blog.rust-lang.org/2026/08/20/supply-chain-attack-on-arrayref/) — Rust Project, 2026-08-20
- [Rust Project: Be alert: targeted attacks on prominent Rustaceans](https://blog.rust-lang.org/2026/09/17/targeted-attacks/) — Rust Project, 2026-09-17
- [RustSec: RUSTSEC-2026-0260: arrayref](https://rustsec.org/advisories/RUSTSEC-2026-0260) — RustSec, 2026-12-24
- [RustSec: RUSTSEC-2026-0265: proc-macro1 was removed from crates.io due to malicious code](https://rustsec.org/advisories/RUSTSEC-2026-0265) — RustSec, 2026-08-21
- [Wiz: Rust Supply Chain Attack on arrayref: Significant Overlap with DPRK Campaigns](https://www.wiz.io/blog/rust-supply-chain-attack-on-arrayref-significant-overlap-with-dprk-campaigns) — Wiz, 2026-08-20
- [StepSecurity: Rust Supply-Chain Attack: arrayref, internment, and append-only-vec Poisoned by the proc-macro1 Build-Time Dropper](https://www.stepsecurity.io/blog/arrayref-rust-crate-supply-chain-attack) — StepSecurity, 2026-08-20
- [SafeDep: Malicious Rust Crate arrayref Runs a Build-Time Payload](https://safedep.io/arrayref-proc-macro1-rust-build-time-malware/) — SafeDep, 2026-08-20
- [JFrog: Compromised Rust crates on crates.io silently execute malware at build time](https://research.jfrog.com/post/arrayref-proc-macro1-crates-io/) — JFrog, 2026-08-20
- [Marius Benthin: Malicious Rust crates proc-macro1 and proc-macro-en: Analysis and IOCs](https://gist.github.com/marius-benthin/273aa302ac9fb36e1c309a9479c5a8cf) — Marius Benthin, 2026-08-20
- [BleepingComputer: Hackers poison arrayref Rust crate to push infostealer malware](https://bleepingcomputer.com/news/security/hackers-poison-arrayref-rust-crate-to-push-infostealer-malware) — BleepingComputer, 2026-08-20
- [The Hacker News: Rust Supply Chain Attack Puts Build-Time Malware in Crates with 245 Million Downloads](https://thehackernews.com/2026/08/rust-supply-chain-attack-puts-build.html) — The Hacker News, 2026-08-20
