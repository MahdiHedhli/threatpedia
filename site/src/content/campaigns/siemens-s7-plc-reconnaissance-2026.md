---
campaignId: "TP-CAMP-2026-0409"
title: "Siemens S7 PLC Reconnaissance with AI-Generated Scripts, 2026"
startDate: 2026-08-19
ongoing: true
attackType: "Industrial Control System Reconnaissance"
severity: high
sector: "Critical Manufacturing / Energy / Water and Wastewater / Chemical / Food and Agriculture / Commercial Facilities"
geography: "United States"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: new-threat-intel
generatedDate: 2026-12-25
cves: []
relatedIncidents: []
tags:
  - "siemens"
  - "simatic-s7"
  - "plc"
  - "industrial-control-systems"
  - "operational-technology"
  - "s7comm"
  - "reconnaissance"
  - "ai-generated-scripts"
  - "critical-infrastructure"
  - "aa26-231a"
sources:
  - url: "https://www.ic3.gov/CSA/2026/260819.pdf"
    publisher: "NSA, CISA, and partner agencies"
    publisherType: government
    reliability: R1
    publicationDate: "2026-08-19"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4578318/nsa-and-others-release-report-on-active-threats-of-programmable-logic-controlle/"
    publisher: "National Security Agency"
    publisherType: government
    reliability: R1
    publicationDate: "2026-08-19"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.ic3.gov/CSA/2026/260722.pdf"
    publisher: "FBI, CISA, and partner agencies"
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://cert-portal.siemens.com/productcert/html/ssb-104599.html"
    publisher: "Siemens ProductCERT"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-08-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://unit42.paloaltonetworks.com/cyberav3ngers-ics-attacks/"
    publisher: "Palo Alto Networks Unit 42"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-30"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://cyberscoop.com/hackers-use-ai-target-siemens-plcs-critical-infrastructure/"
    publisher: "CyberScoop"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-19"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/us-warns-of-ai-powered-attacks-on-siemens-plcs-in-critical-infrastructure/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-19"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.csoonline.com/article/4219765/cisa-tells-operators-to-harden-siemens-s7-plcs-heres-how-to-do-it-without-disrupting-production.html"
    publisher: "CSO Online"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-08"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1596.005"
    techniqueName: "Scan Databases"
    tactic: "Reconnaissance"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory maps this technique to the use of internet scanning services to find exposed or poorly segmented S7 controllers."
  - techniqueId: "T1587.004"
    techniqueName: "Exploits"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory maps this technique to building exploits for known S7 vulnerabilities."
  - techniqueId: "T1588.007"
    techniqueName: "Artificial Intelligence"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory maps this technique to the use of AI assistance to produce and refine exploitation scripts."
  - techniqueId: "T1059.006"
    techniqueName: "Python"
    tactic: "Execution"
    attack-version: "v19"
    confidence: probable
    evidence: "The joint advisory describes AI-generated Python scripts under the ICS technique T0834, Native API. This is the nearest Enterprise match."
  - techniqueId: "T1036"
    techniqueName: "Masquerading"
    tactic: "Stealth"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory describes tools disguised as legitimate monitoring software and maps the ICS technique T0849, Masquerading."
---

## Executive Summary

On August 19, 2026, five US agencies warned that unnamed threat actors were studying Siemens S7 programmable logic controllers (PLCs) at US sites and building tools to use against them. The tools include exploitation scripts written with the help of AI and made to look like ordinary monitoring software. PLCs run physical equipment such as pumps, valves, and production lines.

The NSA, CISA, FBI, Department of Energy, and Environmental Protection Agency describe the threat as active. They judge that the aim is probably lasting reconnaissance, in preparation for later disruption. The advisory, numbered AA26-231A, does not report a confirmed compromise, an outage, or damage at any site.

The agencies name no actor. They do not link this activity to the [attacks on PLCs at US water and energy sites](/campaigns/plc-attacks-us-water-energy-2026/), part of which they attribute to Iranian-affiliated actors. No later attribution was found as of December 25, 2026.

Siemens says the advisory does not describe any new vulnerability in S7 controllers.

