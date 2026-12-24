---
campaignId: "TP-CAMP-2026-0008"
title: "China-Nexus Covert Proxy Networks Campaign"
startDate: 2020-01-01
ongoing: true
attackType: "Covert Proxy Infrastructure / Botnet Routing"
severity: high
sector: "Critical Infrastructure / Multi-Sector"
geography: "Global"
threatActor: "China-nexus threat actors"
attributionConfidence: A1
reviewStatus: "draft_ai"
confidenceGrade: B
generatedBy: "dangermouse-bot"
generatedDate: 2026-05-13
cves:
  - "CVE-2020-22653"
  - "CVE-2020-22658"
  - "CVE-2023-25717"
  - "CVE-2025-2492"
relatedIncidents: []
tags:
  - "china-nexus"
  - "covert-networks"
  - "botnet"
  - "proxy-infrastructure"
  - "orb-network"
  - "soho-routers"
  - "iot"
  - "edge-devices"
  - "raptor-train"
  - "kv-botnet"
  - "lapdogs"
sources:
  - url: "https://www.ncsc.gov.uk/news/defending-against-china-nexus-covert-networks-of-compromised-devices"
    publisher: "UK NCSC"
    publisherType: government
    reliability: R1
    publicationDate: "2026-04-23"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.ncsc.gov.uk/news/international-cyber-agencies-fresh-advice-defend-against-china-linked-covert-networks"
    publisher: "UK NCSC"
    publisherType: government
    reliability: R1
    publicationDate: "2026-04-23"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.cyber.gc.ca/en/news-events/joint-guidance-defending-against-peoples-republic-china-linked-covert-networks"
    publisher: "Canadian Centre for Cyber Security"
    publisherType: government
    reliability: R1
    publicationDate: "2026-04-23"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://justice.gov/usao-sdtx/pr/us-government-disrupts-botnet-peoples-republic-china-used-conceal-hacking-critical"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2024-01-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/archives/opa/pr/court-authorized-operation-disrupts-worldwide-botnet-used-peoples-republic-china-state"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2024-09-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.gov.uk/government/news/uk-clamps-down-on-china-based-companies-for-reckless-and-irresponsible-activity-in-cyberspace"
    publisher: "UK Government"
    publisherType: government
    reliability: R1
    publicationDate: "2025-12-09"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://blog.talosintelligence.com/uat-7810/"
    publisher: "Cisco Talos"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-07-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.lumen.com/blog/en-us/expanded-jdy-iot-and-soho-botnet-enables-rapid-vulnerability-exploitation"
    publisher: "Lumen"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-06-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://helpnetsecurity.com/2026/12/03/chinese-orb-proxy-network-rebuilt"
    publisher: "Help Net Security"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-03"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/us-disrupts-raptor-train-botnet-of-chinese-apt-flax-typhoon/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2024-09-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/opa/pr/justice-department-and-fbi-seize-platforms-operated-and-used-china-state-sponsored-hackers"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2026-08-26"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.lumen.com/blog/en-us/silent-train-volt-typhoon-operational-framework"
    publisher: "Lumen"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-28"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1584.005"
    techniqueName: "Botnet"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "The April 2026 advisory names botnets as a core part of these networks."
  - techniqueId: "T1584.008"
    techniqueName: "Network Devices"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "The April 2026 advisory maps the takeover of routers and similar devices to this technique."
  - techniqueId: "T1583.003"
    techniqueName: "Virtual Private Server"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "The April 2026 advisory says rented virtual servers typically serve as entry points to the networks."
  - techniqueId: "T1090.003"
    techniqueName: "Multi-hop Proxy"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "The April 2026 advisory describes traffic that passes through several hijacked devices before it reaches the target."
---

## Executive Summary

Hacking groups linked to China increasingly hide behind other people's equipment. They send their traffic through large networks of hijacked home routers, cameras, and other devices, so an attack seems to come from an ordinary internet connection near the target.

On April 23, 2026, the UK's National Cyber Security Centre (NCSC) and 15 agencies from nine other countries published joint advice on these "covert networks." They believe that most China-linked groups now use them. Evidence suggests that Chinese information security companies build and run the networks, and that one network can serve several groups.

This is a shared way of working, not one campaign by one group. Three networks are described here in detail: the KV Botnet, Raptor Train, and LapDogs. U.S. authorities disrupted the first two, though part of the KV Botnet is still running. LapDogs was back on new servers in December 2026, after two public exposures.

