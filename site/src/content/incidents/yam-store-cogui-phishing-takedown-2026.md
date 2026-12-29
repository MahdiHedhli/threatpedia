---
eventId: "TP-2026-0424"
title: "YAM Store, CoGUI and Iron Man Phishing Services Disrupted (October 2026)"
date: 2026-10-14
attackType: "Phishing Infrastructure Disruption"
severity: high
sector: "Cybercrime Infrastructure"
geography: "Global"
threatActor: "Storm-3119 and Storm-2990"
attributionConfidence: A3
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-24
cves: []
relatedSlugs:
  - "kratos-phishing-service-operation-olympus-blade-2026"
  - "eviltokens"
  - "fox-tempest-malware-signing-service-disruption-2026"
tags:
  - "yam-store"
  - "cogui"
  - "iron-man"
  - "haozi"
  - "storm-3119"
  - "storm-2990"
  - "phishing-as-a-service"
  - "domain-seizure"
  - "civil-action"
  - "japan"
sources:
  - url: "https://www.npa.go.jp/bureau/cyber/koho/news/20261015.html"
    publisher: "National Police Agency of Japan"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-15"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://blogs.microsoft.com/on-the-issues/2026/10/14/disrupting-the-service-economy-behind-transnational-cybercrime-operations/"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.microsoft.com/en-us/security/blog/2026/10/14/the-hidden-network-inside-the-phishing-infrastructure-ecosystem-powering-global-cybercrime/"
    publisher: "Microsoft Security Blog"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.microsoft.com/en-us/corporate-responsibility/customer-security-trust/digital-crimes-unit/notice-of-pleadings/yam-cogui-ironman/"
    publisher: "Microsoft Digital Crimes Unit"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.microsoft.com/en-us/corporate-responsibility/customer-security-trust/digital-crimes-unit/notice-of-pleadings/wp-content/uploads/2026/10/YCGIM_20261022-DE-29-Plaintiffs-Supplemental-Brief-in-Support-of-Preliminary-Injunctive-Relief.pdf"
    publisher: "Microsoft Digital Crimes Unit"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-22"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.microsoft.com/en-us/corporate-responsibility/customer-security-trust/digital-crimes-unit/notice-of-pleadings/wp-content/uploads/2026/12/YCGIM_Notice-of-Proposed-Report-and-Recommendation.pdf"
    publisher: "Microsoft Digital Crimes Unit"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.jc3.or.jp/news/2026/20261014-718.html"
    publisher: "Japan Cybercrime Control Center"
    publisherType: community
    reliability: R1
    publicationDate: "2026-10-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.proofpoint.com/us/blog/threat-protection/disruption-targets-major-chinese-phishing-kits-japanese-focus"
    publisher: "Proofpoint"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.resecurity.com/blog/article/iron-man-yamstore-powering-a-global-phishing-as-a-service-ecosystem"
    publisher: "Resecurity"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-10-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.trmlabs.com/resources/blog/trm-supports-takedown-of-chinese-language-cybercrime-ecosystem-with-microsoft-health-isac-and-others"
    publisher: "TRM Labs"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-10-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/microsoft-disrupts-chinese-language-phishing-market-behind-1b-messages/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-14"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1583.001"
    techniqueName: "Domains"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Proofpoint counted about 17,000 unique domains across CoGUI and two related kits since it began tracking them."
  - techniqueId: "T1586.003"
    techniqueName: "Cloud Accounts"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft says Storm-3119 took over Microsoft 365 and Azure tenants and resold the accounts."
  - techniqueId: "T1566.002"
    techniqueName: "Spearphishing Link"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft and Proofpoint describe email campaigns that lead recipients to imitation login and payment pages built with the kits."
  - techniqueId: "T1111"
    techniqueName: "Multi-Factor Authentication Interception"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft says Iron Man operators control the victim's session live and are notified when a verification code is entered."
  - techniqueId: "T1098.003"
    techniqueName: "Additional Cloud Roles"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: probable
    evidence: "Microsoft says Storm-3119 used admin panels to grant privileged attributes in compromised tenants."
atlasMappings: []
framework-mappings: []
---

## Summary

On October 14, 2026, Microsoft and the health-sector security group Health-ISAC announced that they had seized and redirected internet domains used by three linked Chinese-language services: YAM Store, CoGUI, and Iron Man. YAM Store sold hijacked and fraudulent accounts. CoGUI and Iron Man supplied phishing kits. Microsoft says the three together enabled more than one billion malicious messages since January 2026, aimed at more than 75,000 organizations in over 150 countries.

The action rests on a civil lawsuit in the U.S. District Court for the Southern District of Florida. No arrest or criminal charge was found in the sources reviewed. Japan's National Police Agency had alerted Microsoft to the campaigns in late 2025 and took part in the investigation.

