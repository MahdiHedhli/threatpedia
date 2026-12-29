---
eventId: "TP-2026-0512"
title: "Craneware Data Theft Reaches Customer Records at US Hospital Software Supplier (July 2026)"
date: 2026-07-20
attackType: "Data Breach"
severity: high
sector: "Healthcare"
geography: "United States, United Kingdom"
threatActor: "Chaos (claimed)"
attributionConfidence: A4
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "carecloud-healthcare-breach-2026"
  - "aesto-health-data-breach-2026"
  - "change-healthcare-ransomware-2024"
tags:
  - "craneware"
  - "healthcare"
  - "third-party-risk"
  - "data-breach"
  - "data-extortion"
  - "chaos-ransomware"
  - "hospital-billing"
  - "340b"
sources:
  - url: "https://www.stockopedia.com/share-prices/craneware-LON:CRW/news/019f7e1d-50ee-7c66-97c1-49ab4082535d/"
    publisher: "Craneware"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-07-20"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://data.fca.org.uk/artefacts/NSM/RNS/cdc84011-7be9-4c04-9962-03eaa3963336.html"
    publisher: "Craneware"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-09-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://6ix.com/news/agm-statement-680"
    publisher: "Craneware"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-27"
    accessDate: "2026-12-11"
    archived: false
  - url: "https://beckershospitalreview.com/healthcare-information-technology/cybersecurity/craneware-cybersecurity-incident-could-affect-up-to-147m-patient-records"
    publisher: "Becker's Hospital Review"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://techcrunch.com/2026/07/20/hackers-stole-significant-amount-of-data-from-tech-firm-relied-on-by-thousands-of-us-hospitals-and-pharmacies/"
    publisher: "TechCrunch"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-20"
    accessDate: "2026-12-09"
    archived: false
  - url: "https://www.hipaajournal.com/september-2026-healthcare-data-breach-report/"
    publisher: "The HIPAA Journal"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-27"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.dexpose.io/chaos-ransomware-targets-uk-health-tech-firm-craneware/"
    publisher: "DeXpose"
    publisherType: vendor
    reliability: R3
    publicationDate: "2026-07-29"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.ransomware.live/id/dGhlY3JhbmV3YXJlZ3JvdXAuY29tQGNoYW9z"
    publisher: "Ransomware.live"
    publisherType: community
    reliability: R3
    publicationDate: "2026-07-28"
    accessDate: "2026-12-11"
    archived: false
  - url: "https://settlementinsight.com/craneware-data-breach-lawsuit"
    publisher: "Settlement Insight"
    publisherType: media
    reliability: R3
    publicationDate: "2026-11-27"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: possible
    evidence: "Craneware confirms data was exfiltrated, and the Chaos ransomware group listed the company on its leak site. No ransom demand has been confirmed."
---

## Summary

Craneware is a UK company whose software helps US hospitals and pharmacies with billing and drug pricing. On July 20, 2026, it told the London Stock Exchange that someone had broken into part of its data systems and copied data.

Craneware says the stolen data includes some employee records and a subset of customer and partner records. It says much of the rest is not sensitive or was already public. Its services were not interrupted.

How many patients are affected is still unknown. Craneware has told the press that only a minority of the patient records it holds were affected. The company's report to US health regulators gives 501 people, an estimate of the kind companies file before the real number is known. As of December 25, 2026, no final count had been found.

About a week after the announcement, the Chaos ransomware group claimed the attack and disputed Craneware's account. Craneware has not named the attacker.

## Technical Analysis

Craneware has released few technical details. Its July notice says an unauthorized party entered a subset of its data environment. The company hired outside specialists, who found no remaining signs of the intruder.

The company says these items were viewed and copied:

- a large volume of file names
- a portion of its employee data
- a subset of customer and partner records
- regulatory data that was already public or not sensitive

Ian Armstrong, the company's chief growth officer, told Becker's Hospital Review that the data came from internal servers that are not connected to Craneware's products.

Craneware has not published how the intruder got in, when the access began, or what the customer records contain. TechCrunch noted that its billing software handles large amounts of medical information for healthcare providers.

## Attack Chain

### Stage 1: Unauthorized access

Someone gained access to part of Craneware's data environment. The method and starting date have not been disclosed by the company.

### Stage 2: Data theft

The intruder viewed and copied files. Craneware has not said how much data was taken.

### Stage 3: Public claim

On July 28, the Chaos group listed Craneware on its leak site. The listing accused the company of playing down the breach. Craneware has not confirmed any contact or ransom demand.

## Impact Assessment

**Patients.** The numbers in circulation measure different things:

- **147 million:** the number of patient records that Craneware said it gained when it bought the pharmacy software company Sentry in 2021. It is an older measure of the company's holdings, not a count of victims.
- **A "minority" of the records it holds:** Craneware's description of the affected share, given to Becker's in July 2026. The company said it could not yet measure the exact size.
- **501:** the number in the company's September 2026 report to the US Department of Health and Human Services. The HIPAA Journal lists it among estimates of 500 or 501 that companies file before an investigation is finished and revise later.

