---
eventId: "TP-2026-0445"
title: "FBI Seizes NetNut Domains as Google Disrupts Proxy Network Linked to Popa Botnet"
date: 2026-07-02
attackType: "Botnet"
severity: high
sector: "Proxy services / Consumer devices"
geography: "Global"
threatActor: "Unknown"
attributionConfidence: A5
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "dutch-police-ncsc-disrupts-proxylib-linked-botnet-2026"
tags:
  - "netnut"
  - "popa"
  - "alarum"
  - "residential-proxy"
  - "botnet"
  - "takedown"
  - "fbi"
  - "smart-tv"
  - "android"
sources:
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/google-continued-disruption-residential-proxy-networks"
    publisher: "Google Threat Intelligence Group"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-07-02"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.sec.gov/Archives/edgar/data/1725332/000121390026075116/ea029701101ex99-1.htm"
    publisher: "U.S. Securities and Exchange Commission"
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-02"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.financialcontent.com/article/gnwcq-2026-7-3-alarum-technologies-provides-update-regarding-recent-law-enforcement-action"
    publisher: "Alarum Technologies"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-07-03"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.globenewswire.com/news-release/2026/07/04/3322037/0/en/Alarum-Technologies-Announces-Temporary-Operational-Pause-of-Certain-Network-Services.html"
    publisher: "Alarum Technologies"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-07-04"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://finance.yahoo.com/markets/stocks/articles/alarum-technologies-reports-first-half-133000133.html"
    publisher: "Alarum Technologies"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-12-17"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://synthient.com/blog/popa-from-sourcing-to-distribution"
    publisher: "Synthient"
    publisherType: research
    reliability: R2
    publicationDate: "2026-06-18"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.qurium.org/forensics/finding-popa/"
    publisher: "Qurium"
    publisherType: research
    reliability: R2
    publicationDate: "2026-06-18"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.qurium.org/forensics/op-nutcracker/"
    publisher: "Qurium"
    publisherType: research
    reliability: R2
    publicationDate: "2026-07-08"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://krebsonsecurity.com/2026/06/popa-botnet-linked-to-publicly-traded-israeli-firm/"
    publisher: "KrebsOnSecurity"
    publisherType: media
    reliability: R2
    publicationDate: "2026-06-18"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://krebsonsecurity.com/2026/07/fbi-seizes-netnut-proxy-platform-popa-botnet/"
    publisher: "KrebsOnSecurity"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-02"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.claimsjournal.com/news/national/2026/07/06/338615.htm"
    publisher: "Claims Journal"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-06"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.dandodiary.com/2026/08/articles/securities-litigation/cybersecurity-vulnerabilities-lead-to-securities-suit-against-israeli-company/"
    publisher: "The D&O Diary"
    publisherType: media
    reliability: R3
    publicationDate: "2026-08-18"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1496.002"
    techniqueName: "Bandwidth Hijacking"
    tactic: "Impact"
    attack-version: "v19"
    confidence: probable
    evidence: "Google, Synthient, and Qurium describe SDK code that relays other parties' traffic through home devices without the owner's consent; Alarum disputes this."
  - techniqueId: "T1090.002"
    techniqueName: "External Proxy"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Google observed 316 threat clusters using suspected NetNut exit nodes in one week of June 2026 to hide their origin."
  - techniqueId: "T1110.003"
    techniqueName: "Password Spraying"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: probable
    evidence: "Google says attackers can use NetNut to mask their address while conducting password spray attacks."
---

## Summary

On July 2, 2026, the FBI seized internet domains belonging to NetNut, a commercial residential proxy service run by a subsidiary of Alarum Technologies, an Israeli company listed on Nasdaq. Google announced its own action the same day, taken with the FBI, Lumen, and others. Google says NetNut's network is also known as Popa, and estimated that it contained at least 2 million devices, including smart TVs and streaming boxes.

