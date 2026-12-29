---
eventId: "TP-2026-0463"
title: "Boston Scientific Cyberattack Halts Global Manufacturing and Shipping"
date: 2026-08-25
attackType: "Unauthorized Access"
severity: critical
sector: "Healthcare / Medical Devices"
geography: "Global"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: "draft_ai"
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "stryker-handala-wiper-2026"
  - "medtronic-data-breach-2026"
tags:
  - "boston-scientific"
  - "medical-devices"
  - "healthcare"
  - "manufacturing"
  - "supply-disruption"
  - "network-outage"
  - "sec-8-k"
sources:
  - url: "https://www.sec.gov/Archives/edgar/data/885725/000088572526000056/bsx-20260826.htm"
    publisher: "U.S. Securities and Exchange Commission"
    publisherType: government
    reliability: R1
    publicationDate: "2026-08-26"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.sec.gov/Archives/edgar/data/885725/000088572526000059/bsx-20260907.htm"
    publisher: "U.S. Securities and Exchange Commission"
    publisherType: government
    reliability: R1
    publicationDate: "2026-09-08"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://news.bostonscientific.com/update-on-recent-cybersecurity-incident-archive"
    publisher: "Boston Scientific"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-09-03"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://news.bostonscientific.com/update-on-recent-cybersecurity-incident"
    publisher: "Boston Scientific"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-09-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://filecache.mediaroom.com/mr5mr_bostonscientific/208705/download/Crowdstrike%20Investigation%20Summary%20%289.22.2026%29.pdf"
    publisher: "CrowdStrike"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-09-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.sec.gov/Archives/edgar/data/0000885725/000088572526000066/earningsrelease_live.htm"
    publisher: "U.S. Securities and Exchange Commission"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-28"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.benzinga.com/news/26/10/62653815/boston-scientific-q3-2026-earnings-call-transcript"
    publisher: "Benzinga"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-28"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.aha.org/news/headline/2026-09-08-boston-scientific-says-disruption-remote-monitoring-services-resolved-following-cyber-incident"
    publisher: "American Hospital Association"
    publisherType: community
    reliability: R2
    publicationDate: "2026-09-08"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.healthcaredive.com/news/boston-scientific-fully-restores-operations-after-cyberattack/830261/"
    publisher: "Healthcare Dive"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-11"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.hipaajournal.com/boston-scientific-cyberattack/"
    publisher: "HIPAA Journal"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-09"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/new-boston-scientific-data-breach-exposes-personal-medical-info/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-27"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: possible
    evidence: "CrowdStrike says the intruder entered through an external-facing network management device. It does not say whether a software flaw, stolen credentials, or a weak configuration was used."
---

## Summary

Boston Scientific, a U.S. maker of pacemakers, stents, and other medical devices, found an intrusion in its network on August 25, 2026. The resulting outage stopped the company from making or shipping products worldwide. Chief executive Mike Mahoney said all plants and distribution centers were shut down and that some medical procedures were lost because hospitals ran short of supplies.

The company said on September 9 that manufacturing, order fulfillment, and shipping were fully restored. It put the cost at about $150 million in third-quarter sales. It had warned investors on September 8 that the event would probably be material to its 2026 results.

CrowdStrike, hired to investigate, found that the intruder came in through an internet-facing network management device and reached part of the on-premises network. It found no evidence of encryption or of data theft in the systems it reviewed. The attacker has not been identified. A separate breach through voice phishing, disclosed in November, affected 117,789 people and is unrelated, according to the company.

## Technical Analysis

**Entry point.** CrowdStrike's summary, delivered on September 22, says the intruder first gained access to an external-facing network management device. It does not name the vendor or model, cite a vulnerability, or say how the device was compromised. It also gives no date for the earliest intruder activity, only the date of discovery.

**Reach.** From that device the intruder moved into a limited part of the on-premises environment. CrowdStrike found no evidence of access to Microsoft 365, email, or collaboration platforms, or to other cloud applications.

**What was checked.** CrowdStrike looked for interactive remote access to systems used for human resources, device maintenance, manufacturing, industrial control, and software and product development. It found none. It also found no logins by the intruder to the financial applications or internally built manufacturing and medical device environments it reviewed.

