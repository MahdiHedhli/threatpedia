---
eventId: "TP-2026-0538"
title: "Frontline Education Data Breach (US School Staff and Students)"
date: 2026-08-14
attackType: "Data Breach"
severity: high
sector: "Education"
geography: "United States"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: "draft_ai"
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "instructure-canvas-free-for-teacher-account-compromise-2026"
  - "florida-education-department-student-aid-breach-2026"
tags:
  - "education"
  - "k-12"
  - "data-breach"
  - "social-security-numbers"
  - "student-data"
  - "third-party-risk"
  - "united-states"
sources:
  - url: "https://www.frontlineeducation.com/news/frontline-education-notice-of-data-breach/"
    publisher: "Frontline Education"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-26"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.frontlineeducation.com/news/information-and-support-regarding-recent-cybersecurity-notifications/"
    publisher: "Frontline Education"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-27"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.iowaattorneygeneral.gov/media/cms/10262026_Frontline_Education_8EB4EC32AE045.pdf"
    publisher: "Iowa Attorney General"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-26"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://oag.ca.gov/ecrime/databreach/reports/sb24-631925"
    publisher: "California Attorney General"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-26"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://consumer.sc.gov/identity-theft-unit/security-breach-notices"
    publisher: "South Carolina Department of Consumer Affairs"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.pgcps.org/offices/information-technology/frontline-education-incident"
    publisher: "Prince George's County Public Schools"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-26"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.securityweek.com/3-million-people-hit-by-frontline-education-data-breach/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-09"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.securityweek.com/frontline-education-data-breach-impacts-over-1-3-million/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-03"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://fortworthweekly.news/article/school-software-breach-exposed-fort-worth-isd-employee-data-district-says"
    publisher: "Fort Worth Weekly"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-09"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://cybernews.com/news/hackers-breach-school-tech-giant-serving-50-million-students-nationwide/"
    publisher: "Cybernews"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-27"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://dockets.justia.com/docket/pennsylvania/paedce/2:2026cv07630/663173"
    publisher: "Justia"
    publisherType: community
    reliability: R2
    publicationDate: "2026-10-05"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://dockets.justia.com/docket/pennsylvania/paedce/2:2026cv07706/663330"
    publisher: "Justia"
    publisherType: community
    reliability: R2
    publicationDate: "2026-10-07"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: possible
    evidence: "Frontline says a vulnerability in a third-party software product allowed unauthorized access to part of its environment. It has not named the product or said whether it faced the internet."
---

## Summary

Frontline Education, a Pennsylvania company that sells administration software to US school districts, had personal data on school staff and students stolen in August 2026. The intruder used a vulnerability in a third-party software product that Frontline has not named. The company says unauthorized activity began on August 14 and ended on August 15.

Two Frontline products were involved: Frontline Central, used to manage employees, and School Health Management, used for student nursing records. Depending on the person, the data included Social Security numbers, dates of birth, driver's license and passport numbers, Medicaid IDs, and student IDs.

Frontline told the Indiana Attorney General's Office that 3,085,266 people were affected, SecurityWeek reported on November 9. The company's own public notices give no total. Frontline says it is not aware of any misuse of the data.

## Technical Analysis

**Cause.** Frontline's letter to the Iowa Attorney General says its security team identified a vulnerability in third-party software on August 14, the same day unauthorized access began. The flaw gave access to part of the company's environment. The letter does not give a CVE number, a vendor name, or the way the flaw was used, so other users of the same software cannot tell from it whether they are exposed.

**What was taken.** On September 23, Frontline determined that the intruder had acquired personal information. The company's notices list these data types:

- Social Security numbers and dates of birth;
- driver's license, passport, and other government identification numbers;
- Medicaid IDs;
- student IDs.

Texas districts also mentioned names, home addresses, and email addresses. The mix differs by person and by district. Some districts had only staff data involved. Prince George's County Public Schools in Maryland and Waco Independent School District in Texas both said that Frontline had told them their student data was not included.

**School networks.** Prince George's County said its own servers and network were not affected. The data was held in Frontline's environment.

## Attack Chain

Only an outline is public.

### Stage 1: Initial Access

The intruder exploited the third-party software flaw on August 14, 2026.

### Stage 2: Data Access and Theft

Data linked to the two products was acquired by August 15, the last day of activity that Frontline saw.

### Stage 3: Aftermath

Frontline fixed the flaw. No public claim of responsibility was known when SecurityWeek reported on November 9. The company's notices do not say whether there was an extortion demand.

## Impact Assessment

**Counts and who gave them**

| Figure | Owner | Scope |
|---|---|---|
| 3,085,266 | Frontline's filing in Indiana, reported by SecurityWeek | All affected people |
| 1,298,917 | SecurityWeek's sum of five state filings | Massachusetts, New Hampshire, South Carolina, Texas, Vermont |
| 493,535 | South Carolina Department of Consumer Affairs | South Carolina residents |

The smaller figures are partial counts and should not be added to the national total.

**Districts.** Cybernews listed local figures, including about 45,000 people potentially affected in Killeen, Texas, almost 17,000 current and former students in Greenwood, South Carolina, and more than 1,600 people in Methuen, Massachusetts. Frontline has not published the number of affected districts.

**Delay.** Waco ISD said Frontline first informed it on October 1, about seven weeks after the intrusion. Individual notices began around October 26. During that time, most affected people had no warning that their Social Security numbers might be in someone else's hands.

