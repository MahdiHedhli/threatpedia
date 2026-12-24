---
name: "EvilTokens"
aliases:
  - "Evil Tokens"
  - "Storm-2992"
affiliation: "Phishing-as-a-service (PhaaS)"
motivation: "Credential Theft / Financial"
status: active
country: "Unknown"
firstSeen: "2026-02"
lastSeen: "2026-11"
targetSectors:
  - "Financial Services"
  - "Construction"
  - "Real Estate"
  - "Wholesale Distribution"
  - "Healthcare"
  - "Higher Education"
  - "Professional Services"
  - "Government"
targetGeographies:
  - "Global"
  - "United States"
  - "Canada"
  - "United Kingdom"
  - "Australia"
  - "India"
  - "France"
  - "New Zealand"
  - "Germany"
tools:
  - "Microsoft device code phishing kit (Office 365 Capture Link)"
  - "B2B Sender"
  - "SMTP Sender"
  - "Antibot redirector"
  - "Cloudflare Workers landing pages"
  - "Railway-hosted token replay infrastructure"
  - "Telegram sales and support channels"
mitreMappings:
  - techniqueId: "T1583.007"
    techniqueName: "Serverless"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft says kit subscribers deploy pages through Cloudflare Workers and that redirect logic abuses Vercel, Cloudflare Workers and AWS Lambda."
  - techniqueId: "T1566.002"
    techniqueName: "Spearphishing Link"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Huntress, Sekoia.io and Microsoft describe business-themed email lures that lead to device code phishing pages."
  - techniqueId: "T1528"
    techniqueName: "Steal Application Access Token"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Victims approve an attacker-generated device code on Microsoft's real sign-in page, and the kit collects the resulting access and refresh tokens."
  - techniqueId: "T1550.001"
    techniqueName: "Application Access Token"
    tactic: "Lateral Movement"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Huntress observed stolen tokens replayed from Railway-hosted addresses to reach Microsoft 365 accounts."
  - techniqueId: "T1098.005"
    techniqueName: "Device Registration"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft saw new devices registered to obtain a Primary Refresh Token, in some cases less than 10 minutes after the account was compromised."
  - techniqueId: "T1087.004"
    techniqueName: "Cloud Account"
    tactic: "Discovery"
    attack-version: "v19"
    confidence: probable
    evidence: "Microsoft describes Microsoft Graph queries used to learn how a victim organization is structured and who holds which permissions."
  - techniqueId: "T1114.002"
    techniqueName: "Remote Email Collection"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft and Sekoia.io describe harvesting of mailbox content with stolen tokens."
attributionConfidence: A2
attributionRationale: "Huntress, Sekoia.io, Microsoft, Cisco Talos and VMRay each tie phishing infrastructure to the EvilTokens kit, and Microsoft tracks its developer and support operation as Storm-2992. A civil complaint and two arrests in the United Kingdom concern alleged operators; nothing has been proven in court in the sources cited. No state link has been reported."
reviewStatus: "under_review"
generatedBy: "penfold-bot"
generatedDate: 2026-04-16
tags:
  - "microsoft-365"
  - "device-code"
  - "oauth"
  - "phaas"
  - "phishing"
  - "token-theft"
  - "business-email-compromise"
  - "takedown"
  - "arrests"
sources:
  - url: "https://blogs.microsoft.com/on-the-issues/2026/09/22/disrupting-eviltokens-the-ai-chatbot-built-for-cybercrime/"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-09-22"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.microsoft.com/en-us/security/blog/2026/09/22/unmasking-eviltokens-getting-to-the-root-of-device-code-phishing/"
    publisher: "Microsoft Security Blog"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-09-22"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.microsoft.com/en-us/corporate-responsibility/customer-security-trust/digital-crimes-unit/notice-of-pleadings/wp-content/uploads/2026/09/Complaint.pdf"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-09-15"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.vmray.com/hunting-eviltokens-residual-activity-after-takedown/"
    publisher: "VMRay"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://blog.talosintelligence.com/artoken-inside-an-eviltokens-affiliate-panel-targeting-microsoft-365/"
    publisher: "Cisco Talos"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-07-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://spycloud.com/blog/disrupting-the-eviltokens-phaas-platform"
    publisher: "SpyCloud"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-09-22"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.huntress.com/blog/railway-paas-m365-token-replay-campaign"
    publisher: "Huntress"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-03-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.sekoia.com/blog/new-widespread-eviltokens-kit-device-code-phishing-as-a-service-part-1"
    publisher: "Sekoia.io"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-03-30"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.microsoft.com/en-us/security/blog/2026/04/06/ai-enabled-device-code-phishing-campaign-april-2026/"
    publisher: "Microsoft Defender Security Research"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-04-06"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cyberscoop.com/microsoft-eviltokens-cybercrime-service-takedown/"
    publisher: "CyberScoop"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-22"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

