---
campaignId: "TP-CAMP-2026-0001"
title: "Microsoft 365 Device Code Phishing Campaign"
startDate: 2026-02-18
ongoing: true
attackType: "Phishing / Cloud Account Takeover"
severity: high
sector: "Multi-Sector"
geography: "Global"
threatActor: "EvilTokens"
attributionConfidence: A2
reviewStatus: "draft_ai"
confidenceGrade: C
generatedBy: "dangermouse-bot"
generatedDate: 2026-04-18
cves: []
relatedIncidents:
  - "m365-oauth-device-code-phishing-2026"
tags:
  - "microsoft-365"
  - "device-code"
  - "oauth"
  - "phishing"
  - "eviltokens"
  - "storm-2992"
  - "token-theft"
  - "phaas"
  - "takedown"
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
  - url: "https://cert.europa.eu/publications/threat-intelligence/cb26-10/"
    publisher: "CERT-EU"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-02"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.ic3.gov/psa/2026/psa260521"
    publisher: "FBI Internet Crime Complaint Center"
    publisherType: government
    reliability: R1
    publicationDate: "2026-05-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.vmray.com/hunting-eviltokens-residual-activity-after-takedown/"
    publisher: "VMRay"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-24"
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
  - url: "https://spycloud.com/blog/disrupting-the-eviltokens-phaas-platform"
    publisher: "SpyCloud"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-09-22"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cyberscoop.com/microsoft-eviltokens-cybercrime-service-takedown/"
    publisher: "CyberScoop"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-22"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://therecord.media/two-arrested-in-uk-after-microsoft-takedown-eviltokens"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-22"
    accessDate: "2026-12-24"
    archived: false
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
---

## Executive Summary

Since February 2026, criminals using the [EvilTokens](/threat-actors/eviltokens/) phishing-as-a-service kit have taken over Microsoft 365 accounts by abusing the OAuth device code flow. Victims complete a genuine Microsoft sign-in, but the code they enter belongs to the attacker, who receives the access and refresh tokens.

Early reporting covered 344 organizations in five countries. By September, Microsoft put the total at more than 12,000 compromised inboxes in over 10,000 organizations. On September 22, 2026, it announced the seizure of 50 websites and the disabling of more than 150 other domains under a U.S. court order. The Metropolitan Police in London arrested two men, who were released on bail while the investigation continued.

New phishing hosts appeared after the takedown. The monthly number was far below the spring peak but similar to that of the summer. VMRay recorded hosts first seen as late as November 10, 2026. The sources cited here do not show that the activity has ended.

## Technical Analysis

Device code sign-in exists for equipment that has no convenient keyboard or browser. The device shows a short code, and the user enters it on another machine at `microsoft.com/devicelogin`. In this campaign the attacker requests the code and persuades the target to enter it. No fake password page is needed, and multifactor authentication does not help because the victim completes it for the attacker's session.

### Infrastructure

Huntress traced the first wave to Railway, a commercial application hosting platform. Three Railway addresses generated about 84 percent of the events it saw, a pattern it read as a handful of hosted applications rather than a botnet. Victims reached the final page through two to five redirects, often starting with a security vendor's link-rewriting service and ending on Cloudflare's workers.dev.

Microsoft's April analysis described thousands of short-lived polling nodes run on Railway, with redirects through Vercel, Cloudflare Workers and AWS Lambda. Codes were created when the target clicked, so the 15-minute validity period was not used up while an email sat unread.

After the September takedown, VMRay found many hosts on the Bunny content delivery network. The device code requests behind them still went through a workers.dev host.

### Scale

Published totals measure different things:

- Huntress: 344 organizations affected from March 2 to March 19, 2026, in the United States, Canada, Australia, New Zealand and Germany.
- Microsoft: more than 12,000 inboxes in over 10,000 organizations as of September 22, 2026. Victim activity was highest in the United States, Canada, the United Kingdom, Australia, India and France.
- SpyCloud: at least 8,708 victim accounts with captured tokens in its own data, across 6,585 corporate email domains and 79 countries.
- Microsoft, quoted by CyberScoop: at least 13 complaints to the FBI's Internet Crime Complaint Center linked to EvilTokens activity, with about $1.7 million in reported losses. Microsoft called this a conservative estimate.

