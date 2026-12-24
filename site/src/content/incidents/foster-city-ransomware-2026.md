---
eventId: TP-2026-0022
title: Foster City Ransomware Incident Disrupts Municipal Services
date: 2026-03-19
attackType: ransomware
severity: high
sector: Government / Municipal Services
geography: United States (California)
threatActor: Unknown
attributionConfidence: A6
reviewStatus: under_review
confidenceGrade: B
generatedBy: new-threat-intel-automation
generatedDate: 2026-03-19
cves: []
relatedSlugs:
  - "passaic-county-medusa-ransomware-2026"
  - "winona-county-ransomware-2026"
  - "patriot-regional-emergency-comms-attack-2026"
tags:
  - "ransomware"
  - "municipal"
  - "government"
  - "state-of-emergency"
  - "california"
  - "data-breach"
sources:
  - url: https://www.fostercity.org/community/page/foster-city-services-impacted-cyber-security-breach
    publisher: Foster City
    publisherType: government
    reliability: R1
    publicationDate: "2026-03-19"
    accessDate: "2026-12-24"
  - url: https://www.fostercity.org/community/page/cyber-security-update
    publisher: Foster City
    publisherType: government
    reliability: R1
    publicationDate: "2026-03-20"
    accessDate: "2026-12-24"
  - url: https://www.nbcbayarea.com/news/local/foster-city-state-emergency-cyber-attack/4057400/
    publisher: NBC Bay Area
    publisherType: media
    reliability: R2
    publicationDate: "2026-03-24"
    accessDate: "2026-12-24"
  - url: https://www.fostercity.org/community/page/foster-city-restores-full-functionality-public-services
    publisher: Foster City
    publisherType: government
    reliability: R1
    publicationDate: "2026-04-16"
    accessDate: "2026-12-24"
  - url: https://oag.ca.gov/system/files/ELN-27469%20Foster%20City%20Adult%20CM%2012%20months%20r4prf_Redacted.pdf
    publisher: Foster City
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-13"
    accessDate: "2026-12-24"
  - url: https://oag.ca.gov/ecrime/databreach/reports/sb24-631363
    publisher: California Attorney General
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-15"
    accessDate: "2026-12-24"
  - url: https://oag.ca.gov/system/files/ELN-28528%20Foster%20City%20-%20Adult%2012%20months%20CM.pdf
    publisher: Foster City
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-15"
    accessDate: "2026-12-24"
  - url: https://oag.ca.gov/ecrime/databreach/reports/sb24-626411
    publisher: California Attorney General
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-13"
    accessDate: "2026-12-24"
mitreMappings:
  - techniqueId: T1486
    techniqueName: "Data Encrypted for Impact"
    tactic: Impact
    attack-version: "v19"
    confidence: probable
    evidence: "The city said ransomware was identified on its networks. It has not said which systems, if any, were encrypted."
---

## Summary

Foster City, California, found ransomware on its networks early on March 19, 2026. It took most computer systems offline and paused public services other than emergency response. A state of emergency followed, and full public services returned by April 16.

The city later confirmed that personal data was at risk. Its breach notices say an unauthorized third party had access to certain city systems from February 28 to March 25, 2026 and may have viewed or taken files containing personal information. The notices give no total number of people affected, and the city has not named an attacker.

## Technical Analysis

The city has not identified the ransomware or explained how the intruder got in. The dates in its notices add two facts that were not known in March. The access period starts almost three weeks before the ransomware was found and runs for six days after that discovery.

The city said it secured its systems, notified law enforcement and hired an independent forensic firm. It has not said which systems were accessed or whether data was encrypted, only that ransomware was identified.

## Attack Chain

### Stage 1: Unauthorized Access

An unauthorized third party gained access to certain city systems on February 28, according to its notices. The method has not been disclosed.

### Stage 2: Possible Data Theft

During the access period the intruder may have viewed or acquired files. The city has not said that theft is certain.

