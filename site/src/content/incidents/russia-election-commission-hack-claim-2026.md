---
eventId: "TP-2026-0533"
title: "CikLeak Claims Hack of Russia's Central Election Commission"
date: 2026-09-16
attackType: "Unauthorized Access"
severity: high
sector: "Government"
geography: "Russia"
threatActor: "CikLeak"
attributionConfidence: A4
reviewStatus: "draft_ai"
confidenceGrade: C
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "dnc-election-hack-and-leak-2016"
  - "beget-cloud-infrastructure-wipe-2026"
tags:
  - "cikleak"
  - "russia"
  - "election-infrastructure"
  - "gas-vybory"
  - "tsifrotekh"
  - "rostelecom"
  - "data-leak"
  - "unverified-claim"
sources:
  - url: "https://zona.media/news/2026/09/16/cikleak"
    publisher: "Mediazona"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-16"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://meduza.io/en/news/2026/09/16/days-before-russia-s-state-duma-elections-hackers-say-they-accessed-the-election-commission-s-it-systems-and-downloaded-server-configurations-and-internal-documents"
    publisher: "Meduza"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-16"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://ru.themoscowtimes.com/2026/09/16/hakeri-vzlomali-infrastrukturu-tsik-pered-viborami-vgosdumu-a206218"
    publisher: "The Moscow Times"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-16"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://therecord.media/russia-election-hackers-breach"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-17"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://novayagazeta.eu/articles/2026/09/17/v-novoi-sisteme-tsik-obnaruzhili-vozmozhnosti-dlia-podmeny-protokolov-falsifikatsii-spiskov-izbiratelei-i-zagruzki-nepodtverzhdennykh-itogov-deg-news"
    publisher: "Novaya Gazeta Europe"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-17"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://meduza.io/amp/en/feature/2026/09/17/russia-upgraded-the-system-that-tabulates-its-election-results-experts-found-vulnerabilities-that-could-be-exploited-to-manipulate-the-vote"
    publisher: "Meduza"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-17"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.pnp.ru/politics/khakery-poluchili-po-lbu-pamfilova-ob-atake-na-resursy-izbiratelnoy-sistemy.html"
    publisher: "Parlamentskaya Gazeta"
    publisherType: government
    reliability: R3
    publicationDate: "2026-09-17"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.interfax.ru/russia/1116826"
    publisher: "Interfax"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-18"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://ren.tv/news/v-rossii/1460101-tsik-bolee-1-tys-voln-atak-zafiksirovano-na-izbiratelnuiu-infrastrukturu-rf"
    publisher: "REN TV"
    publisherType: media
    reliability: R3
    publicationDate: "2026-09-20"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1213"
    techniqueName: "Data from Information Repositories"
    tactic: "Collection"
    attack-version: "v19"
    confidence: possible
    evidence: "The group says it took internal documents, developer chats, and source code. The outlet iStories says it authenticated the documents it was given; the election commission calls the hack claim false."
---

## Summary

On September 16, 2026, two days before Russia's State Duma elections, an anonymous group calling itself CikLeak said it had broken into the systems of the Central Election Commission and of contractors that built its vote-tallying platform, GAS Vybory 2.0. It said it had taken documents, developer chats, and server configurations, and that it was not interfering with the vote.

This remains a claim. The independent Russian outlet iStories (Important Stories) received the material and said it had confirmed that the documents were authentic. That supports the view that files left a contractor. It does not establish that the commission's own network was entered, or that any system used for voting was reached.

The commission's chair, Ella Pamfilova, rejected the claim on September 18, calling it a planned provocation and "complete nonsense". No source cited here reports evidence that votes or results were changed through the claimed intrusion.

## Technical Analysis

GAS Vybory is the state system that collects and tallies election results. Version 2.0 went into use in early 2026 and was to be used in a federal election for the first time that September. Its developer is Tsifrotekh, a subsidiary of the telecom company Rostelecom. Remote electronic voting is a separate system.

**What the group says.** Mediazona, Meduza, and The Moscow Times report claims to have taken internal documents, employee messages, call recordings, source code, server configurations, and passwords. The group has not said publicly how or when it gained access, according to the reports reviewed.

**What independent evidence exists.** The support comes from one newsroom:

- iStories said the documents it received were authentic. The reports that relay this do not explain how it checked them.
- Its journalists studied nearly 200 GB of material and showed it to an election analyst and two technical experts, according to Novaya Gazeta Europe and Meduza.
- The files reviewed are described as coming from Tsifrotekh. The Record noted that it was unclear how far the intruders got, and whether they reached systems used for voting or counting.

No independent security company or public body was found to have confirmed the intrusion.

**What the reviewers said about the platform.** They reported weak protection against replacement of result records, direct user access to voter lists, and acceptance of Moscow online voting results without checking their electronic signature. These are findings about leaked code and documents. iStories cautioned that some components might have changed since, and it is not known whether the live system had the same weaknesses during the vote.

## Attack Chain

### Stage 1: Claimed Access

CikLeak says it entered the infrastructure of the commission, Rostelecom, Tsifrotekh, and other contractors. The method and dates are not public.

### Stage 2: Claimed Data Theft

The group says it copied documents, code, and communications. The authenticated documents are consistent with data having been taken from Tsifrotekh.

### Stage 3: Release to Journalists

The group announced the hack on September 16 and said it had handed its material to journalists. iStories published its review the next day.

## Impact Assessment

