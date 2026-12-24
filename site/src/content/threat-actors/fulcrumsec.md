---
name: "FulcrumSec"
aliases:
  - "The Threat Thespians"
affiliation: "Cybercriminal"
motivation: "Data Theft / Extortion"
status: active
country: "Unknown"
firstSeen: "2025-09"
lastSeen: "2026-11"
targetSectors:
  - "Legal and Information Services"
  - "Pharmaceuticals"
  - "Financial Technology"
  - "Transportation"
  - "Electronics Distribution"
  - "Technology"
  - "Biotechnology"
targetGeographies:
  - "United States"
  - "Europe"
  - "Australia"
tools:
  - "rclone"
mitreMappings:
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: possible
    evidence: "FulcrumSec claims it entered LexisNexis through the React2Shell flaw in an unpatched React application. LexisNexis has not confirmed the entry point in the coverage cited."
  - techniqueId: "T1078.004"
    techniqueName: "Cloud Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: probable
    evidence: "PingCAP reported that an intruder used stolen service account credentials to reach its cloud resources between September 9 and October 7, 2026. InfoQ identified the attacker as FulcrumSec; PingCAP's report does not name a group."
  - techniqueId: "T1552.001"
    techniqueName: "Credentials In Files"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: possible
    evidence: "FulcrumSec claims it used administrator keys left in the frontend JavaScript of Manchester Airports Group websites, and exposed credentials at Novo Nordisk. Neither company has confirmed this in the sources cited."
  - techniqueId: "T1555.006"
    techniqueName: "Cloud Secrets Management Stores"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: possible
    evidence: "FulcrumSec claims it obtained 53 AWS Secrets Manager secrets from LexisNexis in plaintext. The count is the group's own."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: probable
    evidence: "Manchester Airports Group confirmed that it received a ransom demand after its data was stolen, and FulcrumSec says it demanded $25 million from Novo Nordisk."
attributionConfidence: A4
attributionRationale: "FulcrumSec is a self-chosen name. Several organizations have confirmed intrusions that the group claims, but their statements cited here do not name it. Sysdig and Dataminr track it as a financially motivated extortion group. No source reviewed identifies the people behind it or where they are."
reviewStatus: "draft_ai"
generatedBy: "dangermouse-bot"
generatedDate: 2026-04-21
tags:
  - "fulcrumsec"
  - "data-extortion"
  - "cloud"
  - "exposed-credentials"
  - "lexisnexis"
  - "react2shell"
sources:
  - url: "https://www.scworld.com/brief/avnet-discloses-internal-sales-tool-data-compromise"
    publisher: "SC Media"
    publisherType: media
    reliability: R2
    publicationDate: "2025-10-09"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.cyberdaily.au/security/13226-aussie-fintech-platform-youx-confirms-data-breach-as-hacker-shares-massive-dataset-online"
    publisher: "Cyber Daily"
    publisherType: media
    reliability: R2
    publicationDate: "2026-02-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.dataminr.com/resources/intel-brief/cyber-intel-brief-fulcrumsec-breach-of-youx/"
    publisher: "Dataminr"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-02-26"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/lexisnexis-confirms-data-breach-as-hackers-leak-stolen-files/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-03-03"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.novonordisk.com/content/nncorp/global/en/news-and-media/news-and-ir-materials/news-details.html?id=916571"
    publisher: "Novo Nordisk"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-06-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.techrepublic.com/article/news-novo-nordisk-1-3tb-theft-25m-demand-emea/"
    publisher: "TechRepublic"
    publisherType: media
    reliability: R2
    publicationDate: "2026-06-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.sysdig.com/blog/the-fulcrumsec-playbook-how-to-detect-and-stop-the-group-behind-the-novo-nordisk-breach"
    publisher: "Sysdig"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-06-25"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://manchesterairport.co.uk/help/data-security-incident/"
    publisher: "Manchester Airport"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-08-27"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/manchester-airports-group-data-on-8-8-million-people-leaked-after-ransom-refusal/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-03"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.biopharmawatch.com/news/DNA/ginkgo-bioworks-cybersecurity-incident-response"
    publisher: "BiopharmaWatch"
    publisherType: media
    reliability: R3
    publicationDate: "2026-10-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.pingcap.com/trust-hub/security/security-update-october-2026/"
    publisher: "PingCAP"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.infoq.com/news/2026/10/pingcap-cloud-data-breach/"
    publisher: "InfoQ"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-25"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://socradar.io/data-breach/ginkgo-bioworks-fulcrumsec-ransomware-2026/"
    publisher: "SOCRadar"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-11-19"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

