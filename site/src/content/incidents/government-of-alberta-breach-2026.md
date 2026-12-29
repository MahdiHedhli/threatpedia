---
eventId: "TP-2026-0503"
title: "Government of Alberta Data Breach (December 2026)"
date: 2026-12-12
attackType: "Data Breach"
severity: high
sector: "Government"
geography: "Canada"
threatActor: "Azur (claimed)"
attributionConfidence: A4
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "global-affairs-canada-nexcol-breach-2026"
tags:
  - "alberta"
  - "canada"
  - "government"
  - "data-breach"
  - "azur"
  - "social-insurance-numbers"
  - "health-care-numbers"
  - "test-data"
sources:
  - url: "https://www.alberta.ca/cybersecurity-incident"
    publisher: "Government of Alberta"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.alberta.ca/release.cfm?xID=9830738BA0264-D60A-7862-A2294DEC3C0F58B6"
    publisher: "Government of Alberta"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-17"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.alberta.ca/release.cfm?xID=983219E2E41AF-C6D1-5EB0-D06F692D6E24277F"
    publisher: "Government of Alberta"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-19"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.alberta.ca/release.cfm?xID=98338737B8831-007F-26BC-C9FEC30E362A6F1D"
    publisher: "Government of Alberta"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://oipc.ab.ca/alberta-information-and-privacy-commissioner-statement-on-the-cyberattack-experienced-by-government-of-alberta/"
    publisher: "Office of the Information and Privacy Commissioner of Alberta"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-17"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bnnbloomberg.ca/business/politics/2026/12/14/no-evidence-of-data-breach-alberta-minister-responds-to-government-data-theft-claims/"
    publisher: "BNN Bloomberg"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-14"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.ckom.com/2026/12/17/social-insurance-health-care-numbers-breached-in-alberta-government-cyberattack/"
    publisher: "The Canadian Press via 650 CKOM"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-17"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bnnbloomberg.ca/business/technology/2026/12/17/alberta-to-provide-details-on-cybersecurity-breach/"
    publisher: "BNN Bloomberg"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-17"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://globalnews.ca/news/12199783/alberta-government-cyberattack-impacts-350k/"
    publisher: "Global News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-19"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://ca.news.yahoo.com/albertans-wait-until-cyber-attack-220956724.html"
    publisher: "Edmonton Journal via Yahoo News Canada"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://ca.news.yahoo.com/alberta-govt-says-more-system-232048186.html"
    publisher: "CBC News via Yahoo News Canada"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://calgaryjournal.ca/2026/12/24/albertans-affected-by-cyberattack-will-be-updated-throughout-january/"
    publisher: "Calgary Journal"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-24"
    accessDate: "2026-12-29"
    archived: false
  - url: "https://medicinehatnews.com/news/local-news/2026/12/29/alberta-plans-new-year-breach-notices-as-nenshi-criticizes-absent-leaders/"
    publisher: "Medicine Hat News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-29"
    accessDate: "2026-12-29"
    archived: false
mitreMappings:
  - techniqueId: "T1530"
    techniqueName: "Data from Cloud Storage"
    tactic: "Collection"
    attack-version: "v19"
    confidence: possible
    evidence: "The group that claimed the attack said most of the data came from 26 cloud storage accounts. The government has confirmed that data was copied but not where it was stored."
---

## Summary

The Government of Alberta says an unauthorized party accessed its computer systems, copied information, and posted some of it online. The province learned of the incident on December 12, 2026. It said on December 14 that it had no evidence confirming a breach of Albertans' information, then confirmed one on December 16.

The government estimates that up to about 350,000 people could be affected, a figure given on December 19 and repeated in its public notice as updated on December 22. The data may include names, dates of birth, addresses, Alberta health care numbers, and social insurance numbers. Not every person had every type exposed.

Officials say the data came from a training or testing system that held real personal information mixed with invented records. A group calling itself Azur claimed the attack. The government speaks only of a criminal group and has not confirmed who was responsible. As of December 23, affected people had not yet been notified, and the province had taken about 100 systems offline to strengthen security.

## Technical Analysis

**The affected system.** Ron Anderson, deputy minister of operations for executive council, said on December 17 that the group had accessed systems including one used for training. Other accounts of the same briefing call it a testing system. Anderson said it held both fake and real information, and officials were still working out how the real data came to be there. On December 23, Anderson said that using real data for training is not standard practice, but that a sign-off process exists and had covered this data set.

