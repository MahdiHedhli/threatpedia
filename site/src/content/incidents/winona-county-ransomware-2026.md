---
eventId: TP-2026-0013
title: Winona County Targeted by Second Ransomware Attack in 2026
date: 2026-04-06
attackType: Ransomware
severity: high
sector: Government
geography: United States
threatActor: "Interlock (claimed)"
attributionConfidence: A4
reviewStatus: draft_ai
confidenceGrade: C
generatedBy: dangermouse-bot
generatedDate: 2026-04-20
cves: []
relatedSlugs:
  - "foster-city-ransomware-2026"
  - "passaic-county-medusa-ransomware-2026"
tags:
  - "ransomware"
  - "minnesota"
  - "county-government"
  - "national-guard"
  - "data-breach"
  - "interlock"
sources:
  - url: "https://www.lrl.mn.gov/archive/execorders/2026-06.pdf"
    publisher: "State of Minnesota"
    publisherType: government
    reliability: R1
    publicationDate: "2026-04-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.winonapost.com/news/winona-county-suffers-2nd-cyberattack-national-guard-mobilized/article_ab3d78d2-4348-40db-a7e0-5fdd28611217.html"
    publisher: "Winona Post"
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.mprnews.org/story/2026/04/08/winona-county-cyberattack-national-guard-response"
    publisher: "MPR News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.winonapost.com/news/winona-county-restores-systems-following-2nd-cyberattack/article_bac4f182-e39c-4019-85cf-f67dd6db36e1.html"
    publisher: "Winona Post"
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-23"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.winonapost.com/news/winona-county-hackers-released-personal-data/article_93451c81-50cc-4d48-b36c-61ed1961275a.html"
    publisher: "Winona Post"
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-30"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.comparitech.com/news/cybercriminals-say-they-hacked-winona-county-mn-again/"
    publisher: "Comparitech"
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-30"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.kttc.com/2026/08/31/winona-county-pays-128k-ransom-following-back-to-back-cyberattacks/"
    publisher: "KTTC"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://mprnews.org/story/2026/09/06/winona-county-attacked-again-in-cyberattack-after-paying-128-ransom"
    publisher: "MPR News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-06"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://winonacounty.gov/31/Notice-of-Data-Security-Incident"
    publisher: "Winona County"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.kttc.com/2026/10/12/winona-county-begins-notifying-residents-about-information-stolen-during-spring-ransomware-attack/"
    publisher: "KTTC"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.kfyrtv.com/2026/12/04/walz-authorizes-disaster-assistance-winona-county-after-two-cyberattacks/"
    publisher: "KFYR"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-04"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.mprnews.org/story/2026/12/05/gov-walz-authorizes-state-disaster-aid-for-winona-county-cyberattacks"
    publisher: "MPR News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-05"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: T1486
    techniqueName: "Data Encrypted for Impact"
    tactic: "Impact"
    attack-version: "v19"
    confidence: probable
    evidence: "Winona County says it detected ransomware on its network on April 7, 2026, and later restored its systems and data. It has not described the encryption itself."
---

## Summary

Winona County, Minnesota, was hit by ransomware in early April 2026, less than three months after a separate ransomware attack in January. The county declared a local emergency, and Governor Tim Walz sent the Minnesota National Guard's cyber team to help. The county said on April 23 that its systems and data were restored.

The attackers also took data. The county says they were in its network between March 13 and April 7 and copied county files. In late April it said they had released some of that information. It began mailing letters to affected people on October 8. None of the reports reviewed gives the number of people affected.

The ransomware group Interlock claimed the attack, according to Comparitech. The county has not named the attackers in the statements reviewed. It paid $128,539.57 after the January attack. In April, officials declined to say whether they had paid after the second one.

## Technical Analysis

The county has not said how the attackers got in, which ransomware they used or how many systems were affected. When it announced the recovery, it also declined to explain how systems were restored. No technical indicators have been published in the sources reviewed.

What is confirmed is the period of access. The county's notice says the attackers had access from March 13, more than three weeks before the ransomware was found.

Sources give two dates for the attack. The governor's order says it began on Monday, April 6, and continued overnight. The county says it detected and responded to the ransomware on April 7.

The county said early on that different attackers appeared to be behind the January and April incidents. Its administrator, Maureen Holte, said improvements made after January helped the county detect and respond to the second attack.

## Attack Chain

### Stage 1: Network Access

Attackers had access to the county's network from March 13. The method has not been disclosed.

### Stage 2: Data Theft

They copied county data at some point between March 13 and April 7.

### Stage 3: Ransomware

Ransomware disrupted county systems on April 6 and 7. The county took systems offline as a precaution.

### Stage 4: Data Release

The county said on April 29 that the attackers had released information taken from its network.

## Impact Assessment

### Services

Accounts of emergency services differ. The county said they were never interrupted and that 911 kept running. The governor's order said the attack impaired the county's ability to provide emergency and critical services. KTTC later reported that motor vehicle and vital statistics systems were offline for days. MPR News said some work moved to pen and paper.

Public-facing systems came back in phases. Offices expected to be close to full operation on April 24, with a backlog of requests.

### Personal data

The county's notice says the information involved may include:

- names, addresses, dates of birth and Social Security numbers
- driver's license, passport, immigration, taxpayer, military and veteran identification numbers
- financial account and payment card information
- medical and health insurance information
- information in law enforcement reports, fingerprints and DNA reports from paternity tests
- usernames and passwords for non-financial accounts

### Cost

