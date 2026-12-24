---
eventId: TP-2026-0027
title: "Mr. Raccoon Claims Theft of Adobe Support Tickets Through Outsourcing Firm"
date: 2026-04-03
attackType: "Supply Chain"
severity: high
sector: Technology / Software
geography: Global
threatActor: "Mr. Raccoon"
attributionConfidence: A4
reviewStatus: "draft_ai"
confidenceGrade: C
generatedBy: "dangermouse-bot"
generatedDate: 2026-04-21
cves: []
relatedSlugs:
  - "mr-raccoon"
  - "unc6783"
tags:
  - "data-breach"
  - "unconfirmed-claim"
  - "bpo"
  - "supply-chain"
  - "phishing"
  - "support-tickets"
  - "adobe"
sources:
  - url: "https://cybernews.com/security/threat-actor-claims-adobe-data-theft/"
    publisher: "Cybernews"
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-03"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cyberpress.org/adobe-breach-threat-actor-claims-leak-of-13-million-support-tickets/"
    publisher: "Cyber Press"
    publisherType: media
    reliability: R3
    publicationDate: "2026-04-03"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.scworld.com/brief/alleged-adobe-helpdesk-system-breach-reported"
    publisher: "SC Media"
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-06"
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
  - url: "https://www.f5.com/labs/articles/weekly-threat-bulletin-april-15th-2026"
    publisher: "F5 Labs"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-04-15"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cybernews.com/security/adobe-marketing-dataset-hacker-forum-leak/"
    publisher: "Cybernews"
    publisherType: media
    reliability: R2
    publicationDate: "2026-05-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://socradar.io/blog/adobe-ihg-israeli-air-defense-vexy-raas/"
    publisher: "SOCRadar"
    publisherType: research
    reliability: R2
    publicationDate: "2026-12-14"
    accessDate: "2026-12-24"
    archived: false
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
    evidence: "The actor claims a remote access trojan was installed on the outsourcing employee's computer. No malware family or sample has been named."
  - techniqueId: "T1213"
    techniqueName: "Data from Information Repositories"
    tactic: "Collection"
    attack-version: "v19"
    confidence: possible
    evidence: "The actor claims to have exported support tickets from the helpdesk platform. The volume is the actor's own figure."
---

## Summary

On April 3, 2026, a threat actor using the name "Mr. Raccoon" was reported to have claimed the theft of Adobe customer-support data through an India-based business process outsourcing (BPO) firm. The claim reached the public through International Cyber Digest, an account on X that said it had been in direct contact with the actor. The actor claims to hold about 13 million support tickets containing personal data, 15,000 employee records, submissions to Adobe's HackerOne bug bounty program, and internal documents.

The breach is unconfirmed. BleepingComputer wrote on April 8 that Adobe had yet to confirm it, and SecurityWeek said on April 9 that it had asked the company for a statement. The same ticket and employee figures appeared again in a forum sale post on December 12, which SOCRadar said may repackage older material. Searches on December 24, 2026 found no Adobe statement confirming or denying the claim. The outsourcing firm has not been named in the reporting cited here.

## Technical Analysis

Everything known about the intrusion comes from the actor. As relayed by International Cyber Digest and repeated in press coverage, the actor says a malicious email to an employee of the outsourcing firm led to a remote access trojan on that person's computer, and that the employee's manager was then phished. SecurityWeek's account adds that the manager supplied credentials for the support platform.

The actor also claims that support agents could export every ticket in one bulk request, and that the whole database was taken that way. No Adobe or independent technical finding supports this description of the platform's permissions.

What outsiders could check was limited. The actor shared screenshots, one said to show an internal Adobe OneDrive or SharePoint location with customer-experience documents. International Cyber Digest said it reviewed several files. Researchers at vx-underground judged the claim to look legitimate, but said the activity was confined to the helpdesk system and did not reach Adobe's internal networks. Cybernews considered the validity of the claims unclear and offered a different explanation, that infostealer malware had probably infected a worker at an outsourcing provider.

No malware sample, infrastructure, or other indicator tied to the claimed intrusion appears in the reporting cited here.

## Attack Chain

The steps below are the actor's account. None has been confirmed by Adobe.

### Stage 1: Email to an Outsourcing Employee

The actor claims a malicious email installed a remote access trojan on the computer of a support employee at the outsourcing firm.

### Stage 2: Phishing of a Manager

The actor claims to have then phished the employee's manager and obtained support-platform credentials.

### Stage 3: Ticket Export

The actor claims to have exported the support ticket database in a single request.

## Impact Assessment

The scale is unverified. The 13 million tickets and 15,000 employee records are the actor's numbers, and no regulator filing or customer notice that would support a count was found. Cybernews noted that the ticket total could include simple questions as well as billing issues, so the sensitivity of the material is unclear.

If the claim is accurate, the main risk to customers is targeted phishing. Support tickets often hold contact details and the history of a problem, which can make a fake support message convincing. Cybernews researchers advised customers who had recently dealt with Adobe to be alert. The actor also claims to hold all HackerOne submissions, but whether any of them described unpatched flaws has not been reported.