**Children.** Identity theft involving a child can go unnoticed for years because few families check a child's credit record. The health product also holds nursing documentation. Frontline's notices list Medicaid IDs but do not list medical notes among the stolen data.

**Lawsuits.** A lawsuit, Brooks v. Frontline Technologies Group LLC, was filed on October 5 in the US District Court for the Eastern District of Pennsylvania. A second suit, Grant et al., followed in the same court on October 7. The claims have not been proven.

## Attribution

No one has been named as responsible. SecurityWeek wrote on November 9 that no known cybercrime group appeared to have claimed the attack. Frontline says it informed law enforcement; Prince George's County described this as coordination with federal law enforcement.

## Timeline

### 2026-08-14 — Access Begins

The intruder enters part of Frontline's environment. The company identifies the vulnerability the same day.

### 2026-08-15 — Last Unauthorized Activity

Frontline sees no further intruder activity after this date.

### 2026-09-23 — Data Theft Established

Frontline determines that personal information was acquired.

### 2026-10-01 — District Told

Waco ISD receives its first notice from Frontline, according to local reporting.

### 2026-10-05 — First Lawsuit in the Sources Reviewed

The Brooks case is filed in the Eastern District of Pennsylvania.

### 2026-10-26 — Public Notice

Frontline publishes its notice, files with state authorities, and starts notifying individuals.

### 2026-10-27 — South Carolina Count

The state records 493,535 affected residents.

### 2026-11-09 — Total Reported

SecurityWeek reports the figure of 3,085,266 from the Indiana filing. No higher official figure was found as of December 25.

## Remediation & Mitigation

**Frontline's measures.** The company says it fixed the vulnerability, hired an independent security firm, added controls, and improved monitoring. It considers the investigation closed.

**Affected people.**

- Adults in the US can enroll in two years of free credit monitoring through TransUnion. Frontline's sample letter gives January 31, 2027 as the deadline, but an attachment says 90 days from the letter date. Enrolling before the earlier date avoids the conflict.
- Minors are offered free cyber monitoring. Parents can also ask the three credit bureaus to freeze a child's credit file.
- A credit freeze is free and blocks most new accounts opened in a person's name.
- Frontline and TransUnion say they will not ask for payment for these services. Use the contact details in the letter or on Frontline's website, not a link in an unexpected message.

**School districts.** As general practice, districts should ask vendors which data fields they store and for how long, remove Social Security numbers that are no longer needed, and set a deadline for breach notices in contracts. Districts should also request a written list of affected people and data types so that they can answer questions from families and staff.

**Software vendors.** Keep an inventory of third-party components in production, restrict what each can reach, and alert on unusual bulk reads. These steps are general and are not findings from this investigation.

## Sources & References

- [Frontline Education: Frontline Education Notice of Data Breach](https://www.frontlineeducation.com/news/frontline-education-notice-of-data-breach/) — Frontline Education, 2026-10-26
- [Frontline Education: Cybersecurity Incident Information](https://www.frontlineeducation.com/news/information-and-support-regarding-recent-cybersecurity-notifications/) — Frontline Education, 2026-10-27
- [Iowa Attorney General: Notice of security event filed for Frontline Education](https://www.iowaattorneygeneral.gov/media/cms/10262026_Frontline_Education_8EB4EC32AE045.pdf) — Iowa Attorney General, 2026-10-26
- [California Attorney General: Submitted Breach Notification Sample](https://oag.ca.gov/ecrime/databreach/reports/sb24-631925) — California Attorney General, 2026-10-26
- [South Carolina Department of Consumer Affairs: Security Breach Notices](https://consumer.sc.gov/identity-theft-unit/security-breach-notices) — South Carolina Department of Consumer Affairs, 2026-12-22
- [Prince George's County Public Schools: Frontline Education Incident](https://www.pgcps.org/offices/information-technology/frontline-education-incident) — Prince George's County Public Schools, 2026-10-26
- [SecurityWeek: Over 3 Million People Hit by Frontline Education Data Breach](https://www.securityweek.com/3-million-people-hit-by-frontline-education-data-breach/) — SecurityWeek, 2026-11-09
- [SecurityWeek: Frontline Education Data Breach Impacts Over 1.3 Million](https://www.securityweek.com/frontline-education-data-breach-impacts-over-1-3-million/) — SecurityWeek, 2026-11-03
- [Fort Worth Weekly: School software breach exposed Fort Worth ISD employee data, district says](https://fortworthweekly.news/article/school-software-breach-exposed-fort-worth-isd-employee-data-district-says) — Fort Worth Weekly, 2026-10-09
- [Cybernews: Hackers breach school tech giant serving 50 million students nationwide](https://cybernews.com/news/hackers-breach-school-tech-giant-serving-50-million-students-nationwide/) — Cybernews, 2026-10-27
- [Justia: BROOKS v. FRONTLINE TECHNOLOGIES GROUP LLC 2:2026cv07630](https://dockets.justia.com/docket/pennsylvania/paedce/2:2026cv07630/663173) — Justia, 2026-10-05
- [Justia: GRANT et al v. FRONTLINE TECHNOLOGIES GROUP LLC 2:2026cv07706](https://dockets.justia.com/docket/pennsylvania/paedce/2:2026cv07706/663330) — Justia, 2026-10-07
