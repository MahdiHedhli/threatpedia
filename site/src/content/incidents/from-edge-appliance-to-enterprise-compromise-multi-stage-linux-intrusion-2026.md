---
eventId: "TP-2026-0061"
title: "Multi-Stage Linux Intrusion Pivoted from F5 BIG-IP to Confluence"
date: 2026-05-22
attackType: "Intrusion"
severity: high
sector: "Unknown"
geography: "Unknown"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: "draft_ai"
confidenceGrade: B
generatedBy: "dangermouse-bot"
generatedDate: 2026-05-28
cves:
  - "CVE-2025-33073"
relatedSlugs: []
tags:
  - "linux"
  - "f5-big-ip"
  - "confluence"
  - "credential-theft"
  - "kerberos-relay"
  - "lateral-movement"
sources:
  - url: "https://www.microsoft.com/en-us/security/blog/2026/05/22/from-edge-appliance-to-enterprise-compromise-multi-stage-linux-intrusion-via-f5-and-confluence"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-05-22"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2025-33073"
    publisher: "National Vulnerability Database"
    publisherType: government
    reliability: R1
    publicationDate: "2026-06-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://synacktiv.com/en/publications/ntlm-reflection-is-dead-long-live-ntlm-reflection-an-in-depth-analysis-of-cve-2025"
    publisher: "Synacktiv"
    publisherType: research
    reliability: R1
    publicationDate: "2025-06-11"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1021.004"
    techniqueName: "SSH"
    tactic: "Lateral Movement"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft reported an SSH login to a Linux server from an F5 BIG-IP appliance, using a privileged account."
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: probable
    evidence: "Microsoft maps remote code execution on the internal Confluence server to this technique; the server was reached from inside the network."
  - techniqueId: "T1046"
    techniqueName: "Network Service Discovery"
    tactic: "Discovery"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft reported an Nmap-driven shell script that scanned subnets and then services on the hosts it found."
  - techniqueId: "T1552.001"
    techniqueName: "Credentials In Files"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft reported that credentials were read from Confluence's server.xml and confluence.cfg.xml files."
  - techniqueId: "T1187"
    techniqueName: "Forced Authentication"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft reported use of a PetitPotam coercion module in attempts to relay a domain controller's authentication."
---

## Summary

On May 22, 2026, Microsoft described an intrusion in which someone logged in to an internal Linux server over SSH from an F5 BIG-IP appliance, scanned the network, took over an internal Atlassian Confluence server, and used credentials found there in attempts against the Windows domain.

The BIG-IP was an Azure-hosted virtual appliance on a 15.1 release that had been out of support since December 31, 2024. Microsoft did not name the victim or the actor, and did not say how the appliance itself was compromised.

## Technical Analysis

The first activity Microsoft documents on a Linux host is an SSH login, with a privileged account that had sudo rights, coming from the BIG-IP. The actor worked interactively and set up no separate persistence on that host.

From there the actor ran an Nmap script and used gowitness to capture screenshots of web services. Several tools aimed at Windows hosts, including enum4linux, netexec, and kerbrute, failed. A custom scanner was then downloaded from an external server and used to probe the organization's web applications and mobile service backends. Microsoft Defender detects it as HackTool:Linux/MalPack.B.

The scan led to an internal Confluence server with unpatched flaws that allowed remote code execution. Microsoft gives no CVE for them. Endpoint protection blocked attempts to place the scanner on that server directly, so the actor served it from the first Linux host over FTP and wrote it to memory-backed storage.

Credentials read from Confluence's `server.xml` and `confluence.cfg.xml` were then used against Windows systems. The actor combined authentication coercion, a DNS record addition, and exploitation of CVE-2025-33073 with Kerberos relay. Microsoft presents this as an attempt to compromise a domain controller and does not say that it succeeded.

