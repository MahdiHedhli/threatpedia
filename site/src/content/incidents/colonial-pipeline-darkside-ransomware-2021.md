---
eventId: TP-2021-0001
title: "Colonial Pipeline Ransomware Attack by DarkSide"
date: 2021-05-07
attackType: Ransomware
severity: critical
sector: Energy & Utilities
geography: United States
threatActor: DarkSide
attributionConfidence: A1
reviewStatus: "under_review"
confidenceGrade: A
generatedBy: ai_ingestion
generatedDate: 2026-04-14
cves: []
relatedSlugs:
  - darkside
tags:
  - ransomware
  - darkside
  - critical-infrastructure
  - energy
  - pipeline
  - ransom-payment
sources:
  - url: "https://www.fbi.gov/news/press-releases/fbi-statement-on-compromise-of-colonial-pipeline-networks"
    publisher: "FBI"
    publisherType: government
    reliability: R1
    publicationDate: "2021-05-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.hsgac.senate.gov/imo/media/doc/Testimony-Blount-2021-06-08.pdf"
    publisher: "U.S. Senate Committee on Homeland Security and Governmental Affairs"
    publisherType: government
    reliability: R1
    publicationDate: "2021-06-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://democrats-homeland.house.gov/download/carmakal-testimony-full-69&download=1"
    publisher: "U.S. House Committee on Homeland Security"
    publisherType: government
    reliability: R1
    publicationDate: "2021-06-09"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/opa/pr/department-justice-seizes-23-million-cryptocurrency-paid-ransomware-extortionists-darkside"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2021-06-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/shining-a-light-on-darkside-ransomware-operations"
    publisher: "Mandiant"
    publisherType: research
    reliability: R1
    publicationDate: "2021-05-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cisa.gov/news-events/analysis-reports/ar21-189a"
    publisher: "CISA"
    publisherType: government
    reliability: R1
    publicationDate: "2021-07-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.eia.gov/todayinenergy/detail.php?id=47996"
    publisher: "U.S. Energy Information Administration"
    publisherType: government
    reliability: R1
    publicationDate: "2021-05-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.phmsa.dot.gov/news/phmsa-issues-proposed-civil-penalty-nearly-1-million-colonial-pipeline-company-control-room"
    publisher: "PHMSA"
    publisherType: government
    reliability: R1
    publicationDate: "2022-05-05"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://primis.phmsa.dot.gov/enforcement-documents/32022026NOPV/32022026NOPV_Consent%20Agreement%20and%20Order_09012023_%2820-173062%29.pdf"
    publisher: "PHMSA"
    publisherType: government
    reliability: R1
    publicationDate: "2023-09-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.federalregister.gov/documents/2021/09/24/2021-20738/ratification-of-security-directive"
    publisher: "Federal Register"
    publisherType: government
    reliability: R1
    publicationDate: "2021-09-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://public-inspection.federalregister.gov/2025-24198.pdf"
    publisher: "Federal Register"
    publisherType: government
    reliability: R1
    publicationDate: "2026-01-02"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://2021-2025.state.gov/reward-offers-for-information-to-bring-darkside-ransomware-variant-co-conspirators-to-justice/"
    publisher: "U.S. Department of State"
    publisherType: government
    reliability: R1
    publicationDate: "2021-11-04"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.aljazeera.com/economy/2021/6/4/hackers-breached-colonial-pipeline-with-one-compromised-password"
    publisher: "Al Jazeera"
    publisherType: media
    reliability: R2
    publicationDate: "2021-06-04"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cybersecuritydive.com/news/colonial-Joseph-Blount-ransomware-legacy-vpn/601523"
    publisher: "Cybersecurity Dive"
    publisherType: media
    reliability: R2
    publicationDate: "2021-06-09"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://amp.insurancejournal.com/news/national/2021/05/10/613331.htm"
    publisher: "Insurance Journal"
    publisherType: media
    reliability: R2
    publicationDate: "2021-05-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.wbur.org/news/2021/05/15/pipeline-operator-says-normal-operations-have-resumed"
    publisher: "WBUR"
    publisherType: media
    reliability: R2
    publicationDate: "2021-05-15"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://bidenwhitehouse.archives.gov/briefing-room/statements-releases/2021/05/12/fact-sheet-president-signs-executive-order-charting-new-course-to-improve-the-nations-cybersecurity-and-protect-federal-government-networks"
    publisher: "The White House"
    publisherType: government
    reliability: R1
    publicationDate: "2021-05-12"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: T1133
    techniqueName: External Remote Services
    tactic: Initial Access
    attack-version: "v19"
    confidence: confirmed
    evidence: "Mandiant's Charles Carmakal testified that the attacker logged in through a legacy virtual private network profile that did not require a one-time passcode."
  - techniqueId: T1078
    techniqueName: Valid Accounts
    tactic: Initial Access
    attack-version: "v19"
    confidence: confirmed
    evidence: "Carmakal testified that the attacker used an employee's username and password."
  - techniqueId: T1486
    techniqueName: Data Encrypted for Impact
    tactic: Impact
    attack-version: "v19"
    confidence: confirmed
    evidence: "The FBI confirmed that DarkSide ransomware was responsible for the compromise of Colonial Pipeline's networks."
  - techniqueId: T1657
    techniqueName: Financial Theft
    tactic: Impact
    attack-version: "v19"
    confidence: confirmed
    evidence: "The Justice Department says Colonial Pipeline reported paying a ransom of about 75 bitcoins."
