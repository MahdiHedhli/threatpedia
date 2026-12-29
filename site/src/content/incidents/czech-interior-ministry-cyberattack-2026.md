---
eventId: "TP-2026-0502"
title: "Czech Interior Ministry Cyberattack and National E-Government Outage (December 2026)"
date: 2026-12-10
attackType: "Unauthorized Access"
severity: high
sector: "Government"
geography: "Czech Republic"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "orlen-tauron-cyberattacks-2026"
tags:
  - "czech-republic"
  - "interior-ministry"
  - "government"
  - "e-government"
  - "service-outage"
  - "valid-accounts"
  - "network-segmentation"
  - "nukib"
sources:
  - url: "https://vlada.gov.cz/cz/media-centrum/aktualne/vlada-se-zabyvala-rozsahlym-kybernetickym-utokem-na-statni-systemy-a-schvalila-zakaz-prodeje-kratomu-230654/"
    publisher: "Government of the Czech Republic"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-14"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://vlada.gov.cz/cz/media-centrum/aktualne/bezpecnostni-rada-statu-se-zabyvala-kybernetickym-utokem-na-systemy-ministerstva-vnitra-230699/"
    publisher: "Government of the Czech Republic"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-15"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://vlada.gov.cz/cz/media-centrum/aktualne/na-reseni-dusledku-kybernetickeho-utoku-na-systemy-statu-se-budou-podilet-i-armadni-specialiste--rozhodla-vlada-230827"
    publisher: "Government of the Czech Republic"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://ct24.ceskatelevize.cz/clanek/domaci/weby-resortu-vnitra-po-kyberutoku-stale-nefunguji-lide-si-nevyridi-prukazy-380392"
    publisher: "Czech Television (ČT24)"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-11"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://therecord.media/cyberattack-hits-czech-interior-ministry"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-11"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.ceskenoviny.cz/zpravy/2915624"
    publisher: "Czech News Agency (ČTK)"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-14"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.isvs.cz/kyberutok-na-ministerstvo-vnitra-technicky-souhrn/"
    publisher: "ISVS.CZ"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-15"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.novinky.cz/clanek/domaci-kyberutok-prisel-od-odboroveho-svazu-policie-40614004"
    publisher: "Novinky.cz"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-15"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://therecord.media/czech-republic-cyberattack-babis"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-16"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://ct24.ceskatelevize.cz/clanek/domaci/obnoveni-vnitrnich-systemu-vnitra-po-kyberutoku-potrva-tydny-az-mesice-uvedl-metnar-380585"
    publisher: "Czech Television (ČT24)"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-18"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.ceskenoviny.cz/zpravy/2918344"
    publisher: "Czech News Agency (ČTK)"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://ct24.ceskatelevize.cz/clanek/domaci/vlada-odvolala-sefa-nukibu-kintra-pisi-seznam-zpravy-380656"
    publisher: "Czech Television (ČT24)"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.ceskenoviny.cz/zpravy/2915194"
    publisher: "Czech News Agency (ČTK)"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-14"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://forbes.cz/stat-na-hrane-paralyzy-otazky-a-odpovedi-k-utoku-na-systemy-vnitra/"
    publisher: "Forbes Česko"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-17"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: probable
    evidence: "Ministry officials said the attacker used a dormant account tied to a police union application, with a password unchanged since 2014. The investigation is not finished."
---

## Summary

On December 10, 2026, the Czech Interior Ministry detected an attack on its systems and disconnected its whole network from the internet. The shutdown stopped the issuing of identity cards, passports, and driver's licenses and took national online services offline. The most important public services returned within about four days. Internal systems and services for foreign residents were still limited on December 21.

Officials said the attacker probably entered through a police union's application that was reachable from the internet and ran inside police infrastructure. They said a dormant account with a password unchanged since 2014 was used. They also see signs of a link to an earlier intrusion that lasted from October 2023 to February 2025.

No attacker had been named as of December 25, 2026. Officials have made different statements about data, and none has confirmed a theft. The government has since assigned up to 70 military specialists to the recovery and dismissed the head of the national cybersecurity agency, NÚKIB.

## Technical Analysis

The technical account comes mainly from ministry officials at press conferences. The criminal investigation is open, and the ministry has withheld details of the method and of any movement through the network.

**Entry point.** First Deputy Interior Minister Lukáš Klučka said on December 14 that the attack came through a trade union's internet-facing application. Interior Minister Lubomír Metnar later named the organization as the Independent Trade Union of the Police of the Czech Republic (NOS PČR) and described the account as an inactive administrator account. It had last been used in August 2025. The Czech-Moravian Confederation of Trade Unions objected to the ministry's first, vaguer account, saying it cast suspicion on unions in general.

**Earlier intrusion.** Klučka said an attacker was in the ministry's network unnoticed from October 2023 until February 2025, and that this was confirmed in June 2025. The ministry then kept activity logs for only three months, so it cannot reconstruct most of that period. Officials believe the two events may be related but have not published evidence.