## Technical Analysis

### What is targeted

The advisory covers five controller families: S7-200, S7-300, S7-400, S7-1200, and S7-1500, including the safety versions of the S7-1500. The most targeted sectors are critical manufacturing, energy, water and wastewater, chemical, food and agriculture, and commercial facilities. The agencies add that defense contractors could also be affected, because they use the same equipment.

The agencies also say that the targeting of PLCs is broader than Siemens. They want all PLC owners to apply the measures that fit their equipment.

### How the actors work

- **Finding targets:** The actors use internet scanning services such as Censys and ZoomEye to look for controllers that are exposed or poorly separated from other networks.
- **Building tools:** They combine AI assistance with public information and open-source automation libraries, `snap7.dll` and `python-snap7`. These libraries have legitimate uses.
- **Hiding them:** The resulting programs imitate monitoring products used in industrial networks.
- **Reading and writing:** The tools use S7comm, the protocol that engineering software uses to talk to the controllers. They can read and change memory, configuration, and control logic.

The advisory says that controllers which are exposed, poorly separated, or running outdated software can be attacked through known critical and high severity flaws. It also describes access to devices with default or minimal authentication. It lists no CVE identifiers.

### What the AI claim means

The agencies say that AI sharply reduces the skill and time needed to produce working scripts for industrial systems. They do not say which AI tools were used or how they reached that conclusion. A former CISA official told CyberScoop that this appeared to be the agency's first advisory about an attacker using AI scripts against industrial systems.

### What is not known

- **Whether any controller was changed.** The advisory mentions read and write operations on data blocks, possibly to test capabilities. It also describes read access as positioning for future writes. It does not say clearly whether a working site was altered.
- **When it began.** No start date is given. The date used here is that of the advisory.
- **How many sites are involved.** No figure is given for targets or victims.
- **Who is responsible.** The NSA did not answer CyberScoop's question about this.

### How it relates to the Iranian activity

| Point | Siemens S7 reconnaissance | Iranian-affiliated PLC activity |
| --- | --- | --- |
| Advisory | AA26-231A, August 19, 2026 | AA26-097A, April 7, 2026, later updated |
| Actor named by the agencies | None | Iranian-affiliated actors |
| Reported effects | None confirmed | Disruption and financial loss at some victims |
| Siemens models | Five S7 families | S7-1200, added in July |

The overlap in Siemens equipment is not evidence of a common actor. AA26-231A mentions neither Iran nor AA26-097A. AA26-097A, for its part, does not mention AI-written scripts.

Siemens does place the two side by side. Its security bulletin SSB-104599 refers to both advisories. In a statement included in Unit 42's November report on the Iranian-linked group CyberAv3ngers, the company said that the research and AA26-231A both reflect actors using new techniques against possible misconfigurations. Neither text says that the same actor is behind both, and Unit 42 does not attribute the AA26-231A activity to CyberAv3ngers.

## Attack Chain

The agencies describe preparation, not a completed attack.

### Stage 1: Search for exposed controllers

Internet scanning services show the actors which controllers can be reached and which run old software.

### Stage 2: Tool development

Scripts are written and refined with AI assistance and disguised as monitoring software.

### Stage 3: Access and reconnaissance

The actors connect to controllers that are exposed or weakly protected, and read data that shows how a process works.

### Stage 4: Preparation for disruption

The agencies assess that the actors want to be able to cause operational effects later. No such effect has been reported in connection with this activity.

## MITRE ATT&CK Mapping

The advisory also lists techniques from ATT&CK for ICS: T0834, Native API; T0821, Modify Controller Tasking; T0849, Masquerading; T1694, Insecure Credentials; and T0893, Data from Local System.

### Reconnaissance

- T1596.005 - Scan Databases: internet scanning services used to find exposed controllers.

### Resource Development

- T1587.004 - Exploits: development of exploits for known S7 flaws.
- T1588.007 - Artificial Intelligence: AI assistance used to write and refine scripts.

### Execution

- T1059.006 - Python: scripts that communicate with controllers. This is the nearest Enterprise match to T0834.

### Stealth

- T1036 - Masquerading: tools made to look like legitimate monitoring software.