---

## Summary

On May 7, 2021, Colonial Pipeline found ransomware on its business IT network and shut down its entire pipeline system, which runs more than 5,500 miles. The company's chief executive, Joseph Blount, told the Senate that the system carries nearly half of the fuel used on the East Coast. It began returning the lines to service on the evening of May 12 and reported normal operations on May 15.

The FBI confirmed on May 10 that DarkSide ransomware was responsible. The attackers had logged in on April 29 through an old virtual private network (VPN) profile that required only a username and password. Colonial shut the pipeline down to keep the malware from reaching the systems that control it. Mandiant, which investigated, found no sign that the attackers had reached those systems.

Colonial paid a ransom of about 75 bitcoins, worth roughly $4.4 million. On June 7, 2021, the U.S. Department of Justice announced that it had seized 63.7 of those bitcoins, then valued at about $2.3 million.

## Technical Analysis

Charles Carmakal of Mandiant told a House committee that the earliest evidence of compromise dated from April 29, 2021. The attacker used a legacy VPN profile with an employee's username and password, and the profile did not ask for a one-time passcode. Blount said the profile was not intended to be in use.

How the attackers got the password is not known. Bloomberg reported that it was later found in a batch of leaked passwords on the dark web, but Carmakal said he was not certain that this was the source. Blount described it as a complex password.

DarkSide ran as ransomware-as-a-service. Its operators supplied the malware, and affiliates carried out intrusions for a share of the payments. Citing forum advertisements, Mandiant said the operators kept 25 percent of ransoms below $500,000 and 10 percent of those above $5 million. The Windows version that Mandiant analyzed encrypted files, deleted volume shadow copies, and left a text ransom note whose name began with README. That analysis does not mention Colonial, so it describes the malware family and not what happened on Colonial's machines.

## Attack Chain

### Stage 1: VPN Login

The attacker signed in on April 29, 2021, with valid credentials and no second factor.

### Stage 2: Data Theft

Bloomberg reported that nearly 100 gigabytes of data were stolen. Carmakal's written testimony does not give a figure. The tools used inside the network and the route taken through it have not been described in the sources cited here.

### Stage 3: Ransomware

An employee found a ransom note on an IT system shortly before 5:00 a.m. Eastern time on May 7.

### Stage 4: Precautionary Shutdown

Staff began shutting down the pipeline at about 5:55 a.m. and confirmed by 6:10 a.m. that all of it had stopped.

## Impact Assessment

The U.S. Energy Information Administration (EIA) said the halt led to outages at many gas stations in the Lower Atlantic states as drivers also stocked up. The average price of regular gasoline there rose 10 cents in a week, to $2.88 a gallon on May 17. The national average reached $3.03, passing $3.00 for the first time since October 2014. The EIA said the disruption prompted the increase.

