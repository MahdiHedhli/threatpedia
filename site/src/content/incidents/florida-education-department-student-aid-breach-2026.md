---
eventId: TP-2026-0482
title: "Florida Student Financial Aid Website Breach May Affect 4.9 Million People"
date: 2026-10-19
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
  - "ets-california-student-data-theft-2026"
tags:
  - "florida"
  - "florida-department-of-education"
  - "student-financial-aid"
  - "data-breach"
  - "social-security-numbers"
  - "state-government"
sources:
  - url: "https://www.fldoe.org/databreach.stml"
    publisher: "Florida Department of Education"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-29"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.flsenate.gov/Laws/Statutes/2025/501.171"
    publisher: "Florida Senate"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://therecord.media/florida-warns-5-million-affected-financial-aid-site-breach"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-30"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.securityweek.com/florida-student-aid-website-hack-puts-data-of-4-9-million-people-at-risk/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-02"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.cbsnews.com/miami/news/florida-department-of-education-financial-aid-website-data-breach-october-2026/"
    publisher: "CBS News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-29"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.clickorlando.com/news/local/2026/10/29/hackers-breach-florida-department-of-education-systems-officials-say/"
    publisher: "WKMG ClickOrlando"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-29"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.yahoo.com/news/us/articles/fl-student-scholarship-website-hacked-174626372.html"
    publisher: "Miami Herald"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-29"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://therecord.media/florida-shiny-hunters-motor-vehicle"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-11"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1213"
    techniqueName: "Data from Information Repositories"
    tactic: "Collection"
    attack-version: "v19"
    confidence: possible
    evidence: "A department statement quoted by The Record says an unauthorized party reached a system or database holding personal information. The method has not been described."
---

## Summary

The Florida Department of Education (FLDOE) says someone broke into the state's student financial aid website and may have reached the personal data of about 4.9 million people. The data includes names, Social Security numbers, and dates of birth. Staff became aware of the breach on October 19, 2026, and the department made it public on October 29.

The website, FloridaStudentFinancialAidSG.org, is the state's main site for college grants and scholarships, including the Bright Futures program. SecurityWeek reported that anyone who has applied for state financial aid in the past could be affected.

The figure of 4.9 million is the number of people who may be affected, not a count of confirmed victims. The department says not everyone was necessarily affected and that the information involved may differ from person to person.

It has not said how the intruder got in, how long the access lasted, or who was responsible. Florida law enforcement has an open criminal investigation. The department says current aid, payments, and eligibility are not affected.

## Technical Analysis

**What was reached.** The department believes the breach was limited to the financial aid website. A department statement quoted by The Record says that an unauthorized party gained access to a system or database that held personal information. It has not said whether that data was copied, viewed, or only within reach.

**Data that may be involved.** The department's notice lists:

- first and last names
- Social Security numbers
- dates of birth
- home addresses
- phone numbers, including mobile numbers
- e-mail addresses
- a gender code (M or F)

The notice does not mention bank details, account passwords, or family income information, and it does not say that they were ruled out.

**What has not been disclosed.** No official source gives the entry method, a software flaw, the start or end of the access, or the age of the oldest records. CBS News reported only that the access happened earlier in October. No indicators have been published. Details of the method found elsewhere online should be treated as unconfirmed.

## Attack Chain

### Stage 1: Unauthorized Access

An unknown party gained access to the financial aid website, by a method the department has not described.

### Stage 2: Access to Applicant Data

The intruder could reach personal information held for aid applicants. Whether it was taken out has not been stated.

### Stage 3: Discovery and Containment

Staff became aware of the breach on October 19. The department says it began its incident response at once and has contained the breach.

## Impact Assessment

**People.** About 4.9 million people may be affected. The site has served high school and college students, so many may have applied years ago and may now have a different address or e-mail account. A Social Security number with a name and date of birth can be used to open credit accounts in someone else's name, and none of the three can be replaced easily.

**Student aid.** The department says the breach does not put current aid at risk, delay payments, or change eligibility for state scholarships, grants, or loans.

**Services.** The aid website was taken down. The Miami Herald found it still offline on October 29, and the department warned that other websites and services could be interrupted during the repair work. No source consulted gives the date on which it returned.

**Help for those affected.** As of December 24, 2026, the department's notice did not offer paid credit monitoring or a telephone line. It gives an e-mail address, databreach@fldoe.org, and points readers to the credit bureaus and the Federal Trade Commission.

