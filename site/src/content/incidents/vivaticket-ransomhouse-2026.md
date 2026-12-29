---
eventId: TP-2026-0018
title: Vivaticket Ransomware Attack Disrupts European Cultural Institutions
date: 2026-03-02
attackType: Ransomware
severity: high
sector: Retail & Consumer
geography: France
threatActor: RansomHouse (claimed)
attributionConfidence: A4
reviewStatus: draft_ai
confidenceGrade: C
generatedBy: dangermouse-bot
generatedDate: 2026-04-20
cves: []
relatedSlugs:
  - "cegedim-sante-health-breach-2026"
  - "die-linke-qilin-ransomware-2026"
tags:
  - "ransomware"
  - "ransomhouse"
  - "ticketing"
  - "france"
  - "museums"
  - "third-party-risk"
sources:
  - url: "https://www.museumaquariumdenancy.eu/details/news/billetterie-en-ligne-indisponible-2/"
    publisher: "Muséum-Aquarium de Nancy"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.lechotouristique.com/article/billetterie-les-monuments-nationaux-victimes-dune-cyberattaque"
    publisher: "L'Echo Touristique"
    publisherType: media
    reliability: R2
    publicationDate: "2026-03-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.lyonmag.com/article/150751/la-billetterie-des-musees-municipaux-de-lyon-victime-d-une-cyber-attaque"
    publisher: "Lyon Mag"
    publisherType: media
    reliability: R2
    publicationDate: "2026-03-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://frenchbreaches.com/blog/piratage-de-vivaticket-des-millions-dutilisateurs-potentiellement-exposes"
    publisher: "FrenchBreaches"
    publisherType: community
    reliability: R3
    publicationDate: "2026-03-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.tourmag.com/Centre-des-monuments-nationaux-l-e-billetterie-redemarre-progressivement_a130933.html"
    publisher: "TourMaG"
    publisherType: media
    reliability: R2
    publicationDate: "2026-03-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.alouette.fr/millions-personnes-touchees-piratage-billetterie-en-ligne"
    publisher: "Alouette"
    publisherType: media
    reliability: R2
    publicationDate: "2026-03-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.generation-nt.com/actualites/cyberattaque-vivaticket-musees-donnees-personnelles-ransomhouse-france-2072682"
    publisher: "Génération NT"
    publisherType: media
    reliability: R2
    publicationDate: "2026-03-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://actualitte.com/article/130017/usages-numeriques/cyberattaque-des-musees-et-institutions-culturelles-perturbes-dont-la-bnf"
    publisher: "ActuaLitté"
    publisherType: media
    reliability: R2
    publicationDate: "2026-03-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://skift.com/2026/03/26/ransomware-attack-hits-ticketing-system-used-by-major-museums-and-theme-parks/"
    publisher: "Skift"
    publisherType: media
    reliability: R2
    publicationDate: "2026-03-26"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cybernews.com/cybercrime/ransomware-attack-on-vivaticket-disrupts-louvre-and-major-european-museums/"
    publisher: "Cybernews"
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-04"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.techradar.com/pro/security/top-museums-hit-by-apparent-cyberattack-on-vivaticket-louvre-and-other-institutions-affected"
    publisher: "TechRadar"
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-06"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.cpomagazine.com/cyber-security/ransomware-attack-on-vivaticket-disrupts-online-bookings-at-european-museums-and-monuments/"
    publisher: "CPO Magazine"
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://frenchbreaches.com/alertes/irec-vivaticket-mr22cp2vuoe1ohqsoy"
    publisher: "FrenchBreaches"
    publisherType: community
    reliability: R3
    publicationDate: "2026-07-01"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1486"
    techniqueName: "Data Encrypted for Impact"
    tactic: "Impact"
    attack-version: "v19"
    confidence: probable
    evidence: "A Nancy museum notice says the March 2 ransomware attack encrypted data hosted by the ticketing provider, and Génération NT reported that Vivaticket servers were encrypted."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: possible
    evidence: "RansomHouse told Irec SAS to make contact or see its confidential data disclosed, according to Cybernews. No ransom amount has been published."
---

## Summary

On March 2, 2026, ransomware hit Vivaticket, a ticketing provider used by museums, monuments and leisure parks. Online ticket sales stopped at many French venues. Among those affected were sites run by the Centre des monuments nationaux (CMN), the Bibliothèque nationale de France (BnF), the Louvre-Lens and four municipal museums in Lyon.

Venues warned customers that account details such as names, email addresses and purchase histories may have been exposed. They said bank data was not affected because another provider handles payments. Accounts differ on whether data was taken: Lyon Mag reported that data held for the Lyon museums was stolen, while the CMN said in March that no exfiltration had been established.

