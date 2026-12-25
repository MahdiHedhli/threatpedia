---
eventId: TP-2026-0565
title: "Nestlé Data Breach Claimed by Emperador and The Cabal"
date: 2026-12-07
attackType: Data Breach / Extortion
severity: high
sector: Food and Beverage
geography: Global
threatActor: "Unknown"
attributionConfidence: A5
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: new-threat-intel
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "the-cabal"
  - "doordash-data-breach-2026"
tags:
  - "nestle"
  - "data-breach"
  - "extortion"
  - "emperador"
  - "the-cabal"
  - "microsoft-entra-id"
  - "employee-data"
  - "switzerland"
sources:
  - url: "https://www.nestle.com/media/news/cyber-security-incident-december-2026"
    publisher: "Nestlé"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-10"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.nestle.com/ask-nestle/our-company/answers/cyber-security-incident"
    publisher: "Nestlé"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-10"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://haveibeenpwned.com/Breach/Nestle"
    publisher: "Have I Been Pwned"
    publisherType: research
    reliability: R1
    publicationDate: "2026-12-20"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/nestl-investigates-cyberattack-claimed-by-two-hacking-groups/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-08"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://bleepingcomputer.com/news/security/nestl-confirms-cyberattack-impacting-customer-partner-data"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-10"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://bleepingcomputer.com/news/security/nestl-data-breach-exposed-information-of-1-million-accounts"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.helpnetsecurity.com/2026/12/09/nestle-cyberattack-breach-claims/"
    publisher: "Help Net Security"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-09"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://ppc.land/nestle-faces-80m-ransom-demand-after-hackers-reach-staff-and-consumer-data/"
    publisher: "PPC Land"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-12"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://breachnews.com/ransomware/nestle-emperador-ransomware-leak-site-claim/"
    publisher: "BreachNews"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-07"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://foodinstitute.com/focus/nestle-cyberattack-close-call-food-manufacturing/"
    publisher: "The Food Institute"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-29"
    accessDate: "2026-12-29"
    archived: false
  - url: "https://www.ransomware.live/id/TmVzdGxlQGVtcGVyYWRvcg"
    publisher: "Ransomware.live"
    publisherType: community
    reliability: R3
    publicationDate: "2026-12-06"
    accessDate: "2026-12-29"
    archived: false
mitreMappings:
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: probable
    evidence: "BleepingComputer reports that Emperador listed Nestlé on its extortion site and demanded $80 million. Nestlé's public statements do not mention a demand."
  - techniqueId: "T1087.004"
    techniqueName: "Cloud Account"
    tactic: "Discovery"
    attack-version: "v19"
    confidence: possible
    evidence: "The Cabal published what Have I Been Pwned describes as a copy of Nestlé's Microsoft Entra ID directory, with nearly one million employee and guest accounts. How the copy was made is not public."
---

## Summary

Nestlé, the Swiss food and beverage company, confirmed on December 10, 2026 that an unauthorized third party had accessed some of its data. The company says this includes information on employees and certain consumer and partner data. It says the incident is contained and that operations are not affected.

Two extortion groups claim the breach. Emperador listed Nestlé on December 6 and demanded $80 million. [The Cabal](/threat-actors/the-cabal/) followed on December 7 and published an archive said to hold 987,400 records from the company's Microsoft Entra ID directory. BleepingComputer found matching records in samples from both groups but could not tell how they are related. Nestlé has not named either.

Have I Been Pwned (HIBP) added The Cabal's data on December 20 and counted more than 1 million unique email addresses. That counts addresses in one published file, not everyone affected. Nestlé has given no total.

## Technical Analysis

Nestlé has not said how the intruder got in, which systems were reached, or when the access began. Neither group's claim explains it, according to Help Net Security and BreachNews.

**The directory data.** Entra ID is Microsoft's cloud identity service. HIBP describes the published file as a copy of the directory with nearly one million employee and external guest accounts. The fields are names, email addresses, job titles, employers, phone numbers, and locations. BleepingComputer says the file also shows account status. No source reviewed reports passwords in it.

