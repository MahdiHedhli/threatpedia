---
name: "n0n"
aliases:
  - "GOLD BONBON"
affiliation: "Cybercriminal"
motivation: "Financial / Extortion"
status: active
country: "Unknown"
firstSeen: "2026-09"
lastSeen: "2026-12"
targetSectors:
  - "Financial Services"
  - "Technology"
  - "Retail"
  - "Transportation and Logistics"
  - "Telecommunications"
targetGeographies:
  - "United States"
  - "United Kingdom"
  - "Canada"
  - "South Korea"
  - "Global"
tools:
  - "MeshCentral"
  - "opencode"
mitreMappings:
  - techniqueId: "T1110.004"
    techniqueName: "Credential Stuffing"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "SOCRadar found credential stuffing against 305 FortiGate SSL VPN devices in files on an exposed server used by an n0n operator."
  - techniqueId: "T1078.004"
    techniqueName: "Cloud Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: probable
    evidence: "SOCRadar says exposed long-lived AWS keys were used in the intrusion at Fanatics."
  - techniqueId: "T1199"
    techniqueName: "Trusted Relationship"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: possible
    evidence: "n0n claims it used Qubole credentials to enter customers' AWS environments. Wiz confirmed that such abuse took place but has not confirmed that n0n did it."
  - techniqueId: "T1219"
    techniqueName: "Remote Access Tools"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Sophos says attackers used MeshCentral to stay in one network for about three weeks before stealing data."
  - techniqueId: "T1530"
    techniqueName: "Data from Cloud Storage"
    tactic: "Collection"
    attack-version: "v19"
    confidence: probable
    evidence: "SOCRadar says data was taken from 40 Amazon S3 buckets in the Fanatics case."
  - techniqueId: "T1485"
    techniqueName: "Data Destruction"
    tactic: "Impact"
    attack-version: "v19"
    confidence: probable
    evidence: "SOCRadar says the operator deleted data and backups in some cases after copying them, including twelve storage buckets in the Fanatics case."
  - techniqueId: "T1486"
    techniqueName: "Data Encrypted for Impact"
    tactic: "Impact"
    attack-version: "v19"
    confidence: possible
    evidence: "SOCRadar recovered source code for a file encryptor, and Sophos describes an attempt at encryption. CYFIRMA has seen no evidence that it was deployed."
  - techniqueId: "T1588.007"
    techniqueName: "Artificial Intelligence"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: confirmed
    evidence: "SOCRadar and Sophos say the group used AI tools to write and debug attack scripts."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The group posts ransom demands on a leak site; SOCRadar added up $283.7 million in listed demands by October 19, 2026."
attributionConfidence: A4
attributionRationale: "n0n is a self-chosen name. Sophos tracks the group as GOLD BONBON. SOCRadar and CYFIRMA both say its origin is unknown. No source reviewed identifies its members or ties it to a government or another criminal group."
reviewStatus: "draft_ai"
generatedBy: "new-threat-intel"
generatedDate: 2026-12-24
tags:
  - "n0n"
  - "gold-bonbon"
  - "data-extortion"
  - "ransomware"
  - "ai-assisted"
  - "fortigate"
  - "third-party-risk"
  - "aws"
sources:
  - url: "https://www.sophos.com/en-us/threat-profiles/gold-bonbon"
    publisher: "Sophos"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://socradar.io/blog/n0n-ransomware-ai-assisted-extortion/"
    publisher: "SOCRadar"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-28"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://socradar.io/blog/dark-web-profile-n0n-ransomware/"
    publisher: "SOCRadar"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.cyfirma.com/cyberpedia/n0n-ransomware-extortion-group/"
    publisher: "CYFIRMA"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-12-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.wiz.io/blog/qubole-cross-account-access-abused-in-the-wild"
    publisher: "Wiz"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-09"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.breachsense.com/ransomware-reports/november-2026/"
    publisher: "Breachsense"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-12-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://gurucul.com/blog/threat-actor-profile-n0n/"
    publisher: "Gurucul"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-12-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/vendor-data-breach-exposes-chase-visa-mastercard-customer-info/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.cybersecuritydive.com/news/jpmorgan-visa-customer-data-leaked-third-party-hacks/875333/"
    publisher: "Cybersecurity Dive"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cybernews.com/news/walmart-data-leak-claim/"
    publisher: "Cybernews"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.scworld.com/brief/ransomware-group-n0n-claims-to-have-breached-amazon-and-other-major-corporations"
    publisher: "SC Media"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-20"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

