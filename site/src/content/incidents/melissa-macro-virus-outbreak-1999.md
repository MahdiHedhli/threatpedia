---
eventId: TP-1999-0001
title: Melissa Macro Virus Outbreak
date: 1999-03-26
attackType: Email Macro Malware
severity: high
sector: Cross-Sector
geography: Global
threatActor: David Lee Smith
attributionConfidence: A1
reviewStatus: draft_ai
confidenceGrade: A
generatedBy: kernel-k
generatedDate: 2026-04-29
cves: []
relatedSlugs:
  - iloveyou-worm-outbreak-2000
tags:
  - melissa-virus
  - macro-malware
  - microsoft-word
  - microsoft-outlook
  - email-worm
  - social-engineering
  - fbi
  - cybercrime
sources:
  - url: https://www.govinfo.gov/content/pkg/GAOREPORTS-T-AIMD-99-146/html/GAOREPORTS-T-AIMD-99-146.htm
    publisher: U.S. Government Accountability Office
    publisherType: government
    reliability: R1
    publicationDate: "1999-04-15"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.justice.gov/archive/criminal/cybercrime/press-releases/2002/melissaSent.htm
    publisher: U.S. Department of Justice
    publisherType: government
    reliability: R1
    publicationDate: "2002-05-01"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.fbi.gov/history/famous-cases/melissa-virus
    publisher: FBI
    publisherType: government
    reliability: R1
    publicationDate: "2019-07-17"
    accessDate: "2026-12-24"
    archived: false
  - url: https://csrc.nist.gov/csrc/media/publications/shared/documents/itl-bulletin/itlbul2000-06.pdf
    publisher: NIST
    publisherType: government
    reliability: R1
    publicationDate: "2000-06-01"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.cbsnews.com/news/melissa-creator-gets-2nd-jail-term
    publisher: CBS News
    publisherType: media
    reliability: R2
    publicationDate: "2002-05-01"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: T1566.001
    techniqueName: "Spearphishing Attachment"
    tactic: Initial Access
    attack-version: "v19"
    confidence: confirmed
    evidence: "GAO describes infected Word documents sent as attachments from victims' own Outlook accounts."
    notes: The mailing was automatic and indiscriminate, sent to the first 50 entries of each address book.
  - techniqueId: T1204.002
    techniqueName: "Malicious File"
    tactic: Execution
    attack-version: "v19"
    confidence: confirmed
    evidence: "GAO states that a user who heeded Word's macro warning could stop the virus from running."
    notes: Infection required a user to open the Word document and let its macro run.
  - techniqueId: T1499
    techniqueName: Endpoint Denial of Service
    tactic: Impact
    attack-version: "v19"
    confidence: confirmed
    evidence: "The FBI reports overloaded email servers at more than 300 corporations and government agencies."
    notes: The overload was a side effect of the mailing volume.
---

## Summary

Melissa was a Microsoft Word macro virus that spread by email from March 26, 1999. Opening an infected document and letting its macro run caused Microsoft Outlook to mail the document to the first 50 entries in each of the user's address books.

The CERT Coordination Center reported that by Monday, March 29, Melissa had reached more than 100,000 computers at more than 300 organizations. The FBI says about one million email accounts were disrupted. Melissa carried no destructive payload; the harm came from overloaded mail servers and the chance that private documents would be mailed out.

David L. Smith was arrested in New Jersey on April 1, 1999, and pleaded guilty in state and federal court on December 9, 1999. In May 2002 he was sentenced to 20 months in federal prison. In his plea agreement he acknowledged that the virus caused more than $80 million in damage.

## Technical Analysis

The U.S. General Accounting Office (GAO, since renamed the Government Accountability Office) described Melissa to Congress on April 15, 1999. When an infected document was opened and its macro was allowed to run, the virus:

- checked whether Word 97 or Word 2000 was installed;
- turned off some Word features, which made it harder to notice;
- used Outlook to send the infected document to up to 50 addresses from each address book; and
- changed Word so that other documents the user opened and closed became infected too.

If one of the 50 entries was a mailing list, everyone on the list got a copy. Word 98 for Macintosh could be infected, but there the virus did not mail itself.

GAO pointed out a second risk. Because Melissa infected documents already on the computer, it could mail a confidential file to outsiders without the user knowing.

Word could warn users before running a macro, and those who heeded the warning were not infected. NIST counted at least 40 variants.

## Attack Chain

