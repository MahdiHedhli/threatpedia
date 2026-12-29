---
name: "Volt Typhoon"
aliases:
  - "BRONZE SILHOUETTE"
  - "Vanguard Panda"
  - "DEV-0391"
  - "UNC3236"
  - "Voltzite"
  - "Insidious Taurus"
affiliation: "China (PRC state-sponsored)"
motivation: "Espionage / Pre-positioning"
status: active
country: "China"
firstSeen: "2021"
lastSeen: "2026"
targetSectors:
  - "Communications"
  - "Energy & Utilities"
  - "Transportation"
  - "Water & Wastewater"
  - "Government"
  - "Defense"
  - "Managed Service Providers"
  - "Education"
targetGeographies:
  - "United States"
  - "Guam"
tools:
  - "Built-in Windows tools"
  - "Impacket"
  - "Fast Reverse Proxy (FRP)"
  - "Mimikatz"
  - "KV Botnet"
  - "VersaMem"
mitreMappings:
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The February 2024 joint advisory says the group exploits internet-facing routers, VPNs, and firewalls."
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft and the joint advisory describe use of stolen legitimate credentials."
  - techniqueId: "T1003.003"
    techniqueName: "NTDS"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory describes the group copying the Active Directory database from domain controllers."
  - techniqueId: "T1021.001"
    techniqueName: "Remote Desktop Protocol"
    tactic: "Lateral Movement"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory describes movement inside networks with Remote Desktop and valid credentials."
  - techniqueId: "T1685.005"
    techniqueName: "Clear Windows Event Logs"
    tactic: "Defense Impairment"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory says the group clears Windows event logs."
  - techniqueId: "T1090.002"
    techniqueName: "External Proxy"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft and the Justice Department say the group routed traffic through compromised home and small-office routers."
  - techniqueId: "T1090.003"
    techniqueName: "Multi-hop Proxy"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Lumen describes the Silent Train network, which passes traffic through several hacked devices in turn."
attributionConfidence: A1
attributionRationale: "A February 2024 joint advisory by CISA, the NSA, the FBI, other U.S. agencies, and partners in Australia, Canada, New Zealand, and the United Kingdom calls the group state-sponsored actors of the People's Republic of China. It does not name a Chinese agency."
reviewStatus: "under_review"
generatedBy: "penfold-bot"
generatedDate: 2026-04-16
tags:
  - "nation-state"
  - "china"
  - "critical-infrastructure"
  - "volt-typhoon"
  - "living-off-the-land"
  - "pre-positioning"
sources:
  - url: "https://www.cyber.gov.au/about-us/view-all-content/alerts-and-advisories/prc-state-sponsored-actors-compromise-and-maintain-persistent-access-us-critical-infrastructure"
    publisher: "Australian Signals Directorate"
    publisherType: government
    reliability: R1
    publicationDate: "2024-02-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.microsoft.com/en-us/security/blog/2023/05/24/volt-typhoon-targets-us-critical-infrastructure-with-living-off-the-land-techniques/"
    publisher: "Microsoft Security"
    publisherType: vendor
    reliability: R1
    publicationDate: "2023-05-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://justice.gov/usao-sdtx/pr/us-government-disrupts-botnet-peoples-republic-china-used-conceal-hacking-critical"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2024-01-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.fbi.gov/news/speeches/director-wrays-remarks-to-the-house-select-committee-on-the-chinese-communist-party"
    publisher: "FBI"
    publisherType: government
    reliability: R1
    publicationDate: "2024-01-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://attack.mitre.org/groups/G1017/"
    publisher: "MITRE ATT&CK"
    publisherType: research
    reliability: R1
    publicationDate: "2026-07-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.theregister.com/2026/02/17/volt_typhoon_dragos/"
    publisher: "The Register"
    publisherType: media
    reliability: R2
    publicationDate: "2026-02-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.lumen.com/blog/en-us/expanded-jdy-iot-and-soho-botnet-enables-rapid-vulnerability-exploitation"
    publisher: "Lumen"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-06-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.lumen.com/blog/en-us/silent-train-volt-typhoon-operational-framework"
    publisher: "Lumen"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-28"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.nextgov.com/cybersecurity/2026/10/chinas-volt-typhoon-quietly-built-another-hacking-network-following-us-crackdown-new-findings-say/416848/"
    publisher: "Nextgov/FCW"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-28"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.helpnetsecurity.com/2026/10/29/volt-typhoon-silent-train-relay-network/"
    publisher: "Help Net Security"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-29"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

