---
eventId: "TP-2026-0388"
title: "DoorDash User Contact Data Breach, October–November 2026"
date: 2026-10-22
attackType: "Data Breach"
severity: high
sector: "Retail & Consumer"
geography: "United States, Canada, Australia, New Zealand"
threatActor: "The Cabal (claimed)"
attributionConfidence: A4
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: new-threat-intel
generatedDate: 2026-12-23
cves: []
relatedSlugs:
  - "artex-agentic-framework-intrusion-wave-2026"
  - "teampcp"
tags:
  - "doordash"
  - "data-breach"
  - "the-cabal"
  - "contact-data"
  - "food-delivery"
  - "ai-assisted-intrusion"
  - "have-i-been-pwned"
sources:
  - url: "https://help.doordash.com/en-us/consumers/article/november-2026-security-incident"
    publisher: "DoorDash"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-03"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://help.doordash.com/en-us/dashers/article/dx-november-2026-security-incident"
    publisher: "DoorDash"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-03"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://haveibeenpwned.com/Breach/DoorDash2026"
    publisher: "Have I Been Pwned"
    publisherType: research
    reliability: R1
    publicationDate: "2026-12-07"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.kelacyber.com/blog/the-cabal-teenage-hackers-ai/"
    publisher: "KELA"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-12-22"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/doordash-discloses-data-breach-caused-by-ai-powered-cyberattack/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-03"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.securityweek.com/doordash-user-information-compromised-in-ai-assisted-attack/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-04"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://qz.com/doordash-data-breaches-in-2019-2022-2025-and-2026-and-what-each-exposed"
    publisher: "Quartz"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-04"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/doordash-hack-allegedly-exposed-274-million-email-addresses/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-07"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://techcrunch.com/2026/12/07/doordash-data-breach-leaks-over-273m-users-addresses/"
    publisher: "TechCrunch"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-07"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://emailexpert.com/hibp-doordash-2026-273-million-email-addresses/"
    publisher: "emailexpert"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-07"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.securityweek.com/274-million-emails-potentially-impacted-by-doordash-data-breach/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-08"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.classaction.org/media/akem-v-doordash-inc.pdf"
    publisher: "ClassAction.org"
    publisherType: community
    reliability: R2
    publicationDate: "2026-12-08"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.nrn.com/restaurant-technology/doordash-is-sued-over-ai-assisted-cyberattack"
    publisher: "Nation's Restaurant News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-14"
    accessDate: "2026-12-23"
    archived: false
mitreMappings:
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: possible
    evidence: "BleepingComputer, citing DoorDash's incident FAQ, says the attackers exploited a vulnerability that let them into company systems. DoorDash has not said whether the vulnerable system faced the internet."
  - techniqueId: "T1588.007"
    techniqueName: "Artificial Intelligence"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: probable
    evidence: "DoorDash says unauthorized actors used automated AI tools to gain access to user information. It has not named the tools."
---

## Summary

DoorDash disclosed on December 3, 2026 that intruders had obtained contact information about its users. The company found the activity in November and said the attackers had relied on automated AI tools. It says most of the exposed data consists of names, email addresses, phone numbers, and delivery addresses or drop-off locations. DoorDash says passwords, payment card details, full bank account information, and government ID numbers were not accessed.

DoorDash has not said how many people were affected. The widely reported figure of 273.9 million comes from Have I Been Pwned (HIBP), which counted unique email addresses in data it was given and added them to its service on December 7. It counts addresses, not people or confirmed DoorDash customers. DoorDash has neither confirmed nor publicly disputed it in the sources reviewed.

A group calling itself The Cabal claimed the theft on December 4 and posted a sample. DoorDash says it has no evidence of who the attackers are or what motivated them. The affected users are in the United States, Canada, Australia, and New Zealand, according to SecurityWeek and Quartz, and the company's Wolt and Deliveroo brands were not involved.

## Technical Analysis

**Entry point.** BleepingComputer, citing DoorDash's incident FAQ, reported that the attackers used the AI tools to exploit a vulnerability in the company's systems. DoorDash says it has patched the affected systems. It has not identified the vulnerability, the product involved, or the tools, and no CVE has been linked to the breach.

**Dates of access.** Three news reports give the same two dates, October 22 and November 25, but describe them differently:

- BleepingComputer's first report said user information was accessed and stolen between them.
- SecurityWeek, attributing the dates to DoorDash, said the attackers had access to its systems between them.
- BleepingComputer's December 7 report said the attacker checked for vulnerabilities on those dates and that the time of the actual breach was unclear.

DoorDash's public help pages say only that the activity was discovered in November. HIBP's entry says DoorDash believes the attack began in October. The first and last days of data theft are therefore not firmly established.

