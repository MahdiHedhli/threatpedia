---
eventId: TP-2016-0004
title: "2016 DNC and U.S. Election Hack-and-Leak Operation"
date: 2016-03-19
attackType: "State-Sponsored Hack-and-Leak"
severity: high
sector: "Government & Political Organizations"
geography: "United States"
threatActor: "APT28"
attributionConfidence: A1
reviewStatus: draft_ai
confidenceGrade: A
generatedBy: kernel-k
generatedDate: 2026-05-17
cves: []
relatedSlugs:
  - apt28
  - sandworm
tags:
  - apt28
  - fancy-bear
  - gru
  - russia
  - dnc
  - dccc
  - election-interference
  - spearphishing
  - x-agent
  - x-tunnel
  - dcleaks
  - guccifer-2
  - hack-and-leak
  - unit-26165
  - unit-74455
sources:
  - url: https://www.justice.gov/archives/sco/file/1080281/download
    publisher: U.S. Department of Justice
    publisherType: government
    reliability: R1
    publicationDate: "2018-07-13"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.justice.gov/archives/opa/pr/grand-jury-indicts-12-russian-intelligence-officers-hacking-offenses-related-2016-election
    publisher: U.S. Department of Justice
    publisherType: government
    reliability: R1
    publicationDate: "2018-07-13"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.justice.gov/archives/sco/file/1373816/dl
    publisher: U.S. Department of Justice
    publisherType: government
    reliability: R1
    publicationDate: "2019-04-18"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.crowdstrike.com/en-us/blog/bears-midst-intrusion-democratic-national-committee/
    publisher: CrowdStrike
    publisherType: vendor
    reliability: R1
    publicationDate: "2020-06-04"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.lawfaremedia.org/article/senate-intelligence-committee-releases-final-volume-russian-election-interference-report
    publisher: Lawfare
    publisherType: media
    reliability: R2
    publicationDate: "2020-08-18"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.npr.org/2020/08/18/903512647/senate-report-former-trump-aide-paul-manafort-shared-campaign-info-with-russia
    publisher: NPR
    publisherType: media
    reliability: R2
    publicationDate: "2020-08-18"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.gov.uk/government/publications/profile-gru-cyber-and-hybrid-threat-operations/profile-gru-cyber-and-hybrid-threat-operations
    publisher: UK Government
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-13"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.odni.gov/3980/pr-18-25/
    publisher: Office of the Director of National Intelligence
    publisherType: government
    reliability: R1
    publicationDate: "2025-07-23"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.npr.org/2025/07/21/nx-s1-5475171/trump-gabbard-russia-2016-election
    publisher: NPR
    publisherType: media
    reliability: R2
    publicationDate: "2025-07-21"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: T1566.002
    techniqueName: "Spearphishing Link"
    tactic: "Initial Access"
    attackVersion: v19.0
    confidence: probable
    evidence: "The July 2018 indictment alleges that spearphishing emails were sent to Clinton campaign staff from March 19, 2016 and that the chairman's email account was then accessed."
  - techniqueId: T1078
    techniqueName: "Valid Accounts"
    tactic: "Initial Access"
    attackVersion: v19.0
    confidence: confirmed
    evidence: "The indictment alleges that stolen credentials were used to enter the DCCC network on or about April 12, 2016."
  - techniqueId: T1048
    techniqueName: "Exfiltration Over Alternative Protocol"
    tactic: "Exfiltration"
    attackVersion: v19.0
    confidence: probable
    evidence: "The indictment alleges that a separate tool, X-Tunnel, was used to move stolen documents to GRU-leased computers in Illinois and Arizona."
  - techniqueId: T1114
    techniqueName: "Email Collection"
    tactic: "Collection"
    attackVersion: v19.0
    confidence: confirmed
    evidence: "The indictment alleges that thousands of emails were stolen from the DNC's Microsoft Exchange server between about May 25 and June 1, 2016."
---

## Summary

In 2016, according to U.S. investigators, officers of Russia's military intelligence agency, the GRU, broke into the networks of the Democratic National Committee (DNC) and the Democratic Congressional Campaign Committee (DCCC), and into email accounts of Hillary Clinton's presidential campaign. The same investigators say that stolen material was then released through the DCLeaks website, a false persona called Guccifer 2.0, and WikiLeaks.