## Attribution

"Mr. Raccoon" is a self-chosen name, and the person or group behind it has not been publicly identified. Google Threat Intelligence Group said UNC6783, a financially motivated cluster that compromises outsourcing providers to reach their clients, may be linked to a persona called "Raccoon." SecurityWeek and BleepingComputer connected that remark to the Adobe claim. Google's reported comments do not state that UNC6783 breached Adobe.

A person claiming responsibility for a breach at Crunchyroll also told BleepingComputer that they were behind the Adobe attack, but gave no evidence. Ankura's April 10 threat update likewise described Mr. Raccoon's claims as unconfirmed.

SOCRadar says the December 12 sale post came from an actor using the handles Mr. Raccoon and UNC6783. Handles can be adopted by anyone, so the post does not establish that the seller is the person behind the April claim or part of the cluster Google tracks.

## Timeline

### 2026-04-03 — Claim Published

International Cyber Digest reports Mr. Raccoon's claim on X. Cybernews and Cyber Press cover it the same day and note that Adobe has not confirmed a breach.

### 2026-04-08 — Google Describes UNC6783

BleepingComputer reports Google's description of UNC6783 and its possible link to the "Raccoon" persona, and says Adobe has yet to confirm the claimed breach.

### 2026-04-09 — Comment Sought From Adobe

SecurityWeek reports that it has asked Adobe for a statement on the claims.

### 2026-05-18 — Separate Dataset Claim

Cybernews reports that an alleged 832 GB Adobe dataset is circulating on a hacker forum. Its researchers say the samples are too limited to confirm the claim, and the report does not tie the dataset to Mr. Raccoon.

### 2026-12-12 — New Sale Post

An actor using the handles Mr. Raccoon and UNC6783 advertises 13 million support tickets, records tied to 15,000 employees, and 832 GB of internal documents, according to SOCRadar. The firm says Adobe has not confirmed any new incident.

## Remediation & Mitigation

Adobe has published no guidance about this claim that could be found. People who have contacted Adobe support should treat unexpected messages that refer to a past ticket with caution and reach the company through its own site rather than through a link in a message.

For organizations that rely on outsourced support, Google's Mandiant unit and F5 Labs published advice on the wider targeting of outsourcing providers:

- Use phishing-resistant multifactor authentication, such as FIDO2 security keys, starting with helpdesk and privileged accounts.
- Monitor live chat for abuse, and warn support staff about fake Okta login pages sent through it.
- Audit newly enrolled multifactor devices regularly.
- Review the security of outsourcing providers and limit their access to the systems they need.

As a general precaution, organizations can also check whether support-agent accounts are able to export tickets in bulk, and restrict or alert on that function.

On December 24, 2026, a link to CVE-2026-34621, a 2.04 GB data volume, and March 2026 intrusion dates were removed from this page because no source tied them to the Adobe claim; the Acrobat Reader flaw still needs patching on its own account.

## Sources & References

- [Cybernews: Speculation mounts over alleged Adobe breach as threat actor claims theft of 13M support tickets](https://cybernews.com/security/threat-actor-claims-adobe-data-theft/) — Cybernews, 2026-04-03
- [Cyber Press: Adobe Breach: Threat Actor Claims Leak of 13 Million Support Tickets](https://cyberpress.org/adobe-breach-threat-actor-claims-leak-of-13-million-support-tickets/) — Cyber Press, 2026-04-03
- [SC Media: Alleged Adobe helpdesk system breach reported](https://www.scworld.com/brief/alleged-adobe-helpdesk-system-breach-reported) — SC Media, 2026-04-06
- [BleepingComputer: Google: New UNC6783 hackers steal corporate Zendesk support tickets](https://www.bleepingcomputer.com/news/security/google-new-unc6783-hackers-steal-corporate-zendesk-support-tickets/) — BleepingComputer, 2026-04-08
- [SecurityWeek: Google Warns of New Campaign Targeting BPOs to Steal Corporate Data](https://www.securityweek.com/google-warns-of-new-campaign-targeting-bpos-to-steal-corporate-data/) — SecurityWeek, 2026-04-09
- [Ankura CTIX: Ankura CTIX FLASH Update – April 10, 2026](https://ankura.com/insights/ankura-ctix-flash-update-april-10-2026/) — Ankura CTIX, 2026-04-10
- [F5 Labs: Weekly Threat Bulletin – April 15th, 2026](https://www.f5.com/labs/articles/weekly-threat-bulletin-april-15th-2026) — F5 Labs, 2026-04-15
- [Cybernews: Was Adobe Suite breached? This is what we know](https://cybernews.com/security/adobe-marketing-dataset-hacker-forum-leak/) — Cybernews, 2026-05-18
- [SOCRadar: Adobe, IHG, Israeli Air Defense, Vexy RaaS, Houston ISD, Taiwan SCADA, and Drone Spoofing Tool](https://socradar.io/blog/adobe-ihg-israeli-air-defense-vexy-raas/) — SOCRadar, 2026-12-14
