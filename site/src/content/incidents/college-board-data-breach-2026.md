---
eventId: "TP-2026-0548"
title: "College Board Breach Exposes User Account Data and Halts CSS Profile"
date: 2026-11-26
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
  - "artex-agentic-framework-intrusion-wave-2026"
  - "ets-california-student-data-theft-2026"
tags:
  - "college-board"
  - "sat"
  - "css-profile"
  - "education"
  - "student-data"
  - "financial-aid"
  - "password-reset"
  - "account-takeover"
  - "artex"
sources:
  - url: "https://newsroom.collegeboard.org/securityupdate"
    publisher: "College Board"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-18"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://newsroom.collegeboard.org/securityupdate/faq/general"
    publisher: "College Board"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-18"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://newsroom.collegeboard.org/securityupdate/faq/students-families"
    publisher: "College Board"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-10"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://newsroom.collegeboard.org/securityupdate/faq/institutions"
    publisher: "College Board"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-18"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://financialaid.washu.edu/updates-on-the-css-profile-outage/"
    publisher: "Washington University in St. Louis"
    publisherType: community
    reliability: R1
    publicationDate: "2026-12-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/college-board-confirms-data-breach-after-unauthorized-password-changes/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-28"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://therecord.media/cyberattack-college-board-ai"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-30"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.chronicle.com/article/what-we-know-about-the-ai-hack-thats-disrupting-college-admissions-deadlines"
    publisher: "The Chronicle of Higher Education"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-30"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.malwarebytes.com/blog/news/2026/11/hackers-trigger-password-resets-in-college-board-breach"
    publisher: "Malwarebytes"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-11-30"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.yahoo.com/news/us/articles/college-board-data-breach-puts-193050789.html"
    publisher: "Yahoo News"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-02"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://openclassactions.com/lawsuits/data-breaches/college-board-data-breach-class-action-lawsuit.php"
    publisher: "OpenClassActions"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-03"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: probable
    evidence: "BleepingComputer reports that, according to College Board, the attackers found a vulnerability in the sign-up page for professional accounts."
---

## Summary

College Board, the US nonprofit behind the SAT and Advanced Placement (AP) exams, disclosed on November 27, 2026 that intruders had reached some user accounts and products. They got into the systems used to create accounts and to submit the CSS Profile, an application for college financial aid. They could see basic account information, including names and email addresses, and in some cases they started password resets.

College Board has not said how many people are affected. It told BleepingComputer that the breach concerns only a small portion of its users. Many of those users are high school students, so some of the people affected are likely to be minors.

The attack took the CSS Profile offline days before financial aid deadlines. As of the update of December 18, College Board expected to reopen it to students by January 15, 2027. Its review of whether personal information was affected was still under way.

College Board says it has no evidence of improper access to its store of test scores and exam content.

## Technical Analysis

College Board's own notice names the affected systems but not the way in. BleepingComputer, citing the organization, reported that the attackers used AI-powered tools to find a vulnerability in the sign-up page for professional accounts. Those accounts belong to education staff. No technical description of the flaw has been published.

According to BleepingComputer, College Board also said that a third-party vendor that stores submitted financial aid information had a separate breach at the same time, and that the two are believed to be linked. The vendor was not named. College Board's public updates and general FAQ do not mention a vendor, so this point rests on one report.

**Use of AI tools.** College Board calls its finding preliminary: it says the activity involved AI tools recently used against other major institutions. Its spokesperson told NPR that the incident "has the markings of being facilitated by ARTEX," according to The Record. ARTEX is an open-source penetration testing framework that many unrelated actors have used, as described in the [ARTEX intrusion wave](/campaigns/artex-agentic-framework-intrusion-wave-2026/). College Board has not published evidence for the link, and its FAQ does not name the tool.

## Attack Chain

### Stage 1: Entry through account systems

The intruders reached the systems used to create new accounts. The reported route is a flaw in the sign-up page for professional accounts. The date of first access has not been disclosed.

### Stage 2: Access to account information

They could view basic account information for some users. Names and email addresses have been confirmed.

### Stage 3: Password resets

For some accounts, the intruders started password resets. Reports of emails saying that a password had been changed appeared on Thanksgiving, November 26. BleepingComputer describes one such email that arrived the day before. According to Malwarebytes, these messages brought the incident to light.

### Stage 4: Access to CSS Profile systems

The systems for submitting CSS Profile applications were also reached. College Board has not said whether submitted applications were viewed or copied.

## Impact Assessment

**People affected.** No count has been published by College Board, and none of the sources reviewed gives one. Two other figures describe size but not harm: The Chronicle of Higher Education says more than 400,000 students a year use the CSS Profile to seek aid from 250 colleges, and College Board says about 300,000 students took the SAT on December 5.

**Data.**

- Confirmed: basic account information for some users, including names and email addresses.
- Not settled: whether financial aid data was affected. Malwarebytes notes that the CSS Profile and the related document service handle Social Security numbers, income, assets, and tax documents. That is what the systems hold, not a finding that it was taken.
- No evidence of access, according to College Board: test scores and exam content.

**Financial aid.** The CSS Profile and IDOC, the service for sending supporting documents, went offline. College Board waived all student fees for the CSS Profile for the rest of the aid cycle. Applications submitted on or before November 22 are expected to reach colleges on January 4. Students who had started but not submitted one by that date must begin again.

