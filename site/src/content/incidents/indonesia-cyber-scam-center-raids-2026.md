---
eventId: TP-2026-0337
title: "Indonesia Cyber Scam Center Raids and Arrests, May 2026"
date: 2026-05-06
attackType: Financial
severity: medium
sector: Law Enforcement / Cyber-Enabled Fraud
geography: Indonesia
threatActor: Unknown
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: C
generatedBy: dangermouse-bot
generatedDate: 2026-06-06
generation:
  provider: openai
  model: gpt-5.3-spark
  tool: codex
  agent: dangermouse-bot
  promptProfile: threatpedia-pipeline-article
cves: []
relatedSlugs: []
tags:
  - indonesia
  - cyber-enabled-fraud
  - online-scam
  - online-gambling
  - investment-scam
  - scam-centers
  - law-enforcement
sources:
  - url: "https://inp.polri.go.id/artikel/batam-immigration-arrests-210-foreigners-in-massive-online-investment-scam-raid"
    publisher: "Indonesian National Police"
    publisherType: government
    reliability: R1
    publicationDate: "2026-05-09"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://en.antaranews.com/news/415123/indonesia-detains-210-foreigners-in-major-online-investment-scam-raid"
    publisher: "ANTARA News"
    publisherType: media
    reliability: R1
    publicationDate: "2026-05-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.pbs.org/newshour/world/indonesian-police-arrest-321-foreigners-in-online-gambling-crackdown"
    publisher: "PBS NewsHour"
    publisherType: media
    reliability: R2
    publicationDate: "2026-05-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://news.detik.com/berita/d-8487958/polda-bali-gerebek-markas-scam-internasional-di-kuta-30-orang-diamankan"
    publisher: "detikNews"
    publisherType: media
    reliability: R2
    publicationDate: "2026-05-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://en.vietnamplus.vn/indonesia-investigates-suspected-transnational-online-scam-ring-after-26-foreigners-detained-post342235.vnp"
    publisher: "VietnamPlus"
    publisherType: media
    reliability: R2
    publicationDate: "2026-05-05"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.thestar.com.my/aseanplus/aseanplus-news/2026/07/11/indonesia-deports-92-chinese-nationals-over-alleged-scam-operation"
    publisher: "The Star"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.liputan6.com/regional/read/8264295/terlibat-dugaan-trading-scam-25-wn-vietnam-dideportasi-dari-batam"
    publisher: "Liputan6"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://news.detik.com/berita/d-8800065/fakta-terkini-ratusan-wna-tersangka-judol-hayam-wuruk-segera-diadili"
    publisher: "detikNews"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://literasihukum.com/berita/279-tersangka-judi-online-hayam-wuruk-dilimpahkan"
    publisher: "Literasi Hukum"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-15"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://literasihukum.com/berita/bareskrim-jaringan-judi-online-291-tersangka-perputaran-rp489-miliar"
    publisher: "Literasi Hukum"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-21"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1583.006"
    techniqueName: "Web Services"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: "possible"
    evidence: "Indonesian police tied the Jakarta site to online gambling websites, 143 by the December 2026 count."
---

## Summary

Indonesian authorities announced three separate actions against suspected online fraud and gambling operations in May 2026. Immigration officers in Batam detained 210 foreigners in a suspected investment scam, police in Jakarta arrested 321 foreigners in an online gambling case, and police in Bali detained 30 people at a guest house in Kuta.

The cases have since moved in different directions. Indonesia deported 92 Chinese nationals from the Batam group in July. In the Jakarta case, police handed 279 foreign suspects to prosecutors in mid-December 2026, and no trial date had been set. Nothing in the sources ties the three operations to one group. The accusations have not been tested in court.

## Technical Analysis

**Batam.** Officials said the group used fake trading apps to sell fictitious stock and foreign-exchange investments. About 60 officers raided the Baloi View Apartments and a nearby residence on May 6, after four weeks of surveillance. They described the fifth floor of the building as a command center. In May, officials said the targets were in Europe and Vietnam. In July, they said all the victims were Chinese residents, and that this was why the Chinese suspects were deported.

**Jakarta.** Police first said the commercial building, near the city's Chinatown, was a hub for more than 70 gambling websites. By December the count was 143, linked to Latin American and Asian countries. Investigators said suspects promoted the sites on social media and used accounts in other people's names.

**Bali.** Police said the Kuta operation was still in a preparation and training stage. They reported finding scripts and materials for posing as foreign law enforcement officers.

## Attack Chain

These were fraud and gambling operations rather than network intrusions. No technical indicators were published.

### Stage 1: Setting Up Sites

Groups worked from apartments in Batam, a commercial building in Jakarta, and a guest house in Kuta.

### Stage 2: Reaching Targets

Officials described fake trading apps in the Batam case and social media promotion of gambling sites in the Jakarta case.

### Stage 3: Taking Money

Batam victims were allegedly persuaded to pay into investments that did not exist.

## Impact Assessment