On December 4, Walz authorized state disaster aid covering 75 percent of eligible costs from both attacks. State officials verified $289,420 in eligible damage from the April attack and estimated $196,740 for January, KFYR reported. The state's expected share is $217,065 for April and $147,555 for January. The January ransom is not eligible for the aid, and insurance covered about $50,000 of it.

## Attribution

Comparitech reported on April 30 that Interlock had claimed the attack on its leak site and said it stole more than 2 million files. Comparitech could not verify the claim and said the county had not acknowledged it. The county has confirmed that its attackers released stolen data, but it did not name them.

No group has been named for the January attack in the sources reviewed.

## Timeline

### 2026-01-22 — First Attack Found

The county discovers the January ransomware attack. It is largely resolved by February 20, and the county pays a ransom.

### 2026-03-13 — Earliest Known Access

The access period given in the county's notice of the second incident begins.

### 2026-04-06 — Second Attack Begins

The attack disrupts county systems, according to the governor's order.

### 2026-04-07 — Ransomware Detected, Guard Authorized

The county detects ransomware and responds. Walz signs Emergency Executive Order 26-06, which allows the National Guard to assist.

### 2026-04-23 — Systems Restored

The county announces that its systems and data have been restored.

### 2026-04-29 — Data Release Confirmed

The county says the attackers released information from its network.

### 2026-08-31 — January Ransom Reported

KTTC reports that the county paid $128,539.57 after the January attack.

### 2026-10-08 — Letters Mailed

The county begins notifying people affected by the April incident.

### 2026-12-04 — State Aid Authorized

Walz authorizes disaster assistance for both attacks.

## Remediation & Mitigation

The county brought in outside cybersecurity and forensics consultants and notified the FBI and state agencies. The board chair, Chris Meyer, said the National Guard tripled the number of people working on the problem and helped harden internet-facing systems. The county says its response includes new security tools, network monitoring with endpoint detection and an organization-wide password reset.

People who received a letter, or think they are affected, can take these steps:

- Call the county's assistance line at 866-200-0895.
- Take up the free credit monitoring if it is offered. KTTC says it is for people whose Social Security or driver's license number was stolen.
- Place a free security freeze and check credit reports and account statements.
- Change any password that was also used for a county account.

Other local governments can take these general precautions:

- Keep offline backups and test restoring from them.
- After an incident, look for remaining access and close the entry point before returning to normal operation.
- Agree in advance how to request help from state agencies and the National Guard.

**Correction, 2026-12-24:** Two IP addresses, two file names, an attack path through a web gateway and a $1.2 million cost estimate were removed from this page because no source supports them. Remove any blocks or alerts based on those indicators.

## Sources & References

- [State of Minnesota: Emergency Executive Order 26-06, Providing Assistance to Winona County](https://www.lrl.mn.gov/archive/execorders/2026-06.pdf) — State of Minnesota, 2026-04-07
- [Winona Post: Winona County suffers 2nd cyberattack; National Guard mobilized](https://www.winonapost.com/news/winona-county-suffers-2nd-cyberattack-national-guard-mobilized/article_ab3d78d2-4348-40db-a7e0-5fdd28611217.html) — Winona Post, 2026-04-07
- [MPR News: Walz authorizes National Guard to help Winona County respond to cyberattack](https://www.mprnews.org/story/2026/04/08/winona-county-cyberattack-national-guard-response) — MPR News, 2026-04-08
- [Winona Post: Winona County restores systems following 2nd cyberattack](https://www.winonapost.com/news/winona-county-restores-systems-following-2nd-cyberattack/article_bac4f182-e39c-4019-85cf-f67dd6db36e1.html) — Winona Post, 2026-04-23
- [Winona Post: Winona County: Hackers released personal data](https://www.winonapost.com/news/winona-county-hackers-released-personal-data/article_93451c81-50cc-4d48-b36c-61ed1961275a.html) — Winona Post, 2026-04-30
- [Comparitech: Cybercriminals say they hacked Winona County, MN (again)](https://www.comparitech.com/news/cybercriminals-say-they-hacked-winona-county-mn-again/) — Comparitech, 2026-04-30
- [KTTC: Winona County pays $128k ransom following back-to-back cyberattacks](https://www.kttc.com/2026/08/31/winona-county-pays-128k-ransom-following-back-to-back-cyberattacks/) — KTTC, 2026-08-31
- [MPR News: Winona County paid $128K ransom after cyberattack; then was attacked again](https://mprnews.org/story/2026/09/06/winona-county-attacked-again-in-cyberattack-after-paying-128-ransom) — MPR News, 2026-09-06
- [Winona County: Notice of Data Security Incident](https://winonacounty.gov/31/Notice-of-Data-Security-Incident) — Winona County, 2026-10-08
- [KTTC: Winona County begins notifying residents about information stolen during spring ransomware attack](https://www.kttc.com/2026/10/12/winona-county-begins-notifying-residents-about-information-stolen-during-spring-ransomware-attack/) — KTTC, 2026-10-12
- [KFYR: Walz authorizes disaster assistance for Winona County after two cyberattacks](https://www.kfyrtv.com/2026/12/04/walz-authorizes-disaster-assistance-winona-county-after-two-cyberattacks/) — KFYR, 2026-12-04
- [MPR News: Gov. Walz authorizes state disaster aid for Winona County cyberattacks](https://www.mprnews.org/story/2026/12/05/gov-walz-authorizes-state-disaster-aid-for-winona-county-cyberattacks) — MPR News, 2026-12-05