## Timeline

### 2026-07-23 - Siemens names the S7-1200 as a target

Siemens updates its bulletin SSB-104599 after CISA's update to the separate advisory AA26-097A.

### 2026-08-19 - Joint advisory published

Five US agencies publish AA26-231A. Siemens says that it is coordinating with CISA and has not seen increased attack levels against its industrial products.

### 2026-08-21 - Siemens updates its bulletin

The company adds a reference to the new advisory and extends its warning to the S7 family.

### 2026-11-30 - Siemens repeats its assessment

In a statement in Unit 42's report, the company again says it has identified no increase in attack levels and no unknown vulnerabilities in its industrial products.

## Remediation & Mitigation

**Reduce exposure**

1. List every S7 controller and every workstation that runs TIA Portal or STEP 7. Find out which can be reached from the internet or the office network.
2. Take controllers off the internet. Block TCP port 102, which S7comm uses, at the network perimeter.
3. Separate industrial and office networks with a buffer zone, and allow controller access only from approved engineering workstations.
4. Require multifactor authentication for remote access.
5. Turn on controller passwords and protection levels, and change default SNMP community strings.
6. Update controller firmware and engineering software after testing. Start with devices that can be reached from outside.
7. Keep a trusted offline copy of each control program, and compare it with what is running.

**Watch for this activity**

- S7comm connections from computers that are not engineering stations
- Scans of port 102 across several addresses
- Writes to a controller outside a planned maintenance window
- `snap7.dll` or Python scripts for S7comm on computers where they are not approved
- Monitoring software that nobody in the organization installed
- Connections from countries or networks unrelated to your suppliers

**Make changes safely**

The advisory recommends disabling web servers and protocols that are not needed. An industrial security consultant writing in CSO Online advises confirming first that nothing depends on them, because switching off a service wrongly labeled as unused can stop production. The same author recommends making one change at a time, with a tested way to reverse it. Some older controllers cannot restrict which computers connect, so an industrial firewall has to do that job.

## Sources & References

- [NSA, CISA, and partner agencies: Defending Against an Active Threat to Siemens S7 Series PLCs](https://www.ic3.gov/CSA/2026/260819.pdf) — NSA, CISA, and partner agencies, 2026-08-19
- [National Security Agency: NSA and Others Release Report on Active Threats of Programmable Logic Controllers](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4578318/nsa-and-others-release-report-on-active-threats-of-programmable-logic-controlle/) — National Security Agency, 2026-08-19
- [FBI, CISA, and partner agencies: Iranian-Affiliated Cyber Actors Exploit Programmable Logic Controllers Across US Critical Infrastructure](https://www.ic3.gov/CSA/2026/260722.pdf) — FBI, CISA, and partner agencies, 2026-07-22
- [Siemens ProductCERT: SSB-104599: Increasing Cyber Threats to Industrial Control Systems](https://cert-portal.siemens.com/productcert/html/ssb-104599.html) — Siemens ProductCERT, 2026-08-21
- [Palo Alto Networks Unit 42: The Evolution of CyberAv3ngers Water and Wastewater Systems Targeting](https://unit42.paloaltonetworks.com/cyberav3ngers-ics-attacks/) — Palo Alto Networks Unit 42, 2026-11-30
- [CyberScoop: AI-fueled attacks pose 'active threat' to water, other sectors, U.S. agencies warn](https://cyberscoop.com/hackers-use-ai-target-siemens-plcs-critical-infrastructure/) — CyberScoop, 2026-08-19
- [BleepingComputer: US warns of AI-powered attacks on Siemens PLCs in critical infrastructure](https://www.bleepingcomputer.com/news/security/us-warns-of-ai-powered-attacks-on-siemens-plcs-in-critical-infrastructure/) — BleepingComputer, 2026-08-19
- [CSO Online: CISA tells operators to harden Siemens S7 PLCs. Here's how to do it without disrupting production](https://www.csoonline.com/article/4219765/cisa-tells-operators-to-harden-siemens-s7-plcs-heres-how-to-do-it-without-disrupting-production.html) — CSO Online, 2026-09-08