Volt Typhoon is a Chinese state-sponsored hacking group that breaks into critical infrastructure in the United States and stays there quietly. U.S. agencies and their partners assess with high confidence that it wants to be ready to disrupt physical systems, such as power and water, in a crisis or conflict.

Microsoft made the group public in May 2023 and said that it had been active since mid-2021. In February 2024, a joint advisory said that it had kept access to some victims for at least five years.

The group is still active. In October 2026, Lumen described a hidden relay network, called Silent Train, that it says Volt Typhoon has used since late 2023 for its most sensitive work, including attacks through flaws that were not yet known to the public.

## Notable Campaigns

### 2021-2024 — U.S. Critical Infrastructure

The group broke into organizations in communications, energy, transportation, and water, in the continental United States and in territories including Guam. The page on [Volt Typhoon's critical infrastructure intrusions](/incidents/volt-typhoon-critical-infrastructure-2023/) covers this in detail.

### 2023-2024 — KV Botnet

The group hid its traffic behind the KV Botnet, a network of hacked home and small-office routers, mostly old Cisco and NETGEAR models. In December 2023, the U.S. government removed the malware from hundreds of routers in the United States under a court order. The Justice Department announced this on January 31, 2024.

### 2024 — Versa Director

MITRE ATT&CK lists a campaign from June to August 2024 in which the group used an unknown flaw in Versa Director, software that telecom and service providers use to run their networks. The flaw is CVE-2024-39717.

### 2025 — U.S. Utilities and Pipelines

Security company Dragos tracks a group called Voltzite, which it says is highly correlated with Volt Typhoon. In February 2026, Dragos said that Voltzite had continued to embed itself in U.S. utilities during 2025. It had also used compromised Sierra Wireless AirLink devices to reach the control networks of pipeline operators.

### 2023-2026 — Silent Train

Lumen first saw this relay network in November 2023, shortly before the KV Botnet was disrupted. The attackers' traffic passes through several hacked devices, the last of them in the United States, before it reaches the victim. Sessions are short, and the attackers clean up after each one.

Lumen links the network to four attack campaigns that it calls confirmed, all using unknown flaws, and to at least one more that it calls likely. The products were Versa Director, N-able N-central, Cisco Catalyst SD-WAN, and VeloCloud Orchestrator, with Quest KACE as the likely case. All of them manage many other systems. The targets included U.S. government bodies, defense contractors, telecommunications companies, and universities with defense ties. Hawaii, California, and Texas were hit most.

One point is not settled. Cisco Talos credits malware used in the Cisco SD-WAN attacks to a group that it calls UAT-11473. It says that this group's infrastructure overlaps considerably with Silent Train.

### 2026 — JDY Botnet

In June 2026, Lumen said that JDY, once a part of the KV Botnet, had grown to more than 1,500 devices. It scans for weak systems, and most of the addresses it checked belonged to the U.S. military and related bodies. Lumen assesses that JDY likely supports Chinese state-backed groups. It names Volt Typhoon as one of them.

## Technical Capabilities

**Little malware.** The group works mostly with tools built into Windows and with stolen passwords, so its actions look like normal administration. It is not entirely free of malware. The joint advisory describes the Fast Reverse Proxy tool on victims' systems, and MITRE ATT&CK lists VersaMem, which was used in the Versa campaign.

**First access.** The group exploits internet-facing equipment. The joint advisory names products from Fortinet, Ivanti, NETGEAR, Citrix, and Cisco.

**Passwords.** It copies the Active Directory database from domain controllers and cracks the password hashes offline.

**Physical systems.** The joint advisory says that the group took diagrams and documents about industrial control systems. In one confirmed case, it reached a control system and was in a position to move to a second.

### Defenses

Lumen advises keeping the management pages of network equipment off the open internet, patching central management systems first, and watching them for unusual logins, file transfers, and settings changes. It also recommends keeping logs in one central place for longer. Home and small-office routers that no longer receive updates should be replaced.

## Attribution

The February 2024 advisory calls the group state-sponsored actors of the People's Republic of China. It was issued by CISA, the NSA, the FBI, and other U.S. agencies, together with Australia, Canada, New Zealand, and the United Kingdom. It does not say which Chinese agency directs the group.

On January 31, 2024, FBI Director Christopher Wray told a House committee about the operation against the group's router network.

## MITRE ATT&CK Profile

**Initial Access**: Flaws in internet-facing equipment (T1190).

**Persistence**: Stolen valid accounts (T1078).

**Credential Access**: Copies of the Active Directory database (T1003.003).

**Lateral Movement**: Remote Desktop with valid credentials (T1021.001).

**Defense Impairment**: Cleared Windows event logs (T1685.005).

**Command and Control**: Traffic sent through hacked routers (T1090.002) and chains of hacked devices (T1090.003).

On December 24, 2026, this profile was corrected. It had said that the group used no malware and took no data, and it had credited a quotation to the wrong official.

## Sources & References

- [Australian Signals Directorate: PRC state-sponsored actors compromise and maintain persistent access to U.S. critical infrastructure](https://www.cyber.gov.au/about-us/view-all-content/alerts-and-advisories/prc-state-sponsored-actors-compromise-and-maintain-persistent-access-us-critical-infrastructure) — Australian Signals Directorate, 2024-02-07
- [Microsoft Security: Volt Typhoon targets US critical infrastructure with living-off-the-land techniques](https://www.microsoft.com/en-us/security/blog/2023/05/24/volt-typhoon-targets-us-critical-infrastructure-with-living-off-the-land-techniques/) — Microsoft Security, 2023-05-24
- [U.S. Department of Justice: U.S. Government Disrupts Botnet People's Republic of China Used to Conceal Hacking of Critical Infrastructure](https://justice.gov/usao-sdtx/pr/us-government-disrupts-botnet-peoples-republic-china-used-conceal-hacking-critical) — U.S. Department of Justice, 2024-01-31
- [FBI: Director Wray's Remarks to the House Select Committee on the Chinese Communist Party](https://www.fbi.gov/news/speeches/director-wrays-remarks-to-the-house-select-committee-on-the-chinese-communist-party) — FBI, 2024-01-31
- [MITRE ATT&CK: Volt Typhoon](https://attack.mitre.org/groups/G1017/) — MITRE ATT&CK, 2026-07-31
- [The Register: China remains embedded in US energy networks 'for the purpose of taking it down'](https://www.theregister.com/2026/02/17/volt_typhoon_dragos/) — The Register, 2026-02-17
- [Lumen: Expanded JDY IoT and SOHO botnet enables rapid vulnerability exploitation](https://www.lumen.com/blog/en-us/expanded-jdy-iot-and-soho-botnet-enables-rapid-vulnerability-exploitation) — Lumen, 2026-06-10
- [Lumen: Silent Train: uncovering Volt Typhoon's operational framework for zero-day exploitation and strategic access](https://www.lumen.com/blog/en-us/silent-train-volt-typhoon-operational-framework) — Lumen, 2026-10-28
- [Nextgov/FCW: China's 'Volt Typhoon' quietly built another hacking network following US crackdown, new findings say](https://www.nextgov.com/cybersecurity/2026/10/chinas-volt-typhoon-quietly-built-another-hacking-network-following-us-crackdown-new-findings-say/416848/) — Nextgov/FCW, 2026-10-28
- [Help Net Security: Volt Typhoon targeted enterprise control planes via ever-changing "Silent Train" relay network](https://www.helpnetsecurity.com/2026/10/29/volt-typhoon-silent-train-relay-network/) — Help Net Security, 2026-10-29
