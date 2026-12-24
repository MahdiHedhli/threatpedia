---
eventId: TP-2022-0001
title: Viasat KA-SAT AcidRain Satellite Network Attack
date: 2022-02-24
attackType: Sabotage / Wiper
severity: critical
sector: Communications
geography: Ukraine / Europe
threatActor: Russian state-sponsored actors
attributionConfidence: A1
reviewStatus: draft_ai
confidenceGrade: A
generatedBy: kernel-k
generatedDate: 2026-05-17
cves: []
relatedSlugs:
  - sandworm
tags:
  - viasat
  - ka-sat
  - acidrain
  - satellite-communications
  - satcom
  - ukraine
  - russia
  - wiper
  - modem
sources:
  - url: https://www.viasat.com/perspectives/corporate/2022/ka-sat-network-cyber-attack-overview/
    publisher: Viasat
    publisherType: vendor
    reliability: R1
    publicationDate: "2022-03-30"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.consilium.europa.eu/en/press/press-releases/2022/05/10/russian-cyber-operations-against-ukraine-declaration-by-the-high-representative-on-behalf-of-the-european-union/pdf
    publisher: Council of the European Union
    publisherType: government
    reliability: R1
    publicationDate: "2022-05-10"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.gov.uk/government/news/russia-behind-cyber-attack-with-europe-wide-impact-an-hour-before-ukraine-invasion
    publisher: UK Government
    publisherType: government
    reliability: R1
    publicationDate: "2022-05-10"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.nsa.gov/Press-Room/News-Highlights/Article/Article/2910409/nsa-issues-recommendations-to-protect-vsat-communications/
    publisher: National Security Agency
    publisherType: government
    reliability: R1
    publicationDate: "2022-05-10"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.sentinelone.com/labs/acidrain-a-modem-wiper-rains-down-on-europe/
    publisher: SentinelOne
    publisherType: vendor
    reliability: R1
    publicationDate: "2022-03-31"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.sentinelone.com/labs/acidpour-new-embedded-wiper-variant-of-acidrain-appears-in-ukraine/
    publisher: SentinelOne
    publisherType: vendor
    reliability: R1
    publicationDate: "2024-03-21"
    accessDate: "2026-12-24"
    archived: false
  - url: https://attack.mitre.org/software/S1125/
    publisher: MITRE ATT&CK
    publisherType: research
    reliability: R1
    publicationDate: "2025-04-15"
    accessDate: "2026-12-24"
    archived: false
  - url: https://therecord.media/viasat-hack-was-two-incidents-and-resulted-in-sanctions
    publisher: The Record
    publisherType: media
    reliability: R2
    publicationDate: "2023-08-11"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: T1133
    techniqueName: External Remote Services
    tactic: Initial Access
    attack-version: "v19"
    confidence: confirmed
    evidence: "Viasat says the attacker gained remote access to the management network through a VPN appliance."
  - techniqueId: T1498
    techniqueName: Network Denial of Service
    tactic: Impact
    attack-version: "v19"
    confidence: confirmed
    evidence: "Viasat reported high volumes of malicious traffic from modems in Ukraine that made it hard for legitimate modems to stay online."
  - techniqueId: T1485
    techniqueName: Data Destruction
    tactic: Impact
    attack-version: "v19"
    confidence: confirmed
    evidence: "Viasat reported that key data in modem flash memory was overwritten."
  - techniqueId: T1561.001
    techniqueName: Disk Content Wipe
    tactic: Impact
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE ATT&CK says AcidRain overwrites or erases the storage behind each device file it finds."
  - techniqueId: T1529
    techniqueName: System Shutdown/Reboot
    tactic: Impact
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE ATT&CK says AcidRain restarts the device after wiping."
---

## Summary

On February 24, 2022, about an hour before Russia's full-scale invasion of Ukraine, a cyberattack knocked tens of thousands of satellite internet modems offline across Europe. The modems used KA-SAT, a network owned by the U.S. company Viasat. The attackers overwrote the modems' memory so that they could no longer connect.

The attack affected several thousand customers in Ukraine and tens of thousands elsewhere in Europe. In Germany, 5,800 wind turbines lost remote monitoring and control but could still run.

On May 10, 2022, the European Union and the United Kingdom blamed Russia. The UK said the main target was believed to be the Ukrainian military. Security company SentinelOne found the malware, which it named AcidRain.

## Technical Analysis

Two things happened at once. Modems inside Ukraine began to send large volumes of malicious traffic, which made it hard for other modems to stay connected. Meanwhile, the attackers used Viasat's own management system to send commands to a large number of home modems at the same time. The commands overwrote key data in flash memory.

SentinelOne analyzed AcidRain, a small wiper for devices with MIPS processors. It searches for storage devices by common names, overwrites or erases each one, and restarts the device. Viasat later confirmed that AcidRain was used.

Viasat says the attack did not damage the satellite, its ground equipment, or the modem hardware. It found no tampering with the standard modem software and no sign that customers' data was accessed. A factory reset could fully restore a modem.

## Attack Chain

### Stage 1: VPN Access

The attackers entered through a VPN appliance at the network's management center in Turin, Italy. In March 2022, Viasat described a misconfiguration in the appliance. In August 2023, a Viasat executive said the company still did not know how the attackers first gained access to the VPN. The executive said they had not used a zero-day flaw or default passwords.

