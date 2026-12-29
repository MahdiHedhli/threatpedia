---
name: "Mr. Raccoon"
aliases:
  - "Raccoon"
affiliation: "Unidentified online persona"
motivation: "Data Theft"
status: active
country: "Unknown"
firstSeen: "2026-04"
lastSeen: "2026-12"
targetSectors:
  - "Technology"
  - "Business Process Outsourcing (BPO)"
targetGeographies:
  - "Global"
tools: []
mitreMappings:
  - techniqueId: "T1566"
    techniqueName: "Phishing"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: possible
    evidence: "The actor claims a malicious email reached an employee of an India-based outsourcing firm, and that the employee's manager was phished afterward. Adobe has not confirmed the account."
  - techniqueId: "T1219"
    techniqueName: "Remote Access Tools"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: possible
    evidence: "The actor claims a remote access trojan was installed on the outsourcing employee's computer. No malware family has been named."
  - techniqueId: "T1213"
    techniqueName: "Data from Information Repositories"
    tactic: "Collection"
    attack-version: "v19"
    confidence: possible
    evidence: "The actor claims to have exported support tickets from a helpdesk platform. The volume is the actor's own figure."
attributionConfidence: A4
attributionRationale: "Self-chosen name known from the claimed Adobe support-data theft, which Adobe has not confirmed. Google said its UNC6783 cluster may be linked to a persona called Raccoon and offered no more detail. Whoever is behind the name has not been identified, and the two are kept separate."
reviewStatus: "draft_ai"
generatedBy: "dangermouse-bot"
generatedDate: 2026-04-21
tags:
  - "persona"
  - "data-theft"
  - "bpo"
  - "unconfirmed-claim"
  - "unc6783-link-unconfirmed"
  - "adobe"
sources:
  - url: "https://www.bleepingcomputer.com/news/security/crunchyroll-probes-breach-after-hacker-claims-to-steal-68m-users-data/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-03-23"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cybernews.com/security/threat-actor-claims-adobe-data-theft/"
    publisher: "Cybernews"
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-03"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.cybersecuritydive.com/news/threat-actor-social-engineering-raccoon-persona/816804/"
    publisher: "Cybersecurity Dive"
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/google-new-unc6783-hackers-steal-corporate-zendesk-support-tickets/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/google-warns-of-new-campaign-targeting-bpos-to-steal-corporate-data/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-09"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://ankura.com/insights/ankura-ctix-flash-update-april-10-2026/"
    publisher: "Ankura CTIX"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-04-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://socradar.io/blog/adobe-ihg-israeli-air-defense-vexy-raas/"
    publisher: "SOCRadar"
    publisherType: research
    reliability: R2
    publicationDate: "2026-12-14"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

"Mr. Raccoon" is a name used by an unidentified person or group that claimed in April 2026 to have stolen Adobe customer-support data through an outsourcing firm. The claim reached the public through International Cyber Digest, an account on X that said it had been in direct contact with the actor. Adobe had not confirmed a breach in any of the reporting cited here.

Cybernews described the actor as new or low profile, with no established record. Google Threat Intelligence Group (GTIG) said a cluster it tracks as [UNC6783](/threat-actors/unc6783/) may be linked to a persona called "Raccoon." SecurityWeek took that to be the same Mr. Raccoon. The link is a possibility, not a finding.

The name appeared again in December 2026, when a forum post advertised a similar set of Adobe data. SOCRadar said that post may repackage earlier material.

## Notable Campaigns

### Claimed Theft of Adobe Support Data (April 2026)

The actor claims to hold 13 million support tickets containing personal data, 15,000 employee records, submissions to Adobe's HackerOne bug bounty program, and internal documents. All of these figures are the actor's own. Researchers at vx-underground thought the claim looked legitimate but limited to the helpdesk system, while Cybernews considered it unverified. The [Adobe incident](/incidents/adobe-mr-raccoon-breach-2026/) is covered separately.

None of the sources cited here reports a ransom or payment demand to Adobe by Mr. Raccoon.

### Possible Tie to the Crunchyroll Breach (March 2026)

On March 23, BleepingComputer reported that an unnamed hacker claimed to have stolen about 8 million support tickets from the streaming service Crunchyroll after compromising an outsourced support agent's account. That hacker had demanded $5 million. Crunchyroll said the information appeared to be mainly customer service ticket data and followed an incident at a third-party vendor.

