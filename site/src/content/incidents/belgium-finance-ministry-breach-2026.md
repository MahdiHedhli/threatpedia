---
eventId: "TP-2026-0551"
title: "Belgian Finance Ministry Data Breach Affecting About 600,000 People (December 2026)"
date: 2026-12-18
attackType: "Data Breach"
severity: "high"
sector: "Government"
geography: "Belgium"
threatActor: "Unknown"
attributionConfidence: "A6"
reviewStatus: "draft_ai"
confidenceGrade: "C"
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "belgian-state-security-ivanti-epmm-breach-2026"
tags:
  - "belgium"
  - "fps-finance"
  - "finance-ministry"
  - "tax-authority"
  - "myminfin"
  - "government"
  - "data-breach"
  - "national-register-number"
  - "bank-account-data"
  - "phishing-risk"
sources:
  - url: "https://www.rtbf.be/article/le-spf-finances-victime-d-une-cyberattaque-des-donnees-a-caractere-personnel-derobees-11832429"
    publisher: "RTBF"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-18"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bruzz.be/actua/veiligheid/fiscus-slachtoffer-van-cyberaanval-gegevens-van-600000-belgen-buitgemaakt-2026-12-18"
    publisher: "BRUZZ"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-18"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://bx1.be/categories/news/le-spf-finances-victime-dune-cyberattaque/"
    publisher: "BX1"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-18"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.techzine.nl/nieuws/security/585259/cyberaanval-op-fod-financien-gegevens-600-000-belgen-gestolen/"
    publisher: "Techzine"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-18"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.police.be/5305/actualites/attention-aux-faux-e-mails-du-spf-finances-protegez-vous-contre-les-tentatives-de-fraude"
    publisher: "Belgian Local Police (Les Arches)"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://brusselssignal.eu/2026/12/belgium-hit-by-another-wave-of-cyberattacks/"
    publisher: "Brussels Signal"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.brusselstimes.com/brussels-2/2459537/cyberattacks-on-belgium-coming-very-close-to-terrorism-though-proof-is-missing"
    publisher: "The Brussels Times"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://brusselstimes.com/2383490/no-data-leaked-in-finance-ministry-cyberattack-services-still-down"
    publisher: "The Brussels Times"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-29"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://therecord.media/cyberattack-disrupts-belgian-tax-services-before-deadline"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-29"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1213"
    techniqueName: "Data from Information Repositories"
    tactic: "Collection"
    attack-version: "v19"
    confidence: possible
    evidence: "The ministry said attackers who already held national register numbers or names retrieved matching personal data from its files. It has not named the system or explained how it was reached."
---

## Summary

Belgium's finance ministry, the Federal Public Service (FPS) Finance, announced on December 18, 2026, that attackers had stolen personal data on about 600,000 people. The ministry collects the country's taxes and holds data on more than 7 million people.

For most of those affected, the attackers obtained a name and postal code. For about 27,000 people, whose files date from before mid-2020, they also took an address and bank account number. The ministry said the attack took place in the days before the announcement.

It also said the attackers already held the national register number or name of the person in many of the files. A national register number identifies a person in dealings with the Belgian state. The ministry has not said where the attackers got those numbers.

No attacker has been named. The figures here come from the ministry's announcement as media reported it between December 18 and December 22, 2026. The ministry posted an update on December 23 that could not be read for this page.

## Technical Analysis

**What the ministry has explained.** Spokesperson Francis Adyns said the attackers had national register numbers and used them as a key to get in. They then collected first names, last names, and postal codes. He described a second intrusion into an old file from 2020 that held bank account numbers.

That account suggests a lookup: the attackers supplied a number and received the details that belong to it. This is an inference from the spokesperson's words. The ministry has not named the system involved, said whether a login was needed, or said whether a software flaw was used.

**A consequence of that method.** The thieves can now match names and postal codes to numbers they already had. The reports list the stolen data as names, postal codes, addresses, and bank account numbers. They do not list the register numbers as stolen, but the attackers hold them for many of the files.

**An earlier attack in October.** The ministry took its tax portal MyMinfin, along with Tax-on-web and Biztax, offline after an attack during the night of October 27 to 28, 2026. It said at the time that it had no indication of a data breach. The Brussels Times describes the December theft as a separate breach. No report opened says whether the same attackers were responsible or whether the first attack helped the second.

## Attack Chain

### Stage 1: Data Held in Advance

The attackers already had national register numbers, or names, for many of the files. Their source is unknown.

### Stage 2: Access to Ministry Files

They used the numbers to retrieve matching records. The ministry has not published the technical route.

### Stage 3: Theft

Names and postal codes were taken for most people. Addresses and bank account numbers came from older files.

### Stage 4: Detection

Security tools and outside service providers noticed suspicious activity while attack attempts were being blocked. The ministry said it stopped any further transfer of data at once. It has not said how long the attackers were active before that.

## Impact Assessment

Figures as announced on December 18, 2026:

| Group | People | Data taken |
|---|---|---|
| Total | About 600,000 | At least a name and postal code in most cases |
| Files from before mid-2020 | About 27,000 | Also an address and bank account number |

**What the data does not allow.** The ministry says the stolen data alone does not give access to a bank account or to itsme, a widely used Belgian digital identity app. It also says the data cannot be used to misuse someone's identity card.