**Encryption and data.** The investigators found no evidence that the intruder encrypted data anywhere in the company, or that data in the reviewed systems was accessed, staged for removal, or taken. That includes customer and patient data. These findings rest on the systems Boston Scientific identified for review.

**Why operations stopped.** The company attributed the disruption to a network outage that cut access to operating systems and business applications. No public account explains whether the intruder caused the outage directly or whether it came from steps taken to contain the attack.

## Attack Chain

### Stage 1: Entry through a network device

The intruder gained access to an external-facing network management device. The method has not been published.

### Stage 2: Movement into the internal network

The intruder reached part of the on-premises environment. The specific systems have not been named.

### Stage 3: Outage

Boston Scientific identified system availability problems on August 25. Access to business applications was lost and operations stopped around the world.

### Stage 4: Containment

The company disconnected and decommissioned the entry device, blocked known attacker addresses, and reset passwords. CrowdStrike saw no intruder activity after August 25.

## Impact Assessment

**Production and shipping.** Chief financial officer Jon Monson described eight business days in which the company could neither make nor ship products. Workers at the plants in Cork, Ireland, were sent home, according to HIPAA Journal. Orders could still arrive electronically and were queued.

**Hospitals and patients.** Mahoney told an investor conference that some procedures were lost because of supply shortages, which varied by region and product. Some hospitals probably bought from competitors. The company has not published a count of delayed procedures.

**Implanted devices.** Boston Scientific said the function of implanted cardiac devices was not affected. New patients could not be activated for remote monitoring until about September 8. The American Hospital Association reported that monitoring of patients already enrolled continued.

**Finances.** All figures below come from the company:

| Measure | Reported effect |
| --- | --- |
| Third-quarter sales | About $150 million lower, or roughly 3 percentage points of growth |
| Third-quarter adjusted earnings | $0.07 per share lower |
| Fourth-quarter sales, forecast in October | 2 to 3 percentage points of growth lost |
| Fourth-quarter adjusted earnings, forecast in October | $0.04 to $0.05 per share lower |

Third-quarter sales still rose 1.5% to $5.138 billion. The company said the incident accounted for about half of its shortfall in electrophysiology, the business that treats irregular heart rhythms, and sped up a loss of market share there. It had already lowered its 2026 forecast twice before the attack, so the weaker outlook is not due to the incident alone.

**Personal data.** CrowdStrike found no sign that personal data was taken in August. The November notices concern a different event. BleepingComputer reports that the company learned on May 12 that someone had used voice phishing to reach cloud applications. Names, Social Security numbers, and medical and health insurance details were among the exposed data.

## Attribution

No government agency, security company, or Boston Scientific statement cited here names an attacker. HIPAA Journal wrote on September 9 that no group appeared to have claimed responsibility and that it was not known whether ransomware or a ransom demand was involved. CrowdStrike later reported no evidence of encryption, but its summary does not discuss motive or extortion.

The [attack on Stryker](/incidents/stryker-handala-wiper-2026/) in March 2026 also stopped a large medical device maker, and a pro-Iranian group claimed it. No source reviewed connects the two.

## Timeline

### 2026-08-25 — Intrusion found

Boston Scientific identifies the incident, begins containment, and loses access to key systems.

### 2026-08-26 — First disclosure

The company tells the U.S. Securities and Exchange Commission (SEC) that the incident has disrupted operations globally and that the time needed for full restoration is unknown.

### 2026-08-27 — Shipping still stopped

An update says the company cannot process or ship orders but can receive them electronically.

### 2026-08-29 — Scope narrowed

The company says the activity was limited to certain on-premises systems and did not affect cloud services.

### 2026-09-03 — Shipping resumes

The company says it has begun restoring shipping for most products.

### 2026-09-08 — Material impact expected

A second SEC filing says sterilization sites are running, most plants have resumed work, and major distribution centers are at or above normal levels. The company says it will probably miss its 2026 sales and earnings guidance. Remote monitoring activations resume.

### 2026-09-09 — Operations restored

The company says manufacturing, order fulfillment, and shipping are fully restored, with backlogs still being cleared.