## Technical Analysis

**How a network is built.** The advisory describes three parts. The user connects through an entry point, often a rented virtual server. The traffic then passes through several hijacked devices. It leaves through an exit device, usually in the same region as the target.

**What it is used for.** The networks carry scanning, malware delivery, control of malware, and stolen data. They also let users research targets and flaws without being identified. Some also have legitimate customers, which makes it harder to say who is behind an attack.

**Why blocklists fall short.** The devices change all the time, so a list of bad addresses is soon out of date. The advisory calls this "IOC extinction," a term from Mandiant.

**KV Botnet.** This network hid the activity of [Volt Typhoon](/threat-actors/volt-typhoon/), a group that broke into U.S. critical infrastructure. It consisted mostly of Cisco and NetGear routers that no longer received security updates. In December 2023, under a court order, U.S. authorities removed the malware from hundreds of U.S. routers. A restart undoes part of that protection and leaves the router open to reinfection. One part of the network, called JDY, survived. In June 2026, Lumen counted more than 1,500 devices in it. They scan for weak systems, mostly at addresses of the U.S. military and related bodies.

**Raptor Train.** In September 2024, the Justice Department said this botnet held more than 200,000 devices worldwide, including routers, cameras, video recorders, and storage devices. It said a Beijing company, Integrity Technology Group, had built and controlled it. The FBI holds the company responsible for the activity known as Flax Typhoon. SecurityWeek, citing Lumen's Black Lotus Labs, put the total at about 260,000 devices over four years, with a peak of more than 60,000 at one time in June 2023.

**LapDogs.** SecurityScorecard exposed this network of more than 1,000 devices in 2025. Cisco Talos calls its builder UAT-7810 and links it to China with high confidence. It says the builder supplies infrastructure to other China-linked groups, such as UAT-5918. The main targets are unpatched Ruckus wireless routers, attacked through CVE-2020-22653, CVE-2020-22658, and CVE-2023-25717. Early in 2026, related servers were also used to attack ASUS AiCloud routers through CVE-2025-2492.

**Other networks.** Two more became public later in 2026. In August, the Justice Department seized domains that a network called QTRouter needed to work. It says the network was run by [QTFY](/threat-actors/qtfy/), a state-sponsored group. In October, Lumen described Silent Train, a network of short-lived chains of hijacked devices that it says Volt Typhoon has used since late 2023.

## Attack Chain

### Stage 1: Hijacking Devices

The builders take over routers and other devices, often ones that are out of date or no longer supported.

### Stage 2: Joining the Network

Malware on each device lets it pass traffic for others.

### Stage 3: Use Against Targets

Hacking groups send their activity through several devices and out of one near the target.

### Stage 4: Replacement

New devices and servers take the place of those that are found or cleaned.

## MITRE ATT&CK Mapping

**T1584.005 - Botnet (Resource Development)**: The April 2026 advisory names botnets as a core part of these networks.

**T1584.008 - Network Devices (Resource Development)**: The April 2026 advisory maps the takeover of routers and similar devices to this technique.

**T1583.003 - Virtual Private Server (Resource Development)**: The April 2026 advisory says rented virtual servers typically serve as entry points to the networks.

**T1090.003 - Multi-hop Proxy (Command and Control)**: The April 2026 advisory describes traffic that passes through several hijacked devices before it reaches the target.

## Timeline

### 2020 — Raptor Train Period Begins

This is an approximate date. SecurityWeek reported in September 2024 that the botnet had been collecting devices for four years.

### 2023-12 — KV Botnet Operation

U.S. authorities cleaned hundreds of routers. The Justice Department announced it on January 31, 2024.

### 2024-09-18 — Raptor Train Disrupted

The FBI took over the botnet's control servers and disabled the malware. Its operators tried to stop this with a denial-of-service attack and failed.

### 2025-12-09 — UK Sanctions

The UK sanctioned Integrity Technology Group for running a covert network. It also sanctioned a second Chinese company, i-Soon, for attacks on more than 80 government and private systems.

### 2026-04-23 — Joint Advice

The NCSC and its partners published their guidance.

### 2026-06-10 — JDY Still Active

Lumen reported that the JDY part of the KV Botnet had kept going and was scanning for newly disclosed flaws.

### 2026-07-07 — LapDogs Tools Described

Cisco Talos described the malware behind the network, including a newer backdoor called LONGLEASH.

