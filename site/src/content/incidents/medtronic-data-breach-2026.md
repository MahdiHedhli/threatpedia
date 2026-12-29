---
eventId: "TP-2026-0446"
title: "Medtronic Data Breach Affects More Than 3.8 Million People (April 2026)"
date: 2026-04-13
attackType: "Data Breach"
severity: high
sector: "Healthcare"
geography: "United States / Global"
threatActor: "ShinyHunters"
attributionConfidence: A4
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "shinyhunters"
  - "mckesson-shinyhunters-data-theft-2026"
  - "hims-hers-shinyhunters-breach-2026"
tags:
  - "medtronic"
  - "shinyhunters"
  - "healthcare"
  - "medical-devices"
  - "data-breach"
  - "extortion"
  - "patient-data"
  - "social-security-numbers"
sources:
  - url: "https://news.medtronic.com/Medtronic-statement-on-unauthorized-system-access"
    publisher: "Medtronic"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-18"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.medtronic.com/en-us/our-company/notice-of-data-incident/united-states.html"
    publisher: "Medtronic"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-24"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.medtronic.com/en-us/our-company/notice-of-data-incident/united-kingdom.html"
    publisher: "Medtronic"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-24"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.sec.gov/Archives/edgar/data/0001613103/000162828026027272/mdt-20260424.htm"
    publisher: "U.S. Securities and Exchange Commission"
    publisherType: government
    reliability: R1
    publicationDate: "2026-04-24"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://oag.ca.gov/system/files/Consumer%20Letter%20-%20Exhibit%20A%20%281%29.pdf"
    publisher: "California Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2026-06-29"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.atg.wa.gov/data-breach-notifications?page=2"
    publisher: "Washington State Office of the Attorney General"
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-16"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://dockets.justia.com/docket/minnesota/mndce/0:2026cv02406/233627"
    publisher: "Justia"
    publisherType: community
    reliability: R2
    publicationDate: "2026-10-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.hipaajournal.com/medical-device-maker-medtronic-data-breach/"
    publisher: "The HIPAA Journal"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-01"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.securityweek.com/medtronic-data-breach-impacts-3-8-million-people/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-03"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/medtronic-notifies-customers-impacted-by-shinyhunters-data-breach/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-02"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://therecord.media/medical-device-maker-notifies-nearly-4-million-of-breach"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-06"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: probable
    evidence: "BleepingComputer reported that ShinyHunters listed Medtronic on its extortion site with an April 21 payment deadline and threatened to release the data. Medtronic has not confirmed a demand."
---

## Summary

Medtronic, one of the world's largest makers of medical devices, says an intruder had access to some of its corporate IT systems from April 13 to April 19, 2026. The company noticed unusual activity on April 15 and disclosed the incident on April 24. Letters to patients followed at the end of June. They said names, contact details, dates of birth, Social Security numbers, and health-related information may have been affected.

A figure of 3,834,294 people appears in reports of Medtronic's filings with state attorneys general. That number dates from the first round of notices. On December 18, 2026, Medtronic said its investigation was finished, that it had identified more people whose data may have been affected, and that a final round of notifications was under way. It did not give a new total, and none was found in searches up to December 25, 2026.

The extortion group [ShinyHunters](/threat-actors/shinyhunters/) claimed the theft and more than 9 million records. Medtronic has not confirmed that claim. The company says its devices, patient safety, manufacturing, and distribution were not affected, and that it has no evidence of the information being posted publicly.

## Technical Analysis

**What Medtronic has said.** The intrusion reached "certain corporate IT systems." Medtronic says those networks are separate from the ones that run its products and its manufacturing and distribution, and that hospital networks are separate from its own. Its final update said no further corporate systems were found to be affected.

The company has not said how the intruder got in, which systems were reached, whether files were encrypted, or whether it received or paid a ransom demand.

**What information was involved.** The notices differ by audience:

- The June letter, a copy of which was filed with California's attorney general, lists name, contact information, date of birth, Social Security number, and health-related information.
- The later notice on Medtronic's US website is meant for people the company could not write to directly. It lists name, date of birth, and health-related information, such as a device's type and serial number or details of a health condition. It does not mention Social Security numbers.
- A notice for the United Kingdom covers people whose data may have been collected during certain clinical studies, and lists the same categories as the website notice.

Each notice says the details vary from person to person. Medtronic says it may hold such data because of product updates, legal duties of a device manufacturer, direct services to patients, support for healthcare providers, or clinical studies. Some recipients may therefore not know that the company had their information.

**What the group claimed.** ShinyHunters listed Medtronic on its leak site in mid-April, claimed more than 9 million records of personal information and terabytes of corporate data, and set a deadline of April 21. SecurityWeek dates the listing to April 17 and BleepingComputer to April 18.

## Attack Chain

### Stage 1: Initial access

Not disclosed.

### Stage 2: Access to corporate systems

An unauthorized actor had access to certain corporate IT systems between April 13 and April 19, 2026.

### Stage 3: Data access

Medtronic confirms that data in those systems was accessed. The volume figures come only from the group.

### Stage 4: Extortion

ShinyHunters listed the company publicly and threatened to publish the data after April 21. The listing was later removed. No publication of the data has been confirmed.

## Impact Assessment

| Figure | What it measures | Source |
|---|---|---|
| 3,834,294 | People affected, as filed after the first round of notices | State attorney general filing: Indiana according to SecurityWeek, Oregon according to The HIPAA Journal |
| 297,307 | Texas residents | The HIPAA Journal, from the state filing |
| 64,035 | Washington State residents, reported June 29 | Washington State attorney general |
| 63,534 | Massachusetts residents | The HIPAA Journal, from the state filing |
| About 12,054 | Rhode Island residents who may be affected | Medtronic notice |
| 8,668 | Vermont residents | The HIPAA Journal, from the state filing |
| More than 9 million | Records | ShinyHunters claim, not verified |

The state figures are parts of the national number, not additions to it. The claim of 9 million counts records, which is not the same as people. The December notifications mean that the final number of people should be higher than the June figure, but by how much is unknown.

**Patients.** Social Security numbers and dates of birth cannot easily be changed and can be used for identity fraud. Knowing which implant or device a person has, with its serial number, could make a fake recall notice or support call convincing. There is no report of this happening.

**Device safety.** Medtronic says the incident did not affect the ability of any of its devices to operate safely and deliver therapy.

**Business.** In its April 24 filing with the Securities and Exchange Commission, the company said it did not expect a material effect on its business or financial results.

**Litigation.** Lawsuits have been combined in federal court in Minnesota as In re Medtronic Data Security Incident Litigation. The lead case was filed on April 29, and a consolidated complaint on July 24. The docket still showed the case as active in October.

## Attribution

ShinyHunters claimed the attack. Medtronic refers only to an unauthorized party and has not named anyone, and no government agency was found to have attributed it.

SecurityWeek and The HIPAA Journal noted that the group's removal of the listing could mean a ransom was paid. That is an inference: neither Medtronic nor any source reviewed confirmed a payment.

The incident fits a run of thefts from healthcare companies claimed under the same name in 2026, including [McKesson](/incidents/mckesson-shinyhunters-data-theft-2026/) and [Hims & Hers](/incidents/hims-hers-shinyhunters-breach-2026/). No source reviewed says that the method was the same.

## Timeline

### 2026-04-13 — Unauthorized access begins

Medtronic's investigation later sets this as the start of the intrusion.

### 2026-04-15 — Unusual activity noticed

Medtronic becomes aware of activity on certain corporate IT systems.

### 2026-04-17 — Extortion listing

ShinyHunters names Medtronic on its leak site on April 17 or 18, depending on the report, with a deadline of April 21.

### 2026-04-19 — Unauthorized access ends

This is the last day of access identified by the investigation.