RansomHouse claimed the attack and said it got in through Irec SAS, a French Vivaticket subsidiary. The entry method has not been published.

## Technical Analysis

Little technical detail is public. A notice from the Muséum-Aquarium de Nancy says Vivaticket, the ticketing provider for the Nancy metropolitan authority, suffered a ransomware attack on March 2 that encrypted the data it hosted. L'Echo Touristique quoted a CMN customer notice with the same date and description. Génération NT reported that the attackers encrypted Vivaticket's servers.

The link to Irec SAS comes from RansomHouse. Cybernews and TechRadar reported it as the group's claim. Alouette, a regional broadcaster, reported that Vivaticket France is based near Poitiers and that other subsidiaries in the group were not affected.

No source cited here gives the initial entry point, the malware used, how long the attackers were inside or any technical indicators.

## Attack Chain

### Stage 1: Initial Access

The method is not public. RansomHouse says the breach came through Irec SAS.

### Stage 2: Ransomware

Ransomware hit the ticketing provider on March 2. Online sales became unavailable at client venues.

### Stage 3: Extortion

RansomHouse told Irec SAS to make contact to avoid disclosure of confidential data and project documents. CPO Magazine reported in April that the ransom demand had not been disclosed.

## Impact Assessment

### Venues

Press reports put the number of affected organizations at about 3,500. They describe that figure differently. Cybernews wrote of 3,500 European museums and monuments, Skift of 3,500 partners, Génération NT of potentially 3,500 organizations in more than 50 countries, and CPO Magazine used a similar figure for Vivaticket's customer base. None of them presents it as a count of confirmed outages. Several reports say the platform handles about 850 million tickets a year, which describes its size and not the number of people exposed.

Reports also differ on the Louvre. Cybernews and others listed it among venues that lost secure online ticketing. The museum told ActuaLitté that its own ticketing was not directly affected, although some interfaces slowed down and some links were disabled.

France's culture ministry said each institution was still assessing the financial cost, according to Cybernews.

### Customer Data

- The CMN listed email address, purchase history, name, country, postal code and encrypted password as data that might be exposed.
- For the Lyon museums, Lyon Mag reported that names, postal addresses, email addresses, phone numbers, dates of birth or passwords were stolen. The city described the data as encrypted and hard to use.
- The BnF named last name, first name and email address.
- RansomHouse claims names, email addresses, purchase and reservation details, country, postal codes, account metadata and login times.

CPO Magazine reported that passwords were not exposed, which conflicts with the CMN and Lyon accounts.

The total number of people affected has not been published. Vivaticket said there was no evidence that financial data had been accessed, Cybernews reported.

On July 1, 2026, FrenchBreaches reported that someone on a cybercrime forum was offering about 148,000 contact records linked to one French client of Irec, and said they came from a RansomHouse leak. The seller's date for that leak, February 28, is earlier than the attack date the venues gave. FrenchBreaches had no confirmation from the companies named.

## Attribution

RansomHouse claimed responsibility on its leak site. FrenchBreaches added the claim to its coverage on March 13, and Cybernews and TechRadar reported it in April. No official source cited here has confirmed who was behind the attack.

ActuaLitté, citing Libération, reported that the Paris prosecutor's office opened an investigation and gave it to its cybercrime section and the gendarmerie's national cyber unit. Vivaticket said it was working with France's cybersecurity agency, ANSSI, and law enforcement, according to Cybernews.

## Timeline

### 2026-03-02 — Ransomware Attack

Vivaticket is hit by ransomware, according to notices from the CMN and the Nancy museum.

### 2026-03-08 — CMN Warning Reported

L'Echo Touristique reports that the CMN has told customers about the attack and the data that may be exposed.

### 2026-03-11 — Lyon Museums Affected

Lyon Mag reports that online sales are down at four municipal museums and that personal data was stolen.

### 2026-03-12 — CMN Sites Return

The CMN reopens its sites to the public, according to ActuaLitté. TourMaG reports that its ticketing site for trade customers returns on March 13, at first for undated tickets only.

### 2026-03-13 — RansomHouse Claim Reported

FrenchBreaches adds the group's claim and its reference to Irec SAS.

### 2026-03-16 — Complaint Reported

Alouette, citing La Nouvelle République, reports that Vivaticket has filed a complaint. It also says the company reportedly notified the data protection authority, CNIL.

### 2026-03-19 — BnF Still Offline

ActuaLitté reports that online booking at the BnF is still unavailable. The library says the CNIL, ANSSI and the culture ministry have been informed.