The disruption was not final. In a filing dated October 22, Microsoft and Health-ISAC told the court that the defendants had tried to get around the order by setting up new domains.

## Technical Analysis

Microsoft tracks two sets of actors behind the services.

**Storm-3119** ran YAM Store, which Microsoft calls an access broker. According to Microsoft, it took over Microsoft 365 and Azure tenants, including those of schools and nonprofits, and resold accounts, licenses, and storage through an automated shop. TRM Labs adds that some accounts came from the expired domains of nonprofit and educational bodies. Microsoft also describes a made-up nonprofit that the actor registered. Buyers paid with Alipay, WeChat Pay, or the USDT stablecoin.

**Storm-2990** is Microsoft's name for the developers of three kits: CoGUI, Haozi, and Iron Man. Microsoft assesses with high confidence that they are Chinese-speaking.

- **CoGUI** provides fake websites and matching messages. Proofpoint first noticed the activity toward the end of 2024 and says it was blocking more than 100 million CoGUI emails a month. Most of the campaigns it tracked were aimed at Japan and copied brands such as Amazon, PayPay, Apple, and Rakuten.
- **Iron Man** was advertised from June 2026 and had been replacing CoGUI by the middle of the year. Microsoft counted more than 2,335 page templates for over 139 countries; Resecurity counted 2,360 for 130 target areas. Most US templates imitate transport or government bodies.

Iron Man works interactively. The person running the attack decides what the victim sees next and is alerted when a password, card number, or verification code is typed. This lets the operator ask for one-time codes while they are still valid. The kits also screen visitors by country and use fake CAPTCHA pages to keep out automated scanners.

Each Iron Man installation must keep checking in with the seller's license server, Resecurity found. That dependency makes the licensing systems a useful point for disruption.

## Attack Chain

### Stage 1: Accounts and tools

A customer buys accounts from YAM Store, a kit subscription, or both. Microsoft says the shop's infrastructure was often used together with kits such as CoGUI.

### Stage 2: Hosting and domains

Large numbers of lookalike domains are registered and rotated. Proofpoint saw 3,788 unique hostnames used by CoGUI and two related kits between July 1 and September 17, 2026.

### Stage 3: Messages

Emails and text messages pose as banks, retailers, delivery companies, transport agencies, or tax offices.

### Stage 4: Data capture

Victims who pass the visitor checks reach an imitation page that collects logins, card data, and verification codes, in some cases with an operator guiding the session.

### Stage 5: Use of stolen data

Microsoft says the stolen data was used to enter accounts and to make fraudulent purchases.

## Impact Assessment

| Figure | What it measures | Source |
|---|---|---|
| More than 1 billion | Malicious messages enabled since January 2026 | Microsoft |
| More than 750 million | Part of that total aimed at Microsoft customers | Microsoft |
| More than 75,000 | Organizations targeted worldwide | Microsoft |
| More than 20,000 | Accounts linked to YAM Store that were disabled | Microsoft |
| More than 100,000 | Impersonation and fraud domains blocked | Microsoft |

These figures count messages, targets, and blocked infrastructure. They do not show how many people lost credentials or money. Microsoft puts the operators' income at tens of millions of dollars without giving an exact amount.

Domains blocked by Microsoft are different from domains seized under the court order. The proposed injunction filed on October 22 lists 14 host names, all under one YAM Store domain, and 22 more under six domains described as phishing domains. No public count of the domains actually seized was found.

Japan and the United States were the countries most affected, according to Microsoft. Health-ISAC joined the lawsuit because the services were used against hospitals and other healthcare organizations.

## Attribution

Microsoft, Resecurity, and TRM Labs all describe the operation as Chinese-language or run by Chinese-speaking actors. That is a statement about the operators' language and tools, and none of the sources reviewed links them to a government. Resecurity rated its own attribution as medium confidence and said it had confirmed no real-world identity behind the accounts it found.

The lawsuit names one person, said to be doing business as Yam Store, Inc., and ten unidentified defendants. These are allegations in a civil case. According to the plaintiffs, the defendants filed no opposition and did not appear at a hearing on December 9, 2026.

## Timeline

### 2024 — CoGUI activity noticed

Proofpoint identifies a new phishing cluster aimed at Japan toward the end of the year.

### 2025 — Japanese police alert Microsoft

In late 2025 the National Police Agency tells Microsoft about messaging campaigns against people in Japan.

### 2026-06 — Iron Man advertised

Microsoft dates the kit's advertising to June 2026.

### 2026-10-07 — Restraining order entered

The Florida court grants a temporary restraining order under seal.

### 2026-10-08 — Seizure begins

The plaintiffs start carrying out the order. Visitors to the seized domains are shown a notice.

### 2026-10-14 — Public announcement

