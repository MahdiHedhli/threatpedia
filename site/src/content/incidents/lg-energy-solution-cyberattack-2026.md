---
eventId: "TP-2026-0417"
title: "LG Energy Solution Cyberattack and Global Production Halt, December 2026"
date: 2026-12-06
attackType: "Cyberattack / Operational Disruption"
severity: high
sector: "Manufacturing"
geography: "South Korea, United States, China, Poland, Canada, Indonesia"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-24
cves: []
relatedSlugs:
  - "west-pharmaceutical-ransomware-attack-2026"
tags:
  - "lg-energy-solution"
  - "lg-cns"
  - "lg-electronics"
  - "south-korea"
  - "batteries"
  - "manufacturing"
  - "production-halt"
  - "virtual-desktop"
  - "suspected-ransomware"
sources:
  - url: "https://www.bleepingcomputer.com/news/security/lg-energy-solution-cyberattack-disrupts-global-production/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/south-korean-battery-maker-lg-energy-solution-resumes-production-following-cyberattack/amp/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://en.sedaily.com/economy/2026/12/09/lg-energy-solution-restarts-all-15-global-plants-87-hours"
    publisher: "Seoul Economic Daily"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-09"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://view.asiae.co.kr/en/article/2026121108164140806"
    publisher: "The Asia Business Daily"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.darkreading.com/cyberattacks-data-breaches/lg-probe-south-korea-industrial-cyber-defenses"
    publisher: "Dark Reading"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://g-enews.com/article/World/2026/12/202612191237099912fbbec65dfb_1"
    publisher: "Global Economic"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.newsway.co.kr/news/view?ud=2026122019501221896"
    publisher: "Newsway"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://edaily.co.kr/News/Read?mediaCodeNo=257&newsId=02279606645680816"
    publisher: "Edaily"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.kmib.co.kr/en/article/20261223501238"
    publisher: "Kukmin Daily"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-23"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://thelec.net/news/articleView.html?idxno=16747"
    publisher: "The Elec"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-24"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1486"
    techniqueName: "Data Encrypted for Impact"
    tactic: "Impact"
    attack-version: "v19"
    confidence: possible
    evidence: "Korean media describe a suspected ransomware attack, and the Kukmin Daily reports that a server hosting employees' virtual desktops was reportedly encrypted. The company has not publicly confirmed ransomware in the sources reviewed."
---

## Summary

South Korean battery maker LG Energy Solution stopped production at all 15 of its plants in six countries on December 6, 2026, after it detected a cyberattack and shut down its networks. The company described the shutdown as a precaution. Production resumed in stages, and the last plants were running again by 10 p.m. Korean time on December 9, 87 hours after the stoppage.

Office systems have taken longer to recover. The Kukmin Daily reported on December 23 that employees still could not use their cloud-based work PCs and that restoration of internal servers was expected to run into 2027.

Korean media describe a suspected ransomware attack, but the company has not publicly confirmed ransomware in the sources reviewed. No group had claimed responsibility as of December 16, according to Dark Reading. The Ministry of Science and ICT believes that the incident is connected to intrusions reported in the same days at two other LG companies, LG CNS and LG Electronics. A joint government and industry team is investigating all three. Its findings had not been published as of December 24, 2026.

## Technical Analysis

**How the shutdown unfolded.** The Elec reported that an alert about a server outage at the Ochang plant in South Korea led to the discovery. The company cut networks at all sites within about three hours and isolated individual factory networks to contain the malware. In its regulatory filing, LG Energy Solution said production stopped because of a preemptive shutdown of its network systems. The filing does not say that attackers reached factory control systems. The company's initial review found no loss of factory control, according to Global Economic.

**Encryption.** The Kukmin Daily reported that the company runs employee desktops as virtual machines on central servers, and that the cloud server was reportedly encrypted. Staff were cut off from files and message records stored there. Global Economic reported the company's position that it blocked its systems before the malware activated. The two accounts have not been publicly reconciled. They may refer to different systems.

