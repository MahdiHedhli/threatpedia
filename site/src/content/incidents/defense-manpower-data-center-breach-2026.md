---
eventId: "TP-2026-0390"
title: "Defense Manpower Data Center Personnel Records Breach (2025–2026)"
date: 2026-07-16
attackType: "Data Breach"
severity: critical
sector: "Government"
geography: "United States"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-23
cves: []
relatedSlugs:
  - "us-office-personnel-management-breach-2015"
  - "fbi-fbijobs-peoplesoft-shinyhunters-breach-2026"
tags:
  - "defense-manpower-data-center"
  - "dmdc"
  - "department-of-defense"
  - "data-breach"
  - "personnel-records"
  - "social-security-numbers"
  - "file-sharing"
  - "military"
  - "government"
sources:
  - url: "https://response.idx.us/DMDC/"
    publisher: "IDX"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-23"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://storage.courtlistener.com/recap/gov.uscourts.dcd.297816/gov.uscourts.dcd.297816.1.0.pdf"
    publisher: "CourtListener"
    publisherType: community
    reliability: R2
    publicationDate: "2026-10-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.oversight.gov/sites/default/files/documents/reports/2026-07/DOWIG-2026-097_REDACTED_SECURE.pdf"
    publisher: "Department of War Office of Inspector General"
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.dodig.mil/reports.html/Article/1483069/followup-audit-the-defense-enrollment-eligibility-reporting-system-security-pos/"
    publisher: "Department of Defense Office of Inspector General"
    publisherType: government
    reliability: R1
    publicationDate: "2018-03-30"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.militarytimes.com/news/pentagon-congress/2026/09/24/military-personnel-data-exposed-in-breach-agency-warns/"
    publisher: "Military Times"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://federalnewsnetwork.com/defense-main/2026/09/more-than-3-million-people-affected-by-military-data-breach/"
    publisher: "Federal News Network"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-28"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://abc7ny.com/story/pentagon-news-breach-exposed-sensitive-data-3-million-people/19888280/"
    publisher: "ABC News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-29"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://time.com/article/2026/09/29/pentagon-department-defense-manpower-data-center-breach-personnel-information/"
    publisher: "TIME"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-29"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/pentagon-personnel-agency-data-breach-impacts-3-million-people/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-29"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/hackers-breach-pentagon-human-resources-management-system-steal-data-of-nearly-3-million-people/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.stripes.com/theaters/us/2026-10-22/5-million-lawsuit-pentagon-data-breach-23231931.html"
    publisher: "Stars and Stripes"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-22"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: possible
    evidence: "Military Times and BleepingComputer reported that a vulnerability in a DMDC file-sharing system let unauthorized users reach files on a server. The sources do not say whether the system faced the internet or how the flaw was used."
  - techniqueId: "T1213"
    techniqueName: "Data from Information Repositories"
    tactic: "Collection"
    attack-version: "v19"
    confidence: possible
    evidence: "DMDC says unauthorized users accessed files holding unencrypted personal information on a file-sharing server. The letter does not say whether files were copied out."
---

## Summary

The Defense Manpower Data Center (DMDC), the Pentagon agency that keeps personnel records for the US military, found a vulnerability in one of its file-sharing systems on July 16, 2026. Its review concluded that a small number of unauthorized users had accessed files on a server holding unencrypted personal information at some point between October 2025 and the day of discovery.

A Pentagon official told TIME that about 2.76 million living people and 294,000 deceased people were affected, a little over 3 million in total. The notification letter says the exposed data included the recipient's Social Security number and at least one other identifier. Some files also described military jobs.

Letters dated September 18 went out by mail, about two months after discovery. Military Times made the breach public on September 24. The Pentagon has not said who the unauthorized users were, which product was involved, or whether files were copied. It said it had seen no sign of misuse. A proposed class action filed on October 20 by two Marines, one of them a veteran, alleges that the data was stolen and misused.

## Technical Analysis

**What DMDC has disclosed.** The account comes mainly from the notification letter, which is reproduced in the court complaint, and from officials who spoke to reporters without being named. The letter describes a "security vulnerability" in a DMDC file-sharing system, says the agency patched it and restored the system, and says later analysis found the unauthorized access. No CVE, vendor, or product has been linked to the breach in the sources reviewed.

**Length of access.** The letter gives a window, October 2025 to July 16, 2026, and no first date of access. The window is about nine months. The sources do not say whether access was continuous or how often files were accessed.