Microsoft, Health-ISAC, and partners announce the disruption. Japan's National Police Agency publishes its own notice a day later.

### 2026-10-22 — Injunction requested

The plaintiffs ask the court to extend the order and report that the defendants tried to evade it with new domains.

### 2026-12-09 — Injunction hearing

A magistrate judge in Miami holds a hearing on the requested preliminary injunction. Two days later the plaintiffs submit a proposed recommendation that it be granted. No signed preliminary injunction was found as of December 24, 2026.

## Remediation & Mitigation

Partners named by Microsoft include Resecurity, Cloudflare, Oracle, Proofpoint, TRM Labs, the Japan Cybercrime Control Center, and the U.S. Secret Service. TRM Labs says its work helped locate and freeze assets tied to the group, without giving an amount.

Kits that have already been sold, and data that has already been stolen, are not recovered by a domain seizure. For organizations:

- Use phishing-resistant sign-in such as passkeys, especially for administrators. Codes typed into a page can be captured live.
- Restrict where and from which devices new sign-in methods can be registered.
- Review Microsoft 365 tenants for unknown applications, client secrets, and administrator roles. Close or secure tenants and domains that are no longer used, which matters for schools and nonprofits.
- Watch for newly registered domains that imitate the organization's brand.

For individuals, toll, parking, delivery, and tax messages that ask for card details should be checked through the organization's own website or app, not through the link in the message.

## Sources & References

- [National Police Agency of Japan: マイクロソフト・ＪＣ３と連携した犯罪インフラのテイクダウンについて](https://www.npa.go.jp/bureau/cyber/koho/news/20261015.html) — National Police Agency of Japan, 2026-10-15
- [Microsoft: Disrupting the service economy behind transnational cybercrime operations](https://blogs.microsoft.com/on-the-issues/2026/10/14/disrupting-the-service-economy-behind-transnational-cybercrime-operations/) — Microsoft, 2026-10-14
- [Microsoft Security Blog: The hidden network: Inside the phishing infrastructure ecosystem powering global cybercrime](https://www.microsoft.com/en-us/security/blog/2026/10/14/the-hidden-network-inside-the-phishing-infrastructure-ecosystem-powering-global-cybercrime/) — Microsoft Security Blog, 2026-10-14
- [Microsoft Digital Crimes Unit: Yam Store-CoGUI-Iron Man](https://www.microsoft.com/en-us/corporate-responsibility/customer-security-trust/digital-crimes-unit/notice-of-pleadings/yam-cogui-ironman/) — Microsoft Digital Crimes Unit, 2026-12-16
- [Microsoft Digital Crimes Unit: Plaintiffs' Supplemental Brief in Support of Preliminary Injunctive Relief](https://www.microsoft.com/en-us/corporate-responsibility/customer-security-trust/digital-crimes-unit/notice-of-pleadings/wp-content/uploads/2026/10/YCGIM_20261022-DE-29-Plaintiffs-Supplemental-Brief-in-Support-of-Preliminary-Injunctive-Relief.pdf) — Microsoft Digital Crimes Unit, 2026-10-22
- [Microsoft Digital Crimes Unit: Notice of Proposed Report and Recommendation](https://www.microsoft.com/en-us/corporate-responsibility/customer-security-trust/digital-crimes-unit/notice-of-pleadings/wp-content/uploads/2026/12/YCGIM_Notice-of-Proposed-Report-and-Recommendation.pdf) — Microsoft Digital Crimes Unit, 2026-12-11
- [Japan Cybercrime Control Center: Microsoft等によるサイバー犯罪を支えるエコシステムの無力化に協力](https://www.jc3.or.jp/news/2026/20261014-718.html) — Japan Cybercrime Control Center, 2026-10-14
- [Proofpoint: Disruption Targets Major Chinese-Language Phishing Kits with Japanese Focus](https://www.proofpoint.com/us/blog/threat-protection/disruption-targets-major-chinese-phishing-kits-japanese-focus) — Proofpoint, 2026-10-14
- [Resecurity: Iron Man & YamStore: Powering a Global Phishing-as-a-Service Ecosystem](https://www.resecurity.com/blog/article/iron-man-yamstore-powering-a-global-phishing-as-a-service-ecosystem) — Resecurity, 2026-10-14
- [TRM Labs: TRM Labs Supports Microsoft's Disruption of YAM Store, CoGUI, and Iron Man](https://www.trmlabs.com/resources/blog/trm-supports-takedown-of-chinese-language-cybercrime-ecosystem-with-microsoft-health-isac-and-others) — TRM Labs, 2026-10-14
- [SecurityWeek: Microsoft Disrupts Chinese-Language Phishing Market Behind 1B+ Messages](https://www.securityweek.com/microsoft-disrupts-chinese-language-phishing-market-behind-1b-messages/) — SecurityWeek, 2026-10-14
