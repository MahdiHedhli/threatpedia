---
campaignId: "TP-CAMP-2026-0350"
title: "World Cup 2026 Ticket and Brand Impersonation Scam Campaign"
startDate: 2025-08-01
endDate: 2026-07-19
ongoing: false
attackType: "Phishing / Brand Impersonation"
severity: "high"
sector: "Sports / Consumer Travel / E-Commerce"
geography: "Global"
threatActor: "Multiple (including GHOST STADIUM)"
attributionConfidence: A3
reviewStatus: "draft_ai"
confidenceGrade: C
generatedBy: "dangermouse-bot"
generatedDate: 2026-06-11
cves: []
relatedIncidents: []
tags:
  - "world-cup-2026"
  - "brand-impersonation"
  - "ticket-scam"
  - "phishing"
  - "sports-fraud"
  - "ghost-stadium"
sources:
  - url: "https://www.ic3.gov/PSA/2026/PSA260527"
    publisher: "FBI Internet Crime Complaint Center"
    publisherType: government
    reliability: R1
    publicationDate: "2026-05-27"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.group-ib.com/blog/ghost-stadium-football-fraud"
    publisher: "Group-IB"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-05-27"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bitdefender.com/en-us/blog/labs/football-fever-fuels-scam-campaigns-across-email-and-social-media"
    publisher: "Bitdefender"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-05-27"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.cscdbs.com/blog/world-cup-2026-what-third-party-domain-registrations-reveal-about-emerging-risks"
    publisher: "CSC"
    publisherType: vendor
    reliability: R3
    publicationDate: "2026-05-28"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/us-seizes-over-1-000-fifa-world-cup-illegal-streaming-domains/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.thesomervilletimes.com/archives/152760"
    publisher: "The Somerville Times"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-18"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1583.001"
    techniqueName: "Domains"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The FBI lists 36 look-alike FIFA domains; Group-IB counted more than 4,300 registered since August 2025."
  - techniqueId: "T1583.008"
    techniqueName: "Malvertising"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Group-IB says Facebook ads were the main paid traffic source for GHOST STADIUM; Bitdefender found more than 55 football-related malicious advertising campaigns."
  - techniqueId: "T1566"
    techniqueName: "Phishing"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: probable
    evidence: "Group-IB describes a copy of FIFA's website, including its login page, used to collect credentials and payments; Bitdefender describes FIFA lottery scam emails."
---

## Executive Summary

Scammers used the 2026 FIFA World Cup to sell fake tickets, merchandise and streams, and to collect personal and card details on copies of FIFA's website. Group-IB counted more than 4,300 fraudulent FIFA look-alike domains registered from August 2025, more than 300 of them active when it published in May 2026.

This was many separate operations, not one campaign. The largest that has been described publicly is a group Group-IB calls GHOST STADIUM, which it assesses to be Chinese-speaking and motivated by money.

The tournament ended on July 19, 2026, and this page covers the period up to then. Searches on December 24, 2026 found no official total of victims or losses. One man in Massachusetts has since been indicted, accused of selling fake tickets.

*Corrected 2026-12-24: This page previously treated May 27, 2026, the date of an FBI warning, as the start of a single coordinated campaign that was still running. Generic attack stages have also been removed.*

## Technical Analysis

**Look-alike websites.** The FBI described misspelled names, different endings such as .org in place of .com, and names that resemble parts of FIFA's site, for example jobs-fifa[.]com. The sites collected names, addresses, phone numbers, emails and banking details, and sold fake tickets and hospitality packages.

**GHOST STADIUM.** Group-IB links more than 300 domains to one operator, based on shared certificates and advertising identifiers, Chinese comments in the code, and identical pages on 79 domains. The sites closely copied FIFA's, including its login page, in 11 languages. Most paid traffic came from Facebook ads offering tickets for as little as $60, with countdown timers. Victims could pay by card, payment app or cryptocurrency.

**Losses.** Group-IB estimated that fake premium and hospitality tickets could have cost fans $71 million to $474 million. That is a projection made before the tournament, not a count of reported losses.

