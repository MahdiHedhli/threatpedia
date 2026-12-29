---
eventId: TP-2026-0473
title: "California Students' Data Copied From an ETS File Transfer Site"
date: 2026-05-22
attackType: "Data Breach"
severity: high
sector: "Education"
geography: "United States"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "instructure-canvas-free-for-teacher-account-compromise-2026"
tags:
  - "educational-testing-service"
  - "california-department-of-education"
  - "education"
  - "student-data"
  - "minors"
  - "data-breach"
  - "compromised-credentials"
  - "third-party-breach"
sources:
  - url: "https://www.cde.ca.gov/nr/in/ets-incident.asp"
    publisher: "California Department of Education"
    publisherType: government
    reliability: R1
    publicationDate: "2026-11-15"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.cde.ca.gov/nr/in/ets-notification.asp"
    publisher: "California Department of Education"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.cde.ca.gov/nr/ne/yr26/yr26rel45.asp"
    publisher: "California Department of Education"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-16"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.cde.ca.gov/nr/in/yr26inltr1002.asp"
    publisher: "California Department of Education"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-02"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://therecord.media/california-warns-all-public-school-students-of-data-breach"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-20"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.securityweek.com/one-compromised-login-exposed-millions-of-california-students-records/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-19"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://insider.govtech.com/california/news/ets-sued-over-data-breach-affecting-current-former-california-students"
    publisher: "Industry Insider California"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-27"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://edsource.org/updates/california-department-of-education-private-testing-company-sued-over-student-data-hack"
    publisher: "EdSource"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-18"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The California Department of Education says an unauthorized party used a compromised login credential to access the ETS file transfer site."
---

## Summary

Educational Testing Service (ETS), the nonprofit that runs California's statewide school tests under a state contract, says someone used a stolen login to copy files of student information from one of its file transfer systems. The copying took place at various times between May 22 and September 18, 2026. ETS identified it on September 25. The California Department of Education (CDE) announced on October 16 that families were being notified.

The files cover students enrolled in California public schools in the three previous school years, as well as others described below. Many are children, and many others are now adults. No official count of affected people was found in searches through December 25, 2026.

According to CDE and ETS, Social Security numbers, passwords, financial details, and information about parents or guardians were not in the files. ETS says its web monitoring has found no evidence that the information was made public. That is the finding of one company's monitoring, and it does not show that the copied files were returned or destroyed.

No attacker has been named.

## Technical Analysis

**How access was gained.** CDE says an unauthorized party used a compromised login credential to reach a secure file transfer protocol (SFTP) site operated by ETS. ETS used the site to exchange statewide testing data with CDE. Neither organization has said how the credential was obtained, whose it was, or whether the account required a second sign-in factor.

**What this was not.** The official notices describe misuse of a valid login. They do not mention a software vulnerability, ransomware, or an intrusion into school district networks or CDE's own systems.

**Types of data involved.** The fields differ from one student to another. CDE lists these categories:

| Category | Examples given by CDE |
|---|---|
| Identity and contact | Name, date of birth, home address |
| School | School, district, grade level, state and local student identifiers |
| Demographic | Gender, race or ethnicity, primary language, country of origin, English learner status |
| Disability and support | Disability and Section 504 status, primary disability type, testing accommodations |
| Program eligibility | Title I, McKinney-Vento, and Military Connected Student programs |
| Testing | English proficiency, test registration, participation, and results |

**Types of data not involved.** CDE lists Social Security, driver's license, and passport numbers, bank and card details, and account passwords.

## Attack Chain

### Stage 1: Credential Compromise

A login for the file transfer site was compromised in a way that has not been disclosed.

### Stage 2: Access With a Valid Account

The intruder signed in with that login, starting by May 22, 2026.

### Stage 3: Repeated Copying

Student files were copied at various times until September 18, 2026.

### Stage 4: Detection

ETS identified the activity on September 25, a week after the last known copying and about four months after the first.

## Impact Assessment

**Who is affected.** CDE describes two groups: students enrolled in California public schools from 2023 to the current school year, and students who left a California school since 2006 without a confirmed transfer to another school. CDE also warns that not receiving a letter does not mean a person was unaffected, for example if their address has changed.

**Numbers.** Three figures appear in coverage, and none is an official victim count:

- More than 5.7 million is the number of students enrolled in California public schools in 2025-26, as reported by CDE. It gives a sense of scale, but the affected group also includes former students.
- About 7 million is an estimate by lawyers for families suing ETS, according to Industry Insider California.
- EdSource wrote that information on more than 7 million students was copied. CDE and ETS have not published that figure.

**Why the data matters.** Birth dates, disability information, and demographic details do not expire and cannot be reset like a password. Children rarely have a reason to check a credit record, so misuse of a child's identity can go unseen for years. Details about a school or a test could also make a fraudulent message to a family more convincing. These are risks, not reported events: the sources consulted describe no confirmed misuse.

