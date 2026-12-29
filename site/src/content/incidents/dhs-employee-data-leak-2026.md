---
eventId: "TP-2026-0479"
title: "US Department of Homeland Security Employee Directory Data Leak"
date: 2026-10-28
attackType: "Data theft and leak"
severity: high
sector: "Government"
geography: "United States"
threatActor: "Department of Peace (claimed)"
attributionConfidence: A4
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: new-threat-intel
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "us-office-personnel-management-breach-2015"
  - "fbi-fbijobs-peoplesoft-shinyhunters-breach-2026"
tags:
  - "data-leak"
  - "department-of-homeland-security"
  - "government-employees"
  - "staff-directory"
  - "single-sign-on"
  - "hacktivism"
  - "doxing-risk"
sources:
  - url: "https://www.cp24.com/news/world/2026/10/29/leak-website-releases-data-on-thousands-of-us-homeland-security-employees/"
    publisher: "Reuters"
    publisherType: media
    reliability: R1
    publicationDate: "2026-10-29"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.opb.org/article/2026/10/29/hackers-expose-the-identities-of-more-than-40000-dhs-employees/"
    publisher: "NPR"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-29"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://malwarebytes.com/blog/data-breaches/2026/10/hackers-steal-and-publish-data-on-41000-homeland-security-workers"
    publisher: "Malwarebytes"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-30"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.foxnews.com/tech/homeland-security-data-leak-exposes-41k-workers"
    publisher: "Fox News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-06"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.dhs.gov/sites/default/files/2024-01/24_0117_ope_resources-for-individuals-on-the-threat-of-doxing-508.pdf"
    publisher: "U.S. Department of Homeland Security"
    publisherType: government
    reliability: R1
    publicationDate: "2024-01-16"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1213"
    techniqueName: "Data from Information Repositories"
    tactic: "Collection"
    attack-version: "v19"
    confidence: possible
    evidence: "The group says it copied staff directory data from a single sign-on system used at the department. The department has not confirmed how the data was taken."
---

## Summary

On October 28, 2026, work details of more than 41,000 employees and contractors of the US Department of Homeland Security (DHS) were published online. The records hold names, job titles, work contact details and information on which internal systems each person can use. They were not reported to hold Social Security numbers, home addresses or passwords.

DHS said it was aware of a potential breach and was working to address it. It has not said how the data was taken or confirmed the number of people. In a request to have the data taken offline, reported by Reuters, it said that more than 40,000 identifiable people were at risk of harassment, stalking and physical harm.

A group calling itself Department of Peace says it took the data from an Okta single sign-on system used at DHS. Okta says it has no evidence that its own data or systems were compromised.

## Technical Analysis

The cause is not public. What is known comes from the group's claim and from journalists who examined the records.

- **Claimed source.** Single sign-on lets staff use many applications with one login. To do that, the system keeps a directory of users and the groups they belong to. The kinds of data published fit such a directory.
- **Two different questions.** Okta's statement is about Okta's own systems. It does not settle whether someone reached the DHS copy of the service, for example through a stolen account. No source reviewed says how access was gained.
- **Age of the data.** The records were last updated on August 19, 2026, according to Fox News. Malwarebytes also cites a press report that puts the theft at around mid-August. The data was published on October 28.
- **Checks on authenticity.** Malwarebytes says that Reuters matched the entries of six employees with other records. DHS has spoken only of a potential breach.

## Attack Chain

### Stage 1: Access

Unknown. DHS has not said how the information was obtained.

### Stage 2: Collection

The group says it copied data from the sign-on system. Dates in the records point to mid-August 2026.

### Stage 3: Publication

The data was published on October 28, about ten weeks later. No ransom demand was reported in the sources reviewed.

## Impact Assessment

### How many people

Reports give more than 40,000 or more than 41,000 people. They include contractors as well as employees. NPR says the figure is about one-fifth of the DHS workforce.

| Part of DHS | Approximate records reported |
| --- | --- |
| Customs and Border Protection | 21,000 |
| Immigration and Customs Enforcement, including Homeland Security Investigations | 10,000 |
| Citizenship and Immigration Services | 6,200 |

The remaining records belong to other parts of the department, including the Cybersecurity and Infrastructure Security Agency (CISA). The counts come from NPR and Fox News, not from DHS.

### What was exposed

- Names and job titles
- Work email addresses, phone numbers and office locations
- Supervisor relationships
- Internal access groups and the applications an account can use

### What was not reported

Fox News found no confirmation that Social Security numbers, financial account details, home addresses, passwords or investigative case files were included.

### Why it matters

DHS named the risk to the people listed: harassment, stalking and physical harm. There is also a security risk for the department. Knowing who works where, who their supervisor is and which tools they use makes a false email or phone call more convincing.

## Attribution

The only claim of responsibility comes from the group itself. NPR describes it as hacktivist. It is not known who is behind the name. Searches up to December 25, 2026, found no arrest, charge or official attribution.

## Timeline

### 2026-08-19 — Latest Records

The records were last updated on this date, according to Fox News.

### 2026-10-28 — Data Published

The records are published online.

### 2026-10-29 — DHS Responds

DHS says it is aware of a potential breach. Reuters reports the department's request to have the data taken offline.

### 2026-11-06 — No Further Findings

Fox News reports no update from DHS beyond its first statement. Searches on December 25, 2026, found no later public findings.

## Remediation & Mitigation

### For people who may be listed

DHS published advice on doxing in January 2024. It was not written for this event, but it applies:

- Report threats to local police and to the website concerned. As a general step, tell your employer's security office too.
- Save messages, voicemails and screenshots as evidence.
- Ask people-search websites to remove your details.
- Tighten the privacy settings on social media, and remove your address, birth date and phone number.
- Report online crime to the FBI's Internet Crime Complaint Center (IC3).

Be wary of calls or emails that mention your job title, supervisor or internal tools. Knowing these details no longer shows that the caller is genuine. Check through a contact you already have.

### For organizations with a central sign-on system

These are general steps. They are not based on findings from this event.

- Limit who can list or export the whole directory, including through administrator accounts and access keys.
- Alert on bulk reads of users and groups.
- Remove accounts and groups that are no longer needed, and avoid group names that reveal sensitive work.
- Leave out of the directory any contact detail that is not needed for sign-in.
- Prepare a plan for warning staff quickly if their details are exposed.

## Sources & References

- [Reuters: U.S. Homeland Security cites risk to over 40,000 personnel in effort to take leaked data offline](https://www.cp24.com/news/world/2026/10/29/leak-website-releases-data-on-thousands-of-us-homeland-security-employees/) — Reuters, 2026-10-29
- [NPR: Hackers expose the identities of more than 40,000 DHS employees](https://www.opb.org/article/2026/10/29/hackers-expose-the-identities-of-more-than-40000-dhs-employees/) — NPR, 2026-10-29
- [Malwarebytes: Hackers steal and publish data on 41,000 Homeland Security workers](https://malwarebytes.com/blog/data-breaches/2026/10/hackers-steal-and-publish-data-on-41000-homeland-security-workers) — Malwarebytes, 2026-10-30
- [Fox News: Homeland Security data leak exposes 41K workers](https://www.foxnews.com/tech/homeland-security-data-leak-exposes-41k-workers) — Fox News, 2026-11-06
- [U.S. Department of Homeland Security: Resources for Individuals on the Threat of Doxing](https://www.dhs.gov/sites/default/files/2024-01/24_0117_ope_resources-for-individuals-on-the-threat-of-doxing-508.pdf) — U.S. Department of Homeland Security, 2024-01-16
