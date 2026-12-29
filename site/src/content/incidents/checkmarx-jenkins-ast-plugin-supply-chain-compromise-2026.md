---
eventId: "TP-2026-1192"
title: "Checkmarx Jenkins AST plugin supply-chain compromise"
date: 2026-05-09
attackType: "Supply Chain"
severity: high
sector: "Technology"
geography: "Global"
threatActor: "TeamPCP"
attributionConfidence: A3
reviewStatus: "draft_ai"
confidenceGrade: C
generatedBy: "ai_ingestion"
generatedDate: 2026-06-23
cves: []
relatedSlugs:
  - "teampcp-supply-chain-campaign-2026"
  - "teampcp"
  - "trivy-cve-2026-33634"
tags:
  - "supply-chain"
  - "jenkins"
  - "checkmarx"
  - "ci-cd"
  - "credential-theft"
sources:
  - url: "https://checkmarx.com/blog/ongoing-security-updates/"
    publisher: "Checkmarx"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-07-06"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://plugins.jenkins.io/checkmarx-ast-scanner/"
    publisher: "Jenkins"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.sysdig.com/blog/teampcp-expands-supply-chain-compromise-spreads-from-trivy-to-checkmarx-github-actions"
    publisher: "Sysdig"
    publisherType: research
    reliability: R1
    publicationDate: "2026-03-23"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://thehackernews.com/2026/05/teampcp-compromises-checkmarx-jenkins.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-05-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.theregister.com/devops/2026/05/11/checkmarx-tackles-another-teampcp-intrusion-as-jenkins-plugin-sabotaged/5237780"
    publisher: "The Register"
    publisherType: media
    reliability: R2
    publicationDate: "2026-05-11"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1195.001"
    techniqueName: "Compromise Software Dependencies and Development Tools"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Checkmarx says a modified version of its Jenkins AST plugin was published to the Jenkins Marketplace."
  - techniqueId: "T1552.001"
    techniqueName: "Credentials In Files"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Checkmarx says the payload searched operating-system-specific lists of file paths for credentials."
---

## Summary

On May 9, 2026, a modified version of the Checkmarx AST plugin for Jenkins, numbered 2026.5.09, was published to the Jenkins plugin marketplace. It carried code that searched for credentials. Checkmarx gives the period of risk as 01:25 UTC on May 9 to 08:47 UTC on May 10.

Checkmarx believes the attacker used access gained in its March 2026 breach, which it traces to the [Trivy compromise](/incidents/trivy-cve-2026-33634/) as the likely route. Defacement of the plugin's GitHub repository carried the name of [TeamPCP](/threat-actors/teampcp/).

## Technical Analysis

Jenkins describes version 2026.5.09 as a rogue release published outside the official release pipeline. Checkmarx says an external service account modified the plugin and published it.

According to Checkmarx, the payload identified the operating system, then worked through a matching list of file paths for Windows, Linux, or macOS in search of credentials. Targets included AWS, GitHub, VPN software, and cryptocurrency wallets. In its May FAQ, the company said it had seen no reference to Jenkins itself in the malware, though analysis was continuing.

This was the third set of malicious Checkmarx artifacts in 2026:

- **March 23:** two OpenVSX extensions, and the GitHub Actions `ast-github-action` and `kics-github-action`. Sysdig documented the first of these actions running the same kind of credential stealer as the Trivy attack.
- **April 22:** KICS images on Docker Hub, `ast-github-action` 2.3.35, and two VS Code extensions.
- **May 9:** the Jenkins plugin.

## Attack Chain

### Stage 1: Access from the March Breach

Checkmarx dates unauthorized access to its GitHub repositories to March 19. It says credentials stolen through Trivy were the likely vector.

### Stage 2: Rogue Plugin Release

On May 9, the modified plugin was uploaded to the Jenkins marketplace, bypassing the normal release process.

### Stage 3: Credential Search

Where the plugin ran, its payload looked for stored credentials.

## Impact Assessment