**Unencrypted files.** The letter states that the personal information on the server was not encrypted. An official declined to tell Federal News Network why it had been stored that way.

**Accessed or stolen.** BleepingComputer reported that hackers stole the records. The letter says only that files were accessed. The class action complaint criticizes the notice for not saying whether data left the system, yet also alleges that it was copied out and is probably being sold. The Pentagon has not confirmed theft in the sources reviewed.

**Which system.** DMDC runs large identity databases, including the Defense Enrollment Eligibility Reporting System (DEERS). The letter refers to a file-sharing server. No source reviewed says that DEERS itself was entered.

## Attack Chain

### Stage 1: Access through the file-sharing system

Unauthorized users reached the server at an unspecified time from October 2025 onward. Military Times and BleepingComputer reported that a vulnerability in the file-sharing system let them in. The letter excerpt in the complaint describes the vulnerability and the access but does not explain how the flaw was used or whether valid accounts were involved.

### Stage 2: Access to personnel files

The users accessed files containing unencrypted personal information. DMDC has not said how many files were involved or whether they were downloaded.

### Stage 3: Discovery and patching

DMDC found the vulnerability on July 16, 2026, patched the system, and began incident response. It has not said how the flaw came to light.

The Pentagon has not described any later stage, and no extortion demand or movement to other systems has been reported in the sources reviewed. The complaint alleges that one plaintiff's information appeared on the dark web, but that has not been independently confirmed.

## Impact Assessment

**People affected.** The counts in circulation come from different speakers:

| Figure | Source |
|---|---|
| About 4 million possibly affected | Two people familiar with the incident, to Military Times, September 24 |
| More than 3 million: about 2.8 million living and 294,000 deceased | Pentagon official, to Federal News Network, September 28 |
| 2.76 million living and about 294,000 deceased | Officials, to ABC News and TIME, September 29 |

The first figure was an early estimate given before officials supplied a count. The other two agree after rounding. The letter itself gives no total.

**Data exposed.** The letter lists a Social Security number plus one or more of the following: name, date of birth, contact information, sex, race, and military personnel information such as occupational specialty. The combination varies by person.

**Who is included.** DMDC holds more than 60 million records on service members, civilian employees, contractors, retirees, veterans, and family members. That is the size of its holdings, not of the breach. The Pentagon has not broken down the 3 million by category, and an official declined to tell Federal News Network whether they belonged to a particular group.

**Security risk.** ABC News reported that the scope and sensitivity of the data could raise national security concerns, noting that files described people's jobs. For individuals, a Social Security number combined with service details can support identity theft and convincing impersonation of military or benefits offices.

**Litigation.** *Edwards et al. v. United States Department of War*, No. 1:26-cv-03667, was filed in federal court in Washington, DC. It alleges a violation of the Privacy Act of 1974 through inadequate safeguards. The plaintiffs report fraudulent charges of $317.91 and $271.19 and more unwanted calls or email, which the complaint presents as misuse of the exposed data. These are allegations: no ruling on them was found, and the sources reviewed offer no independent evidence of the link. Stars and Stripes reported that the suit seeks $5 million. The complaint cites that sum as the threshold for federal class action jurisdiction and asks for actual and statutory damages without naming an amount. Defense officials declined to comment to the newspaper because of the litigation.

## Attribution

No actor has been identified. Officials declined to say who accessed the files or whether the access was intentional, according to Federal News Network. SecurityWeek found no known cybercrime group claiming responsibility as of September 29, 2026. No later claim, arrest, or government attribution had been found as of December 24, 2026.

The disclosure came in the same weeks as the theft of FBI personnel data claimed by ShinyHunters. News reports covered the two together, but none of the sources reviewed connects them.

## Timeline

### 2018-03-30 — Earlier audit of DMDC

The Defense Department's inspector general reports that DMDC had carried out 28 of 32 recommendations from a 2012 review of DEERS security, leaving four open.

### 2025-10 — Start of the access window

The earliest month in which DMDC says unauthorized users accessed files. No day is given.

### 2026-07-16 — Vulnerability discovered

DMDC finds the flaw, patches the file-sharing system, and starts its response.

### 2026-09-18 — Notification letters dated

The letters describe the breach and offer 12 months of credit monitoring. The complaint says both plaintiffs received theirs that day, but elsewhere says affected people were not notified until late September or early October.

### 2026-09-24 — First public report

Military Times reports on the letter after two defense officials confirm that it is authentic.

### 2026-09-28 — Pentagon official gives a count

