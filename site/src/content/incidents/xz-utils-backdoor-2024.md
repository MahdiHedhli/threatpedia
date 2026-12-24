---
eventId: TP-2024-0003
title: XZ Utils Backdoor Supply-Chain Compromise (CVE-2024-3094)
date: 2024-03-29
attackType: Supply Chain
severity: critical
sector: Technology
geography: Global
threatActor: Unknown
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: new-threat-intel
generatedDate: 2026-05-01
cves:
  - CVE-2024-3094
relatedSlugs: []
tags:
  - supply-chain
  - backdoor
  - open-source
  - linux
  - ssh
  - xz-utils
  - liblzma
  - cve-2024-3094
sources:
  - url: "https://www.openwall.com/lists/oss-security/2024/03/29/4"
    publisher: "Openwall"
    publisherType: research
    reliability: R1
    publicationDate: "2024-03-29"
    accessDate: "2026-12-24"
  - url: "https://tukaani.org/xz-backdoor/"
    publisher: "XZ Utils"
    publisherType: community
    reliability: R1
    publicationDate: "2025-01-17"
    accessDate: "2026-12-24"
  - url: "https://tukaani.org/xz/"
    publisher: "XZ Utils"
    publisherType: community
    reliability: R1
    publicationDate: "2026-12-03"
    accessDate: "2026-12-24"
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2024-3094"
    publisher: "National Vulnerability Database"
    publisherType: government
    reliability: R1
    publicationDate: "2026-11-23"
    accessDate: "2026-12-24"
  - url: "https://www.redhat.com/en/blog/urgent-security-alert-fedora-40-and-rawhide-users"
    publisher: "Red Hat"
    publisherType: vendor
    reliability: R1
    publicationDate: "2024-03-30"
    accessDate: "2026-12-24"
  - url: "https://research.swtch.com/xz-timeline"
    publisher: "Russ Cox"
    publisherType: research
    reliability: R2
    publicationDate: "2024-04-03"
    accessDate: "2026-12-24"
  - url: "https://gist.github.com/thesamesam/223949d5a074ebc3dce9ee78baad9e27"
    publisher: "Sam James"
    publisherType: community
    reliability: R2
    publicationDate: "2026-11-08"
    accessDate: "2026-12-24"
  - url: "https://www.bleepingcomputer.com/news/security/docker-hub-still-hosts-dozens-of-linux-images-with-the-xz-backdoor/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2025-08-12"
    accessDate: "2026-12-24"
mitreMappings:
  - techniqueId: "T1195.001"
    techniqueName: "Compromise Software Dependencies and Development Tools"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The XZ Utils project states that the 5.6.0 and 5.6.1 release tarballs, created and signed by Jia Tan, contain a backdoor."
  - techniqueId: "T1554"
    techniqueName: "Compromise Host Software Binary"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: probable
    evidence: "The altered build produced a liblzma library that redirected RSA_public_decrypt inside the sshd process, according to Andres Freund's disclosure."
---

## Summary

On March 29, 2024, Andres Freund disclosed on the oss-security mailing list that the release tarballs of XZ Utils 5.6.0 and 5.6.1 contained a backdoor. XZ Utils is a data compression package whose library, liblzma, is loaded indirectly by the OpenSSH server on several Linux distributions. The flaw is tracked as CVE-2024-3094 and carries a CVSS 3.1 score of 10.0.

The tarballs were created and signed by a co-maintainer using the name Jia Tan, who had been contributing since late 2021. The versions had mostly reached pre-release and rolling distribution channels when they were found. Red Hat said no version of Red Hat Enterprise Linux was affected. The person or group behind the Jia Tan identity has not been publicly identified.

Copies of the backdoored library outlived the cleanup: in August 2025 Binarly counted at least 35 Linux images on Docker Hub that still contained it.

## Technical Analysis

The payload was hidden in two files presented as compression test data, `bad-3-corrupt_lzma2.xz` and `good-large_compressed.lzma`. Those files were in the project's Git repository, but the code that activated them, a modified `build-to-host.m4` script, was present only in the distributed tarballs. The XZ Utils maintainer has since said that the files left in the Git history are harmless without that trigger.

According to Freund, the injected script checked for an x86-64 Linux target and ran only when the software was being built as a Debian or RPM package. The mechanism also depended on glibc.

OpenSSH does not use liblzma directly. Debian and several other distributions patch it to support systemd notifications, which loads libsystemd, and libsystemd depends on liblzma. Once loaded into a process named `/usr/sbin/sshd`, the malicious library redirected the `RSA_public_decrypt` function to its own code. Later analysis cited by Gentoo developer Sam James found that attacker input carrying a key the payload could verify was passed to `system()`, giving remote code execution. BleepingComputer describes the result as an authentication bypass for whoever holds the matching private key.

Freund found the backdoor after noticing on Debian sid systems that SSH logins used unusual amounts of CPU and that valgrind reported errors.

## Attack Chain

### Stage 1: Building Trust

An account using the name Jia Tan sent a first patch to the xz-devel mailing list on October 29, 2021. In April through June 2022, accounts named Jigar Kumar and Dennis Ens pressed the maintainer, Lasse Collin, over slow progress. A timeline compiled by Russ Cox notes that several of these supporting accounts appear to be fake.

