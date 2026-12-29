---
eventId: "TP-2026-0426"
title: "Exact Sciences (Abbott Cancer Diagnostics) Data Breach (July 2026)"
date: 2026-07-08
attackType: "Data Breach"
severity: critical
sector: "Healthcare"
geography: "United States"
threatActor: "ShinyHunters"
attributionConfidence: A4
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-24
cves: []
relatedSlugs:
  - "shinyhunters"
  - "mckesson-shinyhunters-data-theft-2026"
  - "hims-hers-shinyhunters-breach-2026"
tags:
  - "exact-sciences"
  - "abbott"
  - "cancer-diagnostics"
  - "shinyhunters"
  - "voice-phishing"
  - "extortion"
  - "healthcare"
  - "patient-data"
  - "social-security-numbers"
sources:
  - url: "https://oag.ca.gov/system/files/Exact%20Sciences%20-%20Template%20Notification%20Letter.pdf"
    publisher: "California Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://exactsciences.kroll.com/"
    publisher: "Abbott"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://abbott.mediaroom.com/2026-03-23-Abbott-completes-acquisition-of-Exact-Sciences?asPDF=1"
    publisher: "Abbott"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-03-23"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://haveibeenpwned.com/breach/ExactSciences"
    publisher: "Have I Been Pwned"
    publisherType: community
    reliability: R2
    publicationDate: "2026-08-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.malwarebytes.com/blog/data-breaches/2026/07/healthcare-giant-abbott-probes-two-cyber-incidents-amid-extortion-claims"
    publisher: "Malwarebytes"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-07-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.paubox.com/blog/shinyhunters-leaks-exact-sciences-data-after-abbott-declines-payment"
    publisher: "Paubox"
    publisherType: vendor
    reliability: R3
    publicationDate: "2026-08-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/abbott-data-breach-reportedly-impacts-14-5-million-people/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://darkreading.com/cyberattacks-data-breaches/abbott-14m-data-breach-class-1-device-recall"
    publisher: "Dark Reading"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.mcafee.com/blogs/security-news/abbott-exact-sciences-data-breach/"
    publisher: "McAfee"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-12-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.hipaajournal.com/abbott-investigating-cyberattack-claims/"
    publisher: "The HIPAA Journal"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-22"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://insight.tmcnet.com/insight/patient-sues-abbott-and-exact-sciences-over-medical-data-breach-753e49"
    publisher: "TMC Insight"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-22"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1566.004"
    techniqueName: "Spearphishing Voice"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "SecurityWeek, Paubox, and McAfee report that Abbott's August 5 update attributed the intrusion to voice phishing."
  - techniqueId: "T1078.004"
    techniqueName: "Cloud Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: possible
    evidence: "ShinyHunters claimed that phone calls to staff gave it a Microsoft Entra single sign-on account; the notices reviewed do not mention this."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: probable
    evidence: "Have I Been Pwned describes the case as a pay-or-leak extortion campaign, and the group set a deadline before publishing data."
atlasMappings: []
framework-mappings: []
---

## Summary

An intruder had access to systems of Abbott's Cancer Diagnostics business, formerly Exact Sciences, from about June 19, 2026. The company discovered it on July 8 and announced it on July 16. Exact Sciences makes the Cologuard colorectal cancer test and the Oncotype DX breast cancer test. Abbott completed its purchase of the company on March 23, 2026.

The extortion group [ShinyHunters](/threat-actors/shinyhunters/) claimed the theft and published data in August. Have I Been Pwned counted 10.9 million unique email addresses in it. Abbott's review of the data ended on November 23, and it announced on December 11 that it was notifying people.

Abbott has not published a total. Dark Reading found a figure of 14,458,982 people in the data behind Abbott's entry on the Texas Attorney General's website, in a field the page does not display. Asked about it, Abbott did not address the number. The visible entry lists 1,315,174 affected Texas residents.

## Technical Analysis

**What Abbott says.** Its public notice states that an unauthorized third party gained access to certain Cancer Diagnostics systems. The company contained those systems, began an investigation, and informed law enforcement. The notice does not explain how the intruder got in, but an Abbott update of August 5 did. SecurityWeek, Paubox, and McAfee all report that it attributed the attack to voice phishing, in which callers persuade staff to give up access.

Abbott also said that no file-encrypting malware was involved, that its other businesses were not affected, and that patient services and laboratory work continued.

**What ShinyHunters claims.** The group says it called employees in mid-June, obtained a Microsoft Entra single sign-on account, and then took data from several connected systems. It has claimed more than 30 million records, over 22 million doctor-patient notes, over 20 million medical orders, and more than one million Social Security numbers. These counts are the group's own and have not been confirmed. They describe records, not people.

**A separate claim.** Another group, ShadowByt3$, said it entered Abbott's LabCentral customer portal on July 4 with stolen customer credentials. Abbott said the portal is hosted externally and holds public, non-sensitive material, and that it knew of no exposure of sensitive customer or business information. No source reviewed ties this claim to the Cancer Diagnostics breach.

## Attack Chain

### Stage 1: Contact with staff

Abbott's August update, as reported, says the attack used voice phishing. ShinyHunters describes calls to employees.

### Stage 2: Access to systems

Abbott dates the first unauthorized access to on or about June 19. The single sign-on account is the group's account of events.

### Stage 3: Data theft

Files with personal and health information were accessed. The group later published a data set, which Have I Been Pwned examined.

### Stage 4: Extortion and publication

ShinyHunters claimed the attack on July 15 and later set a deadline of July 21. The data was online by August 7.

## Impact Assessment