A U.S. grand jury indicted twelve GRU officers on July 13, 2018. The charges remain allegations. The Special Counsel's report, made public in April 2019, and a bipartisan Senate Intelligence Committee report of August 2020 also attributed the operation to Russia.

The same indictment alleges that GRU officers hacked a state elections board and took information on about 500,000 voters. It contains no allegation that any vote count was changed.

## Technical Analysis

The most detailed technical account is the indictment, which divides the work between two GRU units. It says that Unit 26165 carried out the intrusions, and that officers of Unit 74455 helped with the releases and targeted election systems. The details below are its allegations unless another source is named.

**Email accounts.** Spearphishing of Clinton campaign staff began by March 19, 2016. The campaign chairman's account was opened, and more than 50,000 emails were taken from it.

**DCCC.** Stolen credentials were used to enter the network on or about April 12. Versions of the X-Agent malware were placed on at least ten computers.

**DNC.** The intruders moved from the DCCC network into the DNC on or about April 18 and reached about 33 computers there by June. Between about May 25 and June 1 they stole thousands of emails from the DNC's Microsoft Exchange server. A second tool, X-Tunnel, carried documents to computers the GRU had leased in Illinois and Arizona.

**After discovery.** A Linux version of X-Agent stayed on the DNC network until about October 2016, although the DNC had hired CrowdStrike to remove the intruders. In September the attackers also copied DNC analytics systems held at a cloud provider.

CrowdStrike had found two separate intruders at the DNC. The group it calls Cozy Bear had been there since the summer of 2015. The group it calls Fancy Bear, which it said might be affiliated with the GRU, broke in separately in April 2016. The company said it had indicators that data had been taken from the DNC but had not seen the transfer itself. The leaks described here are attributed to the second group.

## Attack Chain

### Stage 1: Spearphishing

Emails sent to campaign staff and volunteers were used to gain access to accounts.

### Stage 2: Entry to the DCCC and DNC

Stolen credentials opened the DCCC network, and access there led to the DNC.

### Stage 3: Malware

X-Agent collected data on infected computers, and X-Tunnel moved it out.

### Stage 4: Collection

Emails, documents, and analytics data were copied.

### Stage 5: Release

DCLeaks opened on June 8, 2016. Guccifer 2.0 followed on June 15, falsely claiming to be a lone Romanian hacker. According to the indictment, stolen files were also passed to an outside organization, which the Special Counsel's report identifies as WikiLeaks.

## Impact Assessment

WikiLeaks published more than 20,000 DNC emails and documents on July 22, 2016, and began releasing the campaign chairman's emails on October 7. The Special Counsel's report says the GRU stole hundreds of thousands of documents in all.

The indictment also describes activity against election infrastructure. In July 2016 officers allegedly broke into the website of a state elections board and took data on about 500,000 voters. In August they allegedly broke into the computers of a company that supplied software used to check voter registration details. The Justice Department said there was no allegation that this altered the vote count or changed the result, or that any American knowingly took part.

## Attribution

- **United States:** the indictment names twelve officers of Units 26165 and 74455. The Special Counsel's report reached the same conclusion about the GRU.
- **U.S. Senate:** the Intelligence Committee found in its fifth volume, released on August 18, 2020, that President Vladimir Putin ordered the Russian effort. It also said that WikiLeaks very likely knew it was helping a Russian intelligence operation, according to NPR.
- **United Kingdom:** a government profile of the GRU, first published in July 2025, lists the DNC and DCCC hack among its operations. It equates Unit 26165 with APT28 and Unit 74455 with Sandworm. Britain has sanctioned both units and several officers.
- **CrowdStrike:** the company, hired by the DNC, blamed Russian intelligence in June 2016 and later repeated that it had high confidence in that finding.

Part of the wider intelligence record has since been disputed inside the U.S. government. In July 2025 Tulsi Gabbard, then Director of National Intelligence, released declassified files and accused Obama administration officials of manufacturing the January 2017 intelligence assessment of Russian interference. Her office's July 23 statement challenges the assessment's judgment that President Putin wanted to help Donald Trump win. NPR reported that a CIA review had found the assessment's conclusions defensible while recommending closer adherence to the agency's standards. A search on 2026-12-24 found no withdrawal of the 2018 indictment.