The government has since confirmed that a provincial wildfire system was involved, the Calgary Journal reported on December 24. Medicine Hat News reported on December 29 that Anderson had described the Alberta Wildfire application as the only system affected. The reports do not explain how that application relates to the training or testing system. Opposition leader Naheed Nenshi asked why a wildfire database would hold social insurance numbers.

**Volume.** Officials put the data at about 500 gigabytes. Azur claimed 523 gigabytes, of which it said 415 came from 26 Microsoft Azure storage accounts. The storage claim has not been confirmed.

**Method.** The government has not said how the intruder gained access, how long the access lasted, or whether a software flaw or stolen login was involved. No ransom demand has been made public in the sources reviewed.

**Why the count may change.** Officials must separate real records from invented ones and remove duplicates. The government says the estimate could go up or down.

## Attack Chain

The sequence below covers only what officials have confirmed, with the group's claims marked.

### Stage 1: Access to government systems

An unauthorized party reached Alberta government systems, including a training or testing environment. The route is not public.

### Stage 2: Copying of data

The intruder copied information. The group claims that most of it came from cloud storage.

### Stage 3: Publication

Some personal information was posted online, according to the government. Officials said on December 23 that they could not tell how far it had spread.

## Impact Assessment

**People.** Up to about 350,000 people could be affected, as estimated on December 19. Social insurance numbers and birth dates are hard to replace and can be used for identity fraud. Officials said on December 17 that they did not believe detailed health records were involved beyond the health care numbers.

**Notification.** The government says it will contact affected people directly and offer credit monitoring and identity protection through Equifax. Medicine Hat News puts the offer at 12 months of monitoring, plus identity theft insurance of up to $1 million per person. On December 23 a deputy minister said that notices would go out early in the new year. The opposition New Democrats called that too slow.

**Services.** The government took systems offline to add protections, and Anderson said an offline system is not necessarily a compromised one. About 100 were down during the week of December 21, and about 20 had returned by the morning of December 23, according to CBC News. The government's December 23 notice listed effects on:

- student aid payments
- land titles and survey systems
- birth, marriage, and death certificates
- some online services of the Alberta Court of Justice and the Court of King's Bench
- reviews of roadside driving penalties
- the medical examiner's case system

**Oversight.** The Information and Privacy Commissioner said on December 17 that the office had first heard of a possible breach by email on December 15 and had not yet received the formal notice that provincial privacy law requires when there is a real risk of significant harm. The statement did not announce an investigation.

## Attribution

Azur, described by BNN Bloomberg as a data theft and extortion group, claimed the attack online around the weekend of December 12. The government's confirmation that data was copied and posted supports the claim that data was taken. It does not prove who took it. The province has not named the group in its own releases, and no police attribution was found by December 25, 2026. The Royal Canadian Mounted Police, the Calgary police cybercrime team, and the Canadian Centre for Cyber Security are involved in the response.

Two other events are separate:

- **[The Global Affairs Canada breach](/incidents/global-affairs-canada-nexcol-breach-2026/)**, disclosed on November 30, affected a federal export-permit system. No source reviewed links it to Alberta.
- **The release of Alberta's voter list** earlier in 2026 involved a list given to a political party. It was not part of this attack.

## Timeline

### 2026-12-12 - Breach reported to the government

The province learned of the incident. Officials also give this as the date of the breach.

### 2026-12-14 - No breach confirmed

Technology and Innovation Minister Nate Glubish said the government was investigating a criminal group's online claims and had no evidence at that time confirming that personal information was breached. Some systems were taken offline as a precaution.

### 2026-12-15 - Privacy commissioner alerted

The minister's department emailed the commissioner's office about a possible privacy breach.

### 2026-12-16 - Breach confirmed

Glubish confirmed on social media that some personal information had been accessed.

### 2026-12-17 - Data types disclosed

The government said the released data may include social insurance and health care numbers. Anderson briefed reporters on the affected system.

### 2026-12-19 - Estimate of 350,000

The government published its first estimate of the number of people and announced credit monitoring.

### 2026-12-23 - Systems offline and notices delayed

The government listed disrupted services. Officials said more shutdowns were possible and that notices were expected early in the new year.

## Remediation & Mitigation