Affected sectors named by Microsoft include wholesale distribution, construction, financial services, real estate, higher education and healthcare. Huntress also saw law firms, nonprofits, manufacturers and government bodies among the victims.

### Attribution

Huntress attributed the Railway activity to EvilTokens on March 23, 2026. Sekoia.io published a separate analysis of the kit a week later. Microsoft said in April that the campaign it was tracking aligned with EvilTokens, and in September it named the developer and support operation Storm-2992. Many customers used the kit, so the campaign is the work of several attackers.

Device code phishing is also used by other groups. Microsoft attributed earlier activity to [Storm-2372](/threat-actors/storm-2372/), and the FBI warned in May 2026 about a separate kit called Kali365. Those cases are not part of this campaign.

## Attack Chain

### Stage 1: Lure Delivery

Targets receive emails about invoices, requests for proposals, shared documents, e-signatures, voicemail or expiring passwords. Microsoft counted 44 themes in the kit.

### Stage 2: Device Code Generation

The target follows one or more redirects to a page that requests a live device code from Microsoft and displays it.

### Stage 3: Sign-In on Microsoft's Page

The victim enters the code at Microsoft's real device login page and completes authentication. The phishing page polls until the process is finished.

### Stage 4: Token Capture and Replay

The attacker's infrastructure receives the access and refresh tokens and uses them to reach the account.

### Stage 5: Persistence

In some cases attackers registered a new device within 10 minutes to obtain a Primary Refresh Token. Malicious inbox rules sometimes followed several hours later.

### Stage 6: Mailbox Analysis and Fraud

Attackers used Microsoft Graph to map the organization and looked for people in finance, executive and administrative roles. They searched mail for invoices and wire transfer details. Microsoft says the kit's chatbot could analyze an inbox and suggest whom to impersonate.

## MITRE ATT&CK Mapping

### Resource Development

T1583.007 - Serverless: Lure pages and redirects ran on Cloudflare Workers, Vercel and AWS Lambda.

### Initial Access

T1566.002 - Spearphishing Link: Business-themed emails linked to device code phishing pages.

### Credential Access

T1528 - Steal Application Access Token: The attacker collected tokens issued after the victim approved the code.

### Lateral Movement

T1550.001 - Application Access Token: Stolen tokens were replayed from hosted infrastructure to reach Microsoft 365.

### Persistence

T1098.005 - Device Registration: Attackers registered devices to obtain a Primary Refresh Token.

### Discovery

T1087.004 - Cloud Account: Microsoft Graph queries mapped users, structure and permissions.

### Collection

T1114.002 - Remote Email Collection: Mailbox content was harvested with stolen tokens.

## Timeline

### 2026-02-16 - First Public Advertisement

EvilTokens makes its first public Telegram post, according to Huntress.

### 2026-02-18 - Earliest Known Token Capture

SpyCloud dates the first victim capture in its data to this day. Huntress sees its first case on February 19.

### 2026-03-02 - Surge Begins

Huntress records a sharp rise that reaches 344 organizations by March 19.

### 2026-03-23 - Link to EvilTokens

Huntress, which first published on March 20, updates its report to attribute the activity to EvilTokens.

### 2026-03-30 - Kit Analysis Published

Sekoia.io publishes its analysis of the kit, describing pages in circulation since mid-February.

### 2026-04-06 - Microsoft Describes Automated Campaign

Microsoft publishes details of code generation on click, Railway polling nodes and activity after compromise.

### 2026-05-21 - FBI Warning on a Similar Kit

The FBI issues an announcement on Kali365, another device code phishing service, with guidance on blocking the flow. It does not mention EvilTokens.

### 2026-09-11 - Arrests in the United Kingdom

Officers arrest two men, aged 32 and 38, according to Microsoft. CyberScoop dates the police action to September 18, and The Record, writing on September 22, placed the warrants on the previous Friday. The Record says the suspected offenses are making articles for use in fraud and money laundering.

### 2026-09-15 - Court Order

A federal court in the Eastern District of Virginia issues the order used for the takedown, according to CyberScoop. Health-ISAC is co-plaintiff with Microsoft.

### 2026-09-22 - Takedown Announced