In May 2022, the Pipeline and Hazardous Materials Safety Administration (PHMSA) proposed a $986,400 penalty for control room management failures. It said a probable failure to prepare for a manual shutdown and restart had contributed to the national effects of the outage. The case ended in a consent order on September 1, 2023, with a penalty of $948,400. Colonial neither admitted nor denied the allegations. In the order, PHMSA said it was not alleging that Colonial had caused the cyberattack.

The Transportation Security Administration (TSA) issued Security Directive Pipeline-2021-01 on May 26, 2021, and Pipeline-2021-02 on July 19, 2021. The first required critical pipeline operators to report incidents within 12 hours, appoint a cybersecurity coordinator, and assess their own practices. The second required specific protective measures and a response plan. A notice published on January 2, 2026, shows that the agency was still using the 2021-02 series and planned to go on collecting the plans it requires.

President Joe Biden signed Executive Order 14028 on federal cybersecurity on May 12, 2021. The White House named the Colonial incident as one of three recent examples of the threat, alongside SolarWinds and Microsoft Exchange.

## Attribution

The FBI named DarkSide ransomware as responsible, and the Justice Department described the payment as made to DarkSide. DarkSide is a criminal service used by several affiliates. The sources cited here do not say which affiliate broke into Colonial.

On May 10, Reuters reported a statement by the group that its goal was "to make money, and not creating problems for society."

Mandiant reported that several criminal actors cited a May 13 announcement that appeared to come from DarkSide's operators to their affiliates. It said they had lost access to their blog, payment, and content servers and would close the service, citing pressure from law enforcement and the United States. Mandiant had not verified the claim and noted speculation that it was an exit scam.

In November 2021, the U.S. State Department offered up to $10 million for information on DarkSide's leaders and up to $5 million for information leading to the arrest or conviction of participants.

## Timeline

### 2021-04-29 — Earliest Known Access

The attacker logs in through the legacy VPN profile.

### 2021-05-07 — Ransomware Found and Pipeline Shut Down

Colonial finds the ransom note and stops the whole system by 6:10 a.m. Eastern time.

### 2021-05-08 — Ransom Paid

The Justice Department gives this date for the payment of about 75 bitcoins.

### 2021-05-10 — FBI Names DarkSide

The FBI confirms that DarkSide ransomware was used.

### 2021-05-12 — Restart Begins

Colonial begins returning its lines to service in the evening.

### 2021-05-13 — DarkSide Says It Is Closing

An announcement attributed to the operators says they have lost their infrastructure.

### 2021-05-15 — Normal Operations

Colonial says the system is back to normal operations.

### 2021-05-26 — First TSA Directive

TSA issues Security Directive Pipeline-2021-01.

### 2021-06-07 — Ransom Seizure Announced

The Justice Department announces the seizure of 63.7 bitcoins.

### 2021-11-04 — Reward Offered

The State Department announces rewards for information on DarkSide.

### 2023-09-01 — Regulatory Case Settled

PHMSA issues a consent order with a $948,400 penalty.

## Remediation & Mitigation

General lessons that follow from the documented facts:

- Require multifactor authentication on every remote access path, including old profiles.
- Find and remove VPN profiles and accounts that are no longer in use.
- Separate business IT from pipeline or plant control networks, and know in advance which operations can continue if IT is lost.
- Practice manual shutdown and restart, along with the internal communication they need. PHMSA's case centered on this.
- Keep offline backups and test restoring from them.

U.S. pipeline operators that TSA has designated as critical must also have an approved cybersecurity implementation plan, a response plan tested at least once a year, and an annual assessment plan.

On December 24, 2026, two SHA-256 values labeled as DarkSide samples were removed because neither matches a sample in any report reviewed. One had the same opening characters as a DarkSide file that CISA analyzed in July 2021 but a different ending. CISA said it had no evidence that its file was related to the pipeline incident. No file hash, address, or domain from the Colonial intrusion was found in the sources cited here.

## Sources & References