**Effect on testing.** CDE told school administrators on October 2 that ETS had halted normal enrollment data processing and paused some testing activities while it checked its systems.

**Legal action.** Two lawsuits were found. One was filed against ETS on October 20 on behalf of two children and a 2026 graduate. The other, a former student's proposed class action, was filed on November 2 in Sacramento Superior Court against ETS and CDE. The claims are unproven. CDE told The Sacramento Bee it would not comment on pending litigation. An ETS spokesperson said the company has a comprehensive security program that outside parties regularly assess, and that it has added monitoring, access controls, and further review.

## Attribution

No person or group has been publicly identified, and The Record reported on October 20 that no hacking group had claimed responsibility. Later searches found no credible claim either.

ETS says it took steps to reduce the risk of public exposure after working with law enforcement and cybersecurity experts. It has not explained what those steps were, and a CDE spokesperson declined to describe them to The Record. No source consulted says that a ransom was demanded or paid.

## Timeline

### 2026-05-22 — First Known Copying

An unauthorized party began copying student files from the ETS site.

### 2026-09-18 — Last Known Copying

The access period given by ETS and CDE ends.

### 2026-09-25 — Detection

ETS identified the unauthorized activity. It disabled the account and took the site offline.

### 2026-10-02 — Schools Informed

CDE wrote to county and district superintendents and charter school administrators. It said the scope was still being determined.

### 2026-10-16 — Public Announcement

CDE announced that ETS had begun notifying students and families, a process expected to run into early November.

### 2026-10-20 — First Lawsuit

A complaint against ETS was filed on behalf of two minors and one adult.

### 2026-11-02 — Second Lawsuit

A former student filed a proposed class action against ETS and CDE.

### 2027-03-19 — Enrollment Deadline

This is the last day CDE gives for enrolling in the free identity protection service.

## Remediation & Mitigation

**What ETS and the state did.** ETS replaced the site with a new one that it says has stronger controls, and hired outside experts. State cybersecurity and technology agencies are assisting. CDE and the State Board of Education are reviewing whether ETS met its data security and contract obligations.

**For families and former students:**

- Start from CDE's own website, linked below, and use only the contact details given there. Be wary of unexpected calls, texts, or e-mails that mention the incident, a school, or a test.
- Affected people can get 24 months of identity protection at no cost and without a credit card. A parent or guardian enrolls a minor. CDE describes an alternative for children who have no Social Security number and for families who prefer not to give one.
- CDE says parents or guardians can request a free credit freeze for a child under 16. Adults can place their own.
- Adults who left a California public school since 2006 should check whether they are covered, even without a letter.

**For schools and organizations that share student data,** these are general practices, not findings about ETS:

- Require multi-factor authentication or restricted keys on file transfer accounts, and limit the networks they can be used from.
- Delete files from transfer sites soon after delivery, so that an exchange point does not become an archive.
- Alert on unusual download volume, times, and source addresses. Repeated copying over four months is the kind of pattern such alerts are meant to catch.
- Set limits in vendor contracts on what is shared and how long it is kept, with particular care for disability and demographic fields.

## Sources & References

- [California Department of Education: Educational Testing Service (ETS) Incident](https://www.cde.ca.gov/nr/in/ets-incident.asp) — California Department of Education, 2026-11-15
- [California Department of Education: Educational Testing Service (ETS) Notification](https://www.cde.ca.gov/nr/in/ets-notification.asp) — California Department of Education, 2026-10-22
- [California Department of Education: ETS Begins Notifying California Students and Families Following Data Security Incident](https://www.cde.ca.gov/nr/ne/yr26/yr26rel45.asp) — California Department of Education, 2026-10-16
- [California Department of Education: Educational Testing Service (ETS) Incident Letter](https://www.cde.ca.gov/nr/in/yr26inltr1002.asp) — California Department of Education, 2026-10-02
- [The Record: California warns all public school students of data stolen in contractor breach](https://therecord.media/california-warns-all-public-school-students-of-data-breach) — The Record, 2026-10-20
- [SecurityWeek: One Compromised Login Exposed Millions of California Students' Records](https://www.securityweek.com/one-compromised-login-exposed-millions-of-california-students-records/) — SecurityWeek, 2026-10-19
- [Industry Insider California: ETS Sued Over Data Breach Affecting Current, Former California Students](https://insider.govtech.com/california/news/ets-sued-over-data-breach-affecting-current-former-california-students) — Industry Insider California, 2026-10-27
- [EdSource: California Department of Education, private testing company sued over student data hack](https://edsource.org/updates/california-department-of-education-private-testing-company-sued-over-student-data-hack) — EdSource, 2026-11-18
