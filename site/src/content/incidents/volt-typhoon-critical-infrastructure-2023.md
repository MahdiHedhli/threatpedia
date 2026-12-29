---
eventId: "TP-2023-0001"
title: "Volt Typhoon Critical Infrastructure Pre-positioning"
date: 2021-06-01
attackType: "Espionage / Pre-positioning"
severity: critical
sector: "Critical Infrastructure"
geography: "United States"
threatActor: "Volt Typhoon"
attributionConfidence: A1
reviewStatus: "draft_human"
confidenceGrade: A
generatedBy: "kernel-k"
generatedDate: 2026-04-17
cves:
  - "CVE-2022-42475"
relatedSlugs:
  - "volt-typhoon"
tags:
  - "volt-typhoon"
  - "china"
  - "critical-infrastructure"
  - "living-off-the-land"
  - "pre-positioning"
  - "lotl"
sources:
  - url: "https://www.cyber.gov.au/about-us/view-all-content/alerts-and-advisories/prc-state-sponsored-actors-compromise-and-maintain-persistent-access-us-critical-infrastructure"
    publisher: "Australian Signals Directorate"
    publisherType: government
    reliability: R1
    publicationDate: "2024-02-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.nsa.gov/press-room/press-releases-statements/press-release-view/article/3669141/nsa-and-partners-spotlight-peoples-republic-of-china-targeting-of-us-critical-i"
    publisher: "National Security Agency"
    publisherType: government
    reliability: R1
    publicationDate: "2024-02-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://justice.gov/usao-sdtx/pr/us-government-disrupts-botnet-peoples-republic-china-used-conceal-hacking-critical"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2024-01-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.microsoft.com/en-us/security/blog/2023/05/24/volt-typhoon-targets-us-critical-infrastructure-with-living-off-the-land-techniques/"
    publisher: "Microsoft Security"
    publisherType: vendor
    reliability: R1
    publicationDate: "2023-05-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/chinas-volt-typhoon-hackers-dwelled-in-us-electric-grid-for-300-days/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2025-03-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.theregister.com/2026/02/17/volt_typhoon_dragos/"
    publisher: "The Register"
    publisherType: media
    reliability: R2
    publicationDate: "2026-02-17"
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
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The February 2024 joint advisory says the group exploits internet-facing routers, VPNs, and firewalls, and gives CVE-2022-42475 as an example."
  - techniqueId: "T1003.003"
    techniqueName: "NTDS"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft and the joint advisory describe the group copying the Active Directory database from domain controllers."
  - techniqueId: "T1003.001"
    techniqueName: "LSASS Memory"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft observed attempts to take credentials from LSASS memory."
  - techniqueId: "T1090.002"
    techniqueName: "External Proxy"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft and the Justice Department say the group routed traffic through compromised home and small-office routers."
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft and the joint advisory describe use of stolen legitimate credentials."
---

## Summary

[Volt Typhoon](/threat-actors/volt-typhoon/) is the name for Chinese state-sponsored hackers who break into critical infrastructure in the United States and stay there quietly. U.S. agencies and their partners assess with high confidence that the aim is to be ready to disrupt physical systems, such as power and water, during a crisis or conflict.

Microsoft made the activity public on May 24, 2023, and said the group had been active since mid-2021. A joint advisory on February 7, 2024, said the group had kept access to some victims for at least five years. Confirmed victims were mainly in communications, energy, transportation, and water, in the continental United States and in territories including Guam.

The activity did not stop there. In February 2026, security company Dragos said a group it calls Voltzite, which it says is highly correlated with Volt Typhoon, had continued to embed itself in U.S. utilities during 2025. In October 2026, Lumen's Black Lotus Labs described a newer relay network that it says the group has used since late 2023, including for attacks on flaws that vendors did not yet know about.

## Technical Analysis

The group uses little malware. Once inside, it works with tools already built into Windows and with stolen passwords, so its actions look like normal administration. This is often called living off the land.

**Passwords.** The attackers copy the Active Directory database, `NTDS.dit`, from domain controllers. It holds the usernames and password hashes for the whole network, which they can crack offline. Microsoft also saw attempts to read passwords from memory.

**Hidden traffic.** The attackers send their traffic through hacked home and small-office routers, so it blends in with ordinary traffic. Microsoft named devices from ASUS, Cisco, D-Link, NETGEAR, and Zyxel as makes that can expose their management pages to the internet. In a few cases the group used modified versions of two open-source tools, Impacket and Fast Reverse Proxy.

**A replacement network.** Black Lotus Labs calls the newer network Silent Train. It is made up of more than 27 kinds of hacked devices. The researchers followed it from November 2023 and say sessions through it were short. They link it to confirmed zero-day attacks on four products used to manage networks and computers: Versa Director, N-able N-central (CVE-2025-8875 and CVE-2025-8876), Cisco Catalyst SD-WAN (CVE-2026-20127), and VeloCloud Orchestrator (CVE-2026-16812). A fifth, against Quest KACE, is assessed with moderate confidence. Lumen says it has notified hundreds of victims.

## Attack Chain

### Stage 1: Entry Through Network Devices

The group exploits internet-facing routers, VPNs, and firewalls. The joint advisory names products from Fortinet, Ivanti, NETGEAR, Citrix, and Cisco. In one case, the likely entry point was an unpatched FortiGate firewall with the flaw CVE-2022-42475.

