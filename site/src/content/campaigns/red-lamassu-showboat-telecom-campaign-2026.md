---
campaignId: "TP-CAMP-2026-0348"
title: "Red Lamassu Showboat Telecom Intrusion Campaign (2022-2026)"
startDate: 2022-06-01
ongoing: true
attackType: "Malware / Cyberespionage"
severity: high
sector: "Telecommunications / Government"
geography: "Central Asia / South Asia / Southeast Asia / Middle East"
threatActor: "Red Lamassu"
attributionConfidence: A3
reviewStatus: "draft_ai"
confidenceGrade: C
generatedBy: "dangermouse-bot"
generatedDate: 2026-06-04
generation:
  provider: "openai"
  model: "Codex GPT-5.3 Spark"
  tool: "codex"
  agent: "dangermouse-bot"
  promptProfile: "danger-mouse-dispatcher"
cves: []
relatedIncidents: []
tags:
  - "red-lamassu"
  - "calypso"
  - "showboat"
  - "jfmbackdoor"
  - "telecommunications"
  - "china-nexus"
  - "linux-malware"
  - "socks5"
sources:
  - url: "https://www.lumen.com/blog/en-us/introducing-showboat-a-new-malware-family-taunts-defenses-and-targets-international-telecom-firms"
    publisher: "Lumen Black Lotus Labs"
    publisherType: research
    reliability: R2
    publicationDate: "2026-05-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.pwc.com/gx/en/issues/cybersecurity/cyber-threat-intelligence/red-lamassu-open-season.html"
    publisher: "PwC Threat Intelligence"
    publisherType: research
    reliability: R2
    publicationDate: "2026-05-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.darkreading.com/threat-intelligence/chinese-apts-linux-backdoor-telco-attacks"
    publisher: "Dark Reading"
    publisherType: media
    reliability: R2
    publicationDate: "2026-05-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4467839/nsa-and-others-release-joint-guidance-addressing-multiple-china-nexus-threat-ac/"
    publisher: "National Security Agency"
    publisherType: government
    reliability: R1
    publicationDate: "2026-04-23"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1583.001"
    techniqueName: "Domains"
    tactic: "Resource Development"
    attack-version: "v19.0"
    confidence: probable
    evidence: "Lumen reported domains that imitated telecom companies, including singtelcom[.]site and kaztelecom[.]shop."
  - techniqueId: "T1059"
    techniqueName: "Command and Scripting Interpreter"
    tactic: "Execution"
    attack-version: "v19.0"
    confidence: probable
    evidence: "PwC reported that JFMBackdoor gives operators a remote shell, and Lumen reported a remote shell function in Showboat."
  - techniqueId: "T1574.001"
    techniqueName: "DLL"
    tactic: "Execution"
    attack-version: "v19.0"
    confidence: confirmed
    evidence: "PwC described the legitimate program fltMC.exe loading a malicious FLTLIB.dll, which then loads JFMBackdoor."
  - techniqueId: "T1090"
    techniqueName: "Proxy"
    tactic: "Command and Control"
    attack-version: "v19.0"
    confidence: confirmed
    evidence: "Lumen reported SOCKS5 and port-mapping functions in Showboat, and PwC reported TCP proxying in JFMBackdoor."
  - techniqueId: "T1105"
    techniqueName: "Ingress Tool Transfer"
    tactic: "Command and Control"
    attack-version: "v19.0"
    confidence: confirmed
    evidence: "Lumen reported that Showboat can upload and download files. PwC described a batch file that downloads the JFMBackdoor components."
  - techniqueId: "T1113"
    techniqueName: "Screen Capture"
    tactic: "Collection"
    attack-version: "v19.0"
    confidence: probable
    evidence: "PwC reported a screenshot function in JFMBackdoor."
atlasMappings: []
framework-mappings: []
---

## Executive Summary

Red Lamassu, also known as Calypso, is a China-based hacking group that targets telecom companies and government bodies in Asia. PwC has tracked it since 2019. On May 21, 2026, PwC and Lumen's Black Lotus Labs published coordinated research on two of its tools:

- **Showboat**, which PwC calls kworker, runs on Linux. It lets attackers use an infected server to reach other systems inside a network.
- **JFMBackdoor** runs on Windows and gives attackers remote control of a computer.

Lumen says Showboat has been in use since at least mid-2022. It saw signs of infection at an internet provider in Afghanistan and at a victim in Azerbaijan, and says a telecom provider in the Middle East was affected. PwC also linked one of the group's servers to an intrusion at a telecom provider in Afghanistan.

**Finding Showboat does not prove that Red Lamassu was responsible.** Lumen believes that at least one group aligned with China uses it, and probably several.

## Technical Analysis

### Showboat

Lumen found Showboat through a sample uploaded to VirusTotal on May 5, 2025. No antivirus engine flagged it then, and detections were back at zero when Lumen published. According to Lumen, operators can:

- upload and download files
- open a remote shell
- hide the program from the process list, using code fetched from public sites such as Pastebin
- keep it running as a service
- switch to a different control server
- use the infected server as a relay (SOCKS5 and port mapping) to reach systems that are not on the internet

The sample connected to `telecom.webredirect[.]org`, which pointed to `139.84.227[.]139`. Lumen used shared certificate details to find more servers. Some domains imitated telecom companies, including `singtelcom[.]site` and `kaztelecom[.]shop`. That does not mean the imitated companies were breached.

### JFMBackdoor

PwC found JFMBackdoor on a server that the group had left open to the internet, at `23.27.201[.]160`, between July and October 2025. The same server held a Showboat sample and a Linux tool for tampering with logs. Lumen's report also links this address to `singtelcom[.]site`.

JFMBackdoor is loaded through a legitimate Windows program, `fltMC.exe`, which picks up a malicious `FLTLIB.dll` placed beside it. The backdoor can run commands, change files, services, and registry entries, take screenshots, relay network traffic, and remove itself.

### Attribution

PwC says the open server is almost certainly Red Lamassu's, because it used a certificate that PwC has seen only on the group's servers. PwC says the group is probably based in Sichuan Province. Lumen traced one server using a Showboat certificate to an address in the area of Chengdu, the province's capital.

Lumen is more cautious about who is behind each Showboat infection. It says attribution based only on tools has become increasingly difficult. Its report also mentions signs of Russian-language development and a possible link to a group called GOFFEE, but calls that evidence inconclusive.

## Attack Chain

### Stage 1: Initial Access Unknown

Lumen never saw Showboat on a live system and cannot say how it gets there.

### Stage 2: Malware Installed

On Linux, Showboat sends details about the computer to its control server. On Windows, a batch file downloads the parts of JFMBackdoor, and `fltMC.exe` loads them.

### Stage 3: Hiding and Staying

Showboat can hide its process and run as a service. JFMBackdoor can change file timestamps and uninstall itself.

### Stage 4: Moving Deeper

Operators use the relay functions to reach internal systems through the infected computer.

## MITRE ATT&CK Mapping

| Technique | Use reported by the sources |
| --- | --- |
| T1583.001 - Domains | Domains imitating telecom companies |
| T1059 - Command and Scripting Interpreter | Remote shell in both tools |
| T1574.001 - DLL | `fltMC.exe` loads a malicious `FLTLIB.dll` |
| T1090 - Proxy | Relay functions in both tools |
| T1105 - Ingress Tool Transfer | File transfer in Showboat, and a batch file that downloads JFMBackdoor |
| T1113 - Screen Capture | Screenshot function in JFMBackdoor |

## Timeline

### 2022-06 — Approximate Start

Lumen says Showboat activity goes back to at least mid-2022. No exact date has been published.

### 2025-05-05 — Sample Uploaded

A Showboat sample is uploaded to VirusTotal.

### 2025-07 — Open Server Active

PwC sees the group's open server in use from July to October 2025.

### 2025-11-27 — Possible Activity in the United States

Lumen sees possible infections in the United States linked to a separate set of servers. One lasted about a day in November. Another ran from December 29, 2025, to January 12, 2026.

