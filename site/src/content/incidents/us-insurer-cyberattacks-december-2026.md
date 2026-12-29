---
eventId: TP-2026-0504
title: "Allstate, MetLife, Athene and Erie Disclose Cyber Incidents Within Eight Days (December 2026)"
date: 2026-11-18
attackType: "Unauthorized Access"
severity: high
sector: "Insurance"
geography: "United States"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: A
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "principal-financial-group-outage-2026"
tags:
  - "allstate"
  - "metlife"
  - "athene"
  - "erie-insurance"
  - "insurance"
  - "financial-services"
  - "data-breach"
  - "service-outage"
  - "sec-filing"
  - "ai-driven-attacks"
sources:
  - url: "https://www.sec.gov/Archives/edgar/data/899051/000089905126000166/all-20261215.htm"
    publisher: "The Allstate Corporation"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-15"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.sec.gov/ix?doc=/Archives/edgar/data/0001099219/000109921926000069/met-20261118.htm"
    publisher: "MetLife"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-15"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.sec.gov/Archives/edgar/data/1527469/000152746926000095/ahl-20261214.htm"
    publisher: "Athene Holding"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-14"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.sec.gov/Archives/edgar/data/922621/000162828026080658/erie-20261216.htm"
    publisher: "Erie Indemnity Company"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://news.delaware.gov/2026/12/17/consumer-alert-allstate-insurance-co-service-interruptions-and-claims-assistance/"
    publisher: "Delaware Department of Insurance"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.securityweek.com/cyberattack-wave-hits-us-insurers-as-metlife-athene-allstate-come-forward/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-16"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://bleepingcomputer.com/news/security/allstate-blames-service-disruptions-on-ai-driven-cyberattacks"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-16"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.insurancejournal.com/news/national/2026/12/22/896770.htm"
    publisher: "Insurance Journal"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.cybersecuritydive.com/news/erie-insurance-disruption-data-theft-cyberattack/886683/"
    publisher: "Cybersecurity Dive"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.businessinsurance.com/cyberattacks-could-threaten-insurers-ratings-fitch/"
    publisher: "Business Insurance"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-18"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.law360.com/articles/2569897/allstate-faces-data-breach-action-alleging-ai-cyberattack"
    publisher: "Law360"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-21"
    accessDate: "2026-12-29"
    archived: false
  - url: "https://www.asppa-net.org/news/2026/12/in-aftermath-of-cyber-incidents-concerns-shift/"
    publisher: "American Society of Pension Professionals & Actuaries"
    publisherType: community
    reliability: R2
    publicationDate: "2026-12-23"
    accessDate: "2026-12-29"
    archived: false
  - url: "https://finance.yahoo.com/technology/ai/articles/erie-insurance-facing-lawsuits-following-200850212.html"
    publisher: "YourErie.com via Yahoo Finance"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-28"
    accessDate: "2026-12-29"
    archived: false
mitreMappings:
  - techniqueId: "T1588.007"
    techniqueName: "Artificial Intelligence"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: possible
    evidence: "Allstate says it believes the activity it faced was driven by AI tools. The claim is the company's own, and no technical detail or independent confirmation has been published."
---

## Summary

Four large US insurers told the Securities and Exchange Commission (SEC) about cyber incidents between December 14 and December 21, 2026. Athene filed first, followed by MetLife and Allstate on December 15 and Erie Indemnity on December 21.

**No source reviewed shows that the four cases are connected.** None of the filings names an attacker, explains how access was gained, or ties the company's incident to another insurer's. SecurityWeek, reviewing the first three, reported that no evidence links them. The word "wave" describes their timing.

The effects also differ. Allstate had weeks of service outages and has not said whether data was taken. MetLife says data in its US group benefits portals was exposed. Athene expects that personal information of a substantial number of people was accessed. Erie believes an intruder took policy and claims information. Only Allstate has blamed attacks driven by artificial intelligence (AI).

## Technical Analysis

This is what each company had disclosed as of December 23, 2026:

| Company | Incident date given | Filing date | Data | Operations |
|---|---|---|---|---|
| Allstate | Suspicious activity from November 18 | December 15 | Not stated | Applications taken offline; service, agent support, and new sales disrupted |
| MetLife | Identified November 18 | December 15 | "Certain data" in US group benefits portals exposed | Some systems offline for less than a day |
| Athene | Detected December 9 | December 14 | Expects access to personal information of many people | Some systems offline; business largely normal |
| Erie Indemnity | "Recently"; filing lists December 16 as the event date | December 21 | Believes policy and claims information was accessed and taken | "Minor interruptions," according to the company |