**Connection to other LG companies.** LG CNS manages IT for major LG affiliates. On December 6 it found signs of an intrusion into the cloud PC systems that it runs for some of them and shut those systems down. LG Electronics reported an incident on December 8 and also suspended its cloud PCs. Investigators are examining whether the group's cloud PC environment is linked to the plant stoppage. The ministry has not published the evidence behind its view that the three cases are related.

**Entry point.** The initial access route was still unknown on December 24. The Elec reported signs that artificial intelligence was used in the attack and that security weaknesses were identified quickly. It did not name the source of that assessment, and no official finding supporting it was located.

No malware family, vulnerability, or indicator of compromise had been released in the sources reviewed.

## Attack Chain

### Stage 1: Initial access

Not known. The joint investigation team and police are working to establish it.

### Stage 2: Disruption of central servers

An alert on December 6 pointed to a server outage at Ochang. On the same day, LG CNS found a suspected intrusion into cloud PC systems that serve LG affiliates.

### Stage 3: Preemptive shutdown

LG Energy Solution disconnected its networks in South Korea and abroad. Production at all 15 plants stopped from 7 a.m. Korean time.

### Stage 4: Staged recovery

Factory networks were isolated, servers were restored from December 7, and plants restarted after safety checks. Office systems remained restricted.

## Impact Assessment

**Production.** The halt covered plants in South Korea, the United States, China, Poland, Canada, and Indonesia. Seven US sites restarted first. The filing put the affected share of revenue at 32.4 percent, but BleepingComputer noted that this figure covers only the two Ochang plants in South Korea and that the worldwide effect was larger.

**Financial effect.** The company had not published a loss figure in the sources reviewed. The Seoul Economic Daily cited a battery industry estimate of about 200 billion won in lost revenue, and noted that the real loss could be smaller if plants later run at higher rates. Newsway quoted a securities analyst who expected stock on hand to cover vehicle and small batteries. Large batteries for energy storage have less spare inventory and are more exposed to delays.

**Employee data.** Statements about data changed as the investigation went on:

- In the first days, LG CNS said it had confirmed no leak of personal or customer data.
- On December 14, LG CNS said that names, employee numbers, and virtual PC information of current and former employees and partner staff may have leaked.
- On December 15 and 16, LG CNS, LG Energy Solution, LG Electronics, and LG Chem confirmed signs that business portal IDs of some employees had leaked, and reported it to the privacy regulator.

LG says passwords, contact details, and customer information were not included. LG Energy Solution said that it had found no technology theft in its initial review. The authorities have not confirmed the final scope.

**Office work.** The Kukmin Daily reported that some departments had returned to printed documents and that staff worried about damaged files. It quoted an official as saying that operations were not yet back to normal.

**Energy sector.** On December 23 the climate and energy ministry met battery makers, grid operators, and equipment suppliers to review the security of grid-connected battery storage. The Elec's report describes this as a policy response. It reports no compromise of storage systems through this attack.

## Attribution

No attacker has been identified. Dark Reading reported on December 16 that no ransomware group had claimed the attack, and later coverage reviewed names none. The National Police Agency has been investigating directly since December 8, and the joint team since December 11.

Two earlier events have been mentioned in coverage: a ransomware attack at an overseas LG Energy Solution plant in 2025, and a breach in late November 2026 that exposed some employees' email addresses. Global Economic says that any connection to the December attack is unconfirmed.

## Timeline

### 2026-12-06 — Attack detected and plants stopped

LG Energy Solution shuts down its networks and halts production at 15 plants. LG CNS finds a suspected intrusion into its cloud PC systems.

### 2026-12-07 — First plants restart

Seven US sites are running by 3 p.m. Korean time and ten plants in total by 10 p.m.

### 2026-12-08 — Police investigation and third company

The National Police Agency starts investigating the case directly. LG Electronics reports an incident.

