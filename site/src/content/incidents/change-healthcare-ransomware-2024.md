---
eventId: TP-2024-0002
title: Change Healthcare Ransomware Attack
date: 2024-02-21
attackType: Ransomware
severity: critical
sector: Healthcare
geography: United States
threatActor: ALPHV/BlackCat
attributionConfidence: A3
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: new-threat-intel
generatedDate: 2026-05-01
cves: []
relatedSlugs:
  - blackcat-alphv
tags:
  - ransomware
  - healthcare
  - alphv
  - blackcat
  - data-breach
  - hipaa
  - pharmacy
sources:
  - url: "https://www.finance.senate.gov/imo/media/doc/0501_witty_testimony.pdf"
    publisher: "U.S. Senate Committee on Finance"
    publisherType: government
    reliability: R1
    publicationDate: "2024-05-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.hhs.gov/hipaa/for-professionals/special-topics/change-healthcare-cybersecurity-incident-frequently-asked-questions/index.html"
    publisher: "U.S. Department of Health and Human Services"
    publisherType: government
    reliability: R1
    publicationDate: "2025-08-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.hhs.gov/sites/default/files/cyberattack-change-healthcare.pdf"
    publisher: "U.S. Department of Health and Human Services"
    publisherType: government
    reliability: R1
    publicationDate: "2024-03-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.sec.gov/Archives/edgar/data/731766/000073176624000045/unh-20240221.htm"
    publisher: "U.S. Securities and Exchange Commission"
    publisherType: government
    reliability: R1
    publicationDate: "2024-02-22"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.unitedhealthgroup.com/newsroom/2024/2024-03-07-uhg-update-change-healthcare-cyberattack.html"
    publisher: "UnitedHealth Group"
    publisherType: vendor
    reliability: R1
    publicationDate: "2024-03-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.unitedhealthgroup.com/newsroom/2024/2024-04-22-uhg-updates-on-change-healthcare-cyberattack.html"
    publisher: "UnitedHealth Group"
    publisherType: vendor
    reliability: R1
    publicationDate: "2024-04-22"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.businesswire.com/news/home/20250116305758/en/UnitedHealth-Group-Reports-2024-Results/"
    publisher: "UnitedHealth Group"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-01-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.mnd.uscourts.gov/sites/mnd/files/20251219_24md3108-Ord-MTD.pdf"
    publisher: "U.S. District Court, District of Minnesota"
    publisherType: government
    reliability: R1
    publicationDate: "2025-12-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.mnd.uscourts.gov/sites/mnd/files/2026_0529-CHI_MDL_3108_613.pdf"
    publisher: "U.S. District Court, District of Minnesota"
    publisherType: government
    reliability: R1
    publicationDate: "2026-05-29"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://ago.nebraska.gov/sites/default/files/doc/News%20Release%2011-13-25.pdf"
    publisher: "Nebraska Attorney General"
    publisherType: government
    reliability: R1
    publicationDate: "2025-11-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.hhs.gov/sites/default/files/aa23-353a-stopransomware-alphv-blackcat-update.pdf"
    publisher: "U.S. Department of Health and Human Services"
    publisherType: government
    reliability: R1
    publicationDate: "2024-02-27"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.aha.org/2024-03-15-aha-survey-change-healthcare-cyberattack-significantly-disrupts-patient-care-hospitals-finances"
    publisher: "American Hospital Association"
    publisherType: research
    reliability: R2
    publicationDate: "2024-03-15"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://krebsonsecurity.com/2024/03/blackcat-ransomware-group-implodes-after-apparent-22m-ransom-payment-by-change-healthcare/"
    publisher: "Krebs on Security"
    publisherType: media
    reliability: R2
    publicationDate: "2024-03-05"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://rollcall.com/2024/05/07/change-healthcare-lacked-safeguards-even-as-it-gave-security-advice/"
    publisher: "Roll Call"
    publisherType: media
    reliability: R2
    publicationDate: "2024-05-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.hipaajournal.com/change-healthcare-responding-to-cyberattack/"
    publisher: "The HIPAA Journal"
    publisherType: media
    reliability: R2
    publicationDate: "2025-11-17"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "UnitedHealth Group's chief executive testified that criminals used compromised credentials to enter a Change Healthcare Citrix portal."
  - techniqueId: "T1133"
    techniqueName: "External Remote Services"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The testimony names a Citrix remote access portal without multifactor authentication as the entry point."
  - techniqueId: "T1486"
    techniqueName: "Data Encrypted for Impact"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The testimony says ransomware deployed on February 21, 2024 encrypted Change Healthcare's systems."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "UnitedHealth Group's chief executive said he authorized a $22 million ransom payment."
---

## Summary

On February 21, 2024, ransomware encrypted the systems of Change Healthcare, a UnitedHealth Group company that runs a large U.S. clearinghouse for medical claims and payments. Pharmacies, hospitals, and medical practices lost claims, payment, and prescription services, some of them for weeks.

