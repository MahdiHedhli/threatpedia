---
eventId: TP-2026-0031
title: Railway-Hosted Microsoft 365 Device Code Phishing Activity Hits 340+ Organizations
date: 2026-02-19
attackType: Phishing
severity: high
sector: Multi-Sector
geography: Multiple
threatActor: EvilTokens
attributionConfidence: A2
reviewStatus: draft_ai
confidenceGrade: C
generatedBy: penfold-bot
generatedDate: 2026-04-20
cves: []
tags:
  - phishing
  - oauth
  - device-code
  - token-theft
  - eviltokens
  - phaas
  - microsoft-365
sources:
  - url: https://www.huntress.com/blog/railway-paas-m365-token-replay-campaign
    publisher: Huntress
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-03-20"
    accessDate: "2026-12-24"
    archived: false
  - url: https://labs.cloudsecurityalliance.org/research/csa-research-note-oauth-device-code-phishing-m365-20260325-c/
    publisher: Cloud Security Alliance
    publisherType: research
    reliability: R1
    publicationDate: "2026-03-25"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.sekoia.com/blog/new-widespread-eviltokens-kit-device-code-phishing-as-a-service-part-1
    publisher: Sekoia.io
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-03-30"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.microsoft.com/en-us/security/blog/2026/04/06/ai-enabled-device-code-phishing-campaign-april-2026/
    publisher: Microsoft Defender Security Research
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-04-06"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.ic3.gov/psa/2026/psa260521
    publisher: FBI Internet Crime Complaint Center
    publisherType: government
    reliability: R1
    publicationDate: "2026-05-21"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.microsoft.com/en-us/security/blog/2026/09/22/unmasking-eviltokens-getting-to-the-root-of-device-code-phishing/
    publisher: Microsoft Security Blog
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-09-22"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: T1566.002
    techniqueName: "Spearphishing Link"
    tactic: Initial Access
    attack-version: "v19"
    confidence: confirmed
    evidence: "Huntress describes construction bid, DocuSign and voicemail lures whose links led through redirects to device code phishing pages."
  - techniqueId: T1528
    techniqueName: Steal Application Access Token
    tactic: Credential Access
    attack-version: "v19"
    confidence: confirmed
    evidence: "Victims approved an attacker-generated device code, and the attacker received the resulting access and refresh tokens."
  - techniqueId: T1550.001
    techniqueName: "Application Access Token"
    tactic: Lateral Movement
    attack-version: "v19"
    confidence: confirmed
    evidence: "Huntress observed stolen tokens replayed against Microsoft 365 from Railway-hosted addresses."
---

## Summary

Between February 19 and late March 2026, attackers used servers on the cloud hosting platform Railway to take over Microsoft 365 accounts through device code phishing. Huntress counted 344 affected organizations from March 2 to March 19 in the United States, Canada, Australia, New Zealand and Germany.

Victims signed in on Microsoft's real page but approved a code that the attacker had requested. That gave the attacker access and refresh tokens without a stolen password. On March 23, Huntress attributed the activity to [EvilTokens](/threat-actors/eviltokens/), a phishing-as-a-service kit whose first public Telegram post came three days before the first compromise Huntress recorded.

This was an early wave of a longer campaign. Later activity, the September 2026 takedown and the much higher later victim count are covered in [Microsoft 365 Device Code Phishing Campaign](/campaigns/m365-oauth-device-code-phishing-2026/).

## Technical Analysis

Device code sign-in is meant for equipment with limited input options. The device shows a short code, and the user enters it on another machine to approve the session. In this wave the attacker started the session and persuaded the victim to approve it. Multifactor authentication did not help, because the victim completed it on the attacker's behalf.

Huntress noticed the activity through Microsoft 365 sign-ins coming from Railway addresses, which it had not seen used for legitimate sign-ins across its customer base in the previous 14 days. Three addresses produced about 84 percent of the events:

- `162.220.234[.]41`
- `162.220.234[.]66`
- `162.220.232[.]57`

Some tokens were refreshed on a fixed schedule, at about 11:00 AM and 8:00 PM each day. Huntress read this as a script that kept access alive for selected targets. Refresh tokens can be valid for up to 90 days and survive a password reset.

## Attack Chain

### Stage 1: Lure

Emails used business themes. Huntress saw construction bids and requests for proposals most often, along with DocuSign and other document-sharing notices, voicemail messages, partnership agreements and password-expiry warnings. Some links went to Microsoft Dynamics 365 Customer Voice forms.

### Stage 2: Redirects

Links passed through several hops before the phishing page. Some began with the link-rewriting services of security vendors. Another chain ran from a Customer Voice form through a vercel.app address to a page on Cloudflare's workers.dev.

### Stage 3: Device Code Approval

The victim entered the attacker's code on Microsoft's device login page and completed the sign-in.

### Stage 4: Token Replay

Microsoft issued tokens to the attacker's session, and the attacker used them from Railway-hosted servers.

## Impact Assessment