| Figure | What it measures | Source |
|---|---|---|
| 1,315,174 | Affected Texas residents | Abbott's report to the Texas Attorney General, cited by The HIPAA Journal |
| 10.9 million | Unique email addresses in the published data | Have I Been Pwned |
| 14,458,982 | Affected people, all states | Undisplayed field in the Texas record, per Dark Reading; not confirmed by Abbott |
| More than 30 million | Records | ShinyHunters claim |

Breach-tracking sites published the same total of 14,458,982. SecurityWeek said it could not independently verify it. The HIPAA Journal found no entry for the breach on the federal health department's portal when it checked.

The information differs from person to person. Abbott's notice says it may include:

- name, contact details, and date of birth
- Social Security number, and government identifiers such as driver's license or tax numbers
- financial information
- health insurance and claims information, diagnoses, conditions, and treatment information

People who took a screening test ordered by a doctor may know the test name but not Exact Sciences or Abbott, so a genuine letter may look unfamiliar.

In July Abbott said it did not expect a material effect on its business or results. At least two lawsuits have been filed in federal court in the Northern District of Illinois, a proposed class action on July 20 and another suit on December 21. Their claims about the company's security are allegations.

## Attribution

ShinyHunters claimed responsibility and published data, and Have I Been Pwned describes the case as part of the group's extortion activity. The Abbott notices reviewed refer only to an unauthorized third party and name nobody. No government attribution was found.

Voice phishing against single sign-on accounts matches other cases claimed under the ShinyHunters name, including the [McKesson data theft](/incidents/mckesson-shinyhunters-data-theft-2026/) a few weeks later. That similarity supports the claim without proving who was behind it.

## Timeline

### 2026-06-19 — Access begins

Abbott gives this as the approximate date of the first unauthorized access.

### 2026-07-08 — Incident discovered

The Cancer Diagnostics business finds the intrusion.

### 2026-07-15 — Claim posted

ShinyHunters claims the attack.

### 2026-07-16 — Public announcement

Abbott discloses unauthorized access to a limited number of internal systems in Cancer Diagnostics.

### 2026-08-05 — Method described

An Abbott update attributes the attack to voice phishing, according to several reports.

### 2026-08-07 — Data published

The stolen data is online, and Have I Been Pwned adds 10.9 million accounts.

### 2026-11-23 — Data review completed

Abbott finishes identifying the information and people involved.

### 2026-12-11 — Notification announced

Abbott says its analysis is complete and that it is notifying people.

## Remediation & Mitigation

Abbott says it added security measures and continues to monitor its systems. It is offering 24 months of free identity monitoring through Kroll, with a separate service for children. Because contact details are missing for some people, it has also posted a public notice.

For people who used Cologuard, Oncotype DX, or another Exact Sciences test:

- Check the notice site and use the monitoring offer if a letter arrives.
- Consider freezing credit files with the three US bureaus. A freeze is separate from monitoring and must be requested from each one.
- Review insurance statements for care that was not received.
- Be cautious with calls or messages that mention a test, result, or doctor by name. Call the clinic or insurer on a known number.

For organizations facing similar attacks, general measures include:

- Use sign-in methods that cannot be read out or approved over the phone, such as passkeys or security keys.
- Require a call back to a known number before help desks or staff change access.
- Limit which accounts can export large volumes from connected systems, and alert when it happens.

## Sources & References

- [California Department of Justice: Exact Sciences Template Notification Letter](https://oag.ca.gov/system/files/Exact%20Sciences%20-%20Template%20Notification%20Letter.pdf) — California Department of Justice, 2026-12-11
- [Abbott: Cancer Diagnostics notice of data breach](https://exactsciences.kroll.com/) — Abbott, 2026-12-24
- [Abbott: Abbott completes acquisition of Exact Sciences](https://abbott.mediaroom.com/2026-03-23-Abbott-completes-acquisition-of-Exact-Sciences?asPDF=1) — Abbott, 2026-03-23
- [Have I Been Pwned: Exact Sciences Data Breach](https://haveibeenpwned.com/breach/ExactSciences) — Have I Been Pwned, 2026-08-07
- [Malwarebytes: Healthcare giant Abbott probes two cyber incidents amid extortion claims](https://www.malwarebytes.com/blog/data-breaches/2026/07/healthcare-giant-abbott-probes-two-cyber-incidents-amid-extortion-claims) — Malwarebytes, 2026-07-20
- [Paubox: ShinyHunters leaks Exact Sciences data after Abbott declines payment](https://www.paubox.com/blog/shinyhunters-leaks-exact-sciences-data-after-abbott-declines-payment) — Paubox, 2026-08-31
- [SecurityWeek: Abbott Data Breach Reportedly Impacts 14.5 Million People](https://www.securityweek.com/abbott-data-breach-reportedly-impacts-14-5-million-people/) — SecurityWeek, 2026-12-17
- [Dark Reading: Abbott Suffers 14M+ Data Breach & Class 1 Device Recall](https://darkreading.com/cyberattacks-data-breaches/abbott-14m-data-breach-class-1-device-recall) — Dark Reading, 2026-12-17
- [McAfee: Abbott Exact Sciences Breach Hits 14M+: Guard Your Identity](https://www.mcafee.com/blogs/security-news/abbott-exact-sciences-data-breach/) — McAfee, 2026-12-21
- [The HIPAA Journal: Abbott Notifies 14.5 Million Individuals About July 2026 Data Breach](https://www.hipaajournal.com/abbott-investigating-cyberattack-claims/) — The HIPAA Journal, 2026-12-22
- [TMC Insight: Patient Sues Abbott and Exact Sciences Over Medical Data Breach](https://insight.tmcnet.com/insight/patient-sues-abbott-and-exact-sciences-over-medical-data-breach-753e49) — TMC Insight, 2026-12-22