### Stage 3: Ransomware Found

IT staff identified ransomware early on March 19, and the city took most systems offline. The notices put the end of unauthorized access at March 25.

## Impact Assessment

**Services.** Nonemergency services were paused at first. NBC Bay Area reported on March 24 that staff could not take calls or answer email and that City Hall work was largely halted. Emergency services, including 911 and police dispatch, kept working. Online building permits, recreation registration and utility payments were restored by April 16.

**Data.** The city finished two reviews of the affected files, on June 10 and August 6, and issued notices after each. The sample letters list names, and the other data types are left blank as template fields, so the public copies do not show what else was exposed. The city says it knows of no identity theft, fraud or other misuse of the information.

**Cost and ransom.** Neither a recovery cost nor a ransom amount has been found in public statements.

## Attribution

Unknown. The city's notices refer only to an unauthorized third party, and no group's claim was found in the sources reviewed as of December 24, 2026.

## Timeline

### 2026-02-28 — Unauthorized access begins

The start date given in the city's later notices.

### 2026-03-19 — Ransomware identified

The city pauses nonemergency services and warns that public information may have been accessed.

### 2026-03-20 — Systems offline

The city says most systems have been taken offline and outside specialists are helping.

### 2026-03-24 — State of emergency reported

NBC Bay Area reports the declaration, which makes the city eligible for emergency funds.

### 2026-03-25 — Unauthorized access ends

The end date given in the notices.

### 2026-04-16 — Services restored

The city announces that public services are fully functional again.

### 2026-07-13 — First breach notice

The California Attorney General publishes a notice covering the review completed on June 10.

### 2026-10-15 — Second breach notice

The California Attorney General publishes a notice covering the review completed on August 6.

## Remediation & Mitigation

The California notices offer 12 months of Experian IdentityWorks credit monitoring. Recipients should check their own letter for the data involved, enroll by the date it gives, and consider a credit freeze. In March the city also advised people who had done business with it to change their passwords.

For other local governments, the dates carry a practical lesson: finding ransomware is not the same as removing the intruder. Hunting for remaining access, resetting privileged credentials and checking remote access tools should come before systems are reconnected. Keeping emergency dispatch separate from the main network also limits the harm from an outage.

## Sources & References

- [Foster City: Foster City Services Impacted by Cyber Security Breach](https://www.fostercity.org/community/page/foster-city-services-impacted-cyber-security-breach) — Foster City, 2026-03-19
- [Foster City: Foster City Cyber Security Breach Update](https://www.fostercity.org/community/page/cyber-security-update) — Foster City, 2026-03-20
- [NBC Bay Area: Foster City declares State of Emergency following cyber attack](https://www.nbcbayarea.com/news/local/foster-city-state-emergency-cyber-attack/4057400/) — NBC Bay Area, 2026-03-24
- [Foster City: Foster City Restores Full Functionality of Public Services](https://www.fostercity.org/community/page/foster-city-restores-full-functionality-public-services) — Foster City, 2026-04-16
- [Foster City: Notice of Data Breach (review completed June 10, 2026)](https://oag.ca.gov/system/files/ELN-27469%20Foster%20City%20Adult%20CM%2012%20months%20r4prf_Redacted.pdf) — Foster City, 2026-07-13
- [California Attorney General: Submitted Breach Notification Sample, City of Foster City](https://oag.ca.gov/ecrime/databreach/reports/sb24-631363) — California Attorney General, 2026-10-15
- [Foster City: Notice of Data Breach (review completed August 6, 2026)](https://oag.ca.gov/system/files/ELN-28528%20Foster%20City%20-%20Adult%2012%20months%20CM.pdf) — Foster City, 2026-10-15
- [California Attorney General: Submitted Breach Notification Sample, City of Foster City (first notice)](https://oag.ca.gov/ecrime/databreach/reports/sb24-626411) — California Attorney General, 2026-07-13