Huntress published three figures that measure slightly different things: more than 340 organizations in its summary, 344 organizations in its table for March 2 to March 19, and about 350 compromises over the two weeks before March 23. It also reported blocking 113 further attempts by midday Eastern time on March 23.

Where Huntress gave a sector, construction and trades led with 26 organizations, followed by law firms (18), nonprofits and social services (15), real estate (14), manufacturing (14), finance and insurance (12), healthcare (11) and government or public safety (8). Those numbers cover only part of the 344.

The figures come from what Huntress could see, so they are not a full count of victims. In September, Microsoft put the total for EvilTokens at more than 12,000 inboxes in over 10,000 organizations. That number covers the service as a whole, not this wave.

A stolen token gives access to whatever the account and its permissions allow. Huntress's report does not describe what the attackers did inside the mailboxes. Microsoft's April analysis of the wider activity describes device registration, malicious inbox rules, email theft and Microsoft Graph queries that mapped the organization.

## Attribution

Huntress first published on March 20 and left open whether it was looking at one actor or several sharing the same servers. In a March 23 update, after working with Flare and others, it attributed the Railway activity to the EvilTokens platform.

Other reporting is consistent with that. Microsoft's April analysis describes thousands of short-lived polling nodes on Railway and says the activity aligns with the emergence of EvilTokens. Sekoia.io, which analyzed the kit separately, says its phishing pages had been circulating since mid-February.

The attribution is to a service, not to a person or a single group. EvilTokens was sold to many customers, and none of the sources cited here identifies which of them ran this wave. Microsoft tracks the actor that develops and supports the kit as Storm-2992.

## Timeline

### 2026-02-16 — EvilTokens Advertised

The service makes its first public Telegram post, according to Huntress.

### 2026-02-19 — First Compromise

Huntress records the first case from the Railway infrastructure. Two more follow on February 24.

### 2026-03-02 — Surge Begins

Activity rises sharply and reaches 344 organizations by March 19.

### 2026-03-20 — Huntress Publishes

Huntress releases its first report on the Railway activity.

### 2026-03-23 — Link to EvilTokens

Huntress updates the report to name EvilTokens as the platform behind the activity.

### 2026-03-25 — Cloud Security Alliance Guidance

The Cloud Security Alliance publishes a research note with recommended controls.

### 2026-04-06 — Microsoft Analysis

Microsoft describes a wider device code campaign that aligns with EvilTokens and also used Railway.

## Remediation & Mitigation

- Block device code flow with a Conditional Access policy. Huntress, Microsoft and the Cloud Security Alliance all recommend this. The FBI gave the same advice in May 2026 in a warning about a different kit, Kali365. It also advises checking existing use first and excluding emergency access accounts.
- Search sign-in logs for Railway addresses. Huntress advises blocking Railway's ranges if the organization has no legitimate application there.
- Look for error code 50199 followed within five minutes by a successful sign-in, a pattern Microsoft lists in its hunting guidance.
- Revoke refresh tokens for affected users. A password reset alone is not enough. Access tokens already issued can work for about another hour, so Microsoft recommends temporarily disabling a compromised account. Huntress says Continuous Access Evaluation shortens the delay to minutes.
- Check affected accounts for newly registered devices, new inbox rules and unusual Microsoft Graph activity.
- Teach users not to enter a sign-in code that arrived in a message they did not expect, even when the page belongs to Microsoft.

## Sources & References

- [Huntress: Riding the Rails: Threat Actors Abuse Railway.com PaaS as Microsoft 365 Token Attack Infrastructure](https://www.huntress.com/blog/railway-paas-m365-token-replay-campaign) — Huntress, 2026-03-20
- [Cloud Security Alliance: OAuth Device Code Phishing Hits 340+ Microsoft 365 Organizations](https://labs.cloudsecurityalliance.org/research/csa-research-note-oauth-device-code-phishing-m365-20260325-c/) — Cloud Security Alliance, 2026-03-25
- [Sekoia.io: New widespread EvilTokens kit: device code phishing as-a-service - Part 1](https://www.sekoia.com/blog/new-widespread-eviltokens-kit-device-code-phishing-as-a-service-part-1) — Sekoia.io, 2026-03-30
- [Microsoft Defender Security Research: Inside an AI-enabled device code phishing campaign](https://www.microsoft.com/en-us/security/blog/2026/04/06/ai-enabled-device-code-phishing-campaign-april-2026/) — Microsoft Defender Security Research, 2026-04-06
- [FBI Internet Crime Complaint Center: Kali365 Phishing-as-a-Service Kit Hijacks Microsoft 365 Access Tokens](https://www.ic3.gov/psa/2026/psa260521) — FBI Internet Crime Complaint Center, 2026-05-21
- [Microsoft Security Blog: Unmasking EvilTokens: Getting to the root of device code phishing](https://www.microsoft.com/en-us/security/blog/2026/09/22/unmasking-eviltokens-getting-to-the-root-of-device-code-phishing/) — Microsoft Security Blog, 2026-09-22
