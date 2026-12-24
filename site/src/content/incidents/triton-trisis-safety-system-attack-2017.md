---
eventId: TP-2017-0004
title: "TRITON / TRISIS Safety-System Attack"
date: 2017-12-14
attackType: Sabotage
severity: critical
sector: Energy & Utilities
geography: Middle East
threatActor: "TsNIIKhM-linked Russian actors"
attributionConfidence: A1
reviewStatus: "draft_ai"
confidenceGrade: A
generatedBy: dangermouse-bot
generatedDate: 2026-05-17
cves: []
relatedSlugs:
  - temp-veles-xenotime
tags:
  - triton
  - trisis
  - hatman
  - industrial-control-systems
  - safety-instrumented-systems
  - triconex
  - energy-sector
  - operational-technology
sources:
  - url: https://www.ic3.gov/CSA/2022/220325.pdf
    publisher: FBI
    publisherType: government
    reliability: R1
    publicationDate: "2022-03-24"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.justice.gov/opa/pr/four-russian-government-employees-charged-two-historical-hacking-campaigns-targeting-critical
    publisher: U.S. Department of Justice
    publisherType: government
    reliability: R1
    publicationDate: "2022-03-24"
    accessDate: "2026-12-24"
    archived: false
  - url: https://home.treasury.gov/news/press-releases/sm1162
    publisher: U.S. Department of the Treasury
    publisherType: government
    reliability: R1
    publicationDate: "2020-10-23"
    accessDate: "2026-12-24"
    archived: false
  - url: https://cloud.google.com/blog/topics/threat-intelligence/attackers-deploy-new-ics-attack-framework-triton
    publisher: Mandiant
    publisherType: vendor
    reliability: R1
    publicationDate: "2017-12-14"
    accessDate: "2026-12-24"
    archived: false
  - url: https://attack.mitre.org/campaigns/C0030
    publisher: MITRE ATT&CK
    publisherType: research
    reliability: R1
    publicationDate: "2026-07-31"
    accessDate: "2026-12-24"
    archived: false
  - url: https://attack.mitre.org/software/S1009/
    publisher: MITRE ATT&CK
    publisherType: research
    reliability: R1
    publicationDate: "2026-05-12"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: T1059.006
    techniqueName: Python
    tactic: Execution
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE ATT&CK describes TRITON as a Python framework packaged as a Windows program."
  - techniqueId: T1059.001
    techniqueName: PowerShell
    tactic: Execution
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE ATT&CK records use of WMImplant, a public PowerShell tool, in this campaign."
  - techniqueId: T1003.001
    techniqueName: LSASS Memory
    tactic: Credential Access
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE ATT&CK records use of Mimikatz in this campaign."
  - techniqueId: T1053.005
    techniqueName: Scheduled Task
    tactic: Persistence
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE ATT&CK records scheduled tasks defined in XML files."
  - techniqueId: T1036.005
    techniqueName: Match Legitimate Resource Name or Location
    tactic: Stealth
    attack-version: "v19"
    confidence: confirmed
    evidence: "Mandiant says trilog.exe was named after a legitimate Triconex program, and MITRE ATT&CK records files renamed to resemble Windows update or Schneider Electric files."
---

## Summary

In June and August 2017, attackers used malware called TRITON against the safety system of a petrochemical facility in the Middle East. The malware is also known as TRISIS and HatMan. Safety systems of this kind shut a plant down when conditions become dangerous. TRITON was built to stop them from doing that.

The attack went wrong. The malware caused a fault, and the safety controllers shut the plant down twice, as they were designed to do. Mandiant described the incident publicly on December 14, 2017, without naming the victim.

The United States attributes TRITON to a Russian state research institute, TsNIIKhM. In March 2022 it unsealed an indictment of one of the institute's employees. The FBI says older versions of the controllers were still in use then and still open to a similar attack.

## Technical Analysis

TRITON targeted Triconex Tricon controllers, made by Schneider Electric. It was a set of Python tools packaged as a Windows program, `trilog.exe`, a name copied from a real Triconex log-viewing tool. It ran on an engineering workstation and spoke to the controllers in TriStation, the protocol that engineers use to program them.

MITRE ATT&CK says TRITON could:

- find controllers on the network with a broadcast on UDP port 1502;
- stop, start, read, and change controller programs;
- use a previously unknown flaw in the Tricon MP3008 firmware to gain higher privileges;
- place its own code in the controller's memory, with full read, write, and execute access.

The malware was written for one controller model and specific firmware. The FBI warned that a similar attack could be built for other safety systems.

## Attack Chain

### Stage 1: Getting In