| Question | What is known as of December 25, 2026 |
| --- | --- |
| Were documents taken from a contractor? | Supported by iStories, which says it authenticated them |
| Was the commission's own network entered? | Claimed by the group, denied by the commission, not independently confirmed |
| Were voting or counting systems reached? | Unclear, according to The Record |
| Were results changed? | No evidence in the sources reviewed; the group says it did not interfere |

Novaya Gazeta Europe reports that journalists found records on 111.3 million voters in an exported database. Its report does not say whether this was a test copy or live data. If accurate, the exposure would affect most of the electorate.

Pamfilova said on September 20 that more than 1,000 waves of attacks had been recorded during the three days of voting and that none had affected it. Those figures come from the commission alone and do not refer to the CikLeak claim.

## Attribution

CikLeak is known only from its own statements. It describes its aim as showing Russians how elections could be manipulated. No source cited here links it to a government or to another known group, and its members have not been identified.

Official statements deny the hack and do not name a culprit:

- **Commission, September 17:** Pamfilova said a large cyberattack on September 16, meant to discredit GAS Vybory and online voting, had failed, according to Parlamentskaya Gazeta, the Russian parliament's official newspaper. That report does not mention stolen data.
- **Commission, September 18:** She said opposition media had relied on unconfirmed sources and that much of what they cited is public information. She described the platform as fully autonomous and highly protected, Interfax reported.
- **Tsifrotekh:** Director Alexey Gusev told iStories that he was hearing of the breach for the first time.
- **Rostelecom:** No response was found.

## Timeline

### 2026-08 — Commission Vouches for the System

Pamfilova says GAS Vybory cannot be hacked, citing its separation from the internet.

### 2026-09-16 — Hack Claimed

CikLeak announces the claimed intrusion. iStories says the documents it received are authentic.

### 2026-09-17 — Review Published

iStories publishes its findings on the leaked material. Pamfilova says an attempt to discredit the system has failed.

### 2026-09-18 — Claim Rejected

Voting begins. Pamfilova calls the reports of a hack a planned provocation.

### 2026-09-20 — Voting Ends

The commission says attacks during the vote had no effect on it.

No later confirmation, criminal case over the claim, or further release was found as of December 25, 2026.

## Remediation & Mitigation

Neither the commission nor Tsifrotekh has described any corrective step, and neither has acknowledged a breach.

Election authorities and their suppliers can take these general steps:

- Hold development contractors to the same access controls, monitoring, and incident reporting duties as the election body.
- Use synthetic data in test systems, and never copy full voter lists to a supplier's environment.
- Replace every password, key, and certificate that may appear in leaked files, even while a claim is still being checked.
- Verify digital signatures on every result file, and keep paper records that allow an independent recount.
- Publish what was checked, by whom, and what was found when a breach claim appears close to a vote.

Readers should treat supposed leaked election files with care. Real documents can be mixed with altered ones, and a genuine document does not prove every statement made about it.

## Sources & References

- [Mediazona: Хакеры объявили о взломе инфраструктуры Центризбиркома и его подрядчиков](https://zona.media/news/2026/09/16/cikleak) — Mediazona, 2026-09-16
- [Meduza: Days before Russia's State Duma elections, hackers say they accessed the election commission's IT systems and downloaded server configurations and internal documents](https://meduza.io/en/news/2026/09/16/days-before-russia-s-state-duma-elections-hackers-say-they-accessed-the-election-commission-s-it-systems-and-downloaded-server-configurations-and-internal-documents) — Meduza, 2026-09-16
- [The Moscow Times: Хакеры взломали инфраструктуру ЦИК перед выборами в Госдуму](https://ru.themoscowtimes.com/2026/09/16/hakeri-vzlomali-infrastrukturu-tsik-pered-viborami-vgosdumu-a206218) — The Moscow Times, 2026-09-16
- [The Record: Hackers claim breach of Russian election systems days before parliamentary vote](https://therecord.media/russia-election-hackers-breach) — The Record, 2026-09-17
- [Novaya Gazeta Europe: В новой системе ЦИК обнаружили возможности для подмены протоколов, фальсификации списков избирателей и загрузки неподтвержденных итогов ДЭГ](https://novayagazeta.eu/articles/2026/09/17/v-novoi-sisteme-tsik-obnaruzhili-vozmozhnosti-dlia-podmeny-protokolov-falsifikatsii-spiskov-izbiratelei-i-zagruzki-nepodtverzhdennykh-itogov-deg-news) — Novaya Gazeta Europe, 2026-09-17
- [Meduza: Russia upgraded the system that tabulates its election results. Experts found vulnerabilities that could be exploited to manipulate the vote.](https://meduza.io/amp/en/feature/2026/09/17/russia-upgraded-the-system-that-tabulates-its-election-results-experts-found-vulnerabilities-that-could-be-exploited-to-manipulate-the-vote) — Meduza, 2026-09-17
- [Parlamentskaya Gazeta: «Хакеры получили по лбу»: Памфилова об атаке на ресурсы избирательной системы](https://www.pnp.ru/politics/khakery-poluchili-po-lbu-pamfilova-ob-atake-na-resursy-izbiratelnoy-sistemy.html) — Parlamentskaya Gazeta, 2026-09-17
- [Interfax: Памфилова назвала чушью информацию о взломе ГАС "Выборы"](https://www.interfax.ru/russia/1116826) — Interfax, 2026-09-18
- [REN TV: Памфилова: более тысячи волн кибератак зафиксировали на избирательную систему](https://ren.tv/news/v-rossii/1460101-tsik-bolee-1-tys-voln-atak-zafiksirovano-na-izbiratelnuiu-infrastrukturu-rf) — REN TV, 2026-09-20
