---
eventId: "TP-2026-0507"
title: "Tata Electronics Data Leak Exposes Apple and Tesla Documents (2026)"
date: 2026-06-22
attackType: "Data Breach"
severity: "high"
sector: "Manufacturing"
geography: "India"
threatActor: "World Leaks"
attributionConfidence: "A4"
reviewStatus: "draft_ai"
confidenceGrade: "B"
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs: []
tags:
  - "tata-electronics"
  - "world-leaks"
  - "data-extortion"
  - "supply-chain"
  - "apple"
  - "tesla"
  - "intellectual-property"
  - "manufacturing"
  - "india"
sources:
  - url: "https://www.insurancejournal.com/news/international/2026/06/23/874942.htm"
    publisher: "Reuters via Insurance Journal"
    publisherType: media
    reliability: R1
    publicationDate: "2026-06-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.business-standard.com/companies/news/apple-iphone-18-pro-supplier-list-parts-photos-exposed-in-tata-data-leak-126063000113_1.html"
    publisher: "Reuters via Business Standard"
    publisherType: media
    reliability: R1
    publicationDate: "2026-06-30"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.business-standard.com/industry/news/govt-investigates-tata-electronics-breach-after-apple-iphone-data-leak-126070300679_1.html"
    publisher: "Press Trust of India via Business Standard"
    publisherType: media
    reliability: R1
    publicationDate: "2026-07-03"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.business-standard.com/companies/news/govt-studying-tata-electronics-breach-entities-involved-say-not-much-lost-126071300513_1.html"
    publisher: "Press Trust of India via Business Standard"
    publisherType: media
    reliability: R1
    publicationDate: "2026-07-13"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.group-ib.com/blog/hunters-international-ransomware-group/"
    publisher: "Group-IB"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-04-02"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://darktrace.com/blog/when-reality-diverges-from-the-playbook-darktrace-identifies-encryption-in-a-world-leaks-ransomware-attack"
    publisher: "Darktrace"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-03-17"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://techcrunch.com/2026/06/22/tata-electronics-a-major-tech-supplier-to-apple-and-tesla-confirms-data-breach/"
    publisher: "TechCrunch"
    publisherType: media
    reliability: R2
    publicationDate: "2026-06-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://bleepingcomputer.com/news/security/tata-electronics-confirms-cyberattack-as-hackers-leak-data/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-06-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://therecord.media/tata-electronics-confirms-cyberattack"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-06-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.aljazeera.com/news/2026/6/30/apple-iphone-18-pro-secrets-leaked-in-tata-electronics-hack-what-we-know"
    publisher: "Al Jazeera"
    publisherType: media
    reliability: R2
    publicationDate: "2026-06-30"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: probable
    evidence: "World Leaks published files it says came from Tata Electronics, and a source told Reuters that the company had received a ransom demand. Tata declined to comment on the demand."
---

## Summary

Tata Electronics, an Indian company that builds iPhones for Apple and supplies Tesla, confirmed on June 22, 2026, that some of its systems had been hit by a cybersecurity incident. By then, an extortion group called World Leaks had already posted what it says are the company's files. The group claims more than 630 GB in over 200,000 files.

The files reportedly include Apple and Tesla manufacturing documents, a list of suppliers for the unreleased iPhone 18 Pro, and copies of employees' passports. Reuters reviewed some of them but could not verify that they are genuine.

Tata said its operations were not affected. It declined to say whether data was stolen, whose data was involved, or whether it had received a ransom demand. It has not explained how the intruders got in. No public finding from its investigation, or from the Indian government's, was found in searches on December 25, 2026.

## Technical Analysis

### What Is Known About the Intrusion

Very little is public. Tata said only that it had identified the incident "a few weeks" before its June 22 statement and had started its response procedures at once. Reuters reported that the company hired a global consultant for a forensic audit and restricted access to sensitive internal systems.

No source reviewed names an entry point, a stolen account, or a flaw.

### What the Files Are Said to Contain

