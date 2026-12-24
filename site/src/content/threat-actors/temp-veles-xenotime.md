---
name: "TEMP.Veles / XENOTIME"
aliases:
  - "TEMP.Veles"
  - "XENOTIME"
affiliation: "Russia (TsNIIKhM, a government research institute)"
motivation: "Sabotage"
status: unknown
country: "Russia"
firstSeen: "2014"
lastSeen: "2022"
targetSectors:
  - "Energy"
  - "Oil and Gas"
  - "Electric Utilities"
  - "Industrial Control System Vendors"
targetGeographies:
  - "Middle East"
  - "United States"
  - "Asia-Pacific"
tools:
  - "TRITON (TRISIS, HatMan)"
  - "Mimikatz"
  - "SecHack"
  - "NetExec"
  - "WMImplant"
  - "Cryptcat"
  - "PLINK"
  - "PsExec"
mitreMappings:
  - techniqueId: "T1566"
    techniqueName: "Phishing"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "The U.S. Treasury says TRITON was first deployed through phishing aimed at the petrochemical facility."
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records compromised VPN accounts used between 2014 and 2017."
  - techniqueId: "T1133"
    techniqueName: "External Remote Services"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records continued access through the victim's VPN."
  - techniqueId: "T1505.003"
    techniqueName: "Web Shell"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records web shells on Outlook Exchange servers."
  - techniqueId: "T1053.005"
    techniqueName: "Scheduled Task"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records scheduled tasks installed from XML files."
  - techniqueId: "T1003.001"
    techniqueName: "LSASS Memory"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records Mimikatz and a tool of the group's own, SecHack."
  - techniqueId: "T1036.005"
    techniqueName: "Match Legitimate Resource Name or Location"
    tactic: "Stealth"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records files renamed to look like Windows updates or Schneider Electric software."
  - techniqueId: "T1572"
    techniqueName: "Protocol Tunneling"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records SSH tunnels made with PLINK."
  - techniqueId: "T1021.001"
    techniqueName: "Remote Desktop Protocol"
    tactic: "Lateral Movement"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records movement by Remote Desktop, including into the industrial network."
  - techniqueId: "T1595"
    techniqueName: "Active Scanning"
    tactic: "Reconnaissance"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "The U.S. Treasury says the attackers were reported to be scanning at least 20 U.S. electric utilities in 2019."
attributionConfidence: A1
attributionRationale: "On October 23, 2020, the U.S. Treasury sanctioned TsNIIKhM, a Russian government research institute, and said it built tools that enabled the 2017 TRITON attack. On March 24, 2022, the Justice Department unsealed an indictment of one of its employees. Mandiant had linked the institute to TEMP.Veles, its name for the attackers, with high confidence in October 2018."
reviewStatus: "draft_ai"
generatedBy: "dangermouse-bot"
generatedDate: 2026-05-10
tags:
  - "ics"
  - "ot"
  - "safety-systems"
  - "triton"
  - "trisis"
  - "hatman"
  - "russia"
  - "energy"
  - "sabotage"
sources:
  - url: "https://home.treasury.gov/news/press-releases/sm1162"
    publisher: "U.S. Department of the Treasury"
    publisherType: government
    reliability: R1
    publicationDate: "2020-10-23"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/opa/pr/four-russian-government-employees-charged-two-historical-hacking-campaigns-targeting-critical"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2022-03-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.ic3.gov/CSA/2022/220325.pdf"
    publisher: "FBI"
    publisherType: government
    reliability: R1
    publicationDate: "2022-03-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://attack.mitre.org/groups/G0088/"
    publisher: "MITRE ATT&CK"
    publisherType: research
    reliability: R1
    publicationDate: "2026-07-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/triton-attribution-russian-government-owned-lab-most-likely-built-tools"
    publisher: "Mandiant"
    publisherType: vendor
    reliability: R1
    publicationDate: "2018-10-23"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/triton-actor-ttp-profile-custom-attack-tools-detections"
    publisher: "Mandiant"
    publisherType: vendor
    reliability: R1
    publicationDate: "2019-04-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.dragos.com/threat/xenotime"
    publisher: "Dragos"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://pylos.co/2019/04/12/a-xenotime-to-remember-veles-in-the-wild/"
    publisher: "Joseph Slowik"
    publisherType: research
    reliability: R2
    publicationDate: "2019-04-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bankinfosecurity.com/xenotime-group-sets-sights-on-electrical-power-plants-a-12637"
    publisher: "BankInfoSecurity"
    publisherType: media
    reliability: R2
    publicationDate: "2019-06-17"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

TEMP.Veles is Mandiant's name for the attackers who used TRITON, malware built to interfere with industrial safety systems, in 2017. XENOTIME is Dragos's name for the group it holds responsible for the same attack. The two names cover largely the same activity, but they are not proven to be exactly the same thing.

The United States ties the attack to TsNIIKhM, a research institute controlled by the Russian government in Moscow. It sanctioned the institute in 2020 and unsealed criminal charges against one of its employees in 2022.

The FBI said in March 2022 that the institute was still targeting the world's energy sector. The Dragos profile says XENOTIME remains active but gives no dates. The sources reviewed contain no later dated activity.

## Notable Campaigns

### 2014-2017: Long Access Before TRITON

MITRE ATT&CK records an earlier campaign from October 2014 to January 2017. The attackers used stolen VPN accounts, web shells on Exchange servers, and encrypted tunnels to stay inside the networks they had entered.

