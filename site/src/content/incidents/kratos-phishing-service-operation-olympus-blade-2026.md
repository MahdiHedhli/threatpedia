---
eventId: "TP-2026-0425"
title: "Kratos Phishing Service Dismantled in Operation Olympus Blade (July 2026)"
date: 2026-07-20
attackType: "Law Enforcement Disruption"
severity: high
sector: "Cybercrime Infrastructure"
geography: "Germany / United States / Indonesia"
threatActor: "Kratos phishing service"
attributionConfidence: A1
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-24
cves: []
relatedSlugs:
  - "yam-store-cogui-phishing-takedown-2026"
  - "eviltokens"
tags:
  - "kratos"
  - "sneaky-2fa"
  - "sneakylog"
  - "operation-olympus-blade"
  - "phishing-as-a-service"
  - "adversary-in-the-middle"
  - "microsoft-365"
  - "bka"
  - "law-enforcement-disruption"
  - "arrests"
sources:
  - url: "https://www.bka.de/DE/Presse/Listenseite_Pressemitteilungen/2026/Presse2026/260720_PM_Kratos.html"
    publisher: "Bundeskriminalamt"
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.trendaisecurity.com/en-us/resources-insights/trendai-security-blog/kratos-takedown"
    publisher: "TrendAI"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-07-22"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.microsoft.com/en-us/security/blog/2026/03/19/when-tax-season-becomes-cyberattack-season-phishing-and-malware-campaigns-using-tax-related-lures/"
    publisher: "Microsoft Security Blog"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-03-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://abnormal.ai/blog/return-of-kratos-phishing-code-after-takedown"
    publisher: "Abnormal AI"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-11-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://news.detik.com/berita/d-8589139/bareskrim-bongkar-jaringan-phishing-kratos-ribuan-korban-lintas-negara"
    publisher: "detikNews"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://kalbar.suara.com/read/2026/07/24/224545/ribuan-orang-di-dunia-jadi-korban-phishing-kratos-pengelola-dibekuk-di-pontianak"
    publisher: "Suara Kalbar"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://thehackernews.com/2026/07/police-dismantle-kratos-phishing-kit.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-22"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.helpnetsecurity.com/2026/07/22/bka-fbi-kratos-phishing-platform-takedown/"
    publisher: "Help Net Security"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-22"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1566.002"
    techniqueName: "Spearphishing Link"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Germany's federal police describe campaigns that sent recipients to fake Microsoft login pages created with Kratos."
  - techniqueId: "T1557"
    techniqueName: "Adversary-in-the-Middle"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "TrendAI says the kit relayed live sign-in sessions between victims and Microsoft's real login servers."
  - techniqueId: "T1539"
    techniqueName: "Steal Web Session Cookie"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Germany's federal police say the fake pages also stole a cookie that can bypass two-factor authentication."
  - techniqueId: "T1550.004"
    techniqueName: "Web Session Cookie"
    tactic: "Lateral Movement"
    attack-version: "v19"
    confidence: probable
    evidence: "TrendAI and German police describe stolen session data as a way to defeat multi-factor authentication on Microsoft accounts."
atlasMappings: []
framework-mappings: []
---

## Summary

German and US authorities took down the central infrastructure of Kratos, a rented phishing kit aimed at Microsoft accounts, in an action announced on July 20, 2026. More than 200 servers went offline. The man suspected of developing and running the service had been arrested in Indonesia on July 11. TrendAI, which supported the investigation, gives the operation's name as Olympus Blade.

Germany's Bundeskriminalamt (BKA) and the cybercrime unit of the Frankfurt public prosecutor's office (ZIT) say more than 1,800 criminal customers bought access and ran about 15,000 campaigns a month. They put the number of victims since late 2024 in the hundreds of thousands, in more than 30 countries, mainly in Europe and the United States. Help Net Security gives the number of countries as 35.

The arrested man is a suspect. No conviction was found in the sources reviewed as of December 24, 2026. Parts of the kit's code have been seen in use since the takedown.

## Technical Analysis

Kratos let customers create and run convincing copies of Microsoft's sign-in page. It was rented for cryptocurrency through a website and a Telegram shop, where buyers could register, manage their accounts, and organize campaigns.

The kit collected more than passwords. The BKA says it also stole a cookie that can get around two-factor authentication. TrendAI describes the method as adversary-in-the-middle: the fake page passes the victim's sign-in to Microsoft's real servers as it happens and keeps the resulting session. The Hacker News, citing ANY.RUN, reports a second and simpler mode that only collected credentials.

Security companies know the kit under more than one name:

- **Sneaky2FA.** TrendAI calls Kratos a direct evolution, and probably a rebranding, of this kit, which had targeted Microsoft 365 since October 2024. It saw Kratos advertised on Telegram in March 2025.
- **SneakyLog.** Microsoft uses this name and says the platform is also known as Kratos. It has seen it since at least the beginning of 2025.

According to TrendAI, the service used Cloudflare Turnstile checks to keep automated scanners away. In November 2025 it added fake pop-up login windows drawn inside the web page.

## Attack Chain

### Stage 1: Subscription

A customer bought access and set up a campaign through the Kratos website or Telegram shop.

### Stage 2: Lure

Targets received phishing messages. In one campaign on February 10, 2026, Microsoft saw tax-themed emails sent to about 100 organizations, mainly US manufacturers, retailers, and healthcare bodies. Each had a Word attachment with a QR code made for that recipient.

### Stage 3: Imitation sign-in

The link or code opened a copy of a Microsoft 365 login page. Bot checks came first in many cases.

### Stage 4: Session capture

The page collected the password and, in the relay mode, the authenticated session.

