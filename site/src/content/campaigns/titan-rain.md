---
campaignId: TP-CAMP-2003-0001
title: Titan Rain
startDate: 2003-01-01
endDate: 2007-12-31
ongoing: false

attackType: Cyber Espionage
severity: high
sector: Defense; Government
geography: United States; United Kingdom

threatActor: Unknown
attributionConfidence: A4

reviewStatus: draft_ai
confidenceGrade: C
generatedBy: dangermouse-bot
generatedDate: 2026-05-18

cves: []
relatedIncidents: []
tags:
  - espionage
  - china-linked-suspected
  - government
  - defense
  - network-intrusion
  - data-theft
  - state-sponsored-suspected

sources:
  - url: "https://www.everycrsreport.com/files/20080129_RL32114_8294aa43128813e53c36b477045759f64165868c.pdf"
    publisher: "Congressional Research Service"
    publisherType: government
    reliability: R1
    publicationDate: "2008-01-29"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://time.com/archive/6918871/inside-the-chinese-hack-attack"
    publisher: "TIME"
    publisherType: media
    reliability: R2
    publicationDate: "2005-08-25"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://content.time.com/time/press_releases/article/0,8599,1098911,00.html"
    publisher: "TIME"
    publisherType: media
    reliability: R2
    publicationDate: "2005-08-28"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://time.com/archive/6674509/the-invasion-of-the-chinese-cyberspies/"
    publisher: "TIME"
    publisherType: media
    reliability: R2
    publicationDate: "2005-08-29"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.internetnews.com/security/china-sites-said-behind-u-s-network-attacks/"
    publisher: "InternetNews"
    publisherType: media
    reliability: R2
    publicationDate: "2005-08-25"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.csis.org/analysis/computer-espionage-titan-rain-and-china"
    publisher: "Center for Strategic and International Studies"
    publisherType: research
    reliability: R2
    publicationDate: "2005-12-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://csis-website-prod.s3.amazonaws.com/s3fs-public/legacy_files/files/media/csis/pubs/051214_china_titan_rain.pdf"
    publisher: "Center for Strategic and International Studies"
    publisherType: research
    reliability: R2
    publicationDate: "2005-12-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.computerworld.com/article/1643241/reverse-hacker-wins-4-3m-in-suit-against-sandia-labs.html"
    publisher: "Computerworld"
    publisherType: media
    reliability: R2
    publicationDate: "2007-02-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.csis.org/programs/strategic-technologies-program/survey-chinese-espionage-united-states-2000"
    publisher: "Center for Strategic and International Studies"
    publisherType: research
    reliability: R2
    publicationDate: "2023-03-29"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.cfr.org/cyber-operations/titan-rain"
    publisher: "Council on Foreign Relations"
    publisherType: research
    reliability: R2
    publicationDate: "2026-12-08"
    accessDate: "2026-12-24"
    archived: false

mitreMappings:
  - techniqueId: T1595.002
    techniqueName: Vulnerability Scanning
    tactic: Reconnaissance
    attack-version: v19
    confidence: confirmed
    evidence: "TIME reported that the intruders first ran a modified scanner across military networks to find computers with exploitable weaknesses."
  - techniqueId: T1560
    techniqueName: Archive Collected Data
    tactic: Collection
    attack-version: v19
    confidence: confirmed
    evidence: "TIME reported that the intruders compressed as many files as possible on hidden sections of hard drives before moving them out."
  - techniqueId: T1090
    techniqueName: Proxy
    tactic: Command and Control
    attack-version: v19
    confidence: probable
    evidence: "TIME reported that stolen files passed through servers in South Korea, Hong Kong or Taiwan on their way to mainland China."
---

## Executive Summary

Titan Rain is the name U.S. investigators gave to a series of intrusions into unclassified U.S. defense and government networks that began in 2003 and became public in August 2005. The Congressional Research Service (CRS) says the intruders copied sensitive files from Defense Department and contractor systems, went undetected for many months, and did not breach classified systems. Many of the copied files were covered by export-control laws.

Investigators suspected an origin in China. That was contested from the start: some officials saw a Chinese government campaign, while others thought attackers were passing through Chinese networks to hide where they were. The sources cited here name no agency, military unit or individual as responsible.

*Corrected 2026-12-24: phishing, lateral movement and email-security advice were removed from this page because no source describes how the intruders gained access beyond scanning for vulnerable machines.*

## Technical Analysis

The most detailed public accounts are three TIME pieces from August 2005, based partly on documents and interviews with Shawn Carpenter, then a security analyst at Sandia National Laboratories. Carpenter began following the group after helping investigate a September 2003 break-in at Lockheed Martin. Sandia was hit in a similar way some months later.

According to that reporting, the group scanned military networks for vulnerable computers with a simple program it had modified, then came back within a day or two to break in. Each session was short, about 10 to 30 minutes. The intruders compressed files on hidden sections of hard drives, moved them out through servers in South Korea, Hong Kong or Taiwan, erased traces and left a hidden beacon so they could return. Carpenter traced the activity to three routers in Guangdong province, China.

A November 2003 government alert obtained by TIME warned that a trojan had penetrated hundreds of Defense Department systems. The accounts cited here do not name that trojan, identify the vulnerabilities used or give network indicators.

### Reported targets