### 2026-12-09 — All plants running

The last of the 15 plants resumes production by 10 p.m.

### 2026-12-11 — Joint investigation team formed

The Ministry of Science and ICT launches the team after a review committee judged the incidents serious on December 10.

### 2026-12-14 — LG CNS reports a possible data leak

Over the next two days, four LG companies report signs that some employee portal IDs were exposed.

### 2026-12-23 — Office systems still down

The Kukmin Daily reports that internal restoration is expected to continue into the new year.

## Remediation & Mitigation

LG Energy Solution says it is cooperating with the Korea Internet & Security Agency (KISA) and other bodies to establish the route of the intrusion, and that it will examine weaknesses in its main systems. The science ministry and KISA ordered the affected companies to preserve evidence. The ministry says it will publish the results.

No technical guidance specific to this attack had been released in the sources reviewed. Manufacturers with similar environments can consider these general measures:

- Separate plant networks from office and virtual desktop systems, so that a problem in one does not require stopping the other.
- Treat virtual desktop management servers as critical assets. Restrict administrative access, require strong authentication, and keep offline backups.
- Review the access that shared IT service providers have to group companies, and make sure that it can be cut quickly.
- Plan and rehearse a staged restart, including the order of plants and the safety checks required before production resumes.
- Keep contact lists and essential procedures available outside the main network.

Employees of the affected companies should be alert to messages that use their name, employee number, or portal ID to appear genuine.

## Sources & References

- [BleepingComputer: LG Energy Solution cyberattack disrupts global production](https://www.bleepingcomputer.com/news/security/lg-energy-solution-cyberattack-disrupts-global-production/) — BleepingComputer, 2026-12-07
- [SecurityWeek: South Korean Battery Maker LG Energy Solution Resumes Production Following Cyberattack](https://www.securityweek.com/south-korean-battery-maker-lg-energy-solution-resumes-production-following-cyberattack/amp/) — SecurityWeek, 2026-12-08
- [Seoul Economic Daily: LG Energy Solution Restarts All 15 Global Plants 87 Hours After Cyberattack](https://en.sedaily.com/economy/2026/12/09/lg-energy-solution-restarts-all-15-global-plants-87-hours) — Seoul Economic Daily, 2026-12-09
- [The Asia Business Daily: Government Forms Joint Public-Private Team to Investigate Cyber Incidents at LG Affiliates, Launches Probe](https://view.asiae.co.kr/en/article/2026121108164140806) — The Asia Business Daily, 2026-12-11
- [Dark Reading: LG Probe Puts South Korea's Industrial Cyber Defenses Under Scrutiny](https://www.darkreading.com/cyberattacks-data-breaches/lg-probe-south-korea-industrial-cyber-defenses) — Dark Reading, 2026-12-16
- [Global Economic: LG 계열사 3곳으로 번진 조사…15곳 재가동 뒤 남은 건 침입 경로 규명](https://g-enews.com/article/World/2026/12/202612191237099912fbbec65dfb_1) — Global Economic, 2026-12-19
- [Newsway: 해킹에 멈췄던 LG엔솔···연간 매출 목표 달성 변수는 납기](https://www.newsway.co.kr/news/view?ud=2026122019501221896) — Newsway, 2026-12-20
- [Edaily: 해킹 관련 1368명 검거…LG엔솔 사건은 경찰청 직접 수사](https://edaily.co.kr/News/Read?mediaCodeNo=257&newsId=02279606645680816) — Edaily, 2026-12-21
- [Kukmin Daily: [Behind the Business Scene] LG Energy Solution Plants Run, but Internal Network Remains Down: 'Feels Like the Joseon Era'](https://www.kmib.co.kr/en/article/20261223501238) — Kukmin Daily, 2026-12-23
- [The Elec: LG Energy Solution Hack Prompts Power Grid Security Review](https://thelec.net/news/articleView.html?idxno=16747) — The Elec, 2026-12-24