### 2025-12-01 — Afghan Internet Provider

A mail server at an internet provider in Afghanistan begins contacting a Showboat control server at `194.135.25[.]132`. The contact continues until February 3, 2026.

### 2026-05-21 — Research Published

Lumen and PwC publish their reports. PwC had seen some of the related servers online as recently as May 12.

## Remediation & Mitigation

### Indicators From PwC and Lumen

SHA-256 hashes from the open server, published by PwC:

- `a05fbe8734a5a5a994a44dee9d21134ad7108d24ab0749499fe24fc4b36c4cbc` - `systemd-ac-update` (Showboat)
- `ac50887e2c513b50b2170d77441b9f7e8afcc774df6b54fdd8aac863095239f4` - `clear` (Linux log tampering tool)
- `047307aca3a94a6fc46c4af25580945defb15574fb236d13d2bb48037cc42208` - `FLTLIB.dll`
- `a23d126f0446755859e4d81c0c9b50b65e0062c3de2a014c543f6b263321ad78` - `1.bat`
- `ea57b5768c84164fcdb25bb8338d660c5586e17e37cee924c4e5a745510925f3` - `scr.mui`
- `b77a233735ff237ab964d2bdb3f6d261a90efb2f86dcde458c419cee528686a9` - `flt.bin`
- `176aec5d33c459a42e7e4e984a718c52e11213ef9a6aa961b483a836fc22b507` - JFMBackdoor, as loaded in memory

Showboat servers and domains, published by Lumen:

- `139.84.227[.]139`
- `194.135.25[.]132`
- `telecom.webredirect[.]org`
- `singtelcom[.]site`
- `kaztelecom[.]shop`

Showboat domain, published by PwC:

- `newsprojects[.]online`

JFMBackdoor domains, published by PwC:

- `namefuture[.]site`
- `xcent[.]online`
- `cumm[.]info`

Some of these date from 2025, and addresses can be reassigned. Check the dates in the two reports before blocking them.

### What to Look For

- Linux servers that relay traffic to internal systems without a business reason. Lumen advises watching for this kind of traffic between servers.
- New or unfamiliar services on Linux servers, especially with names that resemble system components.
- `fltMC.exe` running from a temporary folder on Windows, or a `FLTLIB.dll` outside the Windows system folders.

Lumen notes that Linux servers and routers often lack security monitoring software. If either tool is found, check every system that the infected computer could reach.

An April 2026 announcement by the National Security Agency and partner agencies covers a related problem: groups linked to China that hide behind networks of hacked routers and other devices. It does not mention Showboat or Red Lamassu.

Correction, 2026-12-24: this page used to credit the National Security Agency's announcement with specific advice on routers and firmware that the announcement does not contain. That text has been removed. The page also marked the campaign as ended, which neither report says.

## Sources & References

- [Lumen Black Lotus Labs: Introducing Showboat: A new malware family taunts defenses and targets international telecom firms](https://www.lumen.com/blog/en-us/introducing-showboat-a-new-malware-family-taunts-defenses-and-targets-international-telecom-firms) — Lumen Black Lotus Labs, 2026-05-21
- [PwC Threat Intelligence: Open Directory, Open Season: Inside Red Lamassu's JFMBackdoor](https://www.pwc.com/gx/en/issues/cybersecurity/cyber-threat-intelligence/red-lamassu-open-season.html) — PwC Threat Intelligence, 2026-05-21
- [Dark Reading: Chinese APTs Share Linux Backdoor in Central Asia Telco Attacks](https://www.darkreading.com/threat-intelligence/chinese-apts-linux-backdoor-telco-attacks) — Dark Reading, 2026-05-21
- [National Security Agency: NSA and Others Release Joint Guidance Addressing Multiple China-Nexus Threat Actors Using External Covert Networks to Facilitate Cyber Activity at Scale](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4467839/nsa-and-others-release-joint-guidance-addressing-multiple-china-nexus-threat-ac/) — National Security Agency, 2026-04-23