Federal News Network reports more than 3 million people affected. ABC News and TIME publish the 2.76 million and 294,000 figures the next day.

### 2026-10-20 — Lawsuit filed

Two Marines, one serving and one a veteran, sue on behalf of a proposed class of affected people.

## Remediation & Mitigation

DMDC says it patched the system on discovery, followed privacy and cybersecurity incident procedures, and is assessing how to strengthen the system. It is paying for 12 months of credit monitoring and identity restoration through IDX.

For people who received a letter:

- Enroll through the DMDC page run by IDX. BleepingComputer reported an enrollment deadline of August 19, 2027. TIME listed the IDX telephone number for the incident as 1-855-744-4556.
- Consider a free credit freeze with Equifax, Experian, and TransUnion. IDX notes that a freeze does not prevent enrollment but must be lifted temporarily to activate credit monitoring.
- Treat unexpected calls or messages that cite service details with caution, and contact the agency through a known number or site.
- Report suspected identity theft to local police and, once enrolled, to IDX.

**Inspector general findings.** An advisory dated July 16, 2026 said the department's information security program remained ineffective for fiscal year 2025, with officials unable to show effective operation for 14 of 20 core metrics. Much of the public version is redacted. The unredacted text does not mention DMDC, and it is not a finding about this breach. The 2018 audit did concern DMDC, but it covered DEERS and not the file-sharing system.

As general practice, organizations that exchange sensitive files can:

- Keep an inventory of file-transfer and file-sharing servers and patch them on a short schedule.
- Encrypt files that contain identity numbers, and delete them from exchange servers once they have been delivered.
- Limit each account to the files it needs, and review accounts regularly.
- Send file access logs to a separate system and alert on unfamiliar accounts, unusual source addresses, and bulk downloads.

No indicators of compromise have been published in the sources reviewed.

## Sources & References

- [IDX: Defense Manpower Data Center](https://response.idx.us/DMDC/) — IDX, 2026-12-23
- [CourtListener: Class Action Complaint, Edwards et al. v. United States Department of War](https://storage.courtlistener.com/recap/gov.uscourts.dcd.297816/gov.uscourts.dcd.297816.1.0.pdf) — CourtListener, 2026-10-20
- [Department of War Office of Inspector General: Management Advisory: The DoW's FY 2025 Compliance with the Federal Information Security Modernization Act of 2014](https://www.oversight.gov/sites/default/files/documents/reports/2026-07/DOWIG-2026-097_REDACTED_SECURE.pdf) — Department of War Office of Inspector General, 2026-07-16
- [Department of Defense Office of Inspector General: Followup Audit: The Defense Enrollment Eligibility Reporting System Security Posture](https://www.dodig.mil/reports.html/Article/1483069/followup-audit-the-defense-enrollment-eligibility-reporting-system-security-pos/) — Department of Defense Office of Inspector General, 2018-03-30
- [Military Times: Military personnel data exposed in breach, agency warns](https://www.militarytimes.com/news/pentagon-congress/2026/09/24/military-personnel-data-exposed-in-breach-agency-warns/) — Military Times, 2026-09-24
- [Federal News Network: More than 3 million people affected by military data breach](https://federalnewsnetwork.com/defense-main/2026/09/more-than-3-million-people-affected-by-military-data-breach/) — Federal News Network, 2026-09-28
- [ABC News: Pentagon breach exposed sensitive data on nearly 3 million people](https://abc7ny.com/story/pentagon-news-breach-exposed-sensitive-data-3-million-people/19888280/) — ABC News, 2026-09-29
- [TIME: What to Know About the Pentagon Breach Affecting Millions](https://time.com/article/2026/09/29/pentagon-department-defense-manpower-data-center-breach-personnel-information/) — TIME, 2026-09-29
- [SecurityWeek: Pentagon Personnel Agency Data Breach Impacts 3 Million People](https://www.securityweek.com/pentagon-personnel-agency-data-breach-impacts-3-million-people/) — SecurityWeek, 2026-09-29
- [BleepingComputer: Hackers stole Pentagon personnel records of over 3 million people](https://www.bleepingcomputer.com/news/security/hackers-breach-pentagon-human-resources-management-system-steal-data-of-nearly-3-million-people/) — BleepingComputer, 2026-10-01
- [Stars and Stripes: Lawsuit seeks $5 million over Pentagon data breach](https://www.stripes.com/theaters/us/2026-10-22/5-million-lawsuit-pentagon-data-breach-23231931.html) — Stars and Stripes, 2026-10-22