EvilTokens is a phishing-as-a-service (PhaaS) kit that abuses Microsoft's OAuth device code flow to take over Microsoft 365 accounts. The victim signs in on Microsoft's real page but approves a code that the attacker generated, which hands the attacker access and refresh tokens instead of a password. Microsoft tracks the actor that develops and supports the kit as Storm-2992.

The service appeared in February 2026. Microsoft links it to more than 12,000 compromised inboxes at over 10,000 organizations. On September 22, 2026, Microsoft announced that it had seized 50 websites and disabled more than 150 further domains under a U.S. court order. London's Metropolitan Police arrested two men during its investigation of the service. CyberScoop reported that they are suspected of money laundering and of making articles for use in fraud. Both were released on bail, and the sources cited here report no criminal charges.

The takedown did not end the activity. In a report dated November 24, 2026, VMRay listed EvilTokens hosts first seen as late as November 10, and one lure page was still online and displaying a device code on October 28. VMRay does not say who runs the newer hosts.

## Notable Campaigns

### February to March 2026: Railway Token Replay Wave

Huntress saw its first case on February 19, 2026, and a surge from March 2. It counted 344 affected organizations between March 2 and March 19 in the United States, Canada, Australia, New Zealand and Germany. Three addresses at the hosting platform Railway produced about 84 percent of the events. On March 23, Huntress updated its report to attribute the activity to EvilTokens. The wider activity is covered in [Microsoft 365 Device Code Phishing Campaign](/campaigns/m365-oauth-device-code-phishing-2026/).

### April 2026: Automated Campaign Described by Microsoft

On April 6, Microsoft described a widespread device code campaign that it said aligned with the emergence of EvilTokens. The attackers used Railway to run thousands of short-lived polling nodes and generated each code only when the target clicked, so that the 15-minute validity period began at that moment.

### April 2026: ARToken Affiliate Panel

Cisco Talos recovered two lure emails sent on April 20 and examined a panel called ARToken, publishing its findings on July 1. Talos describes it as an EvilTokens affiliate panel because infrastructure, API fields and the token-handling sequence overlap. The panel offered mailbox access, sending as the victim, inbox rules, keyword monitoring across accounts and SharePoint and OneDrive browsing. Talos did not name an operator.

### September 2026: Court-Authorized Takedown

Microsoft and the health sector group Health-ISAC sued in the U.S. District Court for the Eastern District of Virginia in a complaint dated September 15. Cloudflare, Coinbase, OpenAI, Railway, SpyCloud, The Shadowserver Foundation and TRM Labs also took part in the action. CyberScoop put the number of disabled domains at more than 175; Microsoft's own post says more than 150.

### September to November 2026: Activity After the Takedown

VMRay counted four confirmed hosts first seen in the last days of September and 25 in October. The figure had peaked at 237 in March and 200 in April, but it had already fallen to between 20 and 24 a month from June to August, so October was close to the level just before the takedown. Many of the newer hosts use the Bunny content delivery network in place of Cloudflare's workers.dev addresses, although device code requests still pass through a workers.dev host.

## Technical Capabilities

**Token theft.** A lure page shows a device code and sends the victim to `microsoft.com/devicelogin`. The page polls until the victim finishes signing in, and the kit then collects the tokens. Because the sign-in itself is real, completing multifactor authentication does not stop the attack.

**Products and price.** The main product, sold as Office 365 Capture Link, cost $1,500 at first purchase and $500 a month after that, according to Microsoft. Other products included the B2B Sender, an SMTP sender and an Antibot redirector. Sales and support ran through Telegram. A Microsoft spokesperson told CyberScoop that about 1,000 criminals had used the service, and Coinbase traced about $1.1 million in revenue. SpyCloud found that ten customers accounted for 60 percent of the unique victims in its data.

**Lures and hosting.** Microsoft counted 44 themes, including invoices and requests for proposals. Sekoia.io documented pages imitating Adobe Acrobat Sign, DocuSign, SharePoint, OneDrive, eFax, voicemail and password-expiry notices. Customers could deploy pages on Cloudflare Workers, Bunny or ordinary PHP hosting.

