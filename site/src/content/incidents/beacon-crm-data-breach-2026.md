---
eventId: "TP-2026-0519"
title: "Beacon CRM Data Breach Affecting UK Charities"
date: 2026-07-27
attackType: "Data Breach"
severity: high
sector: "Nonprofit"
geography: "United Kingdom"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: "draft_ai"
confidenceGrade: A
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs: []
tags:
  - "united-kingdom"
  - "charities"
  - "beacon-crm"
  - "third-party-breach"
  - "aws-access-key"
  - "exposed-credentials"
  - "donor-data"
sources:
  - url: "https://cdn.prod.website-files.com/6369f7fe243b240624080be7/6a99303116408f423ae78fe2_200e7238def89b6f82b7a023e5adb7b8_Beacon%20Cyber%20Security%20Incident%20Final%20Report%20-%20September%202026.pdf"
    publisher: "Beacon"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-09-03"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.beaconcrm.org/incident"
    publisher: "Beacon"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-09-03"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.gov.uk/government/news/guidance-for-charities-affected-by-the-beacon-cyber-security-incident"
    publisher: "The Charity Commission"
    publisherType: government
    reliability: R1
    publicationDate: "2026-08-07"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.civilsociety.co.uk/news/charities-data-likely-copied-cybersecurity-incident-crm-warns.html"
    publisher: "Civil Society"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-04"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.victimsupport.org.uk/statement-regarding-cyber-incident-affecting-beacon-crm/"
    publisher: "Victim Support"
    publisherType: community
    reliability: R1
    publicationDate: "2026-08-04"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.infosecurity-magazine.com/news/healthcare-victim-charities-beacon/"
    publisher: "Infosecurity Magazine"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-07"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://bda.org.uk/beacon-data-security-incident/"
    publisher: "British Deaf Association"
    publisherType: community
    reliability: R1
    publicationDate: "2026-08-12"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.securityweek.com/over-1000-charities-hit-by-beacon-crm-data-breach/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-14"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://sifafireside.co.uk/beacon-cyber-security-incident/"
    publisher: "SIFA Fireside"
    publisherType: community
    reliability: R1
    publicationDate: "2026-09-03"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1552.001"
    techniqueName: "Credentials In Files"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: probable
    evidence: "Beacon says the compromised AWS access key was potentially exposed in public JavaScript build files of its application."
  - techniqueId: "T1078.004"
    techniqueName: "Cloud Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Beacon says the attacker used a valid AWS access key to reach its cloud environment."
  - techniqueId: "T1530"
    techniqueName: "Data from Cloud Storage"
    tactic: "Collection"
    attack-version: "v19"
    confidence: probable
    evidence: "Beacon assesses that the attacker exported the full customer database and attachment files from its AWS environment."
---

## Summary

Beacon, a British company whose customer relationship management (CRM) software is used by charities, was breached on July 27, 2026. The intruder used an access key for Beacon's Amazon Web Services (AWS) environment. Beacon assesses that the attacker exported the entire customer database, including files that charities had attached to records.

Almost all customer accounts are affected, according to Beacon's final report of September 3. The company told charities to assume that everything they stored in the system had been downloaded. The records can include names, contact details, donation histories, and, for some charities, health or disability information.

The probable cause is a key that may have been readable in public JavaScript files of the Beacon application. No group is known to have claimed the attack. Beacon says monitoring found no sign that the data had been published.

## Technical Analysis

**The exposed key.** Beacon names a compromised AWS access key as the probable root cause. It says the key was potentially exposed in JavaScript build artifacts, which are the files that a web application sends to every visitor's browser. The report does not say how long the key had been visible. CYFOR Secure, which reviewed the investigation, concluded that Beacon had correctly identified how the access occurred.

**Encryption did not help.** The data was encrypted while stored. Because the attacker held valid credentials, AWS decrypted it during the download, and the attacker would have received it in readable form.

**Limits of the logs.** Beacon did not record every access to individual files. It therefore cannot list which objects were taken or where they went. Usage and cost reports show a spike in data transfer on July 27 and 28. Beacon says it cannot be proven either way whether the copies finally left its environment, but it treats the data as taken.

**What was not found.** Beacon reports no sign of a method for keeping access, and CYFOR found no unauthorized activity after July 28. Accounts deleted more than 30 days before July 27 are not affected.

## Attack Chain

### Stage 1: Key Obtained

The attacker obtained an AWS access key, probably from public application files.

### Stage 2: Access to the Cloud Environment

The earliest malicious activity was at 01:20 UTC on July 27. Activity lasted about 1 hour and 27 minutes.

### Stage 3: Database Copied

A copy of the customer database was made shortly after the first access, and data transfer rose sharply.

### Stage 4: Contact

Late in the investigation, the attacker contacted Beacon once and said the data would be deleted and not kept, sold, or shared. Beacon did not reply. Nothing supports the promise, and it should not be relied on.

## Impact Assessment

Beacon's final report gives no customer number. Civil Society and SecurityWeek report that the company has more than 1,000 customers, while Infosecurity Magazine puts the number of charities at about 1,500. No total for affected individuals was found.

