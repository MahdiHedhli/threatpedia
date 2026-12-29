---
eventId: "TP-2026-0539"
title: "BAE Systems Incident Halts US Bankruptcy Court Notices"
date: 2026-10-09
attackType: "Cybersecurity incident (type not disclosed)"
severity: high
sector: "Government"
geography: "United States"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: new-threat-intel
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "conduent-data-breach-2026"
tags:
  - "bankruptcy-noticing-center"
  - "bae-systems"
  - "us-courts"
  - "federal-judiciary"
  - "service-outage"
  - "third-party"
  - "government-contractor"
sources:
  - url: "https://www.uscourts.gov/data-news/judiciary-news/2026/10/15/update-bankruptcy-noticing-center-access-restored"
    publisher: "United States Courts"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-15"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.azb.uscourts.gov/sites/azb/files/General%20Order%2026-6.pdf"
    publisher: "US Bankruptcy Court, District of Arizona"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-14"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.tnmb.uscourts.gov/news/update-regarding-bankruptcy-noticing-center-service-disruption-october-26-2026"
    publisher: "US Bankruptcy Court, Middle District of Tennessee"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-26"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.mnb.uscourts.gov/sites/mnb/files/Order%20re%20BNC%20Service%20Interruption%2010.27.26.pdf"
    publisher: "US Bankruptcy Court, District of Minnesota"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-27"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.casb.uscourts.gov/news/bankruptcy-noticing-center-service-outage-update-resumption-services-and-administrative-order"
    publisher: "US Bankruptcy Court, Southern District of California"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-28"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.cacb.uscourts.gov/news/restoration-bnc-services-and-termination-temporary-guidance"
    publisher: "US Bankruptcy Court, Central District of California"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-28"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://therecord.media/federal-bankruptcy-courts-dealing-with-cyberattack-outage"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-15"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.securityweek.com/bae-systems-security-incident-stalls-notices-from-us-bankruptcy-courts/amp/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-16"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/bae-systems-cyberattack-disrupts-us-federal-court-operations/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-16"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.securityweek.com/bae-says-no-data-extracted-in-incident-hitting-bankruptcy-courts/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-29"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1489"
    techniqueName: "Service Stop"
    tactic: "Impact"
    attack-version: "v19"
    confidence: possible
    evidence: "The federal judiciary reports that notice production stopped and all access to the center's systems was unavailable after a cybersecurity incident. Neither it nor BAE Systems has said whether an intruder stopped the systems or BAE took them offline."
---

## Summary

In October 2026, a cybersecurity incident at BAE Systems stopped the Bankruptcy Noticing Center (BNC), which produces and sends notices for every federal bankruptcy court in the United States. BAE runs the center's systems and websites for the federal judiciary. No paper or electronic notices went out through the center for more than two weeks. Service resumed on October 26.

**Whether this was a cyberattack has not been officially confirmed.** The Administrative Office of the US Courts calls it a "cybersecurity incident," and BAE calls it a "security incident." Several news outlets described it as a cyberattack. SecurityWeek noted on October 29 that BAE had still not said what caused the incident or whether it was an attack.

BAE says that no data was extracted, that no personal information was breached, and that no other systems were affected. The judiciary's own notice does not address data.

The Judicial Conference declared a nationwide Bankruptcy Rules emergency on October 22 so that judges could adjust deadlines. It covers 90 days from October 9, 2026, and runs through January 7, 2027, unless ended earlier.

## Technical Analysis

No technical cause has been published. The sources reviewed do not say how the incident began, whether malware was involved, or whether BAE or an outside party took the systems down.

The judiciary said that all access to these services was unavailable:

- bnc.uscourts.gov
- bankruptcynotices.uscourts.gov
- notices.uscourts.gov
- The National Creditor Registration Service, which holds creditors' preferred addresses for notices

The outage did not stop the courts' own filing systems. SecurityWeek reported that courts kept accepting filings and opening cases, and that registered attorneys, trustees, and the US Trustee still received electronic filing notifications.

### When it started

Official dates differ. The bankruptcy court for the Central District of California says the disruption began on October 7. The District of Arizona's order gives October 9. According to the bankruptcy court for the Eastern District of Texas, as reported by SecurityWeek, BAE first told the Administrative Office about the problem late on October 9.

The backlog supports a gap that reaches back to October 7. The Middle District of Tennessee said the center would first process items due that day, and the Southern District of California said priority went to notices from October 7 to 25.

## Attack Chain

The steps below describe the disruption, because no account of an intrusion has been published.

### Stage 1: Undisclosed Cause

An incident affected the BAE systems that support the center. Its origin is not public.

### Stage 2: Loss of Service

Production and distribution of notices stopped, and the related websites became unreachable.

### Stage 3: Court Workarounds

Individual courts issued orders and temporary procedures for serving notices and protecting parties who had not received them.

### Stage 4: Restoration

The center resumed work on October 26 and began sending delayed notices, oldest first, alongside each day's new mail.

## Impact Assessment

Bankruptcy notices tell creditors and other parties that a case has been filed, when creditors will meet, and when claims are due. A missing notice can cost someone the chance to act in time.