**Persistence.** The kit can convert stolen tokens into a Primary Refresh Token and browser cookies. Microsoft saw attackers register new devices within 10 minutes in some cases and wait several hours before creating malicious inbox rules in others.

**Fraud support.** Microsoft says a built-in chatbot analyzed stolen mailboxes to identify trusted relationships and payment approvals, and could recommend fraud strategies, including impersonation messages. Sekoia.io assessed with high confidence that the backend code was itself written largely with AI tools.

## Attribution

EvilTokens is a criminal service used by many customers, so an intrusion that uses the kit does not by itself identify the attacker. Microsoft's name Storm-2992 refers to the developer and support operation, not to every customer.

The civil complaint names two UK residents, whom it accuses of providing infrastructure, and five unidentified defendants, three described as support staff and two as customers. CyberScoop reported that the two named defendants are the men arrested. These are allegations in a civil case. Microsoft's announcement gave the arrested men's ages, 32 and 38, but not their names.

Sources differ on the date of the arrests. Microsoft gives September 11, 2026; CyberScoop reported that police served the warrants on September 18.

No source cited here links the service to a government. The device code phishing campaign that Microsoft described in February 2025 was the work of [Storm-2372](/threat-actors/storm-2372/), a different actor.

## MITRE ATT&CK Profile

**Resource Development**: Customers deploy lure pages on serverless platforms such as Cloudflare Workers (T1583.007).

**Initial Access**: Business-themed emails carry links to device code phishing pages (T1566.002).

**Credential Access**: The kit collects access and refresh tokens after the victim approves the code (T1528).

**Lateral Movement**: Stolen tokens are replayed to reach Microsoft 365 services without a password (T1550.001).

**Persistence**: Attackers register devices to obtain a Primary Refresh Token (T1098.005).

**Discovery and Collection**: Attackers query Microsoft Graph to map the organization (T1087.004) and harvest mailbox content (T1114.002).

## Sources & References

- [Microsoft: Disrupting EvilTokens: The AI Chatbot Built for Cybercrime](https://blogs.microsoft.com/on-the-issues/2026/09/22/disrupting-eviltokens-the-ai-chatbot-built-for-cybercrime/) — Microsoft, 2026-09-22
- [Microsoft Security Blog: Unmasking EvilTokens: Getting to the root of device code phishing](https://www.microsoft.com/en-us/security/blog/2026/09/22/unmasking-eviltokens-getting-to-the-root-of-device-code-phishing/) — Microsoft Security Blog, 2026-09-22
- [Microsoft: Complaint, U.S. District Court for the Eastern District of Virginia](https://www.microsoft.com/en-us/corporate-responsibility/customer-security-trust/digital-crimes-unit/notice-of-pleadings/wp-content/uploads/2026/09/Complaint.pdf) — Microsoft, 2026-09-15
- [VMRay: EvilTokens after the takedown: hunting device-code phishing](https://www.vmray.com/hunting-eviltokens-residual-activity-after-takedown/) — VMRay, 2026-11-24
- [Cisco Talos: ARToken: Inside an EvilTokens affiliate panel targeting Microsoft 365](https://blog.talosintelligence.com/artoken-inside-an-eviltokens-affiliate-panel-targeting-microsoft-365/) — Cisco Talos, 2026-07-01
- [SpyCloud: See No EvilTokens: Disrupting the EvilTokens PhaaS Platform](https://spycloud.com/blog/disrupting-the-eviltokens-phaas-platform) — SpyCloud, 2026-09-22
- [Huntress: Riding the Rails: Threat Actors Abuse Railway.com PaaS as Microsoft 365 Token Attack Infrastructure](https://www.huntress.com/blog/railway-paas-m365-token-replay-campaign) — Huntress, 2026-03-20
- [Sekoia.io: New widespread EvilTokens kit: device code phishing as-a-service - Part 1](https://www.sekoia.com/blog/new-widespread-eviltokens-kit-device-code-phishing-as-a-service-part-1) — Sekoia.io, 2026-03-30
- [Microsoft Defender Security Research: Inside an AI-enabled device code phishing campaign](https://www.microsoft.com/en-us/security/blog/2026/04/06/ai-enabled-device-code-phishing-campaign-april-2026/) — Microsoft Defender Security Research, 2026-04-06
- [CyberScoop: Microsoft and partners disrupt EvilTokens, a comprehensive cybercrime service for financial fraud](https://cyberscoop.com/microsoft-eviltokens-cybercrime-service-takedown/) — CyberScoop, 2026-09-22