### 2026-09-22 — Investigation summary published

Boston Scientific releases CrowdStrike's findings.

### 2026-10-28 — Cost disclosed

Executives quantify the effect on sales and earnings and issue a lower fourth-quarter forecast.

### 2026-11-27 — Separate breach reported

BleepingComputer reports notices to 117,789 people over the voice phishing breach. A company spokesperson says it is unrelated to the August intrusion.

## Remediation & Mitigation

**What Boston Scientific did.** According to the company, it removed the entry device from service, blocked the attacker's known addresses and domains, reset passwords, and strengthened the affected environment. CrowdStrike continues to monitor it. The company told customers that they could safely keep their system connections with it.

**For hospitals and distributors**

- List the products that depend on one manufacturer, and agree in advance on substitutes and minimum stock.
- Plan for a supplier outage of at least two weeks, including how orders will be placed and confirmed.
- Ask suppliers of connected devices which functions depend on their corporate network. Here, new remote monitoring activations did, while implanted devices and existing monitoring did not.

**For manufacturers**

The following is general advice, since the entry method has not been published:

- Remove management interfaces for network equipment from the internet, or restrict them to a VPN with multifactor authentication.
- Patch edge devices quickly, collect their logs centrally, and alert on new administrator accounts and logins.
- Separate ordering, sterilization, and production systems so that containment in one area does not stop every plant.
- Practice restarting production and shipping without the central business systems.

## Sources & References

- [U.S. Securities and Exchange Commission: Boston Scientific Corporation Form 8-K, Item 8.01](https://www.sec.gov/Archives/edgar/data/885725/000088572526000056/bsx-20260826.htm) — U.S. Securities and Exchange Commission, 2026-08-26
- [U.S. Securities and Exchange Commission: Boston Scientific Corporation Form 8-K, Item 1.05](https://www.sec.gov/Archives/edgar/data/885725/000088572526000059/bsx-20260907.htm) — U.S. Securities and Exchange Commission, 2026-09-08
- [Boston Scientific: [Archive] Update on recent cybersecurity incident](https://news.bostonscientific.com/update-on-recent-cybersecurity-incident-archive) — Boston Scientific, 2026-09-03
- [Boston Scientific: Update on the August 25 cybersecurity incident](https://news.bostonscientific.com/update-on-recent-cybersecurity-incident) — Boston Scientific, 2026-09-22
- [CrowdStrike: Investigation Summary, Boston Scientific Corporation](https://filecache.mediaroom.com/mr5mr_bostonscientific/208705/download/Crowdstrike%20Investigation%20Summary%20%289.22.2026%29.pdf) — CrowdStrike, 2026-09-22
- [U.S. Securities and Exchange Commission: Boston Scientific announces results for third quarter 2026](https://www.sec.gov/Archives/edgar/data/0000885725/000088572526000066/earningsrelease_live.htm) — U.S. Securities and Exchange Commission, 2026-10-28
- [Benzinga: Boston Scientific Q3 2026 Earnings Call Transcript](https://www.benzinga.com/news/26/10/62653815/boston-scientific-q3-2026-earnings-call-transcript) — Benzinga, 2026-10-28
- [American Hospital Association: Boston Scientific says disruption to remote monitoring services resolved following cyber incident](https://www.aha.org/news/headline/2026-09-08-boston-scientific-says-disruption-remote-monitoring-services-resolved-following-cyber-incident) — American Hospital Association, 2026-09-08
- [Healthcare Dive: Boston Scientific fully restores operations after cyberattack](https://www.healthcaredive.com/news/boston-scientific-fully-restores-operations-after-cyberattack/830261/) — Healthcare Dive, 2026-09-11
- [HIPAA Journal: Boston Scientific Unlikely to Meet 2026 Sales and Profit Forecast Due to Cyberattack](https://www.hipaajournal.com/boston-scientific-cyberattack/) — HIPAA Journal, 2026-09-09
- [BleepingComputer: New Boston Scientific data breach exposes personal, medical info](https://www.bleepingcomputer.com/news/security/new-boston-scientific-data-breach-exposes-personal-medical-info/) — BleepingComputer, 2026-11-27