The effect differs by charity, because each one decided what to store:

- **Victim Support** said its Beacon system may include supporters' names, addresses, contact details, and donation records. It does not hold case records about victims, survivors, or witnesses.
- **The British Deaf Association** listed contact details, dates of birth, membership and donation records, and information on disability, health, and hearing identity.
- **SIFA Fireside**, a homelessness charity, found bank account numbers or sort codes in records of 22 supporters after checking its attachments, and wrote to them.

The last case matters because other charities had said that no bank account numbers, sort codes, or card numbers were exposed, as SecurityWeek reported on August 14. SIFA Fireside had also said at first that it held no such details. Beacon's report says only that there is no evidence that payment details from payment processors were compromised. Data that staff typed into notes or uploaded as attachments is a separate question.

Three hospices and a hospital charity were also affected, according to Infosecurity Magazine. The main risk for supporters is a convincing fraud message that refers to a real donation or charity.

## Attribution

The attacker has not been identified. SecurityWeek reported on August 14 that no known criminal group had claimed the breach. Beacon said on August 4 that it had received no ransom request, and its final report mentions none.

Beacon says it has been helping the National Crime Agency and the Metropolitan Police. Searches on December 25, 2026 found no report of an arrest or of the data being published.

## Timeline

### 2026-07-27 — Intrusion

An attacker uses the AWS key and copies the customer database.

### 2026-07-29 — Discovery

Beacon notices suspicious activity, forms a response team, and disables the key.

### 2026-08-03 — Customers and Authorities Informed

Beacon notifies customers, the Information Commissioner's Office (ICO), and law enforcement.

### 2026-08-04 — Backups Said to Be Copied

Beacon says copies of database backups were likely downloaded and advises customers to assume that all data was taken.

### 2026-08-07 — Regulator's Guidance

The Charity Commission publishes advice for affected charities.

### 2026-08-12 — Cause Named

Beacon says the likely cause was the AWS key and that the whole database was exported.

### 2026-09-03 — Final Report

Beacon closes its investigation and publishes a report with an independent review.

## Remediation & Mitigation

Beacon says it reset credentials linked to AWS and all user passwords, and required users to register two-factor authentication again. It stopped using permanent AWS keys for deployments, scans code and build files for exposed keys, and blocks releases that contain one. Penetration tests will take place every six months. CYFOR recommended logging access to individual files.

The Charity Commission asks trustees to follow its guidance on reporting serious incidents, to consider their duties toward the ICO and affected people, and to communicate clearly. The ICO says organizations must report a breach within 72 hours of learning of it, unless it is unlikely to put people's rights and freedoms at risk.

Affected charities can take these further steps:

- Search notes and attachments for bank details, health information, and identity documents. Structured fields do not show everything that was stored.
- Replace keys and passwords for services that were connected to Beacon.
- Tell supporters how the charity will and will not contact them.

Software providers can draw these general lessons:

- Never place cloud keys in code that runs in a browser, and scan finished build files as well as source code.
- Use short-lived credentials with narrow rights, so that one key cannot read every customer's data.
- Turn on logging for reads of stored files before an incident, and alert on unusual download volumes.

## Sources & References

- [Beacon: Beacon Cyber Security Incident Final Report](https://cdn.prod.website-files.com/6369f7fe243b240624080be7/6a99303116408f423ae78fe2_200e7238def89b6f82b7a023e5adb7b8_Beacon%20Cyber%20Security%20Incident%20Final%20Report%20-%20September%202026.pdf) — Beacon, 2026-09-03
- [Beacon: Cyber-security Incident Update](https://www.beaconcrm.org/incident) — Beacon, 2026-09-03
- [The Charity Commission: Guidance for charities affected by the Beacon cyber security incident](https://www.gov.uk/government/news/guidance-for-charities-affected-by-the-beacon-cyber-security-incident) — The Charity Commission, 2026-08-07
- [Civil Society: Charities' data likely copied in cybersecurity incident, Beacon CRM warns](https://www.civilsociety.co.uk/news/charities-data-likely-copied-cybersecurity-incident-crm-warns.html) — Civil Society, 2026-08-04
- [Victim Support: Statement regarding cyber incident affecting Beacon CRM](https://www.victimsupport.org.uk/statement-regarding-cyber-incident-affecting-beacon-crm/) — Victim Support, 2026-08-04
- [Infosecurity Magazine: Healthcare and Victim Support Charities Affected by Beacon Cyber Incident](https://www.infosecurity-magazine.com/news/healthcare-victim-charities-beacon/) — Infosecurity Magazine, 2026-08-07
- [British Deaf Association: Beacon – Data Security Incident](https://bda.org.uk/beacon-data-security-incident/) — British Deaf Association, 2026-08-12
- [SecurityWeek: Over 1,000 Charities Hit by Beacon CRM Data Breach](https://www.securityweek.com/over-1000-charities-hit-by-beacon-crm-data-breach/) — SecurityWeek, 2026-08-14
- [SIFA Fireside: Beacon Cyber Security Incident *updated September*](https://sifafireside.co.uk/beacon-cyber-security-incident/) — SIFA Fireside, 2026-09-03