A residential proxy service sells access to the internet connections of ordinary homes, so that a customer's traffic appears to come from a household. Researchers and Google say much of NetNut's pool came from software placed on devices whose owners had not agreed to it. Alarum rejects the word "botnet" for its technology, says NetNut is a legitimate commercial service with consent and customer checks, and has said it is cooperating with US authorities.

The US Justice Department described the action as law enforcement aimed at infrastructure tied to NetNut's proxy platforms, according to Bloomberg, which also reported that the FBI had been looking at NetNut for more than a year. No criminal charge against Alarum, NetNut, or any of their staff was found in searches up to December 25, 2026, and no published court document explaining the seizure was found either. In December, Alarum said it had suspended NetNut's revenue-generating activities because of ongoing federal investigations.

## Technical Analysis

**How devices joined the network.** Google says NetNut distributed software development kits (SDKs) for devices commonly found in homes, and that it also found NetNut plugin components for large botnets such as Badbox 2.0. An SDK is a package of code that an app developer builds into an app. Once the app runs, the device can relay other people's traffic.

Synthient, a company that tracks proxy networks, published an analysis of the Popa SDK on June 18, 2026. It found the code inside third-party streaming, internet TV, and utility apps, many of them linked to piracy. In the samples it examined, relaying began when the app was opened, with no prompt asking for permission. One version contained an optional consent dialog, but none of the more than 20 genuine publishers it studied were seen using it. Qurium, a nonprofit that does digital forensics, reported the same day that its own review of the code found consent components that were never called.

**How Popa was tied to NetNut.** The evidence published in June came from several places:

- Synthient said 18 Android samples contacted NetNut's SDK address directly. In a controlled test on June 17, traffic from a device enrolled in Popa left through NetNut's gateway. Synthient added that this does not establish what NetNut knew or intended.
- Qurium pointed to shared hosting and naming patterns, and to a Latvian company, NinjaTech, registered in 2020 to a person it describes as a co-founder of NetNut.
- On July 2, Google stated without qualification that the NetNut network is also known as Popa.

**How the network was used.** Google counted 316 distinct threat clusters using suspected NetNut exit points in a single week of June 2026, both criminal and espionage groups. It said such users can hide their origin when they enter a victim's systems, reach their own servers, or try common passwords against many accounts. Google also cited public reports that NetNut access was used to infect devices with variants of the Mirai denial-of-service malware. Many of the network's customers may have had ordinary commercial purposes; none of the sources gives a breakdown.

## Attack Chain

### Stage 1: Software placed on home devices

The SDK reached devices inside apps, and, according to Google, through components linked to larger botnets.

### Stage 2: Enrollment

Synthient describes a device registering with the service and receiving the addresses of relay servers. Later versions had fallback ways to find those servers.

### Stage 3: Relay and resale

Customers' traffic was sent out through the enrolled devices. Google says NetNut also let resellers sell the network under other names.

### Stage 4: Abuse by customers

Google observed criminal and espionage activity coming through suspected NetNut exit points.

### Stage 5: Disruption

The FBI seized domains. Google disabled accounts and services that it says were used for command and control, and set Google Play Protect to warn users about apps known to contain NetNut SDKs and disable them.

## Impact Assessment

**Size of the network.** The estimates measure different things and should not be added together:

| Estimate | What it measures | Source |
|---|---|---|
| At least 2 million | Devices in the NetNut network | Google, July 2026 |
| 1.5 to 2.5 million | Distinct IP addresses per day | Lumen's Black Lotus Labs, quoted by KrebsOnSecurity, June 2026 |
| 750,000 | Unique sources seen in 24 hours at 26 of at least 359 known relay nodes | Nokia Deepfield, quoted by KrebsOnSecurity, June 2026 |

**Effect of the operation.** Google said the action cut the pool of available devices by millions. KrebsOnSecurity reported that hundreds of domains were seized; the FBI has not published a figure that could be found. Qurium estimated on July 3 that 60% of the affected devices had been disconnected, and said Popa nodes had stopped routing traffic by July 5. It also saw some resellers still active.