### Stage 2: Credential Theft

The attackers take passwords stored on or used by the device and then aim for the domain controllers.

### Stage 3: Long-Term Access

They return over months or years, using valid accounts, and copy the Active Directory database again to keep passwords current. The joint advisory describes one victim where this happened twice in nine months.

### Stage 4: Reaching Physical Systems

The joint advisory says the group had the ability to reach operational technology at some victims, using stolen passwords. In one confirmed case it moved into a control system and was positioned to move to a second.

## Impact Assessment

No source reviewed reports that Volt Typhoon has caused an outage. The concern is what the access could be used for.

One victim is known by name. Littleton Electric Light and Water Departments in Massachusetts was compromised for more than 300 days in 2023. Dragos chief executive Robert Lee said in 2026 that what the group collected from utilities had no value as trade secrets and was useful only for disruption or destruction.

## Attribution

The February 2024 advisory calls the group state-sponsored actors of the People's Republic of China. It was issued by CISA, the NSA, and the FBI with other U.S. agencies and with Australia, Canada, New Zealand, and the United Kingdom.

In 2023, Microsoft assessed with moderate confidence that the group was building the ability to disrupt communications between the United States and Asia in a future crisis.

## Timeline

### 2021 — Earliest Activity Seen by Microsoft

Microsoft says the group was active from mid-2021. The later joint advisory points to access at some victims from about 2019 or earlier.

### 2023-05-24 — Public Disclosure

Microsoft publishes its report.

### 2023-12 — Router Botnet Disrupted

In a court-authorized operation, the U.S. government deletes the KV Botnet malware from hundreds of routers in the United States. Most were Cisco and NETGEAR models that no longer received security updates. The Justice Department announces it on January 31, 2024.

### 2024-02-07 — Joint Advisory

U.S. and allied agencies publish their findings on Volt Typhoon.

### 2025-03 — Massachusetts Utility Case Published

Dragos describes the intrusion at the Littleton utility.

### 2026-02-17 — Continued Activity Reported

The Register reports Dragos's findings on 2025. They include the use of compromised Sierra Wireless AirLink devices to reach the control networks of U.S. pipeline operators.

### 2026-10-28 — Silent Train Described

Black Lotus Labs publishes its report on the newer relay network.

## Remediation & Mitigation

The joint advisory recommends:

- patching internet-facing devices first, especially for flaws known to be exploited;
- requiring phishing-resistant multifactor authentication;
- not storing passwords on edge devices;
- collecting logs in one central place, so that attackers cannot easily erase them.

Lumen adds that systems used to manage networks and computers need special care: patch them first, keep their administration pages off the internet, and review who can use them.

If a compromise is found, the agencies advise cutting the business network off from the internet where possible, resetting passwords for all accounts that may be exposed, resetting the `krbtgt` account twice, and checking network devices for unauthorized changes.

Replace home and small-office routers that no longer receive updates. The FBI's cleanup in December 2023 did not fix them permanently: restarting a router undid the protection and left it open to reinfection.

Because the group uses legitimate tools and accounts, look for unusual behavior rather than malware, such as copies of `NTDS.dit`, use of `ntdsutil`, and administrator logins at odd times or from unexpected places.

## Sources & References

- [Australian Signals Directorate: PRC state-sponsored actors compromise and maintain persistent access to U.S. critical infrastructure](https://www.cyber.gov.au/about-us/view-all-content/alerts-and-advisories/prc-state-sponsored-actors-compromise-and-maintain-persistent-access-us-critical-infrastructure) — Australian Signals Directorate, 2024-02-07
- [National Security Agency: NSA and Partners Spotlight People's Republic of China Targeting of U.S. Critical Infrastructure](https://www.nsa.gov/press-room/press-releases-statements/press-release-view/article/3669141/nsa-and-partners-spotlight-peoples-republic-of-china-targeting-of-us-critical-i) — National Security Agency, 2024-02-07
- [U.S. Department of Justice: U.S. Government Disrupts Botnet People's Republic of China Used to Conceal Hacking of Critical Infrastructure](https://justice.gov/usao-sdtx/pr/us-government-disrupts-botnet-peoples-republic-china-used-conceal-hacking-critical) — U.S. Department of Justice, 2024-01-31
- [Microsoft Security: Volt Typhoon targets US critical infrastructure with living-off-the-land techniques](https://www.microsoft.com/en-us/security/blog/2023/05/24/volt-typhoon-targets-us-critical-infrastructure-with-living-off-the-land-techniques/) — Microsoft Security, 2023-05-24
- [SecurityWeek: China's Volt Typhoon Hackers Dwelled in US Electric Grid for 300 Days](https://www.securityweek.com/chinas-volt-typhoon-hackers-dwelled-in-us-electric-grid-for-300-days/) — SecurityWeek, 2025-03-12
- [The Register: China remains embedded in US energy networks 'for the purpose of taking it down'](https://www.theregister.com/2026/02/17/volt_typhoon_dragos/) — The Register, 2026-02-17
- [Lumen: Silent Train: uncovering Volt Typhoon's operational framework for zero-day exploitation and strategic access](https://www.lumen.com/blog/en-us/silent-train-volt-typhoon-operational-framework) — Lumen, 2026-10-28