The Register reported that several hundred Jenkins controllers had the plugin installed. That is the size of the user base, not a count of systems that received the rogue version. Checkmarx has not published a victim count.

In its July 6 update, Checkmarx said its investigation with Mandiant was complete and the incident contained. Attacker activity was limited to its GitHub environment, some infected workstations, and early reconnaissance of AWS credentials. There was no access to the Checkmarx One service. The company dates the last evidence of attacker activity in its environment to April 22 and does not explain how that fits with the plugin release on May 9.

Checkmarx also says data was taken from its GitHub repositories on March 30 and posted on the dark web on April 25.

## Attribution

The Hacker News and The Register attribute the plugin compromise to TeamPCP. The plugin's GitHub repository was renamed with a message claiming that the group had hacked Checkmarx and had found its secrets not fully rotated. Checkmarx itself attributes the Trivy attack, its likely point of entry, to TeamPCP.

The incident is part of the [wider TeamPCP campaign](/campaigns/teampcp-supply-chain-campaign-2026/).

## Timeline

### 2026-03-19 — GitHub Access

Attackers gain unauthorized access to Checkmarx's GitHub repositories.

### 2026-03-23 — First Malicious Artifacts

Two OpenVSX extensions and two GitHub Actions carry malicious code for several hours.

### 2026-04-22 — Second Wave

Malicious KICS images, a GitHub Action tag, and VS Code extensions are published.

### 2026-05-09 — Rogue Jenkins Plugin

Version 2026.5.09 becomes available at 01:25 UTC. Checkmarx publishes a warning and two clean replacement versions.

### 2026-05-10 — Exposure Ends

Checkmarx gives 08:47 UTC as the end of the malicious window.

### 2026-07-06 — Investigation Closed

Checkmarx reports that its investigation and security hardening are complete.

## Remediation & Mitigation

- Check every Jenkins controller for `checkmarx-ast-scanner` 2026.5.09 and remove it. The version number looks newer than the genuine 2.0.13 series, so confirm the version by hand.
- Checkmarx listed 2.0.13-848.v76e89de8a_053, 2.0.13-847.v08c0072b_2fd5, and 2.0.13-829.vc72453fa_1c16 or earlier as clean. Jenkins has since published later versions, with 2.0.13-877.v9d91da_8f61f9 current on the plugin page in December 2026.
- If the rogue version ran, rotate every credential that the pipeline could reach. Checkmarx says a SAST or SCA scan will not detect this compromise.
- Review network logs for the domains Checkmarx advises blocking: `checkmarx[.]zone`, `checkmarx[.]cx`, `audit.checkmarx[.]cx`, and `updates.checkmarx[.]cx`. These cover the 2026 incidents as a whole, not only the plugin.
- Users of the other affected Checkmarx artifacts should check the versions and time windows in the company's update page.

## Sources & References

- [Checkmarx: Update: Ongoing Checkmarx Supply Chain Security Incident](https://checkmarx.com/blog/ongoing-security-updates/) — Checkmarx, 2026-07-06
- [Jenkins: Checkmarx AST Scanner](https://plugins.jenkins.io/checkmarx-ast-scanner/) — Jenkins, 2026-12-24
- [Sysdig: TeamPCP expands: Supply chain compromise spreads from Trivy to Checkmarx GitHub Actions](https://www.sysdig.com/blog/teampcp-expands-supply-chain-compromise-spreads-from-trivy-to-checkmarx-github-actions) — Sysdig, 2026-03-23
- [The Hacker News: TeamPCP Compromises Checkmarx Jenkins AST Plugin Weeks After KICS Supply Chain Attack](https://thehackernews.com/2026/05/teampcp-compromises-checkmarx-jenkins.html) — The Hacker News, 2026-05-11
- [The Register: Checkmarx tackles another TeamPCP intrusion as Jenkins plugin sabotaged](https://www.theregister.com/devops/2026/05/11/checkmarx-tackles-another-teampcp-intrusion-as-jenkins-plugin-sabotaged/5237780) — The Register, 2026-05-11