Colleges changed their own schedules. Washington University in St. Louis, for example, asked applicants in its second early decision round to send every document except the CSS Profile by January 11 and said it would set a new date for the form after it reopens. The federal student aid application (FAFSA) is a separate system.

**Testing.** The December 5 SAT went ahead at more than 4,000 centers. College Board said it had no reason to believe the incident affected results.

**Legal action.** A proposed class action was filed in federal court in New York on December 1 (No. 1:26-cv-10529). Its claims are allegations, and it does not give a number of people affected, according to OpenClassActions.

## Attribution

No one has been publicly identified. BleepingComputer reported on November 28 that no group had claimed the attack and that no attacker had contacted College Board. No later claim appeared in the sources reviewed through December 25.

The suggested use of ARTEX does not point to an actor, because the tool is freely available. College Board says it notified federal law enforcement and is still working with it.

## Timeline

### 2026-11-22 — Cutoff for Existing Applications

College Board later set this date as the limit for CSS Profile applications that will be passed to colleges without a new submission. It has not explained why it chose that date.

### 2026-11-26 — Password Emails

Unexpected password change emails were first reported publicly on Thanksgiving. At least one is said to have arrived a day earlier.

### 2026-11-27 — Disclosure

College Board published its first notice, suspended account creation, and disabled the CSS Profile.

### 2026-12-01 — Lawsuit Filed

A proposed class action was filed in the Southern District of New York.

### 2026-12-05 — SAT Held

The SAT took place as scheduled.

### 2026-12-11 — Student Sign-Ups Return

Students could create accounts again.

### 2026-12-15 — Account Functions Restored

College Board said all affected account functions were available to students and professionals. The CSS Profile and IDOC remained offline.

### 2026-12-18 — Relaunch Plan

College Board announced a new platform for the CSS Profile, with reopening expected by January 15 and delivery of new applications to colleges from January 19.

## Remediation & Mitigation

**What College Board did.** It signed out active sessions, required password resets, disabled accounts that showed unauthorized reset activity, and emailed their owners. It added a one-time code at sign-in. Since December 10, that extra step has been optional for students.

**For students and families:**

- Go to collegeboard.org directly to reset a password, and avoid links in emails or texts. College Board says it will never ask for a previous password or a Social Security number.
- Keep the one-time code turned on, even though students may now turn it off.
- Change the password on any other account that used the same one, starting with email.
- Be wary of messages that mention the SAT, financial aid, or a refund and ask for payment, documents, or a code.
- Families who submitted financial documents may consider a credit freeze as a precaution. In the United States, a freeze is free, and a parent or guardian can request one for a child under 16.
- Ask each college's financial aid office which documents it wants now and when the CSS Profile will be due.

**For schools and colleges:**

- Staff with professional accounts should confirm that they can sign in and that their contact details have not been changed.
- Tell applicants about new deadlines on the institution's own website, so that they can check any message against it.

**For organizations that run similar services (general advice):**

- Test sign-up and password reset functions as closely as login pages, including those meant for staff or partners.
- Alert on unusual numbers of password resets, and keep account systems separate from systems that hold financial documents.

## Sources & References

- [College Board: College Board Security Incident Updates](https://newsroom.collegeboard.org/securityupdate) — College Board, 2026-12-18
- [College Board: FAQs: General](https://newsroom.collegeboard.org/securityupdate/faq/general) — College Board, 2026-12-18
- [College Board: FAQs: Students and Families](https://newsroom.collegeboard.org/securityupdate/faq/students-families) — College Board, 2026-12-10
- [College Board: FAQs: Institutions](https://newsroom.collegeboard.org/securityupdate/faq/institutions) — College Board, 2026-12-18
- [Washington University in St. Louis: Updates on the CSS Profile outage](https://financialaid.washu.edu/updates-on-the-css-profile-outage/) — Washington University in St. Louis, 2026-12-23
- [BleepingComputer: College Board confirms data breach after unauthorized password changes](https://www.bleepingcomputer.com/news/security/college-board-confirms-data-breach-after-unauthorized-password-changes/) — BleepingComputer, 2026-11-28
- [The Record: College Board says 'sophisticated AI tools' used to breach user accounts](https://therecord.media/cyberattack-college-board-ai) — The Record, 2026-11-30
- [The Chronicle of Higher Education: After the College Board Hack, Some Colleges Are Adjusting Today's Admissions Deadlines](https://www.chronicle.com/article/what-we-know-about-the-ai-hack-thats-disrupting-college-admissions-deadlines) — The Chronicle of Higher Education, 2026-11-30
- [Malwarebytes: Hackers trigger password resets in College Board breach](https://www.malwarebytes.com/blog/news/2026/11/hackers-trigger-password-resets-in-college-board-breach) — Malwarebytes, 2026-11-30
- [Yahoo News: College Board data breach puts students at risk](https://www.yahoo.com/news/us/articles/college-board-data-breach-puts-193050789.html) — Yahoo News, 2026-12-02
- [OpenClassActions: College Board Sued Over CSS Profile Data Breach in Manhattan Federal Court](https://openclassactions.com/lawsuits/data-breaches/college-board-data-breach-class-action-lawsuit.php) — OpenClassActions, 2026-12-03