- **Batam:** 210 people detained: 163 men and 47 women. The first count was 125 Vietnamese, 84 Chinese, and one Myanmar national; the number of Chinese nationals was later corrected to 92. Officials seized 131 computers, 93 laptops, 492 phones, and 198 passports, and said 209 of the detainees held temporary visit permits.
- **Jakarta:** 321 people arrested, including 228 Vietnamese and 57 Chinese nationals. Police eventually named 291 suspects, four of them Indonesian. Seized cash came to about 1.88 billion rupiah. Police put the network's turnover at about 489 billion rupiah, an estimate they based on analysis by Indonesia's financial intelligence agency.
- **Bali:** 26 foreigners and four Indonesians detained. The foreigners were from the Philippines, China, Taiwan, Kenya, and Malaysia.

The reports used here give no total for victims or for victims' losses in any of the three cases.

Some of the people found at these sites may be victims. The Bali raid followed a report from the Philippine Embassy that its citizens might be held and forced to work on scams, and police widened the case to suspected confinement and human trafficking.

## Attribution

No organizer or criminal group has been publicly named in the reports used here. Literasi Hukum, an Indonesian legal news site, said three foreigners described as leaders in the Jakarta case were handed to prosecutors separately in November 2026.

## Timeline

### 2026-04-27 — Kuta Raid

Police detain 26 foreigners in Bali, according to VietnamPlus.

### 2026-05-06 — Batam Raid

Immigration officers detain 210 foreigners.

### 2026-05-07 — Jakarta Raid

Police search two floors of an office tower on Hayam Wuruk street in West Jakarta, according to Literasi Hukum.

### 2026-05-09 — Jakarta Arrests Announced

Police say 321 foreigners were arrested and 275 had been named as suspects.

### 2026-05-13 — Bali Case Presented

Police report 30 people detained and a widened trafficking inquiry.

### 2026-07 — Chinese Nationals Deported from Batam

Indonesia sends 92 people to China and bans them from returning for life.

### 2026-08-05 — Vietnamese Nationals Deported from Batam

Twenty-five people are deported in a Batam trading-scam case. The Liputan6 report does not say whether they were part of the May 6 group.

### 2026-12-15 — Jakarta Suspects Handed to Prosecutors

The West Jakarta prosecutor's office takes over 279 suspects on gambling and money laundering allegations. The gambling offense carries up to nine years in prison.

## Remediation & Mitigation

Check whether an investment firm is licensed by the financial regulator in your country before installing its app or sending money. Be wary of trading offers that arrive through messages or social media, and of anyone claiming to be a foreign police officer. Report suspected fraud to your bank and the police quickly, and keep messages and payment records.

Authorities and support groups dealing with scam sites should screen the workers for signs of trafficking, such as confiscated passports or restricted movement.

## Sources & References

- [Indonesian National Police: Batam Immigration Arrests 210 Foreigners in Massive Online Investment Scam Raid](https://inp.polri.go.id/artikel/batam-immigration-arrests-210-foreigners-in-massive-online-investment-scam-raid) — Indonesian National Police, 2026-05-09
- [ANTARA News: Indonesia detains 210 foreigners in major online investment scam raid](https://en.antaranews.com/news/415123/indonesia-detains-210-foreigners-in-major-online-investment-scam-raid) — ANTARA News, 2026-05-08
- [PBS NewsHour: Indonesian police arrest 321 foreigners in online gambling crackdown](https://www.pbs.org/newshour/world/indonesian-police-arrest-321-foreigners-in-online-gambling-crackdown) — PBS NewsHour, 2026-05-10
- [detikNews: Polda Bali Gerebek Markas Scam Internasional di Kuta, 30 Orang Diamankan](https://news.detik.com/berita/d-8487958/polda-bali-gerebek-markas-scam-internasional-di-kuta-30-orang-diamankan) — detikNews, 2026-05-13
- [VietnamPlus: Indonesia investigates suspected transnational online scam ring after 26 foreigners detained](https://en.vietnamplus.vn/indonesia-investigates-suspected-transnational-online-scam-ring-after-26-foreigners-detained-post342235.vnp) — VietnamPlus, 2026-05-05
- [The Star: Indonesia deports 92 Chinese nationals over alleged scam operation](https://www.thestar.com.my/aseanplus/aseanplus-news/2026/07/11/indonesia-deports-92-chinese-nationals-over-alleged-scam-operation) — The Star, 2026-07-11
- [Liputan6: Terlibat Dugaan Trading Scam, 25 WN Vietnam Dideportasi dari Batam](https://www.liputan6.com/regional/read/8264295/terlibat-dugaan-trading-scam-25-wn-vietnam-dideportasi-dari-batam) — Liputan6, 2026-08-07
- [detikNews: Fakta Terkini Ratusan WNA Tersangka Judol Hayam Wuruk Segera Diadili](https://news.detik.com/berita/d-8800065/fakta-terkini-ratusan-wna-tersangka-judol-hayam-wuruk-segera-diadili) — detikNews, 2026-12-16
- [Literasi Hukum: 279 Tersangka Judi Online Hayam Wuruk Dilimpahkan, Jaksa Targetkan Dakwaan dalam Sepekan](https://literasihukum.com/berita/279-tersangka-judi-online-hayam-wuruk-dilimpahkan) — Literasi Hukum, 2026-12-15
- [Literasi Hukum: Bareskrim Paparkan Jaringan Judi Online 291 Tersangka, Perputaran Rp489 Miliar](https://literasihukum.com/berita/bareskrim-jaringan-judi-online-291-tersangka-perputaran-rp489-miliar) — Literasi Hukum, 2026-12-21
