---
eventId: "TP-2026-0451"
title: "South Korean Diplomats' Data Exposed in Diplomatic Academy Hack"
date: 2026-07-20
attackType: "Data Breach"
severity: high
sector: "Government"
geography: "South Korea"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: "draft_ai"
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs: []
tags:
  - "south-korea"
  - "government"
  - "diplomats"
  - "data-breach"
  - "zero-day"
  - "delayed-disclosure"
  - "personnel-data"
sources:
  - url: "https://www.korea.kr/briefing/policyBriefingView.do?newsId=156772001"
    publisher: "Government of the Republic of Korea"
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.koreajoongangdaily.com/korea/korean-diplomatic-academys-training-platform-was-hacked-for-nearly-10-months-and-no-one-knew/12782219"
    publisher: "Korea JoongAng Daily"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-20"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://koreajoongangdaily.com/korea/personal-data-of-all-south-korean-diplomats-believed-leaked-in-unprecedented-cyberattack/12784302"
    publisher: "Korea JoongAng Daily"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.koreaherald.com/article/10815199"
    publisher: "The Korea Herald"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.koreatimes.co.kr/foreignaffairs/20260721/personal-data-of-10000-diplomats-leaked-in-suspected-cyberattack"
    publisher: "The Korea Times"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.thestar.com.my/news/world/2026/07/21/south-korea-probes-diplomatic-academy-hack-eyes-possible-north-korea-link"
    publisher: "The Star (Reuters)"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://bleepingcomputer.com/news/security/south-korea-discloses-data-breach-impacting-diplomats-worldwide"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.newsis.com/view/NISX20260729_0003728159"
    publisher: "Newsis"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-29"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.sidae.com/article/2026091712504021640"
    publisher: "Sidae"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-17"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.dailian.co.kr/news/view/1697907"
    publisher: "Dailian"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-06"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.asiatoday.co.kr/kn/view.php?key=20261223010009879"
    publisher: "Asia Today"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-23"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: probable
    evidence: "The Foreign Ministry said the attacker used an unknown flaw in the online training platform's software, along with weak security settings, to take over the server. The product has not been named in the sources reviewed."
---

## Summary

An unidentified attacker had access to an online training system of South Korea's Foreign Ministry for about 10 months, from April or May 2025 until early February 2026. The system belongs to the Korea National Diplomatic Academy. It held about 10,000 user records, which cover nearly all of the country's diplomats as well as former staff and officials from other ministries posted abroad.

The records include names, user IDs, email addresses, encrypted passwords, job titles, and departments. The ministry says national identity numbers, phone numbers, home addresses, and photographs were not on the server. It assumes that much of the data was taken but cannot say how much.

South Korea's intelligence service, not the ministry, noticed the intrusion. The ministry told the public on July 20, 2026, more than five months after it was warned. It has not said who was responsible. As of late December, no source reviewed reports a final result from the investigations.

## Technical Analysis

The ministry says the attacker used a zero-day, a software flaw unknown to the product's maker, together with weaknesses in the system's security settings. The product has not been named in the sources reviewed. Korea JoongAng Daily describes a flaw in server software. Sidae, a Korean news outlet, says security software was the way in and that its maker finished a fix on June 8, 2026.

Ministry records obtained by a member of parliament, reported by Dailian on October 6, point to two further problems. The ministry said it was still investigating both:

- **Open firewall.** The system's outer firewall was opened during a trial run in the second half of 2022.
- **No monitoring.** The system had been left out of the ministry's security monitoring.

The academy launched the platform in 2022 for remote training during the COVID-19 pandemic. A ministry official said it is separate from the ministry's internal network and from the passport system.

## Attack Chain

### Stage 1: Server Takeover

The attacker gained control of the training server in April or May 2025.

### Stage 2: Continued Access

The attacker kept access until early February 2026. A ministry official told reporters that routine checks could not easily have found an attack that used an unknown flaw.

### Stage 3: Exposure of Records

Personal data stored on the server was open to the attacker. The ministry has not confirmed exactly which records were copied.

## Impact Assessment

**How many people.** Two figures are in use:

| Figure | What it means | Source |
|---|---|---|
| About 10,000 | Records stored on the system. The ministry's own estimate. Some may be duplicates. | Foreign Ministry |
| About 6,000 | People whose data may have been exposed | Dong-A Ilbo, as cited by Reuters |

BleepingComputer gives the figure as at least 6,000 people and says 350 of them are attachés currently posted abroad.

**Why it matters.** South Korea does not normally publish full lists of its diplomatic staff. The data could help a foreign service identify people and send them convincing false messages. When a reporter asked whether intelligence officers were among those affected, the ministry's spokesperson declined to answer, citing security. The ministry said it had not confirmed any misuse of the data.

**The delay.** The National Intelligence Service warned the ministry in February. The ministry confirmed signs of a leak in April but reported it to the privacy regulator only on July 19. South Korean rules normally require such a report within 72 hours when 1,000 or more people are affected. The ministry cited national security and the time needed to analyze the server.

The regulator, the Personal Information Protection Commission, is examining whether that reason is valid. If it is not, the fine for late reporting can reach 30 million won. In October, Dailian reported that the ministry had not disciplined or warned anyone.