The person behind that breach later told BleepingComputer that they were also behind the Adobe attack, but gave no evidence. If that is true, the same person demanded payment in the Crunchyroll case, though not under the name Mr. Raccoon in the reporting cited here.

### Forum Sale Post (December 2026)

SOCRadar reported that an actor using the handles Mr. Raccoon and UNC6783 posted on a Russian-language forum on December 12. The post offered 13 million Adobe support tickets, records tied to 15,000 employees, 832 GB of internal documents, and HackerOne reports. SOCRadar noted that the ticket count matched the April claim. Anyone can adopt a handle, so the post does not prove that the seller is the April claimant.

## Technical Capabilities

What is known about methods comes from the actor's own account of the Adobe claim, as relayed in press coverage:

- A malicious email led to a remote access trojan on the computer of a support employee at an India-based outsourcing firm.
- A second phishing email went to that employee's manager, who gave up credentials for the support platform.
- The support database was then exported in a single request.

Adobe has not confirmed any of this, and no malware sample, infrastructure, or other technical indicator has been tied to the name in the sources cited. The actor shared screenshots, including one said to show internal Adobe file storage. Cybernews said it suggested that a support employee's account had been compromised, and thought infostealer malware at an outsourcing provider was the likely cause.

GTIG has described other methods for UNC6783, including live chats that send support staff to fake Okta login pages, a phishing kit that steals clipboard contents to get past multifactor authentication, and extortion messages sent from Proton Mail accounts. Those findings concern UNC6783. No source shows that Mr. Raccoon used them.

## Attribution

No one has publicly identified the person or group behind the name, and no country or known criminal group has been tied to it in the reporting cited.

- **Google** said UNC6783 may be linked to a "Raccoon" persona known to have targeted several outsourcing providers. BleepingComputer said Google offered no further information about the persona.
- **Ankura CTIX** called Mr. Raccoon's claims unconfirmed and said they align with Google's findings on UNC6783.
- **Cybernews** said the name is unlikely to be related to the Raccoon Stealer malware.

These sources do not establish whether Mr. Raccoon is one of the people behind UNC6783, an associate, or someone else. The use of both handles in the December post does not settle it.

On December 24, 2026, statements that Mr. Raccoon had demanded payment from Adobe and had shown knowledge of named employees and departments were removed because no source reviewed supports them.

## MITRE ATT&CK Profile

These mappings rest only on the actor's unconfirmed account of the Adobe claim:

- **T1566 — Phishing** (Initial Access): the claimed emails to an outsourcing employee and that employee's manager.
- **T1219 — Remote Access Tools** (Command and Control): the claimed remote access trojan.
- **T1213 — Data from Information Repositories** (Collection): the claimed export of support tickets.

## Sources & References

- [BleepingComputer: Crunchyroll probes breach after hacker claims to steal 6.8M users' data](https://www.bleepingcomputer.com/news/security/crunchyroll-probes-breach-after-hacker-claims-to-steal-68m-users-data/) — BleepingComputer, 2026-03-23
- [Cybernews: Speculation mounts over alleged Adobe breach as threat actor claims theft of 13M support tickets](https://cybernews.com/security/threat-actor-claims-adobe-data-theft/) — Cybernews, 2026-04-03
- [Cybersecurity Dive: Threat cluster launches extortion campaign using social engineering](https://www.cybersecuritydive.com/news/threat-actor-social-engineering-raccoon-persona/816804/) — Cybersecurity Dive, 2026-04-07
- [BleepingComputer: Google: New UNC6783 hackers steal corporate Zendesk support tickets](https://www.bleepingcomputer.com/news/security/google-new-unc6783-hackers-steal-corporate-zendesk-support-tickets/) — BleepingComputer, 2026-04-08
- [SecurityWeek: Google Warns of New Campaign Targeting BPOs to Steal Corporate Data](https://www.securityweek.com/google-warns-of-new-campaign-targeting-bpos-to-steal-corporate-data/) — SecurityWeek, 2026-04-09
- [Ankura CTIX: Ankura CTIX FLASH Update – April 10, 2026](https://ankura.com/insights/ankura-ctix-flash-update-april-10-2026/) — Ankura CTIX, 2026-04-10
- [SOCRadar: Adobe, IHG, Israeli Air Defense, Vexy RaaS, Houston ISD, Taiwan SCADA, and Drone Spoofing Tool](https://socradar.io/blog/adobe-ihg-israeli-air-defense-vexy-raas/) — SOCRadar, 2026-12-14
