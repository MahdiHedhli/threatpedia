---
eventId: TP-2026-0236
title: "Instructure Canvas Data Breach and ShinyHunters Extortion"
date: 2026-04-29
attackType: data-breach
severity: high
sector: Education & Research
geography: Global
threatActor: ShinyHunters
attributionConfidence: A1
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: dangermouse-bot
generatedDate: 2026-05-29
cves: []
relatedSlugs:
  - shinyhunters
  - hims-hers-shinyhunters-breach-2026
  - fbi-fbijobs-peoplesoft-shinyhunters-breach-2026
tags:
  - instructure
  - canvas
  - free-for-teacher
  - education
  - extortion
  - data-theft
  - shinyhunters
mitreMappings:
  - techniqueId: T1190
    techniqueName: Exploit Public-Facing Application
    tactic: Initial Access
    notes: Instructure says the attacker exploited a flaw involving Free-For-Teacher support tickets and, on May 7, a second Canvas vulnerability.
  - techniqueId: T1491.002
    techniqueName: External Defacement
    tactic: Impact
    notes: BleepingComputer reported that extortion messages replaced the Canvas login pages of about 330 institutions on May 7.
  - techniqueId: T1657
    techniqueName: Financial Theft
    tactic: Impact
    notes: The attackers demanded payment to keep stolen data private. The Record reported that Instructure confirmed a decision to pay.
sources:
  - url: https://www.instructure.com/incident_update
    publisher: Instructure
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-09-29"
    accessDate: "2026-12-24"
    archived: false
  - url: https://status.instructure.com/incidents/9wm4knj2r64z
    publisher: Instructure Status
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-05-06"
    accessDate: "2026-12-24"
    archived: false
  - url: https://fsapartners.ed.gov/knowledge-center/library/electronic-announcements/2026-05-12/technology-security-alert-ongoing-cybersecurity-incident-involving-canvas-learning-management-system
    publisher: Federal Student Aid
    publisherType: government
    reliability: R1
    publicationDate: "2026-05-29"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.ic3.gov/PSA/2026/PSA260515
    publisher: FBI Internet Crime Complaint Center
    publisherType: government
    reliability: R1
    publicationDate: "2026-05-15"
    accessDate: "2026-12-24"
    archived: false
  - url: https://homeland.house.gov/wp-content/uploads/2026/05/2026.05.11-Homeland-to-Instructure-Holdings-Inc.pdf
    publisher: U.S. House Committee on Homeland Security
    publisherType: government
    reliability: R1
    publicationDate: "2026-05-11"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.bleepingcomputer.com/news/security/canvas-login-portals-hacked-in-mass-shinyhunters-extortion-campaign/
    publisher: BleepingComputer
    publisherType: media
    reliability: R2
    publicationDate: "2026-05-07"
    accessDate: "2026-12-24"
    archived: false
  - url: https://cyberscoop.com/canvas-instructure-data-theft-extortion-the-com/
    publisher: CyberScoop
    publisherType: media
    reliability: R2
    publicationDate: "2026-05-11"
    accessDate: "2026-12-24"
    archived: false
  - url: https://therecord.media/instructure-pays-ransom-canvas-incident-congress-investigation
    publisher: The Record
    publisherType: media
    reliability: R2
    publicationDate: "2026-05-12"
    accessDate: "2026-12-24"
    archived: false
  - url: https://krebsonsecurity.com/2026/12/alleged-shinyhunters-members-indicted-as-murder-for-hire-details-emerge/
    publisher: KrebsOnSecurity
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-21"
    accessDate: "2026-12-24"
    archived: false
---

## Summary

In late April 2026, attackers broke into Canvas, the online learning platform made by Instructure, and stole data about its users. Instructure detected them on April 29. On May 7 the same attackers got in again through a second flaw and put extortion messages on Canvas login pages. Instructure took Canvas offline, which disrupted schools shortly before final exams. The company says no further data was taken that day.

Instructure says the stolen data includes usernames, email addresses, course names, enrollment information, and messages between users. An early notice also listed student ID numbers, and said there was no evidence that passwords, dates of birth, government identifiers, or financial information were involved. The company says course content, submitted work, and login credentials were not compromised.

ShinyHunters claimed the attack. The group said it took 275 million records from 8,809 schools and school systems. **Those are the attackers' figures.** Instructure has not said how many institutions were affected. On May 11, Instructure said it had reached an agreement with the attackers, that the data had been returned, and that it had received confirmation that the data was destroyed.

## Technical Analysis

Instructure says the attacker used a Free-For-Teacher account in both intrusions. These were free Canvas accounts for individual teachers, outside the managed systems that schools pay for. The first intrusion exploited a flaw involving Free-For-Teacher support tickets. The second used a different Canvas vulnerability. Instructure has not published technical details or CVE numbers for either.

The effect was not limited to teachers with free accounts. The data belonged to users at institutions that use Canvas. Instructure's later updates list the kinds of data under review as user and provisioning data, user reports, and messages. ShinyHunters told BleepingComputer that it had collected the data through Canvas export features and programming interfaces.

Instructure says its Parchment product was not affected.

## Attack Chain

### Stage 1: Access Through Free-For-Teacher

The attacker used a Free-For-Teacher account and a flaw involving support tickets to gain access to Canvas.

### Stage 2: Data Theft

The attacker took user data and messages. Instructure detected unauthorized activity on April 29 and says it cut off access immediately.

### Stage 3: Extortion

ShinyHunters demanded payment to keep the data private. CyberScoop reported that a first deadline passed on May 6 without payment.

### Stage 4: Second Intrusion and Defacement

On May 7 the attacker used a second vulnerability to change the pages that some users saw. BleepingComputer reported that extortion messages appeared on the login pages of about 330 institutions for roughly 30 minutes. They told schools to make contact by May 12. Instructure says it detected and stopped the attack about 10 minutes after it began.