| Subject | Types of material reported | Reported by |
|---|---|---|
| Apple | Component designs, inspection standards, and specifications, including for older iPhones | Reuters, BleepingComputer |
| Apple, unreleased product | At least six files that match iPhone 18 Pro parts to suppliers, and photos of prototypes in testing | Reuters |
| Tesla | Engineering drawings, assembly instructions, and manufacturing specifications | Reuters, TechCrunch |
| TSMC and Qualcomm | Some documents | Reuters |
| Tata Electronics | Emails, event logs, and copies of employees' passports | Researcher Rajshekhar Rajaharia, to Reuters |

Reuters could not confirm the model shown in the photos. A person familiar with the matter told it they were of the iPhone 18 Pro. Al Jazeera reported no sign that Apple customers' personal or payment data was involved.

### How World Leaks Works

Group-IB says the operators of Hunters International, a ransomware group, launched World Leaks on January 1, 2025, as a project that would steal data without encrypting it. Affiliates are offered a tool that automates copying files out of a network.

Practice does not always match. Darktrace described a World Leaks attack on a healthcare organization that ended in encryption in January 2026. In that case, the likely way in was a firewall appliance and a compromised administrator account, and more than 80 GB went to the MEGA cloud storage service. None of this has been tied to Tata Electronics.

## Attack Chain

The first three stages are inferred from the result and from the group's claim. Tata has not confirmed any of them in detail.

### Stage 1: Access

Someone gained access to some of Tata Electronics' systems. The date and method are not public.

### Stage 2: Data Theft

Files were copied out, if the leaked material is genuine. No source describes the tools used.

### Stage 3: Ransom Demand

A source told Reuters that Tata received a ransom demand. The company declined to comment.

### Stage 4: Publication

World Leaks posted the files on its dark web site in June 2026. Researcher Rakesh Krishnan told Reuters that they had been available since at least June 10. Al Jazeera, citing Reuters, gives June 12 as the date of the claim.

## Impact Assessment

**For customers.** The exposure falls mostly on companies that shared confidential designs with Tata. A source told Reuters that Apple treats its supplier lists as sensitive. The leaked files also show where Apple relies on only a few suppliers for a part, which is commercially useful to competitors and to the suppliers themselves.

**For employees.** Passport copies and emails, if genuine, put staff at risk of identity fraud and targeted phishing. An industry source told Reuters that some workers at the iPhone assembly operations were told about the breach the week before Tata's public statement. No source gives a number of people affected.

**For production.** Tata reported no effect on operations. It makes about a third of the iPhones built in India, according to Reuters.

**Views on the damage differ.** On July 13, S. Krishnan, the top civil servant at India's IT ministry, said the companies involved were "broadly satisfied that they have not lost anything" commercially. Reuters' sources had said that Apple was investigating and was concerned about unreleased models appearing online. Neither Apple nor Tesla had commented on the record in the reports by Reuters, TechCrunch, and The Record. Al Jazeera attributes the "concerned" remark to Apple itself.

## Attribution

World Leaks claimed the attack. BleepingComputer noted that Tata had not identified the attacker, and no government agency has named one in the sources reviewed.

The published files lend the claim some support. A sample seen by TechCrunch appeared to hold Apple supplier specifications and Tesla manufacturing documents, and a source told Reuters that several files carried Apple confidentiality marks and code names that fit the iPhone 18 Pro. Neither outlet could verify that the files are genuine.

World Leaks has also claimed attacks on Dell and Nike. BleepingComputer says Dell confirmed a breach in July 2025 and Nike opened an investigation in January 2026.

**Not the Jaguar Land Rover attack.** Jaguar Land Rover, another company in the Tata Group, was hit by a cyberattack in 2025 that stopped production for weeks. No source connects the two incidents.

## Timeline

### 2025-01-01 — World Leaks Launched

Group-IB dates the start of the group to this day.

### 2026-06-10 — Files Already Online

A researcher told Reuters the data had been accessible since at least this date.

### 2026-06-12 — Claim by World Leaks

Al Jazeera, citing Reuters, dates the group's public claim to this day.

### 2026-06-22 — Tata Confirms an Incident

The company tells Reuters, TechCrunch, and others that it had found an incident a few weeks earlier.

### 2026-06-29 — iPhone 18 Pro Details Reported