**What it does allow.** The ministry warns that criminals could combine it with data from other sources to make targeted fraud more convincing. A caller who knows a person's name, area, national register number, and bank account can pass for a tax official more easily.

No tax return contents, income figures, or passwords are listed among the stolen data in the reports opened.

**Part of a busy month.** Other Belgian organizations reported incidents in December 2026, including the postal company bpost, the bank Argenta, and the health insurer Solidaris Brabant. Brussels Signal notes that no official link between the incidents has been made.

## Attribution

Unknown. The ministry has named no suspect, and no claim of responsibility appears in the reports opened. Searches on December 25, 2026, found no arrest or charge.

The interior minister has pointed to possible Iranian links to a different Belgian incident, attacks on supermarket refrigeration systems. The Brussels Times reports no formal attribution for the Belgian incidents and says it remains unclear whether they are state-backed or driven by money. That discussion should not be read as evidence about the finance ministry.

## Timeline

### 2026-10-28 — Separate Attack Takes Tax Portal Offline

The ministry announces an attack detected within hours overnight and takes MyMinfin and other services offline. It reports no sign of a data breach. A filing deadline is moved from October 31 to November 16.

### 2026-12-18 — Theft Announced

The ministry says data on about 600,000 people was stolen in the preceding days. It reports the attack to the Centre for Cybersecurity Belgium, the Data Protection Authority, and the federal police.

### 2026-12-21 — Notices Begin

The ministry starts to inform affected people one by one through eBox, the government's electronic mailbox. Brussels Signal reports that some notices are sent by post.

### 2026-12-21 — Police Warn of Fake Tax Emails

A local police force warns about emails that imitate the ministry and ask for payments or bank details. The warning does not mention the breach.

### 2026-12-22 — No Attribution

The Brussels Times reports that no group has been formally blamed.

## Remediation & Mitigation

**For people in Belgium:**

- Check eBox by typing its address yourself. Do not follow a link in an email or text message, because police say fake eBox notices are also circulating.
- Do not call the ministry to ask whether you are affected. Its staff cannot see the list and cannot confirm by phone or email.
- Be careful with unexpected messages, calls, and payment requests, even when the sender knows your name, address, or bank account number.
- Check tax documents and payment requests in MyMinfin. Police say fake emails have promised refunds, demanded urgent payment, and led to copied websites.
- Forward suspicious messages to suspect@safeonweb.be, the address the police give for reporting them.
- If your account number was exposed, look through bank statements for payments you did not approve.

**For organizations that hold personal records.** These are general practices, not findings from this case:

- Do not treat a national identification number as proof of who is asking. Such numbers are widely shared and do not change after a leak.
- Limit how many records one account, session, or network address can look up, and raise an alert when lookups run through many numbers.
- Remove or archive old files that are no longer needed. Here the most sensitive data came from files created before mid-2020.
- After one attack, check systems beyond those that were hit, and review records of data leaving the network.

## Sources & References

- [RTBF: Le SPF Finances victime d'une cyberattaque, des données à caractère personnel dérobées](https://www.rtbf.be/article/le-spf-finances-victime-d-une-cyberattaque-des-donnees-a-caractere-personnel-derobees-11832429) — RTBF, 2026-12-18
- [BRUZZ: Fiscus slachtoffer van cyberaanval, gegevens van 600.000 Belgen buitgemaakt](https://www.bruzz.be/actua/veiligheid/fiscus-slachtoffer-van-cyberaanval-gegevens-van-600000-belgen-buitgemaakt-2026-12-18) — BRUZZ, 2026-12-18
- [BX1: Le SPF Finances victime d'une cyberattaque](https://bx1.be/categories/news/le-spf-finances-victime-dune-cyberattaque/) — BX1, 2026-12-18
- [Techzine: Cyberaanval op FOD Financiën: gegevens 600.000 Belgen gestolen](https://www.techzine.nl/nieuws/security/585259/cyberaanval-op-fod-financien-gegevens-600-000-belgen-gestolen/) — Techzine, 2026-12-18
- [Belgian Local Police (Les Arches): Attention aux faux e-mails du SPF Finances : protégez-vous contre les tentatives de fraude !](https://www.police.be/5305/actualites/attention-aux-faux-e-mails-du-spf-finances-protegez-vous-contre-les-tentatives-de-fraude) — Belgian Local Police (Les Arches), 2026-12-21
- [Brussels Signal: Belgium hit by another wave of cyberattacks](https://brusselssignal.eu/2026/12/belgium-hit-by-another-wave-of-cyberattacks/) — Brussels Signal, 2026-12-21
- [The Brussels Times: What do we know about the recent cyberattacks in Belgium?](https://www.brusselstimes.com/brussels-2/2459537/cyberattacks-on-belgium-coming-very-close-to-terrorism-though-proof-is-missing) — The Brussels Times, 2026-12-22
- [The Brussels Times: No data leaked in Finance Ministry cyberattack, services still down](https://brusselstimes.com/2383490/no-data-leaked-in-finance-ministry-cyberattack-services-still-down) — The Brussels Times, 2026-10-29
- [The Record: Cyberattack disrupts Belgian tax services before filing deadline](https://therecord.media/cyberattack-disrupts-belgian-tax-services-before-deadline) — The Record, 2026-10-29