### 2026-04-24 — Public disclosure

Medtronic publishes a statement and files a Form 8-K.

### 2026-04-29 — Lawsuit in Minnesota

The lead case is filed in federal court in Minnesota. Others are later combined with it.

### 2026-06-29 — First notifications

Medtronic says it has begun notifying people. California's attorney general publishes the letter, and state filings put the total at more than 3.8 million.

### 2026-12-18 — Investigation finished

Medtronic announces the end of its investigation and a final round of notifications to additional people.

## Remediation & Mitigation

Medtronic says it contained the incident, brought in outside specialists, added safeguards, worked with law enforcement, and notified regulators. It offers affected people 24 months of credit monitoring, dark web monitoring, and identity restoration at no cost.

**For patients and study participants:**

- Use the activation code in the letter. People in the United States who think they are affected but received no letter can call the number in the notice on Medtronic's own website.
- Consider a credit freeze, which is free in the United States, and check credit reports and insurance statements.
- Treat unexpected calls or messages about a device recall, replacement, or software update with caution, even if the caller knows the serial number. Confirm with the clinic or through Medtronic's published number.
- Do not stop using or change a device because of this incident. Medtronic says device function was not affected; questions about therapy belong with the treating clinician.

**For healthcare providers.** Medtronic says it may contact customers whose patients were possibly affected. Practices should verify such messages with their usual representative and check whether they have notification duties of their own.

**For organizations holding similar data.** General measures include keeping corporate and product networks separate, limiting how long identity numbers and clinical study records are stored on office systems, restricting bulk export, and alerting on unusual volumes of file access.

## Sources & References

- [Medtronic: Medtronic statement on unauthorized system access](https://news.medtronic.com/Medtronic-statement-on-unauthorized-system-access) — Medtronic, 2026-12-18
- [Medtronic: Update on Notice of Data Breach (United States)](https://www.medtronic.com/en-us/our-company/notice-of-data-incident/united-states.html) — Medtronic, 2026-12-24
- [Medtronic: Notice of Personal Data Breach (United Kingdom)](https://www.medtronic.com/en-us/our-company/notice-of-data-incident/united-kingdom.html) — Medtronic, 2026-12-24
- [U.S. Securities and Exchange Commission: Medtronic plc Form 8-K, April 24, 2026](https://www.sec.gov/Archives/edgar/data/0001613103/000162828026027272/mdt-20260424.htm) — U.S. Securities and Exchange Commission, 2026-04-24
- [California Department of Justice: Medtronic consumer notification letter](https://oag.ca.gov/system/files/Consumer%20Letter%20-%20Exhibit%20A%20%281%29.pdf) — California Department of Justice, 2026-06-29
- [Washington State Office of the Attorney General: Data Breach Notifications](https://www.atg.wa.gov/data-breach-notifications?page=2) — Washington State Office of the Attorney General, 2026-07-16
- [Justia: In re Medtronic Data Sec. Incident Litig.](https://dockets.justia.com/docket/minnesota/mndce/0:2026cv02406/233627) — Justia, 2026-10-23
- [The HIPAA Journal: Medtronic Notifies 3.8M Individuals About April 2026 Cyberattack](https://www.hipaajournal.com/medical-device-maker-medtronic-data-breach/) — The HIPAA Journal, 2026-07-01
- [SecurityWeek: Medtronic Data Breach Impacts 3.8 Million People](https://www.securityweek.com/medtronic-data-breach-impacts-3-8-million-people/) — SecurityWeek, 2026-07-03
- [BleepingComputer: Medtronic notifies customers impacted by ShinyHunters data breach](https://www.bleepingcomputer.com/news/security/medtronic-notifies-customers-impacted-by-shinyhunters-data-breach/) — BleepingComputer, 2026-07-02
- [The Record: Medical device maker notifies nearly 4 million of breach](https://therecord.media/medical-device-maker-notifies-nearly-4-million-of-breach) — The Record, 2026-07-06