Reuters reports on the supplier lists and prototype photos, the forensic audit, and new access limits at Tata.

### 2026-07-03 — Government Inquiry

The IT ministry says it is investigating and that the incident was reported to CERT-In, India's computer emergency response team.

### 2026-07-13 — Ministry Update

The ministry says it is still studying the matter and that the companies see little commercial loss.

## Remediation & Mitigation

Tata has said little about its own fixes beyond limiting internal access and commissioning the audit. The points below are general advice for companies in a similar position.

**Manufacturers that hold customers' designs:**

- Keep each customer's files in a separate area, and limit access to the staff who work on that product.
- Set an expiry date for old project files. Data that has been deleted cannot be stolen.
- Alert on large outbound transfers, especially to consumer cloud storage, and on bulk copying from file servers.
- Require multifactor authentication on firewalls, VPNs, and administrator accounts, and patch those devices first.
- Store copies of passports and other identity documents apart from general file shares.

**Companies that share designs with suppliers:**

- Mark each supplier's copy so that a leak can be traced.
- Share only what a supplier needs for its part of the work.
- Agree in advance how quickly a supplier must report an incident, and what it must disclose.

**Employees who may be affected:** Be wary of unexpected messages that mention work projects or travel documents, and watch for signs of identity fraud.

Do not search for or download the leaked files. They contain personal data and other companies' confidential material.

## Sources & References

- [Reuters via Insurance Journal: India's Tata Electronics Hit by Cyber Breach Claiming to Expose Apple, Tesla IP Secrets](https://www.insurancejournal.com/news/international/2026/06/23/874942.htm) — Reuters via Insurance Journal, 2026-06-23
- [Reuters via Business Standard: Apple iPhone 18 Pro supplier list, parts, photos exposed in Tata data leak](https://www.business-standard.com/companies/news/apple-iphone-18-pro-supplier-list-parts-photos-exposed-in-tata-data-leak-126063000113_1.html) — Reuters via Business Standard, 2026-06-30
- [Press Trust of India via Business Standard: Govt probing Tata Electronics data breach, incident reported to CERT-In](https://www.business-standard.com/industry/news/govt-investigates-tata-electronics-breach-after-apple-iphone-data-leak-126070300679_1.html) — Press Trust of India via Business Standard, 2026-07-03
- [Press Trust of India via Business Standard: Govt studying Tata Electronics breach, entities involved say not much lost](https://www.business-standard.com/companies/news/govt-studying-tata-electronics-breach-entities-involved-say-not-much-lost-126071300513_1.html) — Press Trust of India via Business Standard, 2026-07-13
- [Group-IB: The beginning of the end: the story of Hunters International](https://www.group-ib.com/blog/hunters-international-ransomware-group/) — Group-IB, 2025-04-02
- [Darktrace: When Reality Diverges from the Playbook: Darktrace Identifies Encryption in a World Leaks Ransomware Attack](https://darktrace.com/blog/when-reality-diverges-from-the-playbook-darktrace-identifies-encryption-in-a-world-leaks-ransomware-attack) — Darktrace, 2026-03-17
- [TechCrunch: Tata Electronics, a major tech supplier to Apple and Tesla, confirms data breach](https://techcrunch.com/2026/06/22/tata-electronics-a-major-tech-supplier-to-apple-and-tesla-confirms-data-breach/) — TechCrunch, 2026-06-22
- [BleepingComputer: Tata Electronics confirms cyberattack as hackers leak data](https://bleepingcomputer.com/news/security/tata-electronics-confirms-cyberattack-as-hackers-leak-data/) — BleepingComputer, 2026-06-23
- [The Record: Tata Electronics confirms cyberattack after alleged Apple, Tesla documents appear online](https://therecord.media/tata-electronics-confirms-cyberattack) — The Record, 2026-06-23
- [Al Jazeera: Apple iPhone 18 Pro secrets leaked in Tata Electronics hack: What we know](https://www.aljazeera.com/news/2026/6/30/apple-iphone-18-pro-secrets-leaked-in-tata-electronics-hack-what-we-know) — Al Jazeera, 2026-06-30