**Network design.** The ministry's network was not divided into separate zones. Disconnecting it therefore stopped many services at once, including the population register, the issuing of documents, and the Czech POINT public counters, according to ISVS.CZ.

**What is not known.** Officials declined to say whether ransomware was involved. Klučka said the volume and speed of the activity were exceptional, but that investigators had found no evidence of autonomous AI tools. The attack came two days after Microsoft fixed [NemesIIS](/zero-days/microsoft-dotnet-framework-cve-2026-142748/), a flaw in its web server software. ISVS.CZ, which covers Czech government IT, says any connection is unconfirmed and that the ministry's own account does not mention it.

## Attack Chain

### Stage 1: Access through a union application

According to the ministry, the attacker used a dormant account linked to the union's application, which ran on a virtual server in police infrastructure.

### Stage 2: Activity inside the network

Officials described a very large number of operations in a short time. They have not said which systems were entered. Klučka said the basic registers and administrative systems that went offline were not directly targeted.

### Stage 3: Detection and disconnection

The ministry detected the activity on the afternoon of December 10 and cut its network off from the internet. The outage that the public saw was caused mainly by this decision.

## Impact Assessment

**Public services.** On December 11, people could not apply for identity cards, passports, or driver's licenses, and the ministry's immigration offices were closed. The Citizen Portal, the Public Administration Portal, and the eDoklady digital identity app were unavailable. Emergency lines and police operations continued to work.

**Internal systems.** The government said on December 15 that the attack had damaged the ministry's internal network. On December 18, Metnar said the financial, records, and personnel systems were running in a provisional mode and that 3,500 computers were being checked and cleaned. The minister expected a full return of internal systems to take from weeks to a few months. A completely new network is being built, and no completion date was given.

**Foreign residents.** Residence services had the longest disruption. As of December 21, three temporary offices in Prague, Brno, and Plzeň handled urgent cases only, and deadlines were paused for applications that need a visit in person.

**Data.** The statements are not consistent:

- December 11: Metnar said data had probably not leaked.
- Around December 12: Klučka said at a Saturday briefing that the ministry had no confirmation that sensitive information had leaked, according to Forbes Česko.
- December 15: Klučka said data may have been extracted, but that it was not known what, if anything, was taken.
- December 18: Metnar told a parliamentary committee that experts had given no indication of a leak from the ministry. The minister did not speak for the union.

The union said that police IT staff had warned it on December 14 that personal data in its membership database may have been at risk. It said it was reporting this to the data protection office.

**Political effects.** Prime Minister Andrej Babiš called the case a systemic failure and said the state had been hours away from paralysis. On December 21 the government dismissed NÚKIB director Lukáš Kintr and put deputy director Tomáš Krejčí in charge. Kintr disputed the reasons and said that both the current and the former interior minister had been warned about poorly separated networks. On December 14, the NÚKIB director had said that the agency does not operate the ministries' information systems.

## Attribution

The attacker is unknown. Metnar said on December 14 that it was not yet possible to confirm whether the attack came from China or Russia. No official statement found by December 25 names a state, group, or person. ČT24 reported on December 18 that investigators could not yet say whether the attacker was an insider or an outsider.

Three other events should be kept separate:

- **Citizen Portal defacement, November 29, 2026.** An intrusion into the portal's publishing system led to a shutdown, and services began to return on December 1. The Record reports that a message on the site used a variation of the name "Gothic Panda," a label for a China-linked espionage group. No connection to that group is confirmed, and it is not known whether this event and the December attack are related.
- **Outages at the electronic prescription system and Prague's parking system, December 11.** Metnar said these were unrelated.
- **[Attacks on Orlen and Tauron](/incidents/orlen-tauron-cyberattacks-2026/).** Babiš cited Orlen on December 21 as another recent victim, not as part of this incident.

## Timeline

### 2023-10 - Earlier intrusion begins

Officials later dated the start of an undetected intrusion into the ministry's network to October 2023.

### 2025-02 - First signs found

The earlier activity was noticed in February 2025 and confirmed in June 2025. The ministry made it public in July 2025.

### 2026-12-10 - Attack detected and network disconnected

The ministry detected the attack in the afternoon and announced emergency measures that evening.

### 2026-12-11 - Services suspended, first systems return

Document services and several online portals were down. Basic registers came back overnight, and the national electronic identity system returned in the morning.

### 2026-12-12 - Population and document systems restored

The population register and the systems for identity cards, passports, and driver's licenses were working again.

### 2026-12-14 - Entry point described

The cabinet discussed the attack. That evening the ministry described the likely route through a union application and said that services for citizens were working.

### 2026-12-15 - State Security Council meets

The council discussed the attack and NÚKIB's role. Klučka said that some data may have been extracted.

### 2026-12-18 - Months of recovery expected

Metnar said there was no indication that ministry data had leaked and that restoring the internal systems would take from weeks to a few months.

### 2026-12-21 - Military support and dismissal

The government approved up to 70 military specialists until March 31, 2027, dismissed Kintr, and announced 60 new expert posts at NÚKIB.

## Remediation & Mitigation