All four used the SEC form's section for other events, not the one reserved for cybersecurity incidents a company has judged material. Allstate and MetLife say they do not expect a material effect on their finances. Athene says it has seen no material effect on operations and has not concluded that one on its finances is reasonably likely. Erie had not finished that assessment when it filed.

**The AI claim.** Allstate says it now believes the activity was AI-driven. Its chief executive, Tom Wilson, said the company had been attacked "almost continuously" by AI tools. These are the company's own statements. No independent confirmation was found in the sources reviewed, and Allstate has not explained what the tools did. The filings from MetLife, Athene, and Erie do not make the same claim about their incidents, although Cybersecurity Dive and some other news outlets have described the MetLife and Athene cases as AI-enabled.

**What has not been published.** None of the companies has released technical indicators, a vulnerability, or a description of the malware or accounts involved.

## Attack Chain

The sources do not support a step-by-step reconstruction for any of the four companies. The stages below cover only what the companies disclosed.

### Stage 1: Unauthorized activity

Allstate and MetLife both date their incidents to November 18. No source reviewed treats the shared date as evidence of a common cause. Athene detected its intrusion on December 9. Erie has not given a date of first access.

### Stage 2: Access to data

MetLife confirms exposure in one set of portals. Athene anticipates that personal information was accessed. Erie believes information was both accessed and removed.

### Stage 3: Containment

Allstate, MetLife, and Athene took systems offline themselves. At Allstate, those defensive steps are what the company says caused the outages. Erie described its interruptions as a result of protective measures.

## Impact Assessment

**Allstate.** The company told Delaware's regulator that the disruptions began around November 18, while SecurityWeek dates them from November 23. Allstate said on December 1 that nearly all customer support services had returned, although some applications were still offline. Insurance Journal reported on December 22 that agents were still describing problems. Allstate says it used backup plans for claims and roadside assistance, and that affected customers will not lose coverage or pay late fees.

**MetLife.** The company says the portals are working again and that it knows of no misuse of the exposed data. It has not said what kinds of data were involved or how many people are affected.

**Athene.** The company has found no loss of company or customer funds. It says it continues to process applications and pay policyholders. It has not published a count.

**Erie.** Online accounts and the mobile app were unavailable as of the evening of December 22, according to Cybersecurity Dive. The company has not said how many policyholders are affected.

**Regulators.** Delaware's insurance commissioner, Trinidad Navarro, criticized Allstate for a long delay in notifying the state. The state's insurance department is examining compliance with its data security law. Its notice, updated December 23, says Allstate reported the activity contained as of November 25, but that the department was still confirming this.

**Lawsuits.** At least three proposed class actions were pending against Erie as of December 28, YourErie.com reported. They claim that the company did not do enough to protect personal information after its June 2025 cyberattack. Erie declined to comment on the suits and said its investigation continues. A proposed class action against Allstate was reported on December 21, and the American Society of Pension Professionals & Actuaries wrote on December 23 that MetLife faced at least seven suits. These are allegations, not findings.

**Credit ratings.** Fitch Ratings said the incidents at Allstate, MetLife, Athene, and Principal Financial Group had not materially affected their credit profiles, Business Insurance reported on December 18. Fitch warned that future attacks could lead to downgrades. Its comments came before Erie's disclosure.

## Attribution

No attacker has been identified for any of the four incidents. BleepingComputer found no public claim of responsibility for the Allstate attack when it reported on December 16.

Athene's filing says cyber incidents have increased in recent months at banks, insurers, their service providers, and other organizations. That is a general statement about the environment. It does not say the same group attacked other insurers.

Erie was also attacked in 2025. Cybersecurity Dive names it among the victims of the Scattered Spider group's campaign that year but does not attribute the December 2026 incident to the group.

Other companies in the sector reported incidents in the same weeks. They include [Principal Financial Group](/incidents/principal-financial-group-outage-2026/), which took systems offline after detecting suspicious activity on December 2. No source reviewed ties that case to the four described here.

## Timeline

### 2026-11-18 — Allstate and MetLife incidents begin

Allstate identifies suspicious activity. MetLife identifies a security event affecting its US group benefits portals.

### 2026-12-01 — Allstate reports most support restored

The company says nearly all customer support services are back, with some applications still offline.

### 2026-12-09 — Athene detects an intrusion

Athene takes certain systems offline.

### 2026-12-14 — Athene files with the SEC