The attackers had entered nine days earlier with stolen credentials, through a Citrix portal that had no multifactor authentication. They copied data before encrypting systems. UnitedHealth Group's chief executive, Andrew Witty, told Congress that the attackers called themselves ALPHV or BlackCat, and that he had authorized a $22 million ransom.

The company's final count, given to the U.S. Department of Health and Human Services (HHS) on July 31, 2025, is about 192.7 million people. Earlier figures of 100 million and 190 million are out of date.

## Technical Analysis

Witty's written testimony is the main public account of the intrusion. It says criminals used compromised credentials on February 12, 2024 to reach a Change Healthcare Citrix portal used for remote access. The portal did not have multifactor authentication, which Witty said was a company-wide requirement. A federal court order that summarizes the patients' complaint says the credentials belonged to a low-level employee and had appeared in a group chat that sold stolen logins.

Once inside, the attackers moved between systems and took data. The testimony does not name the tools they used, the systems they reached, or how the credentials were stolen.

The amount of data taken is less certain. An affiliate of the ransomware group claimed four terabytes, while The HIPAA Journal cites a court filing that puts it at six. UnitedHealth Group's statements listed below give no volume.

## Attack Chain

### Stage 1: Entry With Stolen Credentials

On February 12, 2024, the attackers logged in to the Citrix portal with compromised credentials.

### Stage 2: Lateral Movement and Data Theft

They moved through the network and copied files. UnitedHealth Group later confirmed that the files held protected health information and personally identifiable information.

### Stage 3: Encryption

On the morning of February 21, the attackers deployed ransomware. The company cut Change Healthcare's connections to other systems to contain it.

### Stage 4: Extortion

The company paid. A cryptocurrency address tied to BlackCat received about $22 million on March 1. An affiliate then complained that the group had kept the money, and said the affiliate still held the data. The HIPAA Journal reported that a second group, RansomHub, later demanded another payment.

## Impact Assessment

**People affected.** Change Healthcare first reported a placeholder of 500 people to HHS on July 19, 2024. It raised the figure to about 100 million in October 2024, 190 million in January 2025, and 192.7 million in July 2025. In April 2024, the company said it had seen no sign that doctors' charts or full medical histories were taken.

**Care and cash flow.** Nearly 1,000 hospitals answered an American Hospital Association survey in March 2024. Of these, 74 percent reported a direct effect on patient care and 94 percent a financial effect. UnitedHealth Group said 99 percent of pharmacies could process claims again by March 7. Payment processing had reached about 86 percent of its earlier level by April 22.

**Cost.** UnitedHealth Group had advanced more than $6.5 billion to care providers by April 26, 2024. It put the full-year 2024 cost of the attack at $3.09 billion: $2.22 billion in direct response costs and $867 million in business disruption.

## Attribution

Witty testified that the attacker was a cybercriminal calling itself ALPHV or BlackCat. The group ran ransomware as a service, meaning affiliates carried out attacks and shared the ransom. An affiliate using the name Notchy claimed this one.

The company's first regulatory filing had pointed elsewhere. It described a suspected actor associated with a nation-state. The later testimony named the criminal group instead.

Soon after the payment, BlackCat's site showed an FBI seizure notice. Researchers said it was copied from an earlier one, and described the closure as an exit scam.

## Timeline

### 2024-02-12 — Initial Access

Attackers use stolen credentials on the Citrix portal.

### 2024-02-21 — Ransomware Deployed

Systems are encrypted and Change Healthcare is disconnected. UnitedHealth Group's Form 8-K on the incident is signed the next day.

### 2024-03-01 — Payment Seen

About $22 million reaches a cryptocurrency address tied to BlackCat.

### 2024-03-13 — Federal Investigation Opened

The HHS Office for Civil Rights says it is investigating whether protected health information was breached and whether Change Healthcare and UnitedHealth Group followed the HIPAA rules.

### 2024-04-22 — Data Theft Confirmed

UnitedHealth Group says stolen files contain health and personal information. It offers two years of credit monitoring.

### 2024-05-01 — Testimony to Congress

Witty describes the entry point and the decision to pay.

### 2025-07-31 — Final Count

Change Healthcare tells HHS that about 192.7 million people were affected.

### 2025-11-13 — Nebraska Case Proceeds

Nebraska's attorney general announces that a state judge has refused to dismiss the state's lawsuit. The court said nearly 900,000 Nebraskans were exposed.

### 2025-12-19 — Federal Class Actions Proceed in Part

A federal judge in Minnesota dismisses some patient claims and lets others, including negligence, go forward. By May 29, 2026, the combined proceeding covered 133 cases and was in discovery.

As of December 24, 2026, searches found no announced outcome of the HHS investigation.

## Remediation & Mitigation