## Attribution

The attacker has not been named. The department declined to discuss the attackers with The Record. SecurityWeek reported on November 2 that no group had publicly claimed the attack, and searches through December 25, 2026 found no later claim, arrest, or charge.

**A separate Florida breach.** In September 2026, the ShinyHunters extortion group claimed access to data at the Florida Department of Highway Safety and Motor Vehicles. That agency said a criminal had used the login of one Plant City police employee. The Record's report on the student aid breach mentions the earlier case, but no source consulted links the two.

## Timeline

### 2026-10-19 — Breach Discovered

Department staff became aware of the breach of the financial aid website.

### 2026-10-29 — Public Notice

The department posted its notice, with the estimate of about 4.9 million people. It said it had informed the Attorney General's office and was working with the Florida Digital Service and the Florida Department of Law Enforcement.

### 2026-11-02 — No Claim of Responsibility

SecurityWeek reported that no group had claimed the breach and that the entry method was still undisclosed.

### 2026-12-24 — Investigation Still Open

The department's page still gave the same estimate, described an ongoing criminal investigation, and stated no cause.

## Remediation & Mitigation

**For people who applied for Florida state aid at any time:**

1. **Freeze your credit** with Equifax, Experian, and TransUnion. A freeze blocks most new credit accounts in your name. You do not need to wait for a letter. A fraud alert is a lighter option.
2. **Check your credit reports** through AnnualCreditReport.com or 1-877-322-8228, and look for accounts you do not recognize.
3. **Watch your bank and online accounts** for activity you did not start.
4. **Be careful with messages about student aid or this breach.** An attacker with these details could write a convincing message. Go to the department's website directly instead of using links, and do not give your Social Security number to someone who contacts you.
5. **Report identity theft** at identitytheft.gov if you find misuse.

Parents may want to check whether a credit file exists for a child who applied while under 18.

**What Florida law requires.** State law generally gives an organization 30 days to notify the people affected after it determines, or has reason to believe, that a breach occurred. For this purpose the law covers government bodies as well as companies. Law enforcement can ask in writing for a delay. If individual notice is not feasible because more than 500,000 people are affected, an organization may instead use a notice on its website and in print and broadcast media. The sources consulted do not say which method the department chose, so the absence of a letter does not mean that a person was unaffected.

**For agencies that run application portals:**

- Keep Social Security numbers only as long as the law or the program requires, and move old applications out of systems that face the internet.
- Encrypt or tokenize those numbers so that the website cannot read them in bulk.
- Set alerts for unusually large queries or exports of applicant records.
- Keep enough access logs to tell which records were viewed, so that a notice can name the people affected instead of everyone in the database.

These steps are general advice. They do not describe a known failure in this case.

## Sources & References

- [Florida Department of Education: Data Breach](https://www.fldoe.org/databreach.stml) — Florida Department of Education, 2026-10-29
- [Florida Senate: 2025 Florida Statutes, Section 501.171](https://www.flsenate.gov/Laws/Statutes/2025/501.171) — Florida Senate, 2026-12-24
- [The Record: Florida warns that 4.9 million people had Social Security numbers leaked in financial aid site breach](https://therecord.media/florida-warns-5-million-affected-financial-aid-site-breach) — The Record, 2026-10-30
- [SecurityWeek: Florida Student Aid Website Hack Puts Data of 4.9 Million People at Risk](https://www.securityweek.com/florida-student-aid-website-hack-puts-data-of-4-9-million-people-at-risk/) — SecurityWeek, 2026-11-02
- [CBS News: Hackers breached Florida's Department of Education financial aid website, officials confirm](https://www.cbsnews.com/miami/news/florida-department-of-education-financial-aid-website-data-breach-october-2026/) — CBS News, 2026-10-29
- [WKMG ClickOrlando: Hack of Florida Department of Education exposes student Social Security numbers](https://www.clickorlando.com/news/local/2026/10/29/hackers-breach-florida-department-of-education-systems-officials-say/) — WKMG ClickOrlando, 2026-10-29
- [Miami Herald: FL student scholarship website hacked, up to 4.9 million affected. What we know](https://www.yahoo.com/news/us/articles/fl-student-scholarship-website-hacked-174626372.html) — Miami Herald, 2026-10-29
- [The Record: Florida says motor vehicle data breach tied to credentials stolen from officer's personal device](https://therecord.media/florida-shiny-hunters-motor-vehicle) — The Record, 2026-09-11