FulcrumSec is a data extortion group that takes files, demands payment, and publishes the material when it is not paid. Sysdig and Dataminr describe it as financially motivated, say it does not usually encrypt systems, and date its activity to about September 2025. Both also give the name "The Threat Thespians."

The group has claimed intrusions at Avnet, youX, LexisNexis Legal & Professional, Novo Nordisk, Manchester Airports Group, PingCAP, and Ginkgo Bioworks. Each organization confirmed an intrusion or a loss of data, though youX said only that personal information may have been compromised. None of the company statements cited here names FulcrumSec, and most of what is known about how the intrusions happened, and how much was taken, is the group's own account.

On June 25, 2026, Sysdig put the total at roughly 25 victims in 11 countries, citing a site that tracks leak posts. A count of that kind reflects what groups claim, not confirmed breaches.

## Notable Campaigns

### Avnet (2025)

The electronics distributor said in October 2025 that data from an internal sales tool used in Europe, the Middle East, and Africa had been stolen from externally hosted cloud storage. It said the data could not be read without its own software. An attacker claimed 1.3 TB and supplied readable samples. SC Media's report did not name the attacker; Dataminr and Sysdig list the incident as FulcrumSec's.

### youX (February 2026)

The Australian finance platform confirmed unauthorized access by a third party and said personal information may have been compromised. The attacker claimed a 141 GB database holding details of 444,538 borrowers. Cyber Daily did not name the attacker, while Dataminr attributed the claim to FulcrumSec.

### LexisNexis Legal & Professional (February to March 2026)

LexisNexis confirmed on March 3 that an intruder had accessed a limited number of servers holding mostly pre-2020 data. FulcrumSec says it got in on February 24 through the React2Shell vulnerability (CVE-2025-55182) and took about 2 GB, including some 400,000 cloud user profiles. LexisNexis has not confirmed that entry point or those figures in the coverage cited. The [LexisNexis incident](/incidents/lexisnexis-react2shell-breach-2026/) page sets out what each side says.

### Novo Nordisk (June 2026)

Novo Nordisk disclosed on June 11 that someone had accessed a limited number of internal systems and copied non-public data, including personal data. FulcrumSec claims it stole 1.3 TB, spent more than two months in the network, and demanded $25 million, which the company refused to pay. TechRepublic reported that the group's claims had not been independently verified.

### Manchester Airports Group (August to September 2026)

The operator of Manchester, London Stansted, and East Midlands airports disclosed on August 27 that customer data had been obtained, including email addresses, phone numbers, vehicle registrations, and postcodes. It confirmed receiving a ransom demand and said the data sat in a database hosted by a third party. FulcrumSec claimed the theft and published roughly 550 GB that it says came from the company. Have I Been Pwned counted about 8.8 million affected email addresses and phone numbers in the leak, according to SecurityWeek.

### PingCAP (September to October 2026)

The company behind the TiDB database said an intruder used stolen service account credentials between September 9 and October 7 to copy customer account and billing records, source code, and a table of encrypted API-key values. It found no evidence that data stored in TiDB was affected. Its report does not name an attacker. InfoQ identified FulcrumSec, which claims 10.6 TB.

### Ginkgo Bioworks (October to November 2026)

Ginkgo said on October 8 that a third party had accessed data in cloud environments tied mainly to its former biosecurity business, and that it had informed the FBI. FulcrumSec added the company to its leak site on November 19, according to SOCRadar, which treats the listing as an unconfirmed claim.

## Technical Capabilities

The clearest confirmed detail comes from PingCAP, which said the intruder used stolen service account credentials but did not explain how they were stolen. The other accounts come from FulcrumSec, relayed by the press and vendors. They describe exposed secrets and known flaws rather than custom malware:

- **LexisNexis:** a known vulnerability in an unpatched web application, followed by access to databases and stored secrets through the permissions that application already had.
- **Novo Nordisk:** an Azure Container Registry credential and a GitHub personal access token that had been left exposed.
- **Manchester Airports Group:** administrator keys that the group says were visible in the JavaScript of the airports' websites.

Dataminr describes the same pattern across the group's claims: credentials that were never rotated, exposed API keys, and cloud permissions set too broadly. It considers it likely that the group also buys access from brokers.

Sysdig says the group moves stolen data out with legitimate transfer tools such as rclone. Dataminr says that when a victim calls stolen data unreadable or unimportant, the group answers by releasing readable samples.

As general practice, these accounts point to a few checks: search public JavaScript and code repositories for live keys, rotate old credentials, limit what each application role can read, and patch internet-facing applications promptly.