CVE-2025-33073 is an access-control flaw in Windows SMB, scored 8.8, that was published on June 10, 2025. CISA added it to the Known Exploited Vulnerabilities catalog on October 20, 2025. Synacktiv, which analyzed the flaw, says an authenticated attacker could use it to run commands as SYSTEM on machines that do not enforce SMB signing.

## Attack Chain

### Stage 1: SSH from the Edge Appliance

A privileged account logs in to a Linux server from the BIG-IP.

### Stage 2: Internal Reconnaissance

The actor scans subnets, services, and web applications.

### Stage 3: Confluence Compromise

Unpatched Confluence flaws give code execution, and Microsoft's technique list records a web shell on the server.

### Stage 4: Credential Use and Relay Attempts

Credentials from Confluence configuration files are used in relay attempts against domain infrastructure.

## Impact Assessment

Microsoft reports compromise of at least the Linux server and the Confluence server, and theft of the credentials stored on the latter. It does not report confirmed domain compromise, data theft, or ransomware, and gives no information on the victim's size, sector, or location.

## Attribution

Microsoft does not attribute the activity to a named group. A search on December 24, 2026, found no later attribution.

## Timeline

### 2024-12-31 — Support for the BIG-IP Release Ends

The version running on the appliance reaches end of life.

### 2025-06-10 — CVE-2025-33073 Published

The Windows SMB flaw later used in the intrusion is disclosed. Synacktiv analyzes Microsoft's fix the next day.

### 2025-10-20 — CVE-2025-33073 Added to CISA's Catalog

CISA lists the flaw as exploited, with a federal deadline of November 10, 2025.

### 2026-05-22 — Microsoft Publishes the Case

Microsoft does not give dates for the intrusion itself.

## Remediation & Mitigation

Microsoft recommends treating internet-facing edge appliances as Tier-0 assets: track end-of-support dates, patch known exploited flaws quickly, and limit management access and source addresses. It advises patching internal applications such as Confluence with the same urgency as external ones.

To reduce relay risk, Microsoft recommends minimizing or disabling NTLM, enforcing SMB signing, enabling LDAP signing and channel binding, and using Extended Protection for Authentication and tiered administrator accounts. Install the June 2025 or later Windows updates. Linux servers should run endpoint protection in blocking mode, on every server.

Microsoft published these indicators:

- `206.189.27[.]39` — listed by Microsoft as a command-and-control server
- SHA-256 `4a927d031919fd6bd88d3c8a917214b54bca00f8ddc80ecfe4d230663dda7465` — custom scanning tool
- SHA-256 `b4592cea69699b2c0737d4e19cff7dca17b5baf5a238cd6da950a37e9986f216` — Nmap automation script
- SHA-256 `710a9d2653c8bd3689e451778dab9daec0de4c4c75f900788ccf23ef254b122a` — copy of the Kerbrute tool
- SHA-256 `57b3188e24782c27fdf72493ce599537efd3187d03b80f8afe733c72d68c5517` — copy of the gowitness tool
- SHA-256 `bdd5da81ac34d9faa2a5118d4ed8f492239734be02146cd24a0e34270a48a455` — NTLM relay script

## Sources & References

- [Microsoft: From edge appliance to enterprise compromise: Multi-stage Linux intrusion via F5 and Confluence](https://www.microsoft.com/en-us/security/blog/2026/05/22/from-edge-appliance-to-enterprise-compromise-multi-stage-linux-intrusion-via-f5-and-confluence) — Microsoft, 2026-05-22
- [National Vulnerability Database: CVE-2025-33073 Detail](https://nvd.nist.gov/vuln/detail/CVE-2025-33073) — National Vulnerability Database, 2026-06-17
- [Synacktiv: NTLM reflection is dead, long live NTLM reflection! – An in-depth analysis of CVE-2025-33073](https://synacktiv.com/en/publications/ntlm-reflection-is-dead-long-live-ntlm-reflection-an-in-depth-analysis-of-cve-2025) — Synacktiv, 2025-06-11