**The data sets.** Two separate collections have been described, and their sizes should not be mixed:

- **Published sample.** The Cabal posted about 6.9 million rows. HIBP founder Troy Hunt said they hold customer identifiers, names, email addresses, phone numbers, and physical addresses. The group described the sample as part of a collection of more than 300 million rows, a figure that only the group has given.
- **Email collection.** Hunt also received a file of about 281 million rows, each pairing an email address with a customer ID. HIBP says it was given a collection of 274 million unique addresses and lists the exact count as 273,905,108.

Hunt tested the larger file by looking up the addresses of two family members. The IDs beside them matched the ones he saw when he logged in to their DoorDash accounts. He told emailexpert that this left him highly confident that the data came from DoorDash. HIBP lists the breach as verified. That supports the origin of the data but does not amount to DoorDash's agreement with the total.

## Attack Chain

### Stage 1: Search for a weakness

One of BleepingComputer's reports says the attacker checked DoorDash's systems for vulnerabilities on October 22 and November 25, 2026. DoorDash has not described this stage on its public pages.

### Stage 2: Access through a vulnerability

According to BleepingComputer's account of DoorDash's FAQ, the attackers used automated AI tools to exploit an unspecified vulnerability and reach user information. DoorDash has not explained how much of the work was automated.

### Stage 3: Collection of user records

DoorDash says the intruders obtained contact information and, for some delivery drivers, limited work data. It has not described how the records were copied out or whether the attackers reached other systems.

### Stage 4: Public claim and sample release

The Cabal listed DoorDash on its leak site on December 4 and released the sample. Its site says that it does not negotiate or respond to messages, according to BleepingComputer. DoorDash did not tell SecurityWeek whether the attackers had contacted it, and no ransom demand has been reported in the sources reviewed.

## Impact Assessment

**Users.** The fields taken differ from person to person. SecurityWeek reported that only an email address was exposed for most affected users, a breakdown that DoorDash's help pages do not give. Others also had names, phone numbers, or delivery locations taken. Those records can show where a person lives or works, and they give scammers details that make a false delivery or account message more believable.

**Dashers.** For a relatively small subset of delivery drivers, the exposed data may also include the number of deliveries assigned or completed, the date of the first delivery, and some referral bonus amounts. DoorDash says driver's license and government ID information was not accessed.

**Customers of merchants.** A proposed class action quotes what it describes as a DoorDash notice to merchants, which one recipient posted publicly. According to the complaint, the notice said that information on customers tied to the recipient's DoorDash Online Ordering or Drive account was affected, and that DoorDash had not contacted those customers on the merchant's behalf. If so, some people may appear in the data because they ordered directly from a merchant.

**Scale.** HIBP said about 56 percent of the addresses were already in its database from other breaches, which leaves roughly 120.5 million that were new to it. SecurityWeek puts DoorDash's monthly active users at 56 million. The sources reviewed do not explain the gap between that number and the 273.9 million addresses.

**Notification.** DoorDash says it directly notified affected users "as required." Hunt said his family members received no notice although their addresses were in the data. TechCrunch asked how many people had been notified and whether the company disputed the HIBP figure, and got no answer.

**Misuse and litigation.** DoorDash said in early December that it had no evidence that the information had been used to harm anyone. A Minnesota customer sued on December 8 in federal court in Northern California, alleging negligence and seeking to represent affected US residents. The allegations have not been tested in court.

## Attribution

The Cabal is the only party to have claimed the breach, and DoorDash has not endorsed the claim. Hunt's checks support the view that the data is genuine, but they do not establish who carried out the intrusion.

KELA, a threat intelligence company, reported on December 22 that The Cabal first appeared in late November 2026 and has also claimed attacks on Bell Canada, Komatsu, Nestlé, and Fnatic. The group presents itself as the successor to TeamPCP. KELA assesses that it is a rebrand making use of a better-known name, and does not treat it as a confirmed continuation of TeamPCP.

KELA also reported that a Cabal representative told the malware research group vx-underground that the group used the ARTEX framework against DoorDash. That is the group's own account. DoorDash refers only to automated AI tools and has not named any product.

No government agency had publicly attributed the breach, and no arrest tied to it had been reported, in the sources reviewed as of December 23, 2026.

## Timeline

### 2026-10-22 — Earliest reported attacker activity

The first of the two dates reported from DoorDash's investigation. HIBP uses it as the breach date.

### 2026-11-25 — Latest reported attacker activity

The second reported date. DoorDash says it discovered the activity in November but gives no day.

### 2026-12-03 — DoorDash discloses the incident

The company publishes help pages for customers and Dashers and says it has notified affected users as required.

### 2026-12-04 — The Cabal claims the theft

