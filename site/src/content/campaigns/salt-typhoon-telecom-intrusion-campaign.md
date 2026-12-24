---
campaignId: "TP-CAMP-2024-0001"
title: "Salt Typhoon U.S. Telecommunications Intrusion Campaign"
startDate: 2021-01-01
ongoing: true
attackType: "Espionage / Communications Interception"
severity: critical
sector: "Telecommunications"
geography: "United States"
threatActor: "Salt Typhoon"
attributionConfidence: A1
reviewStatus: "draft_ai"
confidenceGrade: B
generatedBy: "dangermouse-bot"
generatedDate: 2026-05-07
cves:
  - "CVE-2018-0171"
relatedIncidents: []
tags:
  - "salt-typhoon"
  - "china"
  - "prc"
  - "telecom"
  - "espionage"
  - "state-sponsored"
  - "cisco"
sources:
  - url: "https://content.govdelivery.com/accounts/USDHSCISA/bulletins/3c1b400"
    publisher: "CISA"
    publisherType: government
    reliability: R1
    publicationDate: "2024-11-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.ic3.gov/CSA/2024/241203.pdf"
    publisher: "FBI"
    publisherType: government
    reliability: R1
    publicationDate: "2024-12-03"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.ic3.gov/CSA/2025/250827.pdf"
    publisher: "FBI"
    publisherType: government
    reliability: R1
    publicationDate: "2025-08-27"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://home.treasury.gov/news/press-releases/jy2792"
    publisher: "U.S. Department of the Treasury"
    publisherType: government
    reliability: R1
    publicationDate: "2025-01-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.commerce.senate.gov/2026/2/cantwell-demands-at-t-verizon-ceos-come-clean-on-salt-typhoon-hacks-ongoing-network-security-risks"
    publisher: "U.S. Senate Commerce Committee"
    publisherType: government
    reliability: R2
    publicationDate: "2026-02-03"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cyberscoop.com/cantwell-claims-telecoms-blocked-release-of-salt-typhoon-report/"
    publisher: "CyberScoop"
    publisherType: media
    reliability: R2
    publicationDate: "2026-02-03"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://blog.talosintelligence.com/salt-typhoon-analysis/"
    publisher: "Cisco Talos"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-02-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.pbs.org/newshour/world/chinese-hacking-campaign-hit-a-9th-u-s-telecom-firm-white-house-says"
    publisher: "PBS News"
    publisherType: media
    reliability: R2
    publicationDate: "2024-12-27"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.voanews.com/a/chinese-hackers-access-us-telecommunications-system-/7839636.html"
    publisher: "Voice of America"
    publisherType: media
    reliability: R2
    publicationDate: "2024-10-25"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Cisco Talos found that the intruders got into Cisco devices with legitimate stolen logins in every incident it investigated but one."
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "probable"
    evidence: "Talos judged that CVE-2018-0171 in Cisco Smart Install was likely abused in one case. The August 2025 joint advisory lists more known flaws for the wider, overlapping activity."
  - techniqueId: "T1040"
    techniqueName: "Network Sniffing"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Talos and the joint advisory describe the capture of login traffic, including TACACS+ and RADIUS, on network devices."
  - techniqueId: "T1602.002"
    techniqueName: "Network Device Configuration Dump"
    tactic: "Collection"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Talos describes device configurations being copied, often over TFTP or FTP, for the passwords and network details in them."
  - techniqueId: "T1572"
    techniqueName: "Protocol Tunneling"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "The joint advisory describes GRE and IPsec tunnels set up on compromised devices."
---

## Executive Summary

[Salt Typhoon](/threat-actors/salt-typhoon/), a Chinese state-backed espionage group, broke into several U.S. telephone and internet companies. The FBI and CISA described the results in November 2024. The intruders stole customer call records, reached the private communications of a small number of people, mostly in government or politics, and copied some information about court-ordered law enforcement requests.