n0n is a criminal group that steals data and threatens to publish it unless it is paid. It first posted victims on a leak site on September 18, 2026. By November it listed more organizations than any other group in Breachsense's monthly count. Sophos tracks it as GOLD BONBON.

The group is active, but its claims need care. Many listings do not name a victim, few named organizations have confirmed an incident, and some of the best-known names appear because a supplier was attacked. Sophos says listings should not be read as confirmed compromises.

Researchers disagree on whether n0n encrypts files as well as stealing them. An exposed server showed that at least one operator used AI tools to write attack scripts, under human direction. Nobody has publicly identified the members or where they are.

## Notable Campaigns

### Fanatics and other early victims (September 2026)

SOCRadar found an operator's server open to the internet on September 25 and 26. Its files related to 23 organizations in 14 countries. Fifteen had been posted on the leak site, four had been compromised but not posted, and four showed attempts with no visible result.

SOCRadar says the operator used exposed Amazon Web Services keys in the Fanatics case, copied data from 40 storage buckets, and deleted twelve of them. In a case involving Inter, a Venezuelan internet provider, firewall rules were all changed to block traffic. n0n's claims that it cut off Inter's national network traffic and took 217.7 GB from Fanatics are not confirmed.

### Ports and shipping companies (October 2026)

On October 12, the group listed 38 port, shipping, and logistics organizations in 18 countries, with combined demands of $275.8 million. SOCRadar cites research by Cydome that tied at least 21 of them to customers of one maritime software company, CyberLogitec, which has not confirmed an incident. CYFIRMA cites public reports that South Korean authorities notified port companies and that one firm acknowledged receiving a notice, which does not confirm a breach.

### Qubole, JPMorgan Chase, Visa, and Mastercard (October to November 2026)

Wiz reported that an attacker used credentials belonging to the data platform Qubole to enter customers' AWS environments between October 14 and 26. The attacker collected secrets and read stored data. On November 11, n0n claimed that attack. Wiz has not confirmed the claim. Qubole did not answer BleepingComputer's questions.

On November 16, the group published data it said came from the three financial companies. Each said the incident was at an outside provider:

- **JPMorgan Chase** said certain marketing data was accessed, which may include customer names and email addresses.
- **Visa** said its own systems and card numbers were not affected.
- **Mastercard** said a limited set of email addresses from one benefit program was exposed.

None of them named the provider in the coverage cited. BleepingComputer reported that Qubole was suspected.

### Walmart (November 2026)

Cybernews examined data that n0n published and found the names and email addresses of about 78 employees and some product review counts. It found no evidence for the claim that Sam's Club members' data had been taken.

### Amazon, Ford, and other large companies (December 2026)

In December, n0n added Amazon, Accenture, Ford, Shopify, and CVS Health to its site. It claimed 102 million records tied to Amazon services. SC Media reported on December 20 that Amazon said its systems were secure and that it was looking into the claim. None of the companies had confirmed an incident by then.

### How many victims

Trackers count different things, so their totals should not be combined:

- **Breachsense:** 114 listed companies in November and 202 since September.
- **CYFIRMA:** 296 entries in its November tracker. Of these, 172 were numbered placeholders with no company name, which leaves 124.
- **Sophos:** 415 listings by December 9.
- **Gurucul:** 743 listings by December 21, of which 375 gave no name.

## Technical Capabilities

**Stolen logins.** SOCRadar found no use of software exploits on the exposed server. The operator tried stolen passwords against 305 FortiGate VPN devices and used weak or stolen credentials elsewhere. CYFIRMA thinks the passwords probably came from infostealer malware but has no artifact to confirm it.

**Legitimate tools.** Sophos says attackers used MeshCentral, a remote management program, to stay in one network for about three weeks before stealing data. They then attempted encryption.

**Data destruction.** SOCRadar says the operator sometimes deleted data and backups after copying them.

**Encryption.** SOCRadar recovered source code for Windows and Linux encryptors that build in a single key, which may allow one victim's decryption tool to work for another. CYFIRMA has seen no encryptor sample or ransom note, and gives low confidence to the claim that n0n has encrypted a victim's systems.

**AI tools.** The exposed workspace held an open-source coding agent, opencode, set up with 154 model entries from seven providers. SOCRadar recorded $7,216 in AI service costs. Sophos and SOCRadar both say people directed the work, and neither saw a fully automated attack.