**For people in Alberta**, the government advises:

- Do not give personal, banking, or password details to anyone who makes contact about the incident. The government says it will not call, text, or email to ask for them.
- Watch bank and credit card statements, and ask Equifax Canada and TransUnion Canada about a fraud alert.
- Contact Service Canada if a social insurance number has been misused.
- Report scams to local police or the Canadian Anti-Fraud Centre.
- Do not download the released files. Officials warned on December 23 that they may contain malware.

**For organizations**, the following is general advice and not a finding about how this breach happened:

- Use invented or properly anonymized data in test and training systems. If real records are unavoidable, protect the system as strongly as the live one and set a date for deleting them.
- Keep a list of every copy of sensitive data, including copies in cloud storage, and review who can reach each one.
- Block public access to storage accounts by default, use short-lived credentials, and alert on large downloads.
- When an attacker claims to hold data, avoid firm denials until samples have been checked.

## Sources & References

- [Government of Alberta: Cybersecurity incident](https://www.alberta.ca/cybersecurity-incident) — Government of Alberta, 2026-12-22
- [Government of Alberta: Update on the Government of Alberta cybersecurity incident](https://www.alberta.ca/release.cfm?xID=9830738BA0264-D60A-7862-A2294DEC3C0F58B6) — Government of Alberta, 2026-12-17
- [Government of Alberta: Credit protection to Albertans affected by cybersecurity incident](https://www.alberta.ca/release.cfm?xID=983219E2E41AF-C6D1-5EB0-D06F692D6E24277F) — Government of Alberta, 2026-12-19
- [Government of Alberta: Government service security upgrades](https://www.alberta.ca/release.cfm?xID=98338737B8831-007F-26BC-C9FEC30E362A6F1D) — Government of Alberta, 2026-12-23
- [Office of the Information and Privacy Commissioner of Alberta: UPDATE: Alberta Information and Privacy Commissioner statement on the cyberattack experienced by Government of Alberta](https://oipc.ab.ca/alberta-information-and-privacy-commissioner-statement-on-the-cyberattack-experienced-by-government-of-alberta/) — Office of the Information and Privacy Commissioner of Alberta, 2026-12-17
- [BNN Bloomberg: 'No evidence of data breach': Alberta minister responds to government data theft claims](https://www.bnnbloomberg.ca/business/politics/2026/12/14/no-evidence-of-data-breach-alberta-minister-responds-to-government-data-theft-claims/) — BNN Bloomberg, 2026-12-14
- [The Canadian Press via 650 CKOM: Social insurance, health-care numbers breached in Alberta government cyberattack](https://www.ckom.com/2026/12/17/social-insurance-health-care-numbers-breached-in-alberta-government-cyberattack/) — The Canadian Press via 650 CKOM, 2026-12-17
- [BNN Bloomberg: Cybersecurity breach included Albertans' social insurance, health-care numbers: province](https://www.bnnbloomberg.ca/business/technology/2026/12/17/alberta-to-provide-details-on-cybersecurity-breach/) — BNN Bloomberg, 2026-12-17
- [Global News: Approximately 350K people impacted by cyberattack on Alberta government](https://globalnews.ca/news/12199783/alberta-government-cyberattack-impacts-350k/) — Global News, 2026-12-19
- [Edmonton Journal via Yahoo News Canada: Albertans to wait until new year for cyber attack notification as dozens of government sites taken offline](https://ca.news.yahoo.com/albertans-wait-until-cyber-attack-220956724.html) — Edmonton Journal via Yahoo News Canada, 2026-12-23
- [CBC News via Yahoo News Canada: Alberta gov't says more system outages possible; NDP calls for more accountability from province](https://ca.news.yahoo.com/alberta-govt-says-more-system-232048186.html) — CBC News via Yahoo News Canada, 2026-12-23
- [Calgary Journal: Albertans affected by cyberattack will be updated throughout January](https://calgaryjournal.ca/2026/12/24/albertans-affected-by-cyberattack-will-be-updated-throughout-january/) — Calgary Journal, 2026-12-24
- [Medicine Hat News: Alberta plans new-year breach notices as Nenshi criticizes absent leaders](https://medicinehatnews.com/news/local-news/2026/12/29/alberta-plans-new-year-breach-notices-as-nenshi-criticizes-absent-leaders/) — Medicine Hat News, 2026-12-29