### Stage 1: Release

The FBI says Smith used a hijacked America Online account to post an infected document to the newsgroup `alt.sex`. The document was offered as a list of passwords for adult websites.

### Stage 2: Execution

Users opened the document in Word and let its macro run.

### Stage 3: Spread

Outlook mailed the document to the first 50 entries in each address book. The messages appeared to come from someone the recipient knew.

### Stage 4: Overload

Mail volume rose sharply. CERT/CC told GAO of one site that received 32,000 messages carrying Melissa within 45 minutes.

## Impact Assessment

The FBI reports overloaded email servers at more than 300 corporations and government agencies worldwide. GAO said the Department of Energy found the virus at several sites, but that no complete list of affected federal agencies existed. According to GAO, Melissa was not reported to have permanently damaged systems or compromised sensitive government data, and there was no quantitative data on lost productivity.

The often-quoted damage figure of $80 million comes from the criminal case. The Department of Justice says that Smith acknowledged in his federal plea agreement that the virus caused more than $80 million in damage. The FBI repeats the number as an estimate for cleanup and repair.

NIST wrote in June 2000 that Melissa was the first widespread Internet worm in ten years, since the Morris worm of 1988, and grouped it with Explorer.zip and ILOVEYOU as threats that relied on people opening attachments.

## Attribution

Authorities arrested Smith on April 1, 1999, at his brother's house in Eatontown, New Jersey. The FBI credits a tip from an AOL representative for helping to trace him.

On December 9, 1999, Smith pleaded guilty to two charges:

- **Federal:** one count of knowingly spreading a computer virus with intent to cause damage. On May 1, 2002, U.S. District Judge Joseph A. Greenaway Jr. sentenced him to 20 months in prison, three years of supervised release, 100 hours of community service, and a $5,000 fine. The guideline range was 46 to 57 months; the judge went below it because Smith had cooperated in other investigations.
- **State:** one count of second-degree computer-related theft. Superior Court Judge Lawrence M. Lawson imposed a term in New Jersey that ended when the federal one did, and a $2,500 fine.

## Timeline

### 1999-03-26 — First Confirmed Reports

Reports of the virus came in from many organizations as it spread by email.

### 1999-03-29 — More Than 100,000 Computers Affected

CERT/CC counted more than 100,000 computers at more than 300 organizations.

### 1999-04-01 — Smith Arrested

David L. Smith was arrested in Eatontown, New Jersey.

### 1999-04-15 — GAO Testifies to Congress

GAO described the virus and said the government had no reporting process that would show its full effects.

### 1999-12-09 — Guilty Pleas

Smith pleaded guilty in state and federal court.

### 2002-05-01 — Federal Sentence

Smith was sentenced to 20 months in federal prison. A state sentence to be served at the same time followed that week.

## Remediation & Mitigation

The FBI says some organizations shut down their email servers during the outbreak. By June 2000, Microsoft had released an Outlook patch to stop worms from mailing themselves to address book contacts, according to NIST.

The general measures that apply to macro malware today are:

- Block macros in Office files that come from the Internet, and allow only signed macros where they are needed.
- Filter or detonate Office attachments at the mail gateway.
- Alert on accounts that suddenly send large volumes of similar messages.

## Sources & References

- [U.S. Government Accountability Office: Information Security: The Melissa Computer Virus Demonstrates Urgent Need for Stronger Protection Over Systems and Sensitive Data](https://www.govinfo.gov/content/pkg/GAOREPORTS-T-AIMD-99-146/html/GAOREPORTS-T-AIMD-99-146.htm) — U.S. Government Accountability Office, 1999-04-15
- [U.S. Department of Justice: Creator of Melissa Computer Virus Sentenced to 20 Months in Federal Prison](https://www.justice.gov/archive/criminal/cybercrime/press-releases/2002/melissaSent.htm) — U.S. Department of Justice, 2002-05-01
- [FBI: Melissa Virus](https://www.fbi.gov/history/famous-cases/melissa-virus) — FBI, 2019-07-17
- [NIST: Mitigating Emerging Hacker Threats](https://csrc.nist.gov/csrc/media/publications/shared/documents/itl-bulletin/itlbul2000-06.pdf) — NIST, 2000-06-01
- [CBS News: 'Melissa' Creator Gets 2nd Jail Term](https://www.cbsnews.com/news/melissa-creator-gets-2nd-jail-term) — CBS News, 2002-05-01
