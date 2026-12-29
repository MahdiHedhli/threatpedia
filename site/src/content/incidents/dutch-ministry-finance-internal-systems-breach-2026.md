---
eventId: "TP-2026-0055"
title: "Dutch Ministry of Finance Internal Systems Breach"
date: 2026-03-19
attackType: "Unauthorized Access"
severity: medium
sector: "Government / Public Administration"
geography: "Netherlands"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: "draft_ai"
confidenceGrade: B
generatedBy: "dangermouse-bot"
generatedDate: 2026-05-13
cves: []
relatedSlugs: []
tags:
  - netherlands
  - government
  - unauthorized-access
  - finance-ministry
  - zero-day
  - incident-response
sources:
  - url: "https://www.tweedekamer.nl/kamerstukken/brieven_regering/detail?id=2026Z13633&did=2026D30704"
    publisher: "Tweede Kamer"
    publisherType: government
    reliability: R1
    publicationDate: "2026-06-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.rijksoverheid.nl/actueel/nieuws/2026/06/18/terugblik-cyberincident"
    publisher: "Rijksoverheid"
    publisherType: government
    reliability: R1
    publicationDate: "2026-06-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://zoek.officielebekendmakingen.nl/kst-26643-1498.html"
    publisher: "Tweede Kamer"
    publisherType: government
    reliability: R1
    publicationDate: "2026-04-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.rijksoverheid.nl/actueel/nieuws/2026/03/23/ministerie-van-financien-onderzoekt-ongeautoriseerde-toegang-tot-systemen"
    publisher: "Rijksoverheid"
    publisherType: government
    reliability: R1
    publicationDate: "2026-03-23"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.techzine.nl/nieuws/security/579337/ministerie-van-financien-gehackt-via-zero-day-in-toegangsportal/"
    publisher: "Techzine"
    publisherType: media
    reliability: R2
    publicationDate: "2026-06-18"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "probable"
    evidence: "The minister told parliament that the intruder exploited a previously unknown flaw in supplier-run software that controls access to the ministry's digital workplace. Whether it faced the internet was not stated."
atlasMappings: []
framework-mappings: []
---

## Summary

On March 19, 2026, the Dutch Ministry of Finance found that someone had gained access to part of its network. The intruder had exploited a flaw that was unknown at the time in software that controls access to the ministry's digital workplace. An outside supplier runs that software for the ministry.

The ministry took systems of its policy department offline on March 23. Among them was the treasury banking portal, which about 1,600 public institutions use. The tax, customs, and benefits agencies were not affected.

In a letter to parliament on June 18, the finance minister said all systems were back online. Data was probably stolen, but investigators cannot tell which files. The intruder has not been identified.

## Technical Analysis

The ministry's security operations center noticed unusual user behavior on the network on March 19. The investigation led to the access software, and the supplier took steps the same day. No security update existed for the flaw at that time.

The ministry has not named the supplier, the product, or the flaw, and has published no CVE number. It said the supplier told all its customers on March 27, and that the National Cyber Security Centre (NCSC) passed on information to Dutch and foreign partners without naming the ministry. A reader therefore cannot tell from the public record whether their own software is affected.

The letter does not say how long the intruder had been inside before March 19.

## Attack Chain

### Stage 1: Entry Through Access Software

The intruder used a zero-day flaw in software that controls access to the workplace environment.

### Stage 2: Activity in the Policy Department Network

The intruder's activity showed up as unusual user behavior. The ministry has not described the steps taken inside the network.

### Stage 3: Probable Data Theft

The minister considers data theft likely. The forensic evidence does not show which files were taken. Techzine reported that employee data was probably among it.

## Impact Assessment

**Treasury banking.** While the portal was offline, about 1,600 public institutions could not see their balances online. They also could not request loans, deposits, or credit there, change their intraday limit, or run reports. They kept full access to their money, and payments went through regular banks.

**Staff.** Part of the policy department's staff lost access to systems they needed. Key work, including decisions on the spring budget, continued.

**Public services.** Services of the tax administration (Belastingdienst), customs (Douane), and benefits office (Toeslagen) were not touched.

The ministry said the intrusion did not damage its systems.

## Attribution

Nobody has been named. The minister told parliament that the actor cannot be identified from the forensic evidence, and that this is rarely possible with an advanced intrusion. The ministry has not blamed a state or a criminal group.

## Timeline

### 2026-03-19 — Intrusion Detected

The ministry's security operations center detects the activity. The supplier takes mitigating steps the same day.

### 2026-03-23 — Systems Taken Offline

After new findings, the ministry blocks access to several systems and makes the incident public.

### 2026-03-27 — Supplier Warns Customers

The supplier informs all its customers about the flaw.

### 2026-03-30 — First Letter to Parliament

The minister reports the outage of the treasury banking portal.

### 2026-06-18 — Second Letter to Parliament

The minister says that all restrictions have been lifted, that the entry point was a zero-day flaw, and that data theft is likely.

As of December 24, 2026, searches found no later official account naming the product or the intruder.

## Remediation & Mitigation

The ministry closed connections to some applications and restored them after forensic review and integrity checks. It reset the passwords of all policy department staff as a precaution. It notified the Dutch data protection authority within 72 hours and filed a criminal complaint with the police's High Tech Crime Team.

The ministry says it will strengthen its monitoring team and hold regular penetration tests, crisis exercises, and vulnerability assessments.

For other organizations, the general lessons are:

- ask suppliers that run login or remote workplace software how fast they report a flaw under attack
- watch user behavior after login, since that is what exposed this intrusion
- keep manual procedures ready for services that others depend on

**Correction, December 24, 2026.** An earlier version said that no entry point had been confirmed and that systems were still being restored. The June letter replaces both statements. A line that said the intruder had tried to leave no traces was removed because the copy of the government page checked does not carry it.

## Sources & References

- [Tweede Kamer: Update cyberbeveiligingsincident](https://www.tweedekamer.nl/kamerstukken/brieven_regering/detail?id=2026Z13633&did=2026D30704) — Tweede Kamer, 2026-06-18
- [Rijksoverheid: Terugblik cyberincident](https://www.rijksoverheid.nl/actueel/nieuws/2026/06/18/terugblik-cyberincident) — Rijksoverheid, 2026-06-18
- [Tweede Kamer: Cyberbeveiligingsincident ministerie van Financiën (Kamerstuk 26643, nr. 1498)](https://zoek.officielebekendmakingen.nl/kst-26643-1498.html) — Tweede Kamer, 2026-04-01
- [Rijksoverheid: Ministerie van Financiën onderzoekt ongeautoriseerde toegang tot systemen](https://www.rijksoverheid.nl/actueel/nieuws/2026/03/23/ministerie-van-financien-onderzoekt-ongeautoriseerde-toegang-tot-systemen) — Rijksoverheid, 2026-03-23
- [Techzine: Ministerie van Financiën gehackt via zero-day in toegangsportal](https://www.techzine.nl/nieuws/security/579337/ministerie-van-financien-gehackt-via-zero-day-in-toegangsportal/) — Techzine, 2026-06-18