These general steps answer the methods described above:

- Require phishing-resistant multifactor authentication on VPN, remote desktop, and cloud logins, and block repeated failed attempts.
- Replace long-lived cloud keys with short-lived ones, and search code and storage for exposed keys.
- List the vendors that can assume roles in your cloud accounts. Remove unused access, limit the rest, and alert on use from new addresses.
- Keep backups that administrators of the main environment cannot delete.
- Treat a remote management tool that the IT team did not install as a possible intrusion.
- If the group names your organization, check both your systems and your suppliers before deciding whether the claim is true.

## Attribution

The name n0n is the group's own. SOCRadar says the exposed files give no basis for attributing it to a country, and CYFIRMA also calls its origin unknown. Gurucul mentions reports that suggest Russia or its neighbors, and says they are not verified.

SOCRadar has medium confidence that several operators are involved, and found no material on recruiting affiliates or sharing profits. Gurucul says the group has since announced an affiliate program but that no active affiliates are confirmed.

There is no sign that victims have paid. SOCRadar checked 55 Bitcoin addresses tied to the group and saw no transactions as of October 16. The settlements that the group advertises are unverified.

## MITRE ATT&CK Profile

- **T1110.004 — Credential Stuffing** (Credential Access): stolen passwords tried against FortiGate VPN devices.
- **T1078.004 — Cloud Accounts** (Initial Access): exposed AWS keys in the Fanatics case.
- **T1199 — Trusted Relationship** (Initial Access): the group's unconfirmed claim that it carried out the Qubole attack.
- **T1219 — Remote Access Tools** (Command and Control): MeshCentral used for continued access.
- **T1530 — Data from Cloud Storage** (Collection): data copied from S3 buckets.
- **T1485 — Data Destruction** (Impact): storage and backups deleted after theft.
- **T1486 — Data Encrypted for Impact** (Impact): encryptor code exists, but successful use is disputed.
- **T1588.007 — Artificial Intelligence** (Resource Development): AI tools used to write scripts.
- **T1657 — Financial Theft** (Impact): payment demanded in return for not publishing data.

## Sources & References

- [Sophos: GOLD BONBON](https://www.sophos.com/en-us/threat-profiles/gold-bonbon) — Sophos, 2026-12-24
- [SOCRadar: n0n Ransomware: Inside an AI-Assisted Extortion Operation](https://socradar.io/blog/n0n-ransomware-ai-assisted-extortion/) — SOCRadar, 2026-10-28
- [SOCRadar: Dark Web Profile: n0n Ransomware](https://socradar.io/blog/dark-web-profile-n0n-ransomware/) — SOCRadar, 2026-11-12
- [CYFIRMA: N0n (n0n) Ransomware and Extortion Group: What Is Known, Who It Targets and How to Defend](https://www.cyfirma.com/cyberpedia/n0n-ransomware-extortion-group/) — CYFIRMA, 2026-12-18
- [Wiz: Trusted by Default: Qubole Cross-Account Access Abused in the Wild](https://www.wiz.io/blog/qubole-cross-account-access-abused-in-the-wild) — Wiz, 2026-11-09
- [Breachsense: November 2026 Ransomware Report: 977 Victims, 78 Groups](https://www.breachsense.com/ransomware-reports/november-2026/) — Breachsense, 2026-12-01
- [Gurucul: n0n Threat Actor Profile: Ransomware and Data Extortion](https://gurucul.com/blog/threat-actor-profile-n0n/) — Gurucul, 2026-12-24
- [BleepingComputer: Vendor data breach exposes Chase, Visa, Mastercard customer info](https://www.bleepingcomputer.com/news/security/vendor-data-breach-exposes-chase-visa-mastercard-customer-info/) — BleepingComputer, 2026-11-20
- [Cybersecurity Dive: JPMorgan, Visa confirm customer data taken in third-party vendor hacks](https://www.cybersecuritydive.com/news/jpmorgan-visa-customer-data-leaked-third-party-hacks/875333/) — Cybersecurity Dive, 2026-11-20
- [Cybernews: Hackers claim Walmart data leak: what data did they reveal?](https://cybernews.com/news/walmart-data-leak-claim/) — Cybernews, 2026-11-19
- [SC Media: Ransomware group n0n claims to have breached Amazon and other major corporations](https://www.scworld.com/brief/ransomware-group-n0n-claims-to-have-breached-amazon-and-other-major-corporations) — SC Media, 2026-12-20