**The larger claim.** Emperador says it holds 51 GB in about 360,000 files. Its list includes 987,909 employee records, 138,421 identity photos, 354,000 benefits records, 24.4 million payment-related log messages, and customer details. These figures are the group's own. BreachNews noted that the listing's file size shows 17 GB, not 51 GB.

**What samples show.** BleepingComputer found identical account IDs, names, addresses, and job titles in both groups' samples. It also reviewed logs that appear to come from NestPay, a Nestlé payment system, dated October 8, 2026. It found no customer personal information or card details in them. The site Cyberattaque.org looked at about 500 accounts from Emperador's sample and found that some 61% appeared to be external guests, Help Net Security reported. It could not confirm that the sample was authentic.

**Encryption.** Help Net Security describes Emperador as a ransomware operation active since at least August 2026. Its listing does not claim that Nestlé systems were encrypted, and Nestlé reports no disruption.

## Attack Chain

### Stage 1: Unauthorized access

A third party reached some Nestlé data. The entry point and date are not public. The October 8 log dates show the age of some records, not the date of the intrusion.

### Stage 2: Data theft

Files were taken. The published directory data and matching samples support this. Most of Emperador's wider list remains unproven.

### Stage 3: Two extortion claims

Emperador posted its demand with a deadline of about December 26. The Cabal published its archive the next day.

### Stage 4: Publication

The Cabal published its directory file, and HIBP later loaded the data. As of BreachNews' last update on December 21, Emperador had released samples but not the full set it claims to hold. Its December 26 deadline has since passed, and no report of a full release was found as of 2026-12-29. The tracking site Ransomware.live, which gives an earlier deadline, records the listing as removed from the group's site on December 12. It gives no reason and marks the entry as a possible duplicate. A removal does not show whether a ransom was paid.

## Impact Assessment

### Numbers

| Figure | What it measures | Source |
|---|---|---|
| Not disclosed | People affected | Nestlé, as of its December 10 update |
| More than 1 million | Unique email addresses in The Cabal's file | HIBP, December 20, 2026 |
| 987,400 | Directory records in the archive | The Cabal's claim |
| 987,909 | Directory or employee records | Emperador's claim |

The directory counts are not a count of staff. BreachNews puts Nestlé's workforce at about 271,000. The gap fits a directory that also holds external guests, such as people at suppliers and agencies who were invited to shared files or chats.

### Consumers

Nestlé says certain consumer data was accessed but has not said what kind or how many people it concerns. HIBP's list covers employee and guest accounts, so a consumer who finds no match there cannot rule out being affected.

### Business effect

Nestlé reports no effect on operations or on serving customers. PPC Land, citing Bloomberg Law, reported that the company temporarily restricted some internal reporting and planning tools.

A proposed class action over the breach was filed in a federal court in Virginia on December 12, according to BreachNews. Its allegations have not been tested.

### Main risk

A corporate directory shows who does what and whom they work with. That makes it easier to pose as a colleague, a help desk, or a supplier.

## Attribution

Attribution is open. Two groups claim the same breach, and Nestlé refers only to an unauthorized third party.

The near-identical record counts and matching samples point to a common source. BleepingComputer set out the possibilities: the groups are linked, both got the data from someone else, or each broke in separately. Emperador says it is not affiliated with The Cabal, BreachNews reported. That is the group's own statement.

A claim that includes real data shows possession, not who carried out the intrusion. No government agency had attributed the breach in the sources reviewed as of December 21, 2026.

The Cabal also claimed the [DoorDash breach](/incidents/doordash-data-breach-2026/). No source reviewed shows a technical link between the two intrusions.

## Timeline

### 2026-12-06 — Emperador lists Nestlé

The group demands $80 million in Bitcoin or Monero and sets a 20-day countdown.