### Stage 5: Use or sale

The BKA says stolen data could be used for more phishing, sold, or used to enter a company through its Microsoft tools. Indonesian police described a case in which the email account of an organization's leader was used to send a fake invoice for EUR 28,146.32.

## Impact Assessment

Figures from the investigating countries do not fully match. The sources do not explain why, and the numbers may count different things.

| Subject | German authorities | Indonesian police |
|---|---|---|
| Victims | Hundreds of thousands since late 2024 | 7,981 affected parties, credited to the BKA |
| Customers | More than 1,800 | More than 1,784, credited to the FBI |
| Income | More than EUR 300,000 since 2024 | USD 317,074 in cryptocurrency, credited to the FBI |

The Indonesian figures were reported by detikNews from a police statement. The affected parties included government employees, companies, and organizations. Indonesian police also cited FBI information about attacks on state agencies in Texas and a company in Illinois.

The income figure is what the service earned from subscriptions. It is not an estimate of losses, and none was found.

## Attribution

The BKA says local authorities arrested the developer and technical administrator in Indonesia. It gives no name. Indonesian police identify him only by initials and say he is 25 years old and was arrested in Pontianak, West Kalimantan.

Indonesian police are investigating him under the country's electronic information law and the money laundering provisions of its criminal code. They say the case grew out of an earlier investigation into the W3LL Store phishing service. The German investigation concerns the commercial operation of a criminal trading platform, falsification of data used as evidence, and preparation of computer fraud. These are allegations.

Indonesian police said they were still looking for other suspects and for the buyers and users of the kit.

## Timeline

### 2024-10 — Sneaky2FA in use

TrendAI dates the predecessor kit's attacks on Microsoft 365 accounts to this month.

### 2025-03 — Kratos advertised

TrendAI sees a Telegram channel offering the service.

### 2026-02-10 — Tax-themed campaign

Microsoft records a campaign against about 100 organizations.

### 2026-07-11 — Arrest in Pontianak

Indonesian police arrest the suspected developer.

### 2026-07-20 — Takedown announced

The BKA and the Frankfurt prosecutors announce that the infrastructure is offline. TrendAI also gives this as the date of the action.

### 2026-07-24 — Indonesian police give details

The national police criminal investigation agency describes the arrest and the suspected offenses.

### 2026-09-22 — Related code observed

Abnormal AI compares a new phishing panel with Kratos and finds an identical style file on both.

## Remediation & Mitigation

The BKA said Microsoft was notifying affected users. Germany's Federal Office for Information Security offers advice for them.

The takedown removed a service, not the technique or every copy of the code. In November 2026 Abnormal AI reported more than 1,200 messages to over 100 organizations from a campaign whose panel shared a file with Kratos. It said this links the software and does not show that the original operator is back.

General steps for Microsoft 365 administrators:

- Revoke active sessions as well as resetting the password when an account may have been phished. A stolen session can outlast a password change.
- Move high-value accounts to phishing-resistant sign-in such as passkeys or security keys.
- Require managed devices or trusted locations for sensitive accounts where possible.
- Look for new inbox rules, newly registered sign-in methods, and unusual sign-in locations on affected accounts.
- Treat QR codes in attachments like links, and confirm changes to invoices or payment details by phone.

## Sources & References

- [Bundeskriminalamt: Erfolgreicher Schlag gegen eine der weltweit gefährlichsten Phishing-Gruppierungen](https://www.bka.de/DE/Presse/Listenseite_Pressemitteilungen/2026/Presse2026/260720_PM_Kratos.html) — Bundeskriminalamt, 2026-07-20
- [TrendAI: Law Enforcement Takes Down Kratos/Sneaky2FA Phishing Service, With an Assist From TrendAI](https://www.trendaisecurity.com/en-us/resources-insights/trendai-security-blog/kratos-takedown) — TrendAI, 2026-07-22
- [Microsoft Security Blog: When tax season becomes cyberattack season: Phishing and malware campaigns using tax-related lures](https://www.microsoft.com/en-us/security/blog/2026/03/19/when-tax-season-becomes-cyberattack-season-phishing-and-malware-campaigns-using-tax-related-lures/) — Microsoft Security Blog, 2026-03-19
- [Abnormal AI: The Return of Kratos: How Its Phishing Code Outlived the Takedown](https://abnormal.ai/blog/return-of-kratos-phishing-code-after-takedown) — Abnormal AI, 2026-11-11
- [detikNews: Bareskrim Bongkar Jaringan Phishing Kratos, Ribuan Korban Lintas Negara](https://news.detik.com/berita/d-8589139/bareskrim-bongkar-jaringan-phishing-kratos-ribuan-korban-lintas-negara) — detikNews, 2026-07-24
- [Suara Kalbar: Ribuan Orang di Dunia Jadi Korban Phishing Kratos, Pengelola Dibekuk di Pontianak](https://kalbar.suara.com/read/2026/07/24/224545/ribuan-orang-di-dunia-jadi-korban-phishing-kratos-pengelola-dibekuk-di-pontianak) — Suara Kalbar, 2026-07-24
- [The Hacker News: Police Dismantle Kratos Phishing Kit Built to Steal Microsoft 365 Sessions and Bypass MFA](https://thehackernews.com/2026/07/police-dismantle-kratos-phishing-kit.html) — The Hacker News, 2026-07-22
- [Help Net Security: Police Dismantle Kratos Phishing Platform Behind 15,000 Monthly Campaigns](https://www.helpnetsecurity.com/2026/07/22/bka-fbi-kratos-phishing-platform-takedown/) — Help Net Security, 2026-07-22