**Other schemes.** Bitdefender found more than 55 football-related malicious advertising campaigns, mostly on Meta's platforms. They pushed counterfeit merchandise, fake sticker offers and fake football apps. FIFA-themed lottery emails promised up to $2 million, and some asked for passport or ID details.

**Domain figures need care.** CSC counted 65,590 outside registrations containing "FIFA" between January 2022 and April 21, 2026. That number covers every such name, not only fraudulent ones.

## Attack Chain

### Stage 1: Register names

Operators buy domains that resemble FIFA's.

### Stage 2: Attract fans

Facebook ads, search results and Telegram channels lead to the sites. Some pages then steer victims to direct contact by phone or message.

### Stage 3: Collect details and money

Victims log in, enter personal details or pay for tickets or goods.

### Stage 4: Resell logins

Group-IB found 2,513 FIFA login pairs in circulation on criminal markets at $5 to $50 each. It also tracks password-stealing malware as a source of FIFA logins.

## MITRE ATT&CK Mapping

- **T1583.001, Domains:** Look-alike FIFA names registered in bulk.
- **T1583.008, Malvertising:** Paid social media ads leading to fake stores.
- **T1566, Phishing:** Copied FIFA pages and scam emails.

## Timeline

### 2025-08 — Registrations begin

Start of the period covered by Group-IB's domain count.

### 2026-03-31 — Registration peak

New names containing "FIFA" peak at 1,412 in one day, when the last teams were confirmed, according to CSC.

### 2026-05-27 — Warnings

The FBI, Group-IB and Bitdefender publish on the same day.

### 2026-07-19 — Final

The tournament ends in New Jersey.

### 2026-07-21 — Streaming sites seized

The US Justice Department is reported to have seized more than 1,000 websites for showing matches without permission. The report concerns piracy and does not say that fake ticket sites were included.

### 2026-12-15 — Ticket case reaches court

A Massachusetts man is arraigned in Middlesex Superior Court, accused of selling $238,676 in fake tickets to 38 people. The charges are allegations. The report does not link the case to the fake FIFA sites.

## Remediation & Mitigation

**If you bought a ticket that never came or entered details on a suspicious site:**

- Contact your bank or card company and ask to dispute the payment.
- Change any password you entered, and any account that shares it.
- Watch for new accounts opened in your name. The FBI warns that stolen details can be used this way.
- In the United States, report it at ic3.gov with the site address and payment details.

**For the next major event:**

- Type the organizer's address yourself instead of following a search result or ad. The FBI specifically advises skipping sponsored results.
- Be wary of prices far below the official ones and of countdown timers.
- Prefer a card to a bank transfer or payment app, which are harder to reverse.

**For brand and security teams:** Monitor new look-alike registrations well before the event, since these began about ten months ahead. The FBI notice lists 36 domains for blocking or searching old logs. Many may no longer be active.

## Sources & References

- [FBI Internet Crime Complaint Center: Threat Actors Spoofing FIFA Websites in Advance of the 2026 World Cup](https://www.ic3.gov/PSA/2026/PSA260527) — FBI Internet Crime Complaint Center, 2026-05-27
- [Group-IB: The GHOST STADIUM Score: Billions At Stake At The World's Largest Football Tournament](https://www.group-ib.com/blog/ghost-stadium-football-fraud) — Group-IB, 2026-05-27
- [Bitdefender: Football Fever Fuels Scam Campaigns Across Email and Social Media](https://www.bitdefender.com/en-us/blog/labs/football-fever-fuels-scam-campaigns-across-email-and-social-media) — Bitdefender, 2026-05-27
- [CSC: World Cup 2026: What Third-Party Domain Registrations Reveal about Emerging Risks](https://www.cscdbs.com/blog/world-cup-2026-what-third-party-domain-registrations-reveal-about-emerging-risks) — CSC, 2026-05-28
- [BleepingComputer: US seizes over 1,000 websites in FIFA World Cup piracy crackdown](https://www.bleepingcomputer.com/news/security/us-seizes-over-1-000-fifa-world-cup-illegal-streaming-domains/) — BleepingComputer, 2026-07-21
- [The Somerville Times: Somerville man indicted in connection with FIFA World Cup ticket scheme](https://www.thesomervilletimes.com/archives/152760) — The Somerville Times, 2026-12-18