### 2026-12-07 — Second claim and first statement

The Cabal publishes its archive. Nestlé says it is investigating signs of a cybersecurity incident and sees no effect on operations.

### 2026-12-10 — Nestlé confirms data access

The company names employee, consumer, and partner data and says it is informing authorities.

### 2026-12-12 — Lawsuit reported

A proposed class action is filed in the Eastern District of Virginia, according to BreachNews.

### 2026-12-20 — HIBP adds the data

The service counts more than 1 million unique email addresses.

### 2026-12-26 — Emperador's stated deadline

The group had said it would publish its files around this date. No report that it did so was found as of 2026-12-29. The Food Institute wrote on December 29 that there was no immediate confirmation of whether Nestlé had paid.

## Remediation & Mitigation

Nestlé says it took steps to contain the incident, brought in outside specialists, and is informing the relevant authorities. It says it will contact people found to be affected once its investigation is complete.

For Nestlé staff, partners, and consumers:

- Be wary of unexpected emails, texts, or calls that ask for login or payment details, as Nestlé advises.
- Confirm requests that appear to come from a Nestlé colleague or help desk through a known channel, above all changes to bank details.
- Partners who held guest accounts can check their work address on HIBP.

For organizations that use Entra ID, as general guidance:

- Restrict what guests and ordinary users can read in the directory, and limit who can export it.
- Review guest accounts regularly and remove those no longer needed.
- Alert on bulk directory reads through scripts or application interfaces, and on new application consents with directory permissions.
- Require phishing-resistant sign-in for administrators, and make help desks verify callers by a method that does not rely on directory details.

## Sources & References

- [Nestlé: Cybersecurity incident](https://www.nestle.com/media/news/cyber-security-incident-december-2026) — Nestlé, 2026-12-10
- [Nestlé: Cybersecurity incident](https://www.nestle.com/ask-nestle/our-company/answers/cyber-security-incident) — Nestlé, 2026-12-10
- [Have I Been Pwned: Nestlé Data Breach](https://haveibeenpwned.com/Breach/Nestle) — Have I Been Pwned, 2026-12-20
- [BleepingComputer: Nestlé investigates cyberattack claimed by two hacking groups](https://www.bleepingcomputer.com/news/security/nestl-investigates-cyberattack-claimed-by-two-hacking-groups/) — BleepingComputer, 2026-12-08
- [BleepingComputer: Nestlé confirms cyberattack impacting customer, partner data](https://bleepingcomputer.com/news/security/nestl-confirms-cyberattack-impacting-customer-partner-data) — BleepingComputer, 2026-12-10
- [BleepingComputer: Nestlé data breach exposed information of 1 million accounts](https://bleepingcomputer.com/news/security/nestl-data-breach-exposed-information-of-1-million-accounts) — BleepingComputer, 2026-12-21
- [Help Net Security: Two hacking groups claim to have breached Nestlé, one demands $80 million](https://www.helpnetsecurity.com/2026/12/09/nestle-cyberattack-breach-claims/) — Help Net Security, 2026-12-09
- [PPC Land: Nestlé faces $80m ransom demand after hackers reach staff and consumer data](https://ppc.land/nestle-faces-80m-ransom-demand-after-hackers-reach-staff-and-consumer-data/) — PPC Land, 2026-12-12
- [BreachNews: Emperador Ransomware Group Claims Nestlé Breach, Demands $80 Million](https://breachnews.com/ransomware/nestle-emperador-ransomware-leak-site-claim/) — BreachNews, 2026-12-07
- [The Food Institute: Nestlé Cyberattack: A Close Call for Food Manufacturing](https://foodinstitute.com/focus/nestle-cyberattack-close-call-food-manufacturing/) — The Food Institute, 2026-12-29
- [Ransomware.live: Nestlé listing by Emperador](https://www.ransomware.live/id/TmVzdGxlQGVtcGVyYWRvcg) — Ransomware.live, 2026-12-06