## Impact Assessment

Canvas was taken offline on May 7 and was fully back by May 9, according to Instructure. The Record reported that the outage affected millions of students.

The main lasting risk is misuse of the stolen data. The FBI warned that it could make phishing messages more convincing, because attackers could refer to real courses and people. It also warned that ShinyHunters pressures victims with threatening calls and texts, and in some cases with false emergency reports to police.

**Accounts of a ransom payment differ.** Instructure's own page describes an agreement and does not mention a payment or an amount. The Record nevertheless reported on May 12 that the company had confirmed a decision to pay, while CyberScoop noted that it had not clearly said so. In December, KrebsOnSecurity reported that Instructure had later acknowledged paying an undisclosed sum through a third party. Instructure acknowledged that there is never complete certainty when dealing with criminals.

## Attribution

ShinyHunters claimed the attack and signed the messages on the login pages. The chairman of the House Homeland Security Committee attributed both intrusions to the group in a May 11 letter to Instructure. The FBI and Federal Student Aid were more cautious: their alerts name ShinyHunters and say that it claimed the attack. Instructure refers only to a criminal threat actor and says the same one carried out both intrusions.

A U.S. indictment of two alleged ShinyHunters members, unsealed in December 2026, covers alleged crimes from 2020 to 2025. It predates this attack.

## Timeline

### 2026-04-29 — First Intrusion Detected

Instructure detects unauthorized activity in Canvas, revokes access, and brings in outside investigators.

### 2026-05-01 — Public Disclosure

Instructure reports a cybersecurity incident on its status page. The next day it says it believes the incident is contained and lists the data that may be involved.

### 2026-05-07 — Second Intrusion

The attacker changes Canvas login pages. Instructure takes the platform offline.

### 2026-05-09 — Canvas Restored

Instructure says Canvas is fully back online. Free-For-Teacher stays disabled.

### 2026-05-11 — Agreement Announced

Instructure says it has reached an agreement with the attacker that covers all affected customers. The House Homeland Security Committee asks the company for a briefing by May 21.

### 2026-05-12 — Federal Student Aid Alert

Federal Student Aid publishes guidance for schools. It is updated on May 29.

### 2026-05-15 — FBI Alert

The FBI publishes an alert about ShinyHunters and the attack.

### 2026-06-08 — Free-For-Teacher Ended

Instructure says it has permanently discontinued Free-For-Teacher.

### 2026-09-29 — Data Review Complete

Instructure says its review of the stolen data is finished and that it will tell institutions when their files are ready. Delivery had been planned for July but was paused over a security problem in the file-sharing product it planned to use.

## Remediation & Mitigation

For schools that use Canvas:

- Require multi-factor authentication on all accounts, including those of students and faculty, as Federal Student Aid advises.
- Rotate API keys and the credentials used by connected tools and single sign-on.
- Review logs for unusual activity, especially from April 25 to May 8, 2026.
- Remove or disable free or teacher-created accounts that the school does not manage.
- Name a security contact in the Canvas account settings, so that Instructure can deliver the school's data.

For students, parents, and staff:

- Do not pay or reply to anyone who claims to have your data.
- Check urgent messages about courses, grades, or financial aid by contacting the school another way.
- Report threats to the FBI at ic3.gov.

Correction, 2026-12-24: this page used to say that only a subset of Free-For-Teacher accounts was affected, and it left out the stolen messages. Instructure says messages were taken, and the breach reached users at institutions that use Canvas.

## Sources & References

- [Instructure: Security Incident Update & FAQs](https://www.instructure.com/incident_update) — Instructure, 2026-09-29
- [Instructure Status: Confirmed Security Incident](https://status.instructure.com/incidents/9wm4knj2r64z) — Instructure Status, 2026-05-06
- [Federal Student Aid: Technology Security Alert – Ongoing Cybersecurity Incident Involving the Canvas Learning Management System](https://fsapartners.ed.gov/knowledge-center/library/electronic-announcements/2026-05-12/technology-security-alert-ongoing-cybersecurity-incident-involving-canvas-learning-management-system) — Federal Student Aid, 2026-05-29
- [FBI Internet Crime Complaint Center: ShinyHunters: Cyber Criminal Group Attacks Learning Management System](https://www.ic3.gov/PSA/2026/PSA260515) — FBI Internet Crime Complaint Center, 2026-05-15
- [U.S. House Committee on Homeland Security: 2026.05.11 Homeland to Instructure Holdings Inc](https://homeland.house.gov/wp-content/uploads/2026/05/2026.05.11-Homeland-to-Instructure-Holdings-Inc.pdf) — U.S. House Committee on Homeland Security, 2026-05-11
- [BleepingComputer: Canvas login portals hacked in mass ShinyHunters extortion campaign](https://www.bleepingcomputer.com/news/security/canvas-login-portals-hacked-in-mass-shinyhunters-extortion-campaign/) — BleepingComputer, 2026-05-07
- [CyberScoop: Instructure claims hackers returned stolen Canvas data after an extortion standoff](https://cyberscoop.com/canvas-instructure-data-theft-extortion-the-com/) — CyberScoop, 2026-05-11
- [The Record: Instructure pays ransom after Canvas incident as Congress announces investigation](https://therecord.media/instructure-pays-ransom-canvas-incident-congress-investigation) — The Record, 2026-05-12
- [KrebsOnSecurity: Alleged ShinyHunters Members Indicted as Murder-for-Hire Details Emerge](https://krebsonsecurity.com/2026/12/alleged-shinyhunters-members-indicted-as-murder-for-hire-details-emerge/) — KrebsOnSecurity, 2026-12-21