The ministry is building a new network instead of returning the old one to full use. The government wants NÚKIB to move from coordination toward inspection and enforcement, with the power to issue fines.

The following steps are general advice based on the weaknesses that officials described:

- List every application in your network, including those run by unions, contractors, and other third parties, and check which ones face the internet.
- Disable accounts that are not in use, set limits on password age, and require multi-factor authentication for all remote and administrator access.
- Alert when a dormant account becomes active again.
- Divide networks so that one part can be isolated without stopping unrelated services. Keep hosted third-party applications away from core systems.
- Store security logs away from the systems they describe, and keep them long enough to investigate an intrusion found a year later.
- After a long intrusion, consider rebuilding from clean systems. Resetting passwords alone may leave other access in place.
- Prepare and test manual procedures for essential public services.

## Sources & References

- [Government of the Czech Republic: Vláda se zabývala rozsáhlým kybernetickým útokem na státní systémy a schválila zákaz prodeje kratomu](https://vlada.gov.cz/cz/media-centrum/aktualne/vlada-se-zabyvala-rozsahlym-kybernetickym-utokem-na-statni-systemy-a-schvalila-zakaz-prodeje-kratomu-230654/) — Government of the Czech Republic, 2026-12-14
- [Government of the Czech Republic: Bezpečnostní rada státu se zabývala kybernetickým útokem na systémy Ministerstva vnitra](https://vlada.gov.cz/cz/media-centrum/aktualne/bezpecnostni-rada-statu-se-zabyvala-kybernetickym-utokem-na-systemy-ministerstva-vnitra-230699/) — Government of the Czech Republic, 2026-12-15
- [Government of the Czech Republic: Na řešení důsledků kybernetického útoku na systémy státu se budou podílet i armádní specialisté, rozhodla vláda](https://vlada.gov.cz/cz/media-centrum/aktualne/na-reseni-dusledku-kybernetickeho-utoku-na-systemy-statu-se-budou-podilet-i-armadni-specialiste--rozhodla-vlada-230827) — Government of the Czech Republic, 2026-12-21
- [Czech Television (ČT24): Vnitro po kyberútoku zprovoznilo základní registry, nefunguje vydávání dokladů](https://ct24.ceskatelevize.cz/clanek/domaci/weby-resortu-vnitra-po-kyberutoku-stale-nefunguji-lide-si-nevyridi-prukazy-380392) — Czech Television (ČT24), 2026-12-11
- [The Record: Cyberattack on Czech Interior Ministry disrupts public services nationwide](https://therecord.media/cyberattack-hits-czech-interior-ministry) — The Record, 2026-12-11
- [Czech News Agency (ČTK): Kyberútok na MV přišel přes aplikaci odborového svazu](https://www.ceskenoviny.cz/zpravy/2915624) — Czech News Agency (ČTK), 2026-12-14
- [ISVS.CZ: Kyberútok na ministerstvo vnitra: co víme o průniku, odstávce a obnově](https://www.isvs.cz/kyberutok-na-ministerstvo-vnitra-technicky-souhrn/) — ISVS.CZ, 2026-12-15
- [Novinky.cz: Kyberútok přišel přes odborový svaz policie](https://www.novinky.cz/clanek/domaci-kyberutok-prisel-od-odboroveho-svazu-policie-40614004) — Novinky.cz, 2026-12-15
- [The Record: Czech PM blames years of security failures for Interior Ministry cyberattack](https://therecord.media/czech-republic-cyberattack-babis) — The Record, 2026-12-16
- [Czech Television (ČT24): Obnovení vnitřních systémů vnitra po kyberútoku potrvá týdny až měsíce, uvedl Metnar](https://ct24.ceskatelevize.cz/clanek/domaci/obnoveni-vnitrnich-systemu-vnitra-po-kyberutoku-potrva-tydny-az-mesice-uvedl-metnar-380585) — Czech Television (ČT24), 2026-12-18
- [Czech News Agency (ČTK): Vnitro: Pro cizince jsou otevřeny tři pobočky, informace k volbám jsou na webu](https://www.ceskenoviny.cz/zpravy/2918344) — Czech News Agency (ČTK), 2026-12-21
- [Czech Television (ČT24): Vláda odvolala šéfa NÚKIBu Kintra, schválila pomoc vojáků po kyberútoku](https://ct24.ceskatelevize.cz/clanek/domaci/vlada-odvolala-sefa-nukibu-kintra-pisi-seznam-zpravy-380656) — Czech Television (ČT24), 2026-12-21
- [Czech News Agency (ČTK): Ředitel NÚKIB se ohradil proti Babišově kritice, výroky označil za zavádějící](https://www.ceskenoviny.cz/zpravy/2915194) — Czech News Agency (ČTK), 2026-12-14
- [Forbes Česko: Stát na hraně paralýzy. Otázky a odpovědi k útoku na systémy vnitra](https://forbes.cz/stat-na-hrane-paralyzy-otazky-a-odpovedi-k-utoku-na-systemy-vnitra/) — Forbes Česko, 2026-12-17