Microsoft announces the seizure of 50 websites and the disabling of more than 150 other domains. CyberScoop reports more than 175.

### 2026-10-28 - Lure Page Still Live

A lure page scanned on this day still generates a device code and shows it to the visitor, VMRay reports. VMRay counts 25 hosts first seen in October, against 237 in March and 22 in August.

### 2026-11-10 - Latest Host in VMRay's Post-Takedown List

VMRay publishes its findings on November 24 and says it still observes EvilTokens activity. It does not say whether the original operators run the newer hosts.

## Remediation & Mitigation

- Block device code flow with a Conditional Access policy. The FBI and Microsoft both recommend this. Review sign-in logs first for legitimate uses, keep exceptions narrow and exclude emergency access accounts from the policy.
- Block authentication transfer, which the FBI also advises.
- If an account is compromised, revoke its sessions and consider disabling it temporarily. Microsoft warns that access tokens already issued may keep working for a time after revocation.
- Do not rely on a password reset alone. SpyCloud notes that it may not remove devices, authentication methods or app registrations that the attacker added, and that revocation can fail to carry through in hybrid and federated setups. Check for each of these and for new inbox rules.
- Review device registrations and unusual Microsoft Graph activity that follow a device code sign-in.
- Confirm changes to payment details and transfer requests through a second, trusted channel, as Microsoft advises.
- Tell users that a genuine Microsoft page is not proof that a request is safe. Nobody should enter a code that arrived in an unexpected message.

## Sources & References

- [Microsoft: Disrupting EvilTokens: The AI Chatbot Built for Cybercrime](https://blogs.microsoft.com/on-the-issues/2026/09/22/disrupting-eviltokens-the-ai-chatbot-built-for-cybercrime/) — Microsoft, 2026-09-22
- [Microsoft Security Blog: Unmasking EvilTokens: Getting to the root of device code phishing](https://www.microsoft.com/en-us/security/blog/2026/09/22/unmasking-eviltokens-getting-to-the-root-of-device-code-phishing/) — Microsoft Security Blog, 2026-09-22
- [CERT-EU: Cyber Brief 26-10 - September 2026](https://cert.europa.eu/publications/threat-intelligence/cb26-10/) — CERT-EU, 2026-10-02
- [FBI Internet Crime Complaint Center: Kali365 Phishing-as-a-Service Kit Hijacks Microsoft 365 Access Tokens](https://www.ic3.gov/psa/2026/psa260521) — FBI Internet Crime Complaint Center, 2026-05-21
- [VMRay: EvilTokens after the takedown: hunting device-code phishing](https://www.vmray.com/hunting-eviltokens-residual-activity-after-takedown/) — VMRay, 2026-11-24
- [Huntress: Riding the Rails: Threat Actors Abuse Railway.com PaaS as Microsoft 365 Token Attack Infrastructure](https://www.huntress.com/blog/railway-paas-m365-token-replay-campaign) — Huntress, 2026-03-20
- [Sekoia.io: New widespread EvilTokens kit: device code phishing as-a-service - Part 1](https://www.sekoia.com/blog/new-widespread-eviltokens-kit-device-code-phishing-as-a-service-part-1) — Sekoia.io, 2026-03-30
- [Microsoft Defender Security Research: Inside an AI-enabled device code phishing campaign](https://www.microsoft.com/en-us/security/blog/2026/04/06/ai-enabled-device-code-phishing-campaign-april-2026/) — Microsoft Defender Security Research, 2026-04-06
- [SpyCloud: See No EvilTokens: Disrupting the EvilTokens PhaaS Platform](https://spycloud.com/blog/disrupting-the-eviltokens-phaas-platform) — SpyCloud, 2026-09-22
- [CyberScoop: Microsoft and partners disrupt EvilTokens, a comprehensive cybercrime service for financial fraud](https://cyberscoop.com/microsoft-eviltokens-cybercrime-service-takedown/) — CyberScoop, 2026-09-22
- [The Record: Two arrested in UK after Microsoft takedown of 'Eviltokens' AI-chatbot for cybercriminals](https://therecord.media/two-arrested-in-uk-after-microsoft-takedown-eviltokens) — The Record, 2026-09-22