**Hospitals and pharmacies.** Becker's says more than 2,000 hospitals and nearly 10,000 clinics and pharmacies in the United States use Craneware's software. The company has not said how many of them had data taken.

**Volume.** Chaos claims to have 960 GB, according to Ransomware.live, which tracks such listings. That figure has not been verified. The tracker's page did not say that the data had been published.

**Craneware.** In its annual results on September 21, the company said it could not yet determine the financial cost. It also reset its revenue expectation for the 2027 financial year to about $185 million, down from revenue of $206.0 million in 2026. It cited both the 2026 result and uncertainty from the incident.

**Legal action.** Two lawsuits are pending in federal court in southern Florida, Fahrendorff v. Craneware and Crawford v. Craneware. Settlement Insight, which follows such cases, reported no ruling on the claims as of December 24, 2026.

## Attribution

Craneware has not attributed the attack. Chaos has claimed it, and this remains the group's own claim. The sources reviewed contain no independent confirmation.

Craneware notified the Information Commissioner's Office in the UK and the Federal Bureau of Investigation in the US. No arrest was reported.

## Timeline

### 2026-07-20 — Craneware Announces the Incident

The company publishes a stock exchange notice and says the incident is contained.

### 2026-07-22 — "Minority" of Patient Records

Becker's reports the company's statement that only a minority of its patient records were affected.

### 2026-07-28 — Chaos Claims the Attack

The group lists Craneware on its leak site.

### 2026-08-28 — Notice Sent

Settlement Insight says Oregon's public breach list shows a Craneware notice sent on this date and reported to the state on September 14.

### 2026-09-21 — Annual Results

Craneware says its investigation continues and that detailed customer notifications are being prepared.

### 2026-11-27 — Update to Shareholders

The company reports progress and says it is still completing notifications. It gives no number of people affected.

## Remediation & Mitigation

**For hospitals and pharmacies that use Craneware:**

- Ask Craneware in writing whether your data was involved, which fields were exposed, and when a final list will be available.
- Check what patient data you have sent to Craneware, including data that went to Sentry before 2021.
- Agree early on who will notify patients. Under US health privacy rules, a supplier must inform the healthcare provider of a breach, and patient notices have legal deadlines.
- Replace passwords, keys, and file-transfer credentials shared with the supplier.
- Warn billing and pharmacy staff about messages that quote real account or contract details.

**For patients.** If you receive a notice, read which data it lists and use any protection it offers. Check medical bills and insurance statements for services you did not receive.

**For software suppliers:**

- Do not keep customer data on internal servers unless it is needed, and delete old copies.
- Watch for unusual bulk reading or copying of files.
- After buying another company, find out what data came with it and remove what is no longer needed.

## Sources & References

- [Craneware: Notice of Cyber Security Incident](https://www.stockopedia.com/share-prices/craneware-LON:CRW/news/019f7e1d-50ee-7c66-97c1-49ab4082535d/) — Craneware, 2026-07-20
- [Craneware: FY26 Final Results](https://data.fca.org.uk/artefacts/NSM/RNS/cdc84011-7be9-4c04-9962-03eaa3963336.html) — Craneware, 2026-09-21
- [Craneware: AGM Statement](https://6ix.com/news/agm-statement-680) — Craneware, 2026-11-27
- [Becker's Hospital Review: Craneware says cybersecurity incident affected only a 'minority' of patient records](https://beckershospitalreview.com/healthcare-information-technology/cybersecurity/craneware-cybersecurity-incident-could-affect-up-to-147m-patient-records) — Becker's Hospital Review, 2026-07-22
- [TechCrunch: Hackers stole 'significant' amount of data from tech firm relied on by thousands of US hospitals and pharmacies](https://techcrunch.com/2026/07/20/hackers-stole-significant-amount-of-data-from-tech-firm-relied-on-by-thousands-of-us-hospitals-and-pharmacies/) — TechCrunch, 2026-07-20
- [The HIPAA Journal: September 2026 Healthcare Data Breach Report](https://www.hipaajournal.com/september-2026-healthcare-data-breach-report/) — The HIPAA Journal, 2026-11-27
- [DeXpose: Chaos Ransomware Targets UK Health-Tech Firm Craneware](https://www.dexpose.io/chaos-ransomware-targets-uk-health-tech-firm-craneware/) — DeXpose, 2026-07-29
- [Ransomware.live: Victim: thecranewaregroup.com](https://www.ransomware.live/id/dGhlY3JhbmV3YXJlZ3JvdXAuY29tQGNoYW9z) — Ransomware.live, 2026-07-28
- [Settlement Insight: Craneware Data Breach: What Was Taken and Where the Lawsuits Stand](https://settlementinsight.com/craneware-data-breach-lawsuit) — Settlement Insight, 2026-11-27