- CRS lists the Defense Information Systems Agency, Redstone Arsenal, the Army Space and Strategic Defense Installation and several systems critical to military logistics.
- TIME reported thefts of helicopter mission-planning specifications and flight-planning software from Redstone Arsenal, and of Mars Reconnaissance Orbiter files from NASA. It also named the World Bank among the compromised networks.
- InternetNews, citing The Washington Post, said the attackers also tried to enter networks at the State, Energy and Homeland Security departments.
- The Council on Foreign Relations (CFR) adds the UK Ministry of Defence, Foreign Office and House of Commons as suspected victims, and says the UK reported activity as late as 2007.

### Who was behind it

A federal law-enforcement source told TIME in 2005 that the FBI was pursuing the possibility that the Chinese government was responsible. China's State Council Information Office called the allegations groundless. Carpenter and other analysts told the magazine they believed it was Chinese government espionage.

In December 2005, James Lewis of the Center for Strategic and International Studies (CSIS) argued that China was unlikely to be the source. A trail leading there says little about who is behind an attack, he wrote, because its poorly secured computers were easy for others to route through. He added that this did not mean China was not engaged in computer espionage.

Later summaries are firmer. CFR lists China as the suspected state sponsor, and a CSIS survey of incidents through early 2023 describes the operation as the work of Chinese hackers. Neither names an agency or unit.

## Attack Chain

### Stage 1: Scanning

A modified scanner searched military networks for computers with exploitable weaknesses.

### Stage 2: Break-in

The intruders usually returned within a day or two and entered the vulnerable machines. The exact method has not been published.

### Stage 3: Collection

Files were gathered and compressed on hidden sections of the hard drive.

### Stage 4: Exfiltration

Data moved through servers in South Korea, Hong Kong or Taiwan before reaching mainland China, according to TIME.

### Stage 5: Cleanup and return

The intruders erased traces and left a beacon that allowed later access.

## MITRE ATT&CK Mapping

- **T1595.002, Vulnerability Scanning:** Networks were scanned for vulnerable computers before each break-in.
- **T1560, Archive Collected Data:** Files were compressed before removal.
- **T1090, Proxy:** Stolen data passed through servers in other places before reaching mainland China.

## Timeline

| Date | Event |
|---|---|
| 2003-09 | Lockheed Martin's network is broken into. |
| 2003-11 | A government alert describes hundreds of Defense Department computers infected with a trojan. |
| 2004-11-01 | Overnight, intruders found the same weakness in systems at Fort Huachuca, the Defense Information Systems Agency, the Naval Ocean Systems Center and an Army Space and Strategic Defense installation in Huntsville, Alabama, according to TIME. |
| 2005-01 | Sandia dismisses Carpenter over the independent investigation. |
| 2005-08-25 | The Washington Post and TIME report on the intrusions; the Titan Rain name becomes public. |
| 2005-12-14 | CSIS publishes Lewis's commentary, which considers China an unlikely source. |
| 2007-02 | A New Mexico jury awards Carpenter more than $4 million for wrongful termination. |
| 2007 | Latest year in which CFR says the UK reported activity. |

## Remediation & Mitigation

Titan Rain is historical, and no indicators or vulnerability details were published. The reported behavior supports only general measures:

- Find and fix internet-facing weaknesses before a scanner does, and treat repeated scanning of the same hosts as a warning.
- Watch for large compressed files being staged and sent out, including to servers in countries with no business reason to receive them.
- Keep logs somewhere an intruder on the host cannot erase them.
- Protect unclassified but export-controlled or sensitive data as a target in its own right.

## Sources & References

- [Congressional Research Service: Botnets, Cybercrime, and Cyberterrorism: Vulnerabilities and Policy Issues for Congress](https://www.everycrsreport.com/files/20080129_RL32114_8294aa43128813e53c36b477045759f64165868c.pdf) — Congressional Research Service, 2008-01-29
- [TIME: Inside the Chinese Hack Attack](https://time.com/archive/6918871/inside-the-chinese-hack-attack) — TIME, 2005-08-25
- [TIME: Whistleblower Shawn Carpenter Talks Exclusively to TIME About the Chinese Cyberespionage Ring, Titan Rain](https://content.time.com/time/press_releases/article/0,8599,1098911,00.html) — TIME, 2005-08-28
- [TIME: The Invasion of the Chinese Cyberspies](https://time.com/archive/6674509/the-invasion-of-the-chinese-cyberspies/) — TIME, 2005-08-29
- [InternetNews: China Sites Said Behind U.S. Network Attacks](https://www.internetnews.com/security/china-sites-said-behind-u-s-network-attacks/) — InternetNews, 2005-08-25
- [Center for Strategic and International Studies: Computer Espionage, Titan Rain and China](https://www.csis.org/analysis/computer-espionage-titan-rain-and-china) — Center for Strategic and International Studies, 2005-12-14
- [Center for Strategic and International Studies: Computer Espionage, Titan Rain and China (PDF)](https://csis-website-prod.s3.amazonaws.com/s3fs-public/legacy_files/files/media/csis/pubs/051214_china_titan_rain.pdf) — Center for Strategic and International Studies, 2005-12-14
- [Computerworld: Reverse hacker wins $4.3M in suit against Sandia Labs](https://www.computerworld.com/article/1643241/reverse-hacker-wins-4-3m-in-suit-against-sandia-labs.html) — Computerworld, 2007-02-14
- [Center for Strategic and International Studies: Survey of Chinese Espionage in the United States Since 2000](https://www.csis.org/programs/strategic-technologies-program/survey-chinese-espionage-united-states-2000) — Center for Strategic and International Studies, 2023-03-29
- [Council on Foreign Relations: Titan Rain](https://www.cfr.org/cyber-operations/titan-rain) — Council on Foreign Relations, 2026-12-08