## Attribution

FulcrumSec is known by the name it gave itself. No source reviewed identifies its members, their location, or a tie to a government or another criminal group. Sysdig says it is not a state-backed group.

The link between the group and each intrusion rests mainly on its own posts. The confirmations from victims show that data was taken, not who took it.

On December 24, 2026, statements that presented the group's account of the LexisNexis intrusion as fact were corrected. Claims that it escaped a container to the host, kept persistent access through stolen tokens, and hid its transfers in normal cloud traffic were removed because no source reviewed supports them.

## MITRE ATT&CK Profile

Apart from the PingCAP and extortion entries, these mappings rest on the group's own claims:

- **T1190 — Exploit Public-Facing Application** (Initial Access): the claimed use of React2Shell at LexisNexis.
- **T1078.004 — Cloud Accounts** (Initial Access): the stolen service account credentials PingCAP reported.
- **T1552.001 — Credentials In Files** (Credential Access): the claimed use of keys exposed in website code at Manchester Airports Group and of exposed credentials at Novo Nordisk.
- **T1555.006 — Cloud Secrets Management Stores** (Credential Access): the claimed theft of AWS Secrets Manager entries at LexisNexis.
- **T1657 — Financial Theft** (Impact): extortion, supported by Manchester Airports Group's confirmation of a ransom demand.

## Sources & References

- [SC Media: Avnet discloses internal sales tool data compromise](https://www.scworld.com/brief/avnet-discloses-internal-sales-tool-data-compromise) — SC Media, 2025-10-09
- [Cyber Daily: Aussie fintech platform youX confirms data breach as hacker shares massive dataset online](https://www.cyberdaily.au/security/13226-aussie-fintech-platform-youx-confirms-data-breach-as-hacker-shares-massive-dataset-online) — Cyber Daily, 2026-02-18
- [Dataminr: Cyber Intel Brief: FulcrumSec Breach of youX](https://www.dataminr.com/resources/intel-brief/cyber-intel-brief-fulcrumsec-breach-of-youx/) — Dataminr, 2026-02-26
- [BleepingComputer: LexisNexis confirms data breach as hackers leak stolen files](https://www.bleepingcomputer.com/news/security/lexisnexis-confirms-data-breach-as-hackers-leak-stolen-files/) — BleepingComputer, 2026-03-03
- [Novo Nordisk: Novo Nordisk A/S: IT Security incident at Novo Nordisk](https://www.novonordisk.com/content/nncorp/global/en/news-and-media/news-and-ir-materials/news-details.html?id=916571) — Novo Nordisk, 2026-06-11
- [TechRepublic: Ozempic Maker Novo Nordisk Confirms Security Incident After $25M Hacker Demand](https://www.techrepublic.com/article/news-novo-nordisk-1-3tb-theft-25m-demand-emea/) — TechRepublic, 2026-06-17
- [Sysdig: The FulcrumSec playbook: How to detect and stop the group behind the Novo Nordisk breach](https://www.sysdig.com/blog/the-fulcrumsec-playbook-how-to-detect-and-stop-the-group-behind-the-novo-nordisk-breach) — Sysdig, 2026-06-25
- [Manchester Airport: Manchester Airport Data Security Incident - Update & FAQs](https://manchesterairport.co.uk/help/data-security-incident/) — Manchester Airport, 2026-08-27
- [SecurityWeek: Manchester Airports Group Data on 8.8 Million People Leaked After Ransom Refusal](https://www.securityweek.com/manchester-airports-group-data-on-8-8-million-people-leaked-after-ransom-refusal/) — SecurityWeek, 2026-09-03
- [BiopharmaWatch: Ginkgo Bioworks Cybersecurity and Incident Response](https://www.biopharmawatch.com/news/DNA/ginkgo-bioworks-cybersecurity-incident-response) — BiopharmaWatch, 2026-10-08
- [PingCAP: Security Update – October 2026 Security Incident Report: Unauthorized Access to PingCAP Cloud Resources](https://www.pingcap.com/trust-hub/security/security-update-october-2026/) — PingCAP, 2026-10-19
- [InfoQ: PingCAP Breach Exposes Customer Records and Source Code](https://www.infoq.com/news/2026/10/pingcap-cloud-data-breach/) — InfoQ, 2026-10-25
- [SOCRadar: Ginkgo Bioworks Data Breach](https://socradar.io/data-breach/ginkgo-bioworks-fulcrumsec-ransomware-2026/) — SOCRadar, 2026-11-19