### 2017: TRITON

In June and August 2017, the attackers used TRITON against the safety controllers of a petrochemical facility in the Middle East. The controllers shut the plant down twice, as they were designed to do in a fault. See [the TRITON attack](/incidents/triton-trisis-safety-system-attack-2017/).

### 2018-2019: Other Targets

The Justice Department says that between February and July 2018 the same people studied refineries owned by a U.S. company and tried to break into its systems, without success. Dragos says the group also broke into makers of industrial control equipment in 2018.

In April 2019, Mandiant said it was responding to a break-in by the same attackers at a second critical infrastructure facility, which it did not name. In that report it also said the attackers had been in the target network for almost a year before they reached the safety system.

In 2019, Dragos reported that the group was examining electric utilities in the United States and the Asia-Pacific region. The U.S. Treasury later said that the attackers were reported to be scanning at least 20 U.S. electric utilities that year. No successful attack on a utility was reported.

## Technical Capabilities

- **TRITON.** It communicates with Triconex safety controllers and can change what they do. A safety system that does not work could let a dangerous condition go unchecked.
- **Public tools, adapted.** The group used Mimikatz, PsExec, PLINK, and Cryptcat, and changed some of them so that antivirus products would miss them.
- **Tools of its own.** SecHack collects passwords, and NetExec runs commands on other computers. Some of the tools date from 2014.
- **Hiding in plain sight.** It renamed files to look like Windows updates or Schneider Electric software, used normal remote access, and deleted its tools and logs.
- **Crossing into the plant.** It reached the industrial network with valid accounts over Remote Desktop.

## Attribution

In October 2018, Mandiant (then part of FireEye) assessed with high confidence that TsNIIKhM had supported the activity that led to TRITON. It pointed to an internet address registered to the institute, a malware testing environment, and a person with links to the institute. It also said it had no specific evidence of who wrote TRITON itself.

On October 23, 2020, the U.S. Treasury sanctioned the institute and said it had built tools that enabled the attack. On March 24, 2022, the Justice Department unsealed an indictment of Evgeny Viktorovich Gladkikh, a programmer at the institute, on three counts. The charges are allegations, and Gladkikh is presumed innocent unless proven guilty. The department describes the institute as affiliated with Russia's Ministry of Defense.

The group names need care. MITRE ATT&CK lists XENOTIME under TEMP.Veles because Dragos's reporting overlaps. Dragos defines XENOTIME by behavior, and its own page does not link it to an institute or to another group. Joseph Slowik, then an analyst at Dragos, wrote in 2019 that both names describe similar, if not identical, activity but are built on different kinds of evidence. The U.S. government documents used here use neither name.

## MITRE ATT&CK Profile

- **Getting in and staying in:** phishing (T1566), VPN access (T1133) with stolen accounts (T1078), web shells (T1505.003), and scheduled tasks (T1053.005).
- **Moving around:** password theft from memory (T1003.001) and Remote Desktop (T1021.001).
- **Hiding:** files with trusted names (T1036.005) and SSH tunnels (T1572).
- **Looking for targets:** network scanning (T1595).

The effects on the safety controllers are covered by ATT&CK's separate matrix for industrial systems. Protective steps for operators are on the page about [the 2017 attack](/incidents/triton-trisis-safety-system-attack-2017/).

## Sources & References

- [U.S. Department of the Treasury: Treasury Sanctions Russian Government Research Institution Connected to the Triton Malware](https://home.treasury.gov/news/press-releases/sm1162) — U.S. Department of the Treasury, 2020-10-23
- [U.S. Department of Justice: Four Russian Government Employees Charged in Two Historical Hacking Campaigns Targeting Critical Infrastructure Worldwide](https://www.justice.gov/opa/pr/four-russian-government-employees-charged-two-historical-hacking-campaigns-targeting-critical) — U.S. Department of Justice, 2022-03-24
- [FBI: TRITON Malware Remains Threat to Global Critical Infrastructure Industrial Control Systems (ICS)](https://www.ic3.gov/CSA/2022/220325.pdf) — FBI, 2022-03-24
- [MITRE ATT&CK: TEMP.Veles (G0088)](https://attack.mitre.org/groups/G0088/) — MITRE ATT&CK, 2026-07-31
- [Mandiant: TRITON Attribution: Russian Government-Owned Lab Most Likely Built Custom Intrusion Tools for TRITON Attackers](https://cloud.google.com/blog/topics/threat-intelligence/triton-attribution-russian-government-owned-lab-most-likely-built-tools) — Mandiant, 2018-10-23
- [Mandiant: TRITON Actor TTP Profile, Custom Attack Tools, Detections, and ATT&CK Mapping](https://cloud.google.com/blog/topics/threat-intelligence/triton-actor-ttp-profile-custom-attack-tools-detections) — Mandiant, 2019-04-10
- [Dragos: XENOTIME](https://www.dragos.com/threat/xenotime) — Dragos, 2026-12-24
- [Joseph Slowik: A XENOTIME to Remember: Veles in the Wild](https://pylos.co/2019/04/12/a-xenotime-to-remember-veles-in-the-wild/) — Joseph Slowik, 2019-04-12
- [BankInfoSecurity: Xenotime Group Sets Sights on Electrical Power Plants](https://www.bankinfosecurity.com/xenotime-group-sets-sights-on-electrical-power-plants-a-12637) — BankInfoSecurity, 2019-06-17