## Timeline

### 2016-03-19 — Campaign Chairman Targeted

The indictment dates the first phishing of the chairman's account to this day.

### 2016-04-12 — DCCC Network Entered

Stolen credentials were used to get in.

### 2016-04-18 — DNC Network Entered

The intruders arrived through the DCCC.

### 2016-05-25 — Email Theft Begins

DNC emails were stolen until about June 1.

### 2016-06-08 — DCLeaks Launched

The site began publishing stolen material.

### 2016-06-15 — Guccifer 2.0 Appears

The persona made its first post, after the DNC had blamed Russia for the breach.

### 2016-07-22 — WikiLeaks Publishes DNC Emails

More than 20,000 emails and documents were released.

### 2016-10-07 — Campaign Chairman's Emails Published

WikiLeaks began the second series of releases.

### 2018-07-13 — Indictment

Twelve GRU officers were charged.

### 2019-04-18 — Special Counsel's Report Released

A redacted version was made public.

### 2020-08-18 — Senate Report

The Intelligence Committee released its fifth and final volume.

### 2025-07-18 — UK Profile Published

The British government published its profile of GRU operations.

### 2025-07-23 — U.S. Intelligence Director Disputes 2017 Assessment

The Director of National Intelligence's office published its criticism of the January 2017 assessment.

## Remediation & Mitigation

The Senate committee was critical of the early response. According to NPR, it found that the FBI had not warned the DNC forcefully enough, that the DNC had not taken the warnings seriously enough, and that communication between them was poor.

For campaigns, parties, and similar organizations:

- Use hardware security keys or passkeys on work and personal email accounts, starting with senior staff.
- Restrict and monitor connections to partner organizations' networks, since one was the way into the other here.
- After an intrusion, check Linux servers and cloud accounts as well as Windows computers before declaring the network clean.
- Act on warnings from law enforcement at a senior level.
- Plan for stolen material to be published, possibly by a false persona.

An earlier version said that no election infrastructure had been affected and that the DNC was entered in May 2016. Both statements were corrected on 2026-12-24 from the indictment.

## Sources & References

- [U.S. Department of Justice: Indictment, United States v. Viktor Borisovich Netyksho, et al.](https://www.justice.gov/archives/sco/file/1080281/download) — U.S. Department of Justice, 2018-07-13
- [U.S. Department of Justice: Grand Jury Indicts 12 Russian Intelligence Officers for Hacking Offenses Related to the 2016 Election](https://www.justice.gov/archives/opa/pr/grand-jury-indicts-12-russian-intelligence-officers-hacking-offenses-related-2016-election) — U.S. Department of Justice, 2018-07-13
- [U.S. Department of Justice: Report On The Investigation Into Russian Interference In The 2016 Presidential Election](https://www.justice.gov/archives/sco/file/1373816/dl) — U.S. Department of Justice, 2019-04-18
- [CrowdStrike: CrowdStrike's work with the Democratic National Committee: Setting the record straight](https://www.crowdstrike.com/en-us/blog/bears-midst-intrusion-democratic-national-committee/) — CrowdStrike, 2020-06-04
- [Lawfare: Senate Intelligence Committee Releases Final Volume of Russian Election Interference Report](https://www.lawfaremedia.org/article/senate-intelligence-committee-releases-final-volume-russian-election-interference-report) — Lawfare, 2020-08-18
- [NPR: Senate Report: Former Trump Aide Paul Manafort Shared Campaign Info With Russia](https://www.npr.org/2020/08/18/903512647/senate-report-former-trump-aide-paul-manafort-shared-campaign-info-with-russia) — NPR, 2020-08-18
- [UK Government: Profile: GRU cyber and hybrid threat operations](https://www.gov.uk/government/publications/profile-gru-cyber-and-hybrid-threat-operations/profile-gru-cyber-and-hybrid-threat-operations) — UK Government, 2026-07-13
- [Office of the Director of National Intelligence: ODNI News Release No. 18-25](https://www.odni.gov/3980/pr-18-25/) — Office of the Director of National Intelligence, 2025-07-23
- [NPR: Trump's spy chief claims Obama administration 'manufactured' intel on Russia](https://www.npr.org/2025/07/21/nx-s1-5475171/trump-gabbard-russia-2016-election) — NPR, 2025-07-21