The group lists DoorDash on its leak site, posts about 6.9 million rows, and claims to hold more than 300 million.

### 2026-12-07 — HIBP adds the data

HIBP loads 273.9 million unique email addresses and begins alerting its subscribers.

### 2026-12-08 — Lawsuit filed

Akem v. DoorDash, Inc. is filed in the US District Court for the Northern District of California.

### 2026-12-22 — KELA publishes research on The Cabal

The company describes the group's claimed victims and assesses that its TeamPCP identity is a rebrand.

## Remediation & Mitigation

DoorDash says it cut off the access, patched the affected systems, hired an independent cybersecurity firm, and contacted law enforcement. SecurityWeek reported that the FBI was notified. The company also says it is expanding its use of AI to find and fix vulnerabilities, and it has opened a call center for questions about the incident.

For customers and Dashers:

- DoorDash says a password change is not needed because passwords were not accessed. It points users to multi-factor authentication and passkeys as added protection.
- Be wary of messages that press for a quick response, ask for sign-in codes or payment details, or contain unfamiliar links. A correct name, phone number, or address does not prove that a message is genuine.
- Open the DoorDash app or site directly instead of following a link in an unexpected message.
- HIBP can show whether an email address is in the data it received. A match does not reveal which other fields were exposed.

Merchants that use DoorDash Online Ordering or Drive should check whether they received a notice and whether they must inform their own customers.

DoorDash has released no indicators of compromise or technical guidance. As general practice, organizations that hold large customer databases can limit how many records one account or service can retrieve, alert on bulk or sequential lookups, and shorten the time between finding and fixing flaws in exposed systems.

This breach is separate from an incident DoorDash disclosed on November 13, 2025, in which an employee was deceived by a social engineering scam. DoorDash also disclosed breaches in 2019, affecting about 4.9 million people, and in 2022, following a phishing attack on a vendor.

## Sources & References

- [DoorDash: What to know about a recent DoorDash security incident](https://help.doordash.com/en-us/consumers/article/november-2026-security-incident) — DoorDash, 2026-12-03
- [DoorDash: What to know about a recent DoorDash security incident](https://help.doordash.com/en-us/dashers/article/dx-november-2026-security-incident) — DoorDash, 2026-12-03
- [Have I Been Pwned: DoorDash (2026) Data Breach](https://haveibeenpwned.com/Breach/DoorDash2026) — Have I Been Pwned, 2026-12-07
- [KELA: Unmasking The Cabal: How AI Helps Teenagers Break Into Global Brands](https://www.kelacyber.com/blog/the-cabal-teenage-hackers-ai/) — KELA, 2026-12-22
- [BleepingComputer: DoorDash discloses data breach caused by AI-powered cyberattack](https://www.bleepingcomputer.com/news/security/doordash-discloses-data-breach-caused-by-ai-powered-cyberattack/) — BleepingComputer, 2026-12-03
- [SecurityWeek: DoorDash User Information Compromised in AI-Assisted Attack](https://www.securityweek.com/doordash-user-information-compromised-in-ai-assisted-attack/) — SecurityWeek, 2026-12-04
- [Quartz: DoorDash's data breaches in 2019, 2022, 2025 and 2026, and what each exposed](https://qz.com/doordash-data-breaches-in-2019-2022-2025-and-2026-and-what-each-exposed) — Quartz, 2026-12-04
- [BleepingComputer: DoorDash hack allegedly exposed 274 million email addresses](https://www.bleepingcomputer.com/news/security/doordash-hack-allegedly-exposed-274-million-email-addresses/) — BleepingComputer, 2026-12-07
- [TechCrunch: DoorDash data breach leaks over 273M users' addresses](https://techcrunch.com/2026/12/07/doordash-data-breach-leaks-over-273m-users-addresses/) — TechCrunch, 2026-12-07
- [emailexpert: DoorDash breach: Troy Hunt explains checks behind 273.9 million-address HIBP entry](https://emailexpert.com/hibp-doordash-2026-273-million-email-addresses/) — emailexpert, 2026-12-07
- [SecurityWeek: 274 Million Emails Potentially Impacted by DoorDash Data Breach](https://www.securityweek.com/274-million-emails-potentially-impacted-by-doordash-data-breach/) — SecurityWeek, 2026-12-08
- [ClassAction.org: Class Action Complaint, Akem v. DoorDash, Inc., No. 3:26-cv-15589 (N.D. Cal.)](https://www.classaction.org/media/akem-v-doordash-inc.pdf) — ClassAction.org, 2026-12-08
- [Nation's Restaurant News: DoorDash is sued over AI-assisted cyberattack](https://www.nrn.com/restaurant-technology/doordash-is-sued-over-ai-assisted-cyberattack) — Nation's Restaurant News, 2026-12-14