- **Reach:** All federal bankruptcy courts rely on the center. No source reviewed gives an official count of delayed notices.
- **Deadlines:** Judges in several districts ordered that parties should not be prejudiced by missing a deadline because a notice never arrived. The Minnesota and Southern California orders also say that they do not change deadlines set by statute.
- **Meetings of creditors:** In Minnesota, the clerk stopped issuing notices of new bankruptcy cases during the outage. The court ordered the notices reissued and new creditor meetings scheduled.
- **Late mail:** The Middle District of Tennessee said paper notices generated from October 13 onward carry a warning that a deadline may already have passed and that an amended notice may follow.
- **Data:** BAE told SecurityWeek that no data was extracted. No independent confirmation was found.

## Attribution

Unknown. Neither BAE nor the judiciary has named anyone, and SecurityWeek found no public claim by a ransomware or other criminal group as of October 29. Searches up to December 25, 2026, turned up no later claim or official finding.

BleepingComputer recalled a 2025 breach of the federal courts' case management systems that Politico had reported. None of the sources reviewed connects that event to this one.

## Timeline

### 2026-10-07 — Earliest Reported Disruption

The Central District of California later gives this as the day the disruption began.

### 2026-10-09 — Judiciary Told

BAE alerts the Administrative Office late in the day, according to the Eastern District of Texas. The later rules emergency is counted from this date.

### 2026-10-13 — Courts Post Notices

Several bankruptcy courts report a service interruption. SecurityWeek noted that none of them mentioned a cybersecurity incident.

### 2026-10-15 — Incident Made Public

The Administrative Office says a cybersecurity incident at BAE has halted all bankruptcy notices.

### 2026-10-22 — Rules Emergency Declared

The Judicial Conference invokes Federal Rule of Bankruptcy Procedure 9038, which gives judges more room to extend deadlines and pause time periods.

### 2026-10-26 — Service Resumes

The center restarts and begins working through delayed notices in date order.

### 2026-10-27 — Restoration Confirmed

The Administrative Office says BAE has told it that the issues are resolved and that the system is available again.

### 2026-10-29 — BAE Denies Data Loss

SecurityWeek publishes BAE's statement that no data was extracted.

## Remediation & Mitigation

For creditors, debtors, and their lawyers:

- Check the court docket directly for any case that was active or filed between October 7 and October 26, 2026. Do not assume that a notice was sent.
- Read the local court's order. Relief differs by district, and statutory deadlines may still apply.
- If a deadline passed because a notice did not arrive, ask the court for relief promptly. The rules emergency is due to end on January 7, 2027.
- Compare any amended notice with the first one, since meeting dates and claim deadlines may have changed.
- The Middle District of Tennessee directs questions about notice privacy or the incident to BAE Systems.

For organizations that depend on a single outside provider (general advice):

- Keep a tested way to send legally required notices if the provider fails.
- Hold a current copy of address and preference data outside the provider's systems.
- Require the provider to state quickly whether an outage is a security incident and whether data is involved.

## Sources & References

- [United States Courts: Update: Bankruptcy Noticing Center Access Restored](https://www.uscourts.gov/data-news/judiciary-news/2026/10/15/update-bankruptcy-noticing-center-access-restored) — United States Courts, 2026-10-15
- [US Bankruptcy Court, District of Arizona: General Order No. 26-6, Bankruptcy Noticing Center Service Interruption](https://www.azb.uscourts.gov/sites/azb/files/General%20Order%2026-6.pdf) — US Bankruptcy Court, District of Arizona, 2026-10-14
- [US Bankruptcy Court, Middle District of Tennessee: Update Regarding Bankruptcy Noticing Center Service Disruption (October 26, 2026)](https://www.tnmb.uscourts.gov/news/update-regarding-bankruptcy-noticing-center-service-disruption-october-26-2026) — US Bankruptcy Court, Middle District of Tennessee, 2026-10-26
- [US Bankruptcy Court, District of Minnesota: Bankruptcy Rules Emergency Order Due to Bankruptcy Noticing Center Service Disruption](https://www.mnb.uscourts.gov/sites/mnb/files/Order%20re%20BNC%20Service%20Interruption%2010.27.26.pdf) — US Bankruptcy Court, District of Minnesota, 2026-10-27
- [US Bankruptcy Court, Southern District of California: Bankruptcy Noticing Center Service Outage Update: Resumption of Services and Administrative Order 26-1](https://www.casb.uscourts.gov/news/bankruptcy-noticing-center-service-outage-update-resumption-services-and-administrative-order) — US Bankruptcy Court, Southern District of California, 2026-10-28
- [US Bankruptcy Court, Central District of California: Restoration of BNC Services and Termination of Temporary Guidance](https://www.cacb.uscourts.gov/news/restoration-bnc-services-and-termination-temporary-guidance) — US Bankruptcy Court, Central District of California, 2026-10-28
- [The Record: Federal bankruptcy courts dealing with outages after contractor cyberattack](https://therecord.media/federal-bankruptcy-courts-dealing-with-cyberattack-outage) — The Record, 2026-10-15
- [SecurityWeek: BAE Systems Security Incident Stalls Notices From US Bankruptcy Courts](https://www.securityweek.com/bae-systems-security-incident-stalls-notices-from-us-bankruptcy-courts/amp/) — SecurityWeek, 2026-10-16
- [BleepingComputer: BAE Systems cyberattack disrupts US federal court operations](https://www.bleepingcomputer.com/news/security/bae-systems-cyberattack-disrupts-us-federal-court-operations/) — BleepingComputer, 2026-10-16
- [SecurityWeek: BAE Says No Data Extracted in Incident Hitting Bankruptcy Courts](https://www.securityweek.com/bae-says-no-data-extracted-in-incident-hitting-bankruptcy-courts/) — SecurityWeek, 2026-10-29