**Effect on the company.** Alarum paused traffic through the affected services on July 4. Its share price fell about 67% in a week, according to KrebsOnSecurity. On December 17 the company reported first-half revenue of $24.0 million, up about 51% from a year earlier, but said it expected a large loss for the second half. It had cut its workforce by more than half since June 30.

**Limits.** Cutting off servers does not remove the software from a device. Google warned that proxy operators who lose devices tend to buy capacity from competitors, so lasting results require action against several linked providers.

## Attribution

The operation targeted a commercial company, not an anonymous group, and the central facts are disputed.

**What Google and researchers say.** Google identifies NetNut's network as Popa and calls it a botnet. Synthient and Qurium link the two on technical and business-record evidence.

**What Alarum says.** In June, before the seizure, Alarum said the Synthient and Qurium reports contained "demonstrably inaccurate assertions." It said its SDKs are designed to share bandwidth and do not turn devices into malware-controlled systems. It also said that NetNut places weight on notice and consent, verifies its customers' identities, and monitors for misuse. NetNut told Synthient that it runs a legitimate commercial proxy network.

After the seizure, Alarum said it took the matter seriously, would cooperate fully with law enforcement, and wanted anyone who had misused its infrastructure held accountable. On July 3 it said that neither it nor NetNut had been formally contacted by the FBI or any other authority up to then, and that it was examining whether third parties had used its services for unlawful purposes.

**What the NinjaTech founder says.** His LinkedIn profile lists him as a research and development executive at NetNut, KrebsOnSecurity reported. He told KrebsOnSecurity that the company stopped operating about five years ago, that it had sold the SDK to third parties whose later use he could not control, and that it ran only with user consent. He said neither he nor NetNut operates the infrastructure called Popa.

**What authorities have said.** The seizure notices carried the names of the FBI and IRS Criminal Investigation, and the FBI thanked Google, Lumen, and Shadowserver for their help. The FBI declined to comment to Bloomberg on its investigation, and no document setting out the government's allegations was found. A seizure of domains is not a finding of guilt.

A shareholder lawsuit filed on August 5 in federal court in New Jersey alleges that Alarum misled investors about how NetNut obtained its devices. Those are allegations by the plaintiffs.

## Timeline

### 2025-06 — Badbox 2.0 disruption

Google, Trend Micro, and Shadowserver act against the Badbox 2.0 botnet. Qurium says many Popa domains were taken over in that operation and that replacements were registered soon afterward.

### 2026-01 — IPIDEA disrupted

Google acts against IPIDEA, a larger competitor of NetNut.

### 2026-05-14 — Mass scraping of a news site

Qurium begins investigating traffic from 1.35 million IP addresses against the site of ARIJ, a journalism organization. It later links the event to NetNut.

### 2026-06-18 — Research links Popa to NetNut

Synthient, Qurium, and Nokia Deepfield publish findings, and KrebsOnSecurity reports them with the denials from Alarum and the NinjaTech founder.

### 2026-07-02 — Domains seized

The FBI seizes NetNut domains, and Google announces its own measures. Alarum says it learned of the seizure that day.

### 2026-07-04 — Traffic paused

Alarum announces a pause of several days in the affected network services while it investigates.

### 2026-07-08 — Parent company's domain seized

KrebsOnSecurity notes an FBI seizure notice on Alarum's own website. Qurium dates that seizure to July 7.

### 2026-08-05 — Shareholder lawsuit

Investors file a proposed class action in New Jersey.

### 2026-12-17 — NetNut's business suspended

Alarum says it has suspended NetNut's revenue-generating activities in connection with ongoing US federal investigations. It is considering a restart on a new network under a stricter compliance program, and has appointed a new head of compliance.

## Remediation & Mitigation