### Stage 2: Management Network

From the VPN, the attackers moved to the part of the network used to run KA-SAT. They reached a server that delivers software to modems.

### Stage 3: Traffic Flood and Wiping

Viasat detected the malicious traffic at about 03:02 UTC. At about 04:15 UTC, large numbers of modems across Europe began to drop off, over about 45 minutes.

### Stage 4: Further Attacks

A second attack then flooded Viasat's systems with requests while the company was responding. Viasat said attempts continued into 2023.

## Impact Assessment

The Viasat executive said 40,000 to 45,000 modems went offline and that thousands never worked again. Most previously active modems in Ukraine were lost. Viasat had shipped nearly 30,000 replacement modems to distributors by the end of March 2022.

The damage was limited to one part of the network that served home customers. Skylogic, a subsidiary of Eutelsat, ran that part for Viasat. Government and mobility customers that Viasat managed directly were not affected, and neither were its other networks. The network was largely stable within hours and fully stable within several days.

## Attribution

The European Union attributed the attack to Russia. The UK's National Cyber Security Centre assessed that Russia was almost certainly responsible. The UK statement said that Russian military intelligence was almost certainly involved in two other operations, the January 2022 defacements and the WhisperGate malware, but did not say so about Viasat.

A link to [Sandworm](/threat-actors/sandworm/), a unit of Russia's GRU, is less certain. SentinelOne found, with medium confidence, similarities between AcidRain and part of the VPNFilter malware used by that group. It said it could not make a definite link. MITRE ATT&CK lists AcidRain under Sandworm and says Ukrainian sources connect the two. Viasat has not named an attacker in its report.

In March 2024, SentinelOne found AcidPour, a related wiper for devices with x86 processors that can also damage storage systems. The file was uploaded from Ukraine.

## Timeline

### 2022-02-23 — VPN Attempts

Attackers try to log in to the VPN at the management center in Turin.

### 2022-02-24 — Modems Wiped

The attack begins at about 03:02 UTC. Large numbers of modems go offline from 04:15 UTC.

### 2022-03-30 — Viasat Report

Viasat publishes its account of the attack.

### 2022-03-31 — AcidRain Analysis

SentinelOne publishes its analysis of the wiper.

### 2022-05-10 — Attribution to Russia

The European Union and the United Kingdom blame Russia. The U.S. National Security Agency updates its advice on protecting satellite links.

### 2024-03-16 — AcidPour Found

SentinelOne identifies the new wiper.

## Remediation & Mitigation

For users of small satellite terminals, known as VSATs, the National Security Agency recommends:

- encrypting all communications before they cross the satellite link;
- turning on every available transmission security protection;
- keeping hardware and firmware updated;
- changing default passwords before use.

For network operators, the attack points to further steps:

- Require multifactor authentication on VPNs that lead to management networks, and check their configuration.
- Separate the systems that can send commands or software to customer devices, and alert on commands sent to many devices at once.
- Keep a way to restore wiped devices remotely, and keep spare devices in stock.

Organizations that depend on satellite internet should plan for losing it.

AcidRain sample hash (SHA-256), published by SentinelOne: `9b4dfaca873961174ba935fddaf696145afe7bbf5734509f95feb54f3584fd9a`

## Sources & References

- [Viasat: KA-SAT Network cyber attack overview](https://www.viasat.com/perspectives/corporate/2022/ka-sat-network-cyber-attack-overview/) — Viasat, 2022-03-30
- [Council of the European Union: Russian cyber operations against Ukraine: Declaration by the High Representative on behalf of the European Union](https://www.consilium.europa.eu/en/press/press-releases/2022/05/10/russian-cyber-operations-against-ukraine-declaration-by-the-high-representative-on-behalf-of-the-european-union/pdf) — Council of the European Union, 2022-05-10
- [UK Government: Russia behind cyber-attack with Europe-wide impact an hour before Ukraine invasion](https://www.gov.uk/government/news/russia-behind-cyber-attack-with-europe-wide-impact-an-hour-before-ukraine-invasion) — UK Government, 2022-05-10
- [National Security Agency: NSA Issues Recommendations to Protect VSAT Communications](https://www.nsa.gov/Press-Room/News-Highlights/Article/Article/2910409/nsa-issues-recommendations-to-protect-vsat-communications/) — National Security Agency, 2022-05-10
- [SentinelOne: AcidRain | A Modem Wiper Rains Down on Europe](https://www.sentinelone.com/labs/acidrain-a-modem-wiper-rains-down-on-europe/) — SentinelOne, 2022-03-31
- [SentinelOne: AcidPour | New Embedded Wiper Variant of AcidRain Appears in Ukraine](https://www.sentinelone.com/labs/acidpour-new-embedded-wiper-variant-of-acidrain-appears-in-ukraine/) — SentinelOne, 2024-03-21
- [MITRE ATT&CK: AcidRain (S1125)](https://attack.mitre.org/software/S1125/) — MITRE ATT&CK, 2025-04-15
- [The Record: NSA, Viasat say 2022 hack was two incidents; Russian sanctions resulted from investigation](https://therecord.media/viasat-hack-was-two-incidents-and-resulted-in-sanctions) — The Record, 2023-08-11