### 2026-04-04 — Some Outages Continue

Cybernews reports that some online ticketing remains unavailable.

### 2026-07-01 — Forum Sale Reported

FrenchBreaches reports the unconfirmed offer of about 148,000 contact records.

## Remediation & Mitigation

Vivaticket said it had taken steps to remove the threat, according to Alouette. No source cited here says when every client venue was back online or gives an account of the rebuild.

People who bought tickets online from an affected venue can take these steps:

- Change the ticketing account password, and change it anywhere else it was used.
- Treat messages about tickets, refunds or the breach with caution, and check them through the venue's own site.

Venues that rely on an outside ticketing provider can take these general precautions:

- Keep a tested way to sell and check tickets when the provider is down.
- Ask the provider which customer fields it stores and for how long, and remove what is not needed.
- Agree in the contract how quickly the provider must report an incident and what evidence it will share.

Correction, 2026-12-24: earlier text here gave a €5.2 million ransom demand, a figure of 10 to 15 million visitors, a 23-day outage, a named encryption tool and a step-by-step intrusion through Active Directory; these were removed because no source we could open supports them.

## Sources & References

- [Muséum-Aquarium de Nancy: Billetterie en ligne indisponible !](https://www.museumaquariumdenancy.eu/details/news/billetterie-en-ligne-indisponible-2/) — Muséum-Aquarium de Nancy, 2026-12-24
- [L'Echo Touristique: Billetterie : les monuments nationaux victimes d'une cyberattaque](https://www.lechotouristique.com/article/billetterie-les-monuments-nationaux-victimes-dune-cyberattaque) — L'Echo Touristique, 2026-03-08
- [Lyon Mag: La billetterie des musées municipaux de Lyon victime d'une cyber-attaque](https://www.lyonmag.com/article/150751/la-billetterie-des-musees-municipaux-de-lyon-victime-d-une-cyber-attaque) — Lyon Mag, 2026-03-11
- [FrenchBreaches: Piratage de Vivaticket : des millions d'utilisateurs potentiellement exposés](https://frenchbreaches.com/blog/piratage-de-vivaticket-des-millions-dutilisateurs-potentiellement-exposes) — FrenchBreaches, 2026-03-13
- [TourMaG: Centre des monuments nationaux : l'e-billetterie redémarre progressivement](https://www.tourmag.com/Centre-des-monuments-nationaux-l-e-billetterie-redemarre-progressivement_a130933.html) — TourMaG, 2026-03-16
- [Alouette: Des millions de personnes pourraient être touchées par le piratage d'une billetterie en ligne](https://www.alouette.fr/millions-personnes-touchees-piratage-billetterie-en-ligne) — Alouette, 2026-03-16
- [Génération NT: Une cyberattaque paralyse des milliers de billetteries de musées en France](https://www.generation-nt.com/actualites/cyberattaque-vivaticket-musees-donnees-personnelles-ransomhouse-france-2072682) — Génération NT, 2026-03-18
- [ActuaLitté: Cyberattaque : des musées et institutions culturelles perturbés, dont la BnF](https://actualitte.com/article/130017/usages-numeriques/cyberattaque-des-musees-et-institutions-culturelles-perturbes-dont-la-bnf) — ActuaLitté, 2026-03-19
- [Skift: Ransomware Attack Hits Ticketing System Used by Major Museums and Theme Parks](https://skift.com/2026/03/26/ransomware-attack-hits-ticketing-system-used-by-major-museums-and-theme-parks/) — Skift, 2026-03-26
- [Cybernews: Ransomware attack on Vivaticket disrupts Louvre and major European museums](https://cybernews.com/cybercrime/ransomware-attack-on-vivaticket-disrupts-louvre-and-major-european-museums/) — Cybernews, 2026-04-04
- [TechRadar: Top museums hit by apparent cyberattack on Vivaticket — Louvre and other institutions affected](https://www.techradar.com/pro/security/top-museums-hit-by-apparent-cyberattack-on-vivaticket-louvre-and-other-institutions-affected) — TechRadar, 2026-04-06
- [CPO Magazine: Ransomware Attack on Vivaticket Disrupts Online Bookings at European Museums and Monuments](https://www.cpomagazine.com/cyber-security/ransomware-attack-on-vivaticket-disrupts-online-bookings-at-european-museums-and-monuments/) — CPO Magazine, 2026-04-10
- [FrenchBreaches: Vivaticket : une fuite de données expose les informations de près de 148 000 clients](https://frenchbreaches.com/alertes/irec-vivaticket-mr22cp2vuoe1ohqsoy) — FrenchBreaches, 2026-07-01