UnitedHealth Group said it replaced thousands of laptops, changed credentials, and rebuilt Change Healthcare's data center network and core services. Mandiant and Palo Alto Networks assisted.

The federal advisory on BlackCat, updated in the week after this attack, recommends:

- phishing-resistant multifactor authentication, such as FIDO/WebAuthn
- an allowlist that controls which remote access programs can run
- network monitoring that logs traffic and can show lateral movement

Healthcare organizations that depend on one clearinghouse should also plan for its loss. In the hospital survey, 67 percent found it difficult or very difficult to switch.

**Correction, December 24, 2026.** An earlier version gave 190 million people as the final count, stated six terabytes as confirmed, and said 67,000 pharmacies were cut off. The count was updated. The other two statements were changed or removed because no source checked supports them as confirmed facts.

## Sources & References

- [U.S. Senate Committee on Finance: Testimony of Andrew Witty, Chief Executive Officer, UnitedHealth Group](https://www.finance.senate.gov/imo/media/doc/0501_witty_testimony.pdf) — U.S. Senate Committee on Finance, 2024-05-01
- [U.S. Department of Health and Human Services: Change Healthcare Cybersecurity Incident Frequently Asked Questions](https://www.hhs.gov/hipaa/for-professionals/special-topics/change-healthcare-cybersecurity-incident-frequently-asked-questions/index.html) — U.S. Department of Health and Human Services, 2025-08-13
- [U.S. Department of Health and Human Services: Letter on the Cyberattack on Change Healthcare](https://www.hhs.gov/sites/default/files/cyberattack-change-healthcare.pdf) — U.S. Department of Health and Human Services, 2024-03-13
- [U.S. Securities and Exchange Commission: UnitedHealth Group Form 8-K](https://www.sec.gov/Archives/edgar/data/731766/000073176624000045/unh-20240221.htm) — U.S. Securities and Exchange Commission, 2024-02-22
- [UnitedHealth Group: UnitedHealth Group Update on Change Healthcare Cyberattack](https://www.unitedhealthgroup.com/newsroom/2024/2024-03-07-uhg-update-change-healthcare-cyberattack.html) — UnitedHealth Group, 2024-03-07
- [UnitedHealth Group: UnitedHealth Group Updates on Change Healthcare Cyberattack](https://www.unitedhealthgroup.com/newsroom/2024/2024-04-22-uhg-updates-on-change-healthcare-cyberattack.html) — UnitedHealth Group, 2024-04-22
- [UnitedHealth Group: UnitedHealth Group Reports 2024 Results](https://www.businesswire.com/news/home/20250116305758/en/UnitedHealth-Group-Reports-2024-Results/) — UnitedHealth Group, 2025-01-16
- [U.S. District Court, District of Minnesota: Order on Motion to Dismiss, In re Change Healthcare, MDL 3108](https://www.mnd.uscourts.gov/sites/mnd/files/20251219_24md3108-Ord-MTD.pdf) — U.S. District Court, District of Minnesota, 2025-12-19
- [U.S. District Court, District of Minnesota: Letter on Coordination of Discovery, MDL 3108](https://www.mnd.uscourts.gov/sites/mnd/files/2026_0529-CHI_MDL_3108_613.pdf) — U.S. District Court, District of Minnesota, 2026-05-29
- [Nebraska Attorney General: Court Allows Attorney General Hilgers' Case Against Change Healthcare to Proceed](https://ago.nebraska.gov/sites/default/files/doc/News%20Release%2011-13-25.pdf) — Nebraska Attorney General, 2025-11-13
- [U.S. Department of Health and Human Services: #StopRansomware: ALPHV Blackcat (joint advisory AA23-353A, updated)](https://www.hhs.gov/sites/default/files/aa23-353a-stopransomware-alphv-blackcat-update.pdf) — U.S. Department of Health and Human Services, 2024-02-27
- [American Hospital Association: AHA Survey: Change Healthcare Cyberattack Significantly Disrupts Patient Care, Hospitals' Finances](https://www.aha.org/2024-03-15-aha-survey-change-healthcare-cyberattack-significantly-disrupts-patient-care-hospitals-finances) — American Hospital Association, 2024-03-15
- [Krebs on Security: BlackCat Ransomware Group Implodes After Apparent $22M Payment by Change Healthcare](https://krebsonsecurity.com/2024/03/blackcat-ransomware-group-implodes-after-apparent-22m-ransom-payment-by-change-healthcare/) — Krebs on Security, 2024-03-05
- [Roll Call: Change Healthcare lacked safeguards even as it gave security advice](https://rollcall.com/2024/05/07/change-healthcare-lacked-safeguards-even-as-it-gave-security-advice/) — Roll Call, 2024-05-07
- [The HIPAA Journal: Change Healthcare Responding to Cyberattack](https://www.hipaajournal.com/change-healthcare-responding-to-cyberattack/) — The HIPAA Journal, 2025-11-17