It says it expects that personal information was accessed.

### 2026-12-15 — MetLife and Allstate file with the SEC

MetLife confirms data exposure. Allstate says it believes its outages came from AI-driven attacks.

### 2026-12-17 — Delaware issues a consumer alert about Allstate

The state updates the notice on December 23.

### 2026-12-21 — Erie Indemnity files with the SEC

It reports suspected theft of policy and claims information.

## Remediation & Mitigation

**For customers of these companies:**

- Contact the insurer through a number on a policy document or by typing its web address. Be wary of unexpected calls, texts, or emails about a claim, refund, or missed payment.
- Watch for a breach notice. MetLife, Athene, and Erie have said they will send the notices that the law requires.
- Allstate customers in Delaware who cannot reach the company or resolve a claim can contact the state insurance department's Consumer Services Division.

**For insurers and other financial firms,** no company has published details that would support a specific detection. General measures that fit the disclosed effects include:

- Review access to customer, employer, and agent portals, and look for unusual volumes of record views or downloads.
- Prepare to take individual applications offline without stopping claims and payments, and rehearse manual alternatives.
- Add verification steps before changing payment details. Athene says it introduced enhanced verification after its incident.
- Check state notification deadlines early. They can apply before an investigation is complete.

## Sources & References

- [The Allstate Corporation: Form 8-K, December 15, 2026](https://www.sec.gov/Archives/edgar/data/899051/000089905126000166/all-20261215.htm) — The Allstate Corporation, 2026-12-15
- [MetLife: Form 8-K, November 18, 2026 event](https://www.sec.gov/ix?doc=/Archives/edgar/data/0001099219/000109921926000069/met-20261118.htm) — MetLife, 2026-12-15
- [Athene Holding: Form 8-K, December 14, 2026](https://www.sec.gov/Archives/edgar/data/1527469/000152746926000095/ahl-20261214.htm) — Athene Holding, 2026-12-14
- [Erie Indemnity Company: Form 8-K, December 16, 2026 event](https://www.sec.gov/Archives/edgar/data/922621/000162828026080658/erie-20261216.htm) — Erie Indemnity Company, 2026-12-21
- [Delaware Department of Insurance: Consumer Alert: Allstate Insurance Co. Service Interruptions and Claims Assistance](https://news.delaware.gov/2026/12/17/consumer-alert-allstate-insurance-co-service-interruptions-and-claims-assistance/) — Delaware Department of Insurance, 2026-12-23
- [SecurityWeek: Cyberattack Wave Hits US Insurers as MetLife, Athene, Allstate Disclose Incidents](https://www.securityweek.com/cyberattack-wave-hits-us-insurers-as-metlife-athene-allstate-come-forward/) — SecurityWeek, 2026-12-16
- [BleepingComputer: Allstate blames service disruptions on AI-driven cyberattacks](https://bleepingcomputer.com/news/security/allstate-blames-service-disruptions-on-ai-driven-cyberattacks) — BleepingComputer, 2026-12-16
- [Insurance Journal: Erie Insurance Discloses Data Breach, Shuts Down Online and App Services](https://www.insurancejournal.com/news/national/2026/12/22/896770.htm) — Insurance Journal, 2026-12-22
- [Cybersecurity Dive: Erie Insurance discloses operations disruption, data theft from cyberattack](https://www.cybersecuritydive.com/news/erie-insurance-disruption-data-theft-cyberattack/886683/) — Cybersecurity Dive, 2026-12-23
- [Business Insurance: Cyberattacks could threaten insurers' ratings: Fitch](https://www.businessinsurance.com/cyberattacks-could-threaten-insurers-ratings-fitch/) — Business Insurance, 2026-12-18
- [Law360: Allstate Faces Data Breach Action Alleging AI Cyberattack](https://www.law360.com/articles/2569897/allstate-faces-data-breach-action-alleging-ai-cyberattack) — Law360, 2026-12-21
- [American Society of Pension Professionals & Actuaries: In Aftermath of Cyber Incidents, Concerns Shift](https://www.asppa-net.org/news/2026/12/in-aftermath-of-cyber-incidents-concerns-shift/) — American Society of Pension Professionals & Actuaries, 2026-12-23
- [YourErie.com via Yahoo Finance: Erie Insurance facing lawsuits following cybersecurity attack](https://finance.yahoo.com/technology/ai/articles/erie-insurance-facing-lawsuits-following-200850212.html) — YourErie.com via Yahoo Finance, 2026-12-28
