---
eventId: "TP-2026-0028"
title: "Conduent Data Breach Affects 62.2 Million People"
date: 2024-10-21
attackType: "Data Breach"
severity: critical
sector: "Government Services"
geography: "United States"
threatActor: "SafePay (claimed)"
attributionConfidence: A4
reviewStatus: "under_review"
confidenceGrade: C
generatedBy: "dangermouse-bot"
generatedDate: 2026-04-16
cves: []
relatedSlugs:
  - "cegedim-sante-health-breach-2026"
  - "carecloud-healthcare-breach-2026"
  - "docketwise-immigration-data-breach-2026"
tags:
  - "data-breach"
  - "healthcare"
  - "government-services"
  - "bpo"
  - "ssn"
  - "medical-data"
  - "texas"
  - "montana"
  - "safepay"
  - "extortion"
  - "class-action"
sources:
  - url: "https://www.sec.gov/Archives/edgar/data/1677703/000167770325000067/cndt-20250409.htm"
    publisher: "U.S. Securities and Exchange Commission"
    publisherType: government
    reliability: R1
    publicationDate: "2025-04-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.sec.gov/Archives/edgar/data/0001677703/000167770326000138/doc173-2xsettlementagree.htm"
    publisher: "U.S. Securities and Exchange Commission"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.govinfo.gov/content/pkg/USCOURTS-njd-2_25-cv-16953/pdf/USCOURTS-njd-2_25-cv-16953-0.pdf"
    publisher: "U.S. District Court for the District of New Jersey"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-22"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.texasattorneygeneral.gov/news/releases/attorney-general-ken-paxton-demands-information-blue-cross-blue-shield-texas-and-conduent-part"
    publisher: "Texas Attorney General"
    publisherType: government
    reliability: R1
    publicationDate: "2026-02-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.hipaajournal.com/conduent-business-solutions-data-breach/"
    publisher: "HIPAA Journal"
    publisherType: media
    reliability: R2
    publicationDate: "2026-06-04"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bankinfosecurity.com/conduent-hack-victim-count-soars-by-at-least-50-a-30453"
    publisher: "BankInfoSecurity"
    publisherType: media
    reliability: R2
    publicationDate: "2026-01-06"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bankinfosecurity.com/conduent-spent-over-42m-mailing-breach-notices-for-2025-hack-a-33692"
    publisher: "BankInfoSecurity"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.hipaajournal.com/blue-cross-blue-shield-montana-data-breach-probe/"
    publisher: "HIPAA Journal"
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://techcrunch.com/2026/02/24/conduent-data-breach-grows-affecting-at-least-25m-people/"
    publisher: "TechCrunch"
    publisherType: media
    reliability: R2
    publicationDate: "2026-02-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.malwarebytes.com/blog/news/2026/02/the-conduent-breach-from-10-million-to-25-million-and-counting"
    publisher: "Malwarebytes"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-02-26"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1005"
    techniqueName: "Data from Local System"
    tactic: "Collection"
    attack-version: "v19"
    confidence: possible
    evidence: "Conduent's Form 8-K says the intruder took a set of files associated with some of its clients. It does not say which systems held them, so the exact collection technique is not established."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: probable
    evidence: "BankInfoSecurity reports that SafePay listed Conduent on its leak site in February 2025 and threatened to publish 8.5 terabytes of data, which is extortion behavior covered by this technique."
---

## Summary

An intruder was inside the network of Conduent, a U.S. business services contractor, from October 21, 2024, to January 13, 2025, and copied files holding personal data that belonged to its clients. Conduent handles back-office work for health insurers, government programs, and large companies, so people affected may never have dealt with it directly.

The number of victims has been revised upward several times. By early June 2026 Conduent had told federal regulators that 62,224,658 people were affected, according to HIPAA Journal. Earlier public totals were about 10.5 million in October 2025 and about 25 million in February 2026. HIPAA Journal ranks the breach third among U.S. healthcare breaches, behind Change Healthcare and Anthem.

The SafePay ransomware group claimed the attack. A proposed $80 million class action settlement was still waiting for preliminary court approval as of December 11, 2026.

## Technical Analysis

Conduent has not said publicly how the intruder got in. Its Form 8-K of April 14, 2025, describes an operational disruption on January 13, 2025, after which the company learned that a "threat actor" had gained access to a limited part of its environment. Conduent says it brought in outside experts, restored the affected systems, and saw no material effect on operations.

The same filing says the intruder copied a set of files tied to a limited number of clients. Specialists who reviewed the files found personal information on a large number of people.