The White House counted nine affected U.S. telecommunications companies by December 27, 2024. In January 2025 the U.S. Treasury sanctioned a Chinese company, Sichuan Juxinhe Network Technology, for direct involvement.

Whether every intruder is gone is still disputed. AT&T and Verizon say their networks are secure. In February 2026, Senator Maria Cantwell said the companies had refused to give Congress the outside security assessments that could show it.

## Technical Analysis

**Getting in.** Most of the public technical detail comes from Cisco Talos, which studied the intrusions. In all but one case, the intruders logged in to Cisco devices with legitimate stolen credentials. How they first got those credentials is not known. In the remaining case, Talos judged that an old flaw in Cisco Smart Install, CVE-2018-0171, was likely abused. It found no new Cisco vulnerability.

U.S. and allied agencies reached a similar view. Their December 2024 guidance said the activity they had identified matched existing weaknesses in victims' equipment and that nothing novel had been seen. The August 2025 joint advisory, which covers wider activity that partly overlaps with Salt Typhoon, says no zero-day exploitation had been observed at that time.

**Moving around.** The intruders copied device configurations, which often held weakly protected passwords. They also captured SNMP, TACACS+, and RADIUS traffic to collect more logins. Talos also saw them use a compromised device at one telecommunications company to target a device at another.

**Staying.** In one case, access lasted more than three years. The joint advisory describes changed access control lists, new local accounts, remote access services on unusual ports, and commands run inside the Guest Shell container on Cisco devices.

**JumbledPath.** Talos found a custom tool, written in Go, that captures packets on a remote Cisco device through a chain of jump hosts and tries to clear logs along the way.

## Attack Chain

### Stage 1: Access to Network Devices

The intruders used stolen logins, and in one case probably a known Cisco flaw, to enter network devices.

### Stage 2: More Credentials

They took passwords from device configurations and from captured login traffic.

### Stage 3: Movement Between Networks

They moved from device to device, and from one company's network toward another's.

### Stage 4: Collection

They took call records from several companies and reached the communications of a small number of targeted people. They also copied some information tied to court-ordered law enforcement requests. The agencies have not said publicly how the intruders reached that information.

## MITRE ATT&CK Mapping

**T1078 - Valid Accounts (Initial Access)**: Cisco Talos found that the intruders got into Cisco devices with legitimate stolen logins in every incident it investigated but one.

**T1190 - Exploit Public-Facing Application (Initial Access)**: Talos judged that CVE-2018-0171 in Cisco Smart Install was likely abused in one case. The August 2025 joint advisory lists more known flaws for the wider, overlapping activity.

**T1040 - Network Sniffing (Credential Access)**: Talos and the joint advisory describe the capture of login traffic, including TACACS+ and RADIUS, on network devices.

**T1602.002 - Network Device Configuration Dump (Collection)**: Talos describes device configurations being copied, often over TFTP or FTP, for the passwords and network details in them.

**T1572 - Protocol Tunneling (Command and Control)**: The joint advisory describes GRE and IPsec tunnels set up on compromised devices.

## Timeline

### 2021 — Earliest Activity in the Joint Advisory

The August 2025 advisory dates the wider activity to at least 2021. No official start date for the U.S. telecommunications intrusions has been published. The Treasury says Salt Typhoon itself has been active since at least 2019.

### 2024-10-25 — FBI and CISA Confirm an Investigation

The agencies said they were investigating unauthorized access to commercial telecommunications infrastructure. News reports the same day said the hackers had gone after phones used by Donald Trump and JD Vance, and people tied to the Harris campaign.

### 2024-11-13 — Scope Described

A second FBI and CISA statement described the stolen call records, private communications, and law enforcement request data.

### 2024-12-03 — Hardening Guidance

Agencies from the United States, Australia, Canada, and New Zealand published advice for communications companies.

### 2024-12-27 — Ninth Victim

The White House said a ninth U.S. telecommunications company had been hit.