The U.S. Treasury says the malware was first deployed through phishing aimed at the facility. MITRE ATT&CK also records attackers capturing login codes sent by text message, by redirecting them to sites they controlled.

### Stage 2: Moving Toward the Safety System

The attackers used public tools such as Mimikatz to take passwords and set up scheduled tasks. They gave files names that looked like Windows updates or Schneider Electric software. They reached an engineering workstation for the safety system by remote access.

### Stage 3: Loading TRITON

From that workstation, the attackers tried to load their own code into the safety controllers.

### Stage 4: Shutdown

A check between the controllers' redundant processors failed. The controllers entered a safe state and stopped the industrial process. The investigation that followed uncovered the malware.

## Impact Assessment

The known effect was two automatic emergency shutdowns. MITRE ATT&CK says a shutdown stopped plant operations for more than a week. The sources reviewed report no injuries or physical damage.

The danger lay in what the malware was for. The Justice Department says it was designed to give the attackers the ability to damage the refinery without the safety system stepping in. Mandiant judged with moderate confidence that the shutdown was an accident that happened while the attackers were still preparing to cause physical damage.

The FBI says the attackers got back into a file server at the victim after the August 2017 shutdown.

## Attribution

In December 2017, Mandiant assessed with moderate confidence that a nation state was behind the attack but did not say which. On October 23, 2020, the U.S. Treasury sanctioned TsNIIKhM and said it had built customized tools that enabled the attack.

On March 24, 2022, the U.S. Justice Department unsealed an indictment of Evgeny Viktorovich Gladkikh, a TsNIIKhM employee. It alleges that Gladkikh and others hacked the refinery between May and September 2017. It also alleges that between February and July 2018 they studied refineries owned by a U.S. company and tried, without success, to break into its systems. The charges are allegations, and Gladkikh is presumed innocent unless proven guilty.

Security companies track the group as [TEMP.Veles or XENOTIME](/threat-actors/temp-veles-xenotime/).

## Timeline

### 2017-06 — First Use

The FBI says TRITON was used against the facility in June 2017.

### 2017-08 — Second Use

A second attack in August leads to a shutdown and an investigation.

### 2017-12-14 — Public Disclosure

Mandiant publishes its analysis.

### 2018-06 — Controller Update

Schneider Electric releases Tricon version 11.3, which addresses the flaw.

### 2020-10-23 — Sanctions

The U.S. Treasury sanctions TsNIIKhM.

### 2022-03-24 — Indictment Unsealed

The U.S. Justice Department announces the charges. The FBI warns the same day that TRITON remains a threat.

## Remediation & Mitigation

The FBI says the flaw affected Tricon model 3008 with firmware versions 10.0 to 10.4 and that version 11.3 addressed it. Version 11.4 and later, for the Tricon CX, add more security features. Operators should follow Schneider Electric's current security notification for their exact model.

The FBI and Mandiant also recommend that operators:

- keep safety systems on their own isolated network, and never connect their engineering workstations to any other network;
- leave the controller key switch out of PROGRAM mode except during planned work, record every change, and alarm when it is moved;
- keep controllers in locked cabinets;
- use a one-way gateway where other systems need data from the safety system;
- allow only approved software on any computer that can reach the safety controllers;
- check USB drives and other media before they touch the safety network;
- watch industrial network traffic for unexpected connections.

## Sources & References

- [FBI: TRITON Malware Remains Threat to Global Critical Infrastructure Industrial Control Systems (ICS)](https://www.ic3.gov/CSA/2022/220325.pdf) — FBI, 2022-03-24
- [U.S. Department of Justice: Four Russian Government Employees Charged in Two Historical Hacking Campaigns Targeting Critical Infrastructure Worldwide](https://www.justice.gov/opa/pr/four-russian-government-employees-charged-two-historical-hacking-campaigns-targeting-critical) — U.S. Department of Justice, 2022-03-24
- [U.S. Department of the Treasury: Treasury Sanctions Russian Government Research Institution Connected to the Triton Malware](https://home.treasury.gov/news/press-releases/sm1162) — U.S. Department of the Treasury, 2020-10-23
- [Mandiant: Attackers Deploy New ICS Attack Framework "TRITON" and Cause Operational Disruption to Critical Infrastructure](https://cloud.google.com/blog/topics/threat-intelligence/attackers-deploy-new-ics-attack-framework-triton) — Mandiant, 2017-12-14
- [MITRE ATT&CK: Triton Safety Instrumented System Attack (C0030)](https://attack.mitre.org/campaigns/C0030) — MITRE ATT&CK, 2026-07-31
- [MITRE ATT&CK: Triton (S1009)](https://attack.mitre.org/software/S1009/) — MITRE ATT&CK, 2026-05-12