SafePay claimed to hold 8.5 terabytes of data. That figure comes from the group; the 8-K gives no volume. No source cited here describes the malware, accounts, or vulnerabilities involved.

## Attack Chain

### Stage 1: Initial access

The settlement agreement dates the first unauthorized access to about October 21, 2024. The method has not been disclosed.

### Stage 2: Access to client files

The intruder had access for nearly three months. How it moved between systems has not been described.

### Stage 3: Data theft

Files associated with Conduent's clients were copied out of the network.

### Stage 4: Disruption and discovery

Conduent experienced an operational disruption on January 13, 2025, and discovered the intrusion.

### Stage 5: Extortion

SafePay listed Conduent on its leak site in February 2025 and threatened to publish the data, BankInfoSecurity reported. HIPAA Journal says the listing was later removed.

## Impact Assessment

### How the count changed

| When reported | Figure | Origin |
|---|---|---|
| October 2025 | 10,515,849 | State regulators, via HIPAA Journal |
| February 2026 | At least 25 million | Wisconsin's breach notification page, via TechCrunch |
| June 2026 | 62,224,658 | Conduent's report to federal health regulators, via HIPAA Journal |
| October 2026 | About 62 million | Settlement agreement |

State figures should be read with care:

- **Texas:** The state attorney general's February 12, 2026, release said about four million Texans. Conduent had by then raised the number it reported to that office from about 4 million to 14.8 million and then to 15,494,592, according to HIPAA Journal.
- **Oregon:** TechCrunch and Malwarebytes listed 10.5 million as Oregon's share. HIPAA Journal describes the same figure as the breach total that Conduent had reported to Oregon's attorney general, not as a count of Oregon residents.

No explanation from Conduent for the rise from 25 million to 62.2 million was found. HIPAA Journal notes that the total could still be higher if some clients sent their own notices.

### What was exposed

The settlement agreement lists names, Social Security numbers, addresses, dates of birth, medical and health insurance information, and financial account information. The data varies from person to person. The Texas attorney general said Medicaid recipients were among those affected.

In April 2025 Conduent said it knew of no release of the data on the dark web or elsewhere. In February 2026 a company spokesperson said there was still no evidence of misuse or publication, HIPAA Journal reported.

### Clients

HIPAA Journal names Blue Cross Blue Shield plans in Texas, Montana, and Illinois, along with Humana, Premera Blue Cross, Volvo Group North America, and Gold Coast Health Plan. The Montana plan alone notified about 462,000 people.

### Cost and litigation

Mailing the notices cost more than $42 million, Conduent's treasurer told the court. BankInfoSecurity reports that Conduent held about $110 million in cyber insurance, subject to a $25 million retention. Just over $80 million of it was left by August 2026.

More than 36 class actions were filed between October 2025 and August 2026, according to the treasurer. The settlement agreement of October 16, 2026, would create an $80 million fund. Every class member would get one year of monitoring, and those with documented losses could claim up to $3,500. The agreement divides the class by how easily the stolen files could be read: about 22 million people had data in readily accessible files, and about 40 million had data in a format that outsiders could not readily use. Conduent denies fault.

On October 22, a federal judge in New Jersey put off a decision on preliminary approval and asked for more detail on the strength of the claims, possible damages, and the value of the monitoring. BankInfoSecurity reported on December 11 that the court had also requested more documents about the insurance and the incident.

## Attribution

SafePay claimed the attack in February 2025, according to HIPAA Journal and BankInfoSecurity. Conduent's Form 8-K refers only to a threat actor and names no group. No government attribution was found as of December 24, 2026.

## Timeline

### 2024-10-21 — Intrusion begins

The date given in the settlement agreement for the first unauthorized access.

### 2025-01-13 — Discovery

Conduent experienced an operational disruption and found the intrusion.

### 2025-02 — SafePay claims the attack

The group listed Conduent on its leak site.

### 2025-04-14 — First public disclosure

Conduent reported the incident to investors on Form 8-K.

### 2025-10 — Individual notification begins

Letters to affected people started going out about nine months after discovery.

### 2026-02-12 — Texas opens an investigation

Attorney General Ken Paxton issued civil investigative demands to Conduent and Blue Cross Blue Shield of Texas. He called the breach likely the largest in U.S. history. By HIPAA Journal's ranking, at least two healthcare breaches were larger.

### 2026-02-24 — Count passes 25 million

TechCrunch reported the figure from Wisconsin's breach notification page.