### 2026-12-03 — LapDogs Returns

Help Net Security reported that two Dakota State University researchers had found six new servers. The network was running again within a month after the old servers went dark.

## Remediation & Mitigation

The joint advice starts with these steps for every organization:

- List your internet-facing devices and what should connect to them.
- Learn what normal connections look like, especially to your VPN. Question ones that come from home broadband addresses.
- Require multifactor authentication for remote access.
- Use threat feeds that are updated often and that cover these networks.
- Patch devices, and replace ones that are no longer supported.

Larger organizations, or those more likely to be targets, should also consider these steps:

- Allow VPN access only from approved addresses, instead of trying to block bad ones.
- Require a certificate on each connecting computer.
- Check whether the location, time zone, and system of a remote user make sense.
- Hunt for connections that come from home routers or smart devices.

Owners of Ruckus and ASUS routers should install the latest firmware, because Talos saw these brands attacked through known flaws. The FBI advises replacing any home or small-office router that no longer gets updates.

On December 24, 2026, two statements were corrected. The UK did not sanction i-Soon for building covert networks, and the April 2026 advisory does not map this activity to the technique called Active Scanning.

## Sources & References

- [UK NCSC: Defending against China-nexus covert networks of compromised devices](https://www.ncsc.gov.uk/news/defending-against-china-nexus-covert-networks-of-compromised-devices) — UK NCSC, 2026-04-23
- [UK NCSC: International cyber agencies share fresh advice to defend against China-linked covert networks](https://www.ncsc.gov.uk/news/international-cyber-agencies-fresh-advice-defend-against-china-linked-covert-networks) — UK NCSC, 2026-04-23
- [Canadian Centre for Cyber Security: Joint guidance on defending against People's Republic of China (PRC)-linked covert networks](https://www.cyber.gc.ca/en/news-events/joint-guidance-defending-against-peoples-republic-china-linked-covert-networks) — Canadian Centre for Cyber Security, 2026-04-23
- [U.S. Department of Justice: U.S. government disrupts botnet People's Republic of China used to conceal hacking of critical infrastructure](https://justice.gov/usao-sdtx/pr/us-government-disrupts-botnet-peoples-republic-china-used-conceal-hacking-critical) — U.S. Department of Justice, 2024-01-31
- [U.S. Department of Justice: Court-Authorized Operation Disrupts Worldwide Botnet Used by People's Republic of China State-Sponsored Hackers](https://www.justice.gov/archives/opa/pr/court-authorized-operation-disrupts-worldwide-botnet-used-peoples-republic-china-state) — U.S. Department of Justice, 2024-09-18
- [UK Government: UK clamps down on China-based companies for reckless and irresponsible activity in cyberspace](https://www.gov.uk/government/news/uk-clamps-down-on-china-based-companies-for-reckless-and-irresponsible-activity-in-cyberspace) — UK Government, 2025-12-09
- [Cisco Talos: UAT-7810 continues building ORB networks using new malware](https://blog.talosintelligence.com/uat-7810/) — Cisco Talos, 2026-07-07
- [Lumen: Expanded JDY IoT and SOHO botnet enables rapid vulnerability exploitation](https://www.lumen.com/blog/en-us/expanded-jdy-iot-and-soho-botnet-enables-rapid-vulnerability-exploitation) — Lumen, 2026-06-10
- [Help Net Security: Twice-exposed Chinese proxy network resurfaces and leaves familiar clues behind](https://helpnetsecurity.com/2026/12/03/chinese-orb-proxy-network-rebuilt) — Help Net Security, 2026-12-03
- [SecurityWeek: US Disrupts 'Raptor Train' Botnet of Chinese APT Flax Typhoon](https://www.securityweek.com/us-disrupts-raptor-train-botnet-of-chinese-apt-flax-typhoon/) — SecurityWeek, 2024-09-19
- [U.S. Department of Justice: Justice Department and FBI Seize Platforms Operated and Used by China State-Sponsored Hackers to Target U.S. Critical Infrastructure](https://www.justice.gov/opa/pr/justice-department-and-fbi-seize-platforms-operated-and-used-china-state-sponsored-hackers) — U.S. Department of Justice, 2026-08-26
- [Lumen: Silent Train: uncovering Volt Typhoon's operational framework for zero-day exploitation and strategic access](https://www.lumen.com/blog/en-us/silent-train-volt-typhoon-operational-framework) — Lumen, 2026-10-28