**For households.** Google's advice is to install apps only from official stores, keep Google Play Protect on, check what permissions a VPN or proxy app requests, and be wary of apps that pay for "unused bandwidth." It also recommends buying TV boxes and similar devices from reputable makers. Remove streaming or utility apps from unofficial sources. If an unbranded TV box came with such software already installed, replacing it is the safer choice.

**For organizations.**

- Do not treat a residential IP address as a sign of a trustworthy visitor. Combine address reputation with device, behavior, and sign-in signals.
- Protect sign-in pages against slow password guessing spread over many addresses, and require multi-factor authentication.
- Look for relay traffic from smart TVs, streaming boxes, and personal phones on office networks, and keep such devices on a separate segment. Synthient suggests monitoring SOCKS5 traffic and blocking the known control and relay servers, and has published indicators in its public research repository.
- App developers should check what an advertising or monetization SDK does on the network, and whether it asks users for consent, before including it.
- Companies that buy proxy services should ask how the provider obtains its addresses, since Google says many brands resell the same network.

## Sources & References

- [Google Threat Intelligence Group: Google's Continued Disruption of Malicious Residential Proxy Networks](https://cloud.google.com/blog/topics/threat-intelligence/google-continued-disruption-residential-proxy-networks) — Google Threat Intelligence Group, 2026-07-02
- [U.S. Securities and Exchange Commission: Alarum Technologies Responds to Inquiry into Residential Proxy Networks](https://www.sec.gov/Archives/edgar/data/1725332/000121390026075116/ea029701101ex99-1.htm) — U.S. Securities and Exchange Commission, 2026-07-02
- [Alarum Technologies: Alarum Technologies Provides Update Regarding Recent Law Enforcement Action](https://www.financialcontent.com/article/gnwcq-2026-7-3-alarum-technologies-provides-update-regarding-recent-law-enforcement-action) — Alarum Technologies, 2026-07-03
- [Alarum Technologies: Alarum Technologies Announces Temporary Operational Pause of Certain Network Services](https://www.globenewswire.com/news-release/2026/07/04/3322037/0/en/Alarum-Technologies-Announces-Temporary-Operational-Pause-of-Certain-Network-Services.html) — Alarum Technologies, 2026-07-04
- [Alarum Technologies: Alarum Technologies Reports First Half 2026 Results and Expects a Significant Loss in the Second Half of 2026](https://finance.yahoo.com/markets/stocks/articles/alarum-technologies-reports-first-half-133000133.html) — Alarum Technologies, 2026-12-17
- [Synthient: Popa: From Sourcing to Distribution](https://synthient.com/blog/popa-from-sourcing-to-distribution) — Synthient, 2026-06-18
- [Qurium: Finding "Popa": When Your Smart TV Stops Being Yours](https://www.qurium.org/forensics/finding-popa/) — Qurium, 2026-06-18
- [Qurium: #Op NutCracker](https://www.qurium.org/forensics/op-nutcracker/) — Qurium, 2026-07-08
- [KrebsOnSecurity: 'Popa' Botnet Linked to Publicly-Traded Israeli Firm](https://krebsonsecurity.com/2026/06/popa-botnet-linked-to-publicly-traded-israeli-firm/) — KrebsOnSecurity, 2026-06-18
- [KrebsOnSecurity: FBI Seizes NetNut Proxy Platform, Popa Botnet](https://krebsonsecurity.com/2026/07/fbi-seizes-netnut-proxy-platform-popa-botnet/) — KrebsOnSecurity, 2026-07-02
- [Claims Journal: FBI Probes Whether Alarum Unit Is Behind Co-Opted Home Devices (Bloomberg)](https://www.claimsjournal.com/news/national/2026/07/06/338615.htm) — Claims Journal, 2026-07-06
- [The D&O Diary: Cybersecurity Vulnerabilities Lead to Securities Suit Against Israeli Company](https://www.dandodiary.com/2026/08/articles/securities-litigation/cybersecurity-vulnerabilities-lead-to-securities-suit-against-israeli-company/) — The D&O Diary, 2026-08-18