### 2026-04-20 — Montana inquiry allowed to proceed

HIPAA Journal reported that a state court had dismissed a lawsuit by Blue Cross Blue Shield of Montana that sought to stop the insurance commissioner's investigation into its notification of customers.

### 2026-06-04 — Count rises to 62.2 million

HIPAA Journal reported the updated total sent to federal health regulators. Missouri regulators had said in May that Conduent was not giving them enough information.

### 2026-10-16 — Settlement signed

The parties agreed on an $80 million fund.

### 2026-10-22 — Court asks for more

The judge held off on preliminary approval and set a November 5 deadline for additional filings.

### 2026-12-11 — Approval still pending

BankInfoSecurity reported that the settlement was awaiting preliminary approval.

## Remediation & Mitigation

Conduent says it restored its systems, hired outside experts, and notified federal law enforcement. It offered affected people 12 months of credit monitoring, but HIPAA Journal reported in May 2026 that the enrollment period had closed. The proposed settlement would add monitoring without a claim form if a court approves it.

For people who received a letter:

- Check credit reports, and consider a fraud alert or a credit freeze. Missouri regulators gave the same advice.
- Review insurer statements for care you did not receive.
- Treat unexpected calls or messages about the breach or the settlement with caution.

For organizations that rely on processors like Conduent, the following is general guidance:

- Know which data each processor holds and require it to delete what is no longer needed.
- Set contractual deadlines for identifying affected people. Blue Cross Blue Shield of Montana was told within days that it was affected but learned the extent of its exposure only on July 1, 2025, more than five months after Conduent discovered the intrusion, according to HIPAA Journal.
- Decide in advance who notifies individuals and regulators.
- Monitor for large outbound transfers and limit how widely a single account can read client files.

## Sources & References

- [U.S. Securities and Exchange Commission: Conduent Form 8-K, Material Cybersecurity Incidents](https://www.sec.gov/Archives/edgar/data/1677703/000167770325000067/cndt-20250409.htm) — U.S. Securities and Exchange Commission, 2025-04-14
- [U.S. Securities and Exchange Commission: Conduent Data Breach Settlement Agreement](https://www.sec.gov/Archives/edgar/data/0001677703/000167770326000138/doc173-2xsettlementagree.htm) — U.S. Securities and Exchange Commission, 2026-10-16
- [U.S. District Court for the District of New Jersey: In re Conduent Business Services Data Breach Litigation, Opinion and Order](https://www.govinfo.gov/content/pkg/USCOURTS-njd-2_25-cv-16953/pdf/USCOURTS-njd-2_25-cv-16953-0.pdf) — U.S. District Court for the District of New Jersey, 2026-10-22
- [Texas Attorney General: Attorney General Ken Paxton Demands Information from Blue Cross Blue Shield of Texas and Conduent as Part of Investigation into Largest Data Breach in U.S. History](https://www.texasattorneygeneral.gov/news/releases/attorney-general-ken-paxton-demands-information-blue-cross-blue-shield-texas-and-conduent-part) — Texas Attorney General, 2026-02-12
- [HIPAA Journal: Conduent Business Services Data Breach Affected More Than 62.2 Million Individuals](https://www.hipaajournal.com/conduent-business-solutions-data-breach/) — HIPAA Journal, 2026-06-04
- [BankInfoSecurity: Conduent Hack Victim Count Soars by at Least 50%](https://www.bankinfosecurity.com/conduent-hack-victim-count-soars-by-at-least-50-a-30453) — BankInfoSecurity, 2026-01-06
- [BankInfoSecurity: Conduent Spent Over $42M Mailing Breach Notices for 2025 Hack](https://www.bankinfosecurity.com/conduent-spent-over-42m-mailing-breach-notices-for-2025-hack-a-33692) — BankInfoSecurity, 2026-12-11
- [HIPAA Journal: Court Rules State Regulator's Investigation of Blue Cross Blue Shield of Montana May Proceed](https://www.hipaajournal.com/blue-cross-blue-shield-montana-data-breach-probe/) — HIPAA Journal, 2026-04-20
- [TechCrunch: Conduent data breach grows, affecting at least 25M people](https://techcrunch.com/2026/02/24/conduent-data-breach-grows-affecting-at-least-25m-people/) — TechCrunch, 2026-02-24
- [Malwarebytes: The Conduent breach; from 10 million to 25 million (and counting)](https://www.malwarebytes.com/blog/news/2026/02/the-conduent-breach-from-10-million-to-25-million-and-counting) — Malwarebytes, 2026-02-26