### Stage 2: Gaining Release Control

Jia Tan was added to the project's GitHub organization in October 2022, was merging commits directly by December 30, 2022, and issued a first release, 5.4.2, in March 2023.

### Stage 3: Shipping the Backdoor

Version 5.6.0 was released on February 24, 2024, and 5.6.1 on March 9, 2024, both with the malicious build script in the tarball.

### Stage 4: Distribution Uptake

Debian added 5.6.0 to unstable on February 26 and to testing on March 5. Fedora Rawhide and the Fedora 40 beta also received affected builds. Jia Tan contacted a Fedora packager about the update and filed a bug asking Ubuntu to take 5.6.1.

## Impact Assessment

The affected range is narrow: the 5.6.0 and 5.6.1 release tarballs, and packages built from them. Freund wrote that the versions had not been widely integrated, and that where they had, it was mostly in pre-release distributions. Red Hat initially said its Fedora 40 builds had not been shown to be compromised, then on March 30 said the Fedora 40 beta contained two affected library builds and urged users to revert.

None of the sources listed below documents a confirmed intrusion carried out through the backdoor. NVD's record carried no CISA Known Exploited Vulnerabilities entry when checked in December 2026.

Binarly's August 2025 scan covered only part of Docker Hub. Debian maintainers chose to leave their affected images in place as historical artifacts, judging exploitation unlikely because it would need a running SSH server in the container, network access to it, and the attacker's key. Binarly disagreed and said their availability is itself a risk.

## Attribution

No actor has been publicly identified. The XZ Utils project says Jia Tan created and signed the affected tarballs. Collin's project page gives no further identification, and Cox's timeline treats the name as an alias whose owner is unknown.

## Timeline

### 2021-10-29 — First Patch from Jia Tan

A harmless patch is sent to the xz-devel list.

### 2023-03-18 — First Release by Jia Tan

Version 5.4.2 is published.

### 2024-02-24 — XZ Utils 5.6.0 Released

The first tarball carrying the backdoor is published.

### 2024-03-09 — XZ Utils 5.6.1 Released

A second version with a revised backdoor follows.

### 2024-03-28 — Private Notification

Freund notifies Debian and the distros@openwall list. Red Hat assigns CVE-2024-3094 and Debian rolls its package back to 5.4.5 code.

### 2024-03-29 — Public Disclosure

Freund posts his findings to oss-security, and Red Hat tells users to stop using Fedora Rawhide.

### 2024-05-29 — Clean Releases Published

The project publishes new releases and its review of the affected code.

### 2025-08-12 — Backdoored Docker Images Reported

Binarly reports at least 35 affected images still on Docker Hub.

## Remediation & Mitigation

Remove any package or image built from the 5.6.0 or 5.6.1 tarballs. During the 2024 response, vendors told users to go back to 5.4.x; Red Hat, for example, reverted Fedora to that branch. That advice is out of date as a target version. The project's current stable release is 5.8.5, published December 3, 2026. The project says it fixes security and data corruption bugs present in all earlier stable releases, and it lists other flaws in older versions, including CVE-2025-31115 and CVE-2026-34743. The older 5.2, 5.4, and 5.6 branches get critical fixes in the source repository but no new releases. Distribution packages may carry backported fixes, so check the distributor's advisory rather than the version string alone.

Check container base images and build caches from February and March 2024 as well as running hosts. A system that exposed SSH while an affected x86-64 Debian or RPM build was installed should be treated as potentially accessed and rebuilt.

On 2026-12-24, advice to downgrade to 5.4.6 was removed from this page because later security fixes have overtaken that version.

## Sources & References

- [Openwall: backdoor in upstream xz/liblzma leading to ssh server compromise](https://www.openwall.com/lists/oss-security/2024/03/29/4) — Openwall, 2024-03-29
- [XZ Utils: XZ Utils backdoor](https://tukaani.org/xz-backdoor/) — XZ Utils, 2025-01-17
- [XZ Utils: XZ Utils](https://tukaani.org/xz/) — XZ Utils, 2026-12-03
- [National Vulnerability Database: CVE-2024-3094](https://nvd.nist.gov/vuln/detail/CVE-2024-3094) — National Vulnerability Database, 2026-11-23
- [Red Hat: Urgent security alert for Fedora Linux 40 and Fedora Rawhide users](https://www.redhat.com/en/blog/urgent-security-alert-fedora-40-and-rawhide-users) — Red Hat, 2024-03-30
- [Russ Cox: Timeline of the xz open source attack](https://research.swtch.com/xz-timeline) — Russ Cox, 2024-04-03
- [Sam James: FAQ on the xz-utils backdoor (CVE-2024-3094)](https://gist.github.com/thesamesam/223949d5a074ebc3dce9ee78baad9e27) — Sam James, 2026-11-08
- [BleepingComputer: Docker Hub still hosts dozens of Linux images with the XZ backdoor](https://www.bleepingcomputer.com/news/security/docker-hub-still-hosts-dozens-of-linux-images-with-the-xz-backdoor/) — BleepingComputer, 2025-08-12