- [FBI: FBI Statement on Compromise of Colonial Pipeline Networks](https://www.fbi.gov/news/press-releases/fbi-statement-on-compromise-of-colonial-pipeline-networks) — FBI, 2021-05-10
- [U.S. Senate Committee on Homeland Security and Governmental Affairs: Testimony of Joseph Blount, President and Chief Executive Officer, Colonial Pipeline Company](https://www.hsgac.senate.gov/imo/media/doc/Testimony-Blount-2021-06-08.pdf) — U.S. Senate Committee on Homeland Security and Governmental Affairs, 2021-06-08
- [U.S. House Committee on Homeland Security: Testimony of Charles Carmakal, Mandiant](https://democrats-homeland.house.gov/download/carmakal-testimony-full-69&download=1) — U.S. House Committee on Homeland Security, 2021-06-09
- [U.S. Department of Justice: Department of Justice Seizes $2.3 Million in Cryptocurrency Paid to the Ransomware Extortionists Darkside](https://www.justice.gov/opa/pr/department-justice-seizes-23-million-cryptocurrency-paid-ransomware-extortionists-darkside) — U.S. Department of Justice, 2021-06-07
- [Mandiant: Shining a Light on DARKSIDE Ransomware Operations](https://cloud.google.com/blog/topics/threat-intelligence/shining-a-light-on-darkside-ransomware-operations) — Mandiant, 2021-05-11
- [CISA: MAR-10337802-1.v1: DarkSide Ransomware](https://cisa.gov/news-events/analysis-reports/ar21-189a) — CISA, 2021-07-08
- [U.S. Energy Information Administration: Average U.S. retail gasoline price exceeds $3.00 for the first time since late 2014](https://www.eia.gov/todayinenergy/detail.php?id=47996) — U.S. Energy Information Administration, 2021-05-18
- [PHMSA: PHMSA Issues Proposed Civil Penalty of Nearly $1 Million to Colonial Pipeline Company for Control Room Management Failures](https://www.phmsa.dot.gov/news/phmsa-issues-proposed-civil-penalty-nearly-1-million-colonial-pipeline-company-control-room) — PHMSA, 2022-05-05
- [PHMSA: Consent Agreement and Order, CPF 3-2022-026-NOPV](https://primis.phmsa.dot.gov/enforcement-documents/32022026NOPV/32022026NOPV_Consent%20Agreement%20and%20Order_09012023_%2820-173062%29.pdf) — PHMSA, 2023-09-01
- [Federal Register: Ratification of Security Directive](https://www.federalregister.gov/documents/2021/09/24/2021-20738/ratification-of-security-directive) — Federal Register, 2021-09-24
- [Federal Register: Pipeline Corporate Security Reviews and TSA Security Directive Pipeline-2021-02 series](https://public-inspection.federalregister.gov/2025-24198.pdf) — Federal Register, 2026-01-02
- [U.S. Department of State: Reward Offers for Information to Bring DarkSide Ransomware Variant Co-Conspirators to Justice](https://2021-2025.state.gov/reward-offers-for-information-to-bring-darkside-ransomware-variant-co-conspirators-to-justice/) — U.S. Department of State, 2021-11-04
- [Al Jazeera: Hackers breached Colonial Pipeline with one compromised password (Bloomberg report)](https://www.aljazeera.com/economy/2021/6/4/hackers-breached-colonial-pipeline-with-one-compromised-password) — Al Jazeera, 2021-06-04
- [Cybersecurity Dive: Colonial CEO says ransomware hackers exploited legacy VPN](https://cybersecuritydive.com/news/colonial-Joseph-Blount-ransomware-legacy-vpn/601523) — Cybersecurity Dive, 2021-06-09
- [Insurance Journal: Colonial Pipeline Ransomware Attackers Say They Seek Cash, Not Chaos (Reuters report)](https://amp.insurancejournal.com/news/national/2021/05/10/613331.htm) — Insurance Journal, 2021-05-10
- [WBUR: Pipeline Operator Says 'Normal Operations' Have Resumed](https://www.wbur.org/news/2021/05/15/pipeline-operator-says-normal-operations-have-resumed) — WBUR, 2021-05-15
- [The White House: FACT SHEET: President Signs Executive Order Charting New Course to Improve the Nation's Cybersecurity and Protect Federal Government Networks](https://bidenwhitehouse.archives.gov/briefing-room/statements-releases/2021/05/12/fact-sheet-president-signs-executive-order-charting-new-course-to-improve-the-nations-cybersecurity-and-protect-federal-government-networks) — The White House, 2021-05-12