## Attribution

No one has been publicly identified, and no source reviewed reports a claim of responsibility. These statements have been made about who may be behind the attack:

- **The Foreign Ministry** said on July 21 that there was not enough technical evidence to name the attacker. It did not rule out groups backed by foreign states. Asked about North Korea, an official said the analysis was not sufficient to tell whether it was responsible, according to the Korea Times.
- **Dong-A Ilbo**, citing government sources, reported that intelligence authorities were looking into a group linked to North Korea. Reuters repeated this and credited it to the newspaper.
- **Unnamed security analysts** quoted by Korea JoongAng Daily said the method resembled that of North Korean groups. The report gives no technical evidence for this.

A link to North Korea is therefore a line of inquiry, not a finding.

## Timeline

### 2025-04 — Intrusion Begins

The attacker takes over the server in April or May.

### 2026-02 — Ministry Warned

The National Intelligence Service reports unusual access in early February. The ministry shuts the system down.

### 2026-04 — Leak Confirmed

An investigation of about two months finds signs that personal data was leaked. The foreign minister is told.

### 2026-06-08 — Flaw Fixed

The software maker completes a fix, according to Sidae.

### 2026-07-19 — Regulator Notified

The ministry reports the leak to the Personal Information Protection Commission.

### 2026-07-20 — Public Notice

The ministry discloses the breach on its website. Police begin a preliminary inquiry the same day.

### 2026-09-17 — Inquiry Into Late Reporting

Sidae reports that the privacy regulator has begun to examine the delay.

### 2026-10-06 — No Discipline Yet

Dailian reports that nobody at the ministry has been held responsible.

### 2026-12-23 — Another Ministry Breach

The ministry discloses a separate intrusion into its consular call center, found on December 20. It exposed data on about 210 current and former staff. No source reviewed links the two attacks.

## Remediation & Mitigation

The training system was shut down in February, and the ministry advised staff to be careful with email from unknown senders.

People whose data may be affected should:

- Change any password that they also used on the training platform. Encrypted passwords can sometimes be recovered.
- Be suspicious of messages that mention their post, title, or training history. Confirm unusual requests through a known phone number.

For organizations, the case offers these general lessons:

- Include training and other secondary systems in security monitoring. They often hold a complete staff list.
- Review firewall changes made for trials, and reverse them when the trial ends.
- Delete accounts of people who have left.
- Decide in advance how to report a breach that touches national security. An expert quoted by Sidae said the ministry could have informed the regulator confidentially.

## Sources & References

- [Government of the Republic of Korea: Foreign Ministry spokesperson's regular briefing (in Korean)](https://www.korea.kr/briefing/policyBriefingView.do?newsId=156772001) — Government of the Republic of Korea, 2026-07-23
- [Korea JoongAng Daily: Korean diplomatic academy's training platform was hacked for nearly 10 months — and no one knew](https://www.koreajoongangdaily.com/korea/korean-diplomatic-academys-training-platform-was-hacked-for-nearly-10-months-and-no-one-knew/12782219) — Korea JoongAng Daily, 2026-07-20
- [Korea JoongAng Daily: Personal data of all South Korean diplomats believed leaked in 'unprecedented' cyberattack](https://koreajoongangdaily.com/korea/personal-data-of-all-south-korean-diplomats-believed-leaked-in-unprecedented-cyberattack/12784302) — Korea JoongAng Daily, 2026-07-21
- [The Korea Herald: Personal data of nearly all S. Korean diplomats may have been exposed in cyberattack](https://www.koreaherald.com/article/10815199) — The Korea Herald, 2026-07-21
- [The Korea Times: Personal data of 10,000 diplomats leaked in suspected cyberattack](https://www.koreatimes.co.kr/foreignaffairs/20260721/personal-data-of-10000-diplomats-leaked-in-suspected-cyberattack) — The Korea Times, 2026-07-21
- [The Star (Reuters): South Korea probes diplomatic academy hack, eyes possible North Korea link](https://www.thestar.com.my/news/world/2026/07/21/south-korea-probes-diplomatic-academy-hack-eyes-possible-north-korea-link) — The Star (Reuters), 2026-07-21
- [BleepingComputer: South Korea discloses data breach impacting diplomats worldwide](https://bleepingcomputer.com/news/security/south-korea-discloses-data-breach-impacting-diplomats-worldwide) — BleepingComputer, 2026-07-22
- [Newsis: Police open inquiry into National Diplomatic Academy hack that leaked 10,000 diplomats' records (in Korean)](https://www.newsis.com/view/NISX20260729_0003728159) — Newsis, 2026-07-29
- [Sidae: Privacy commission opens inquiry into Foreign Ministry's late hack report (in Korean)](https://www.sidae.com/article/2026091712504021640) — Sidae, 2026-09-17
- [Dailian: Up to 10,000 diplomats' records leaked, no action against those responsible after seven months (in Korean)](https://www.dailian.co.kr/news/view/1697907) — Dailian, 2026-10-06
- [Asia Today: Foreign Ministry leaks personal data again (in Korean)](https://www.asiatoday.co.kr/kn/view.php?key=20261223010009879) — Asia Today, 2026-12-23