### 2025-01-17 — Sanctions

The Treasury sanctioned Sichuan Juxinhe and said China's Ministry of State Security keeps strong ties with several hacking companies, including this one.

### 2025-08-27 — Joint Advisory

U.S. and foreign agencies published detailed techniques and patching priorities.

### 2025-11 — FCC Drops Security Rules

The Federal Communications Commission voted along party lines to rescind telecommunications security rules adopted after the intrusions.

### 2026-02-03 — Senate Demand

Cantwell, the senior Democrat on the Senate Commerce Committee, asked the committee's chairman to call the chief executives of AT&T and Verizon to a hearing. Cantwell said the companies had blocked the release of security assessments done by Mandiant.

## Remediation & Mitigation

For network operators, the joint guidance and Talos recommend these steps:

- Patch internet-facing devices, starting with flaws known to be exploited.
- Turn off Cisco Smart Install, Telnet, and unencrypted web management. Turn off Guest Shell where it isn't needed.
- Manage devices from a separate network, with SSHv2 and SNMPv3 only.
- Require phishing-resistant multifactor authentication for administrators.
- Store Cisco passwords as Type 8, not Type 5 or Type 7.
- Keep approved configurations on a central server, not on the devices, and alert on any change that no one approved.
- Send logs off the device, and look for packet captures, tunnels, and local accounts that no one can explain.

If you find an intruder, work out the full extent before removing anything. The joint advisory warns that a partial response can tip the intruders off.

On December 24, 2026, claims of zero-day use and adversary-in-the-middle interception, and a CISA advisory number (AA24-335A), were removed from this page. The sources checked don't support the claims, and the advisory could not be found.

## Sources & References

- [CISA: Joint Statement from FBI and CISA on the People's Republic of China (PRC) Targeting of Commercial Telecommunications Infrastructure](https://content.govdelivery.com/accounts/USDHSCISA/bulletins/3c1b400) — CISA, 2024-11-13
- [FBI: Enhanced Visibility and Hardening Guidance for Communications Infrastructure](https://www.ic3.gov/CSA/2024/241203.pdf) — FBI, 2024-12-03
- [FBI: Countering Chinese State-Sponsored Actors Compromise of Networks Worldwide to Feed Global Espionage System](https://www.ic3.gov/CSA/2025/250827.pdf) — FBI, 2025-08-27
- [U.S. Department of the Treasury: Treasury Sanctions Company Associated with Salt Typhoon and Hacker Associated with Treasury Compromise](https://home.treasury.gov/news/press-releases/jy2792) — U.S. Department of the Treasury, 2025-01-17
- [U.S. Senate Commerce Committee: Cantwell Demands AT&T, Verizon CEOs Come Clean on Salt Typhoon Hacks, Ongoing Network Security Risks](https://www.commerce.senate.gov/2026/2/cantwell-demands-at-t-verizon-ceos-come-clean-on-salt-typhoon-hacks-ongoing-network-security-risks) — U.S. Senate Commerce Committee, 2026-02-03
- [CyberScoop: Cantwell claims telecoms blocked release of Salt Typhoon report](https://cyberscoop.com/cantwell-claims-telecoms-blocked-release-of-salt-typhoon-report/) — CyberScoop, 2026-02-03
- [Cisco Talos: Weathering the storm: In the midst of a Typhoon](https://blog.talosintelligence.com/salt-typhoon-analysis/) — Cisco Talos, 2025-02-20
- [PBS News: Chinese hacking campaign hit a 9th U.S. telecom firm, White House says](https://www.pbs.org/newshour/world/chinese-hacking-campaign-hit-a-9th-u-s-telecom-firm-white-house-says) — PBS News, 2024-12-27
- [Voice of America: Chinese hackers breach parts of US telecom system, target Trump, Harris campaigns](https://www.voanews.com/a/chinese-hackers-access-us-telecommunications-system-/7839636.html) — Voice of America, 2024-10-25
