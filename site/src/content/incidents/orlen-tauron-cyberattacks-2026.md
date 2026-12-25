---
eventId: "TP-2026-0416"
title: "Orlen and Tauron Cyberattacks, December 2026"
date: 2026-12-17
attackType: "Ransomware / Operational Disruption"
severity: high
sector: "Energy & Utilities"
geography: "Poland, Lithuania, Slovakia, Czech Republic"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-24
cves: []
relatedSlugs:
  - "mydr-poland-medical-platform-breach-2026"
tags:
  - "orlen"
  - "tauron"
  - "poland"
  - "energy"
  - "ransomware"
  - "fuel-retail"
  - "data-breach"
  - "critical-infrastructure"
  - "customer-data"
sources:
  - url: "https://media.tauron.pl/pr/881766/informacja-dotyczaca-incydentu-bezpieczenstwa-danych-w-tauron-sprzedaz-i-tauron-sprzedaz-gze"
    publisher: "Tauron"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://media.tauron.pl/pr/882086/aktualizacja-dotyczaca-incydentu-bezpieczenstwa-danych-w-tauron-sprzedaz-i-tauron-sprzedaz-gze"
    publisher: "Tauron"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-23"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://therecord.media/poland-orlen-tauron-cyber-incidents-disruptions"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cyberdefence24.pl/cyberbezpieczenstwo/cyberataki/orlen-padl-ofiara-ataku-ransomware-gawkowski-potwierdza"
    publisher: "CyberDefence24"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://tvn24.pl/biznes/moto/orlen-po-cyberataku-nowy-komunikat-st9396078"
    publisher: "TVN24"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://energetyka24.com/gospodarka/spolki/cyberataki-na-orlen-i-tauron-co-juz-wiemy-okup-niszczycielski-kod-i-stan-po-czarnym-czwartku"
    publisher: "Energetyka24"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://strefabiznesu.pl/cyberatak-na-tauron-hakerzy-zadaja-okupu-spolka-nie-zamierza-placic/ar/c3p2-29624115"
    publisher: "Strefa Biznesu"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://tvn24.pl/biznes/z-kraju/cyberatak-na-orlen-wiceminister-cyfryzacji-zniszczen-nie-ma-dane-zostaly-odzyskane-st9397201"
    publisher: "TVN24"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://energetyka24.com/gospodarka/spolki/atak-na-orlen-mial-zniszczyc-w-tauronie-chodzilo-o-okup-wiceminister-wskazuje-na-rosje"
    publisher: "Energetyka24"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.helpnetsecurity.com/2026/12/21/poland-energy-companies-cyberattacks-orlen-tauron/"
    publisher: "Help Net Security"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cyberdefence24.pl/polityka-i-prawo/polska/rzad-reaguje-na-cyberataki-19-rekomendacji-dla-panstwowych-spolek"
    publisher: "CyberDefence24"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.rp.pl/bezpieczenstwo/art45673551-polska-energetyka-po-fali-cyberatakow-nie-wszystkie-systemy-juz-dzialaja"
    publisher: "Rzeczpospolita"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-22"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://warszawa.eska.pl/cyberatak-na-tauron-dane-miliona-klientow-moga-trafic-w-rece-hakerow-aa-j9Q1-87L9-onNJ.html"
    publisher: "Radio ESKA"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-24"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1486"
    techniqueName: "Data Encrypted for Impact"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Deputy Digital Affairs Minister Dariusz Standerski said on December 19, 2026 that data at Tauron was encrypted and a ransom demanded. Digital Affairs Minister Krzysztof Gawkowski said that ransomware was used against Orlen."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: probable
    evidence: "Standerski said the attackers on Tauron demanded payment for decryption. Tauron's own statements do not mention a demand."
---

## Summary

Two of Poland's largest state-controlled energy companies disclosed cyberattacks on the same day, December 17, 2026. Fuel and oil group Orlen shut down some of its systems, which disrupted card payments, fuel depots, and retail networks in several countries. Electricity supplier Tauron said that an intruder may have obtained personal data from a large part of its retail customer base.

Digital Affairs Minister Krzysztof Gawkowski said on December 18 that the attackers on Orlen used ransomware. His deputy, Dariusz Standerski, said a day later that the aim at Orlen was destruction and not money, that no lasting damage was done, and that the attack on Tauron was a separate case of encryption and extortion. Orlen had reopened all its fuel depots by the evening of December 18, but its chief executive said on December 22 that the group was not yet back to full capacity. Tauron began notifying affected customers individually on December 23 and has not said how many there are.

No one had been officially named as responsible for either attack in the sources reviewed, the latest of which date from December 24, 2026. The investigations are continuing, and details may change.

## Technical Analysis

**Orlen.** Energetyka24 reported that the attack began before noon on December 17 and that Orlen responded by shutting down part of its systems as a precaution. Transaction, logistics, and trading systems were affected. It is not clear how much of the disruption came from malware and how much from the shutdown. Refineries and power plants kept running.

Gawkowski, citing preliminary findings, described the malware as ransomware. Standerski said on December 19 that the attackers had wanted to cause as much destruction as possible, but that no damage resulted and system data was recovered. No technical report explaining how those two descriptions fit together had been published in the sources reviewed.

**Tauron.** The company says the incident concerns IT systems used by two retail subsidiaries, Tauron Sprzedaż and Tauron Sprzedaż GZE. Its first statement spoke of possible unauthorized access. The December 23 update lists the kinds of data involved and says that notices are being sent. Neither statement mentions encryption, malware, or a ransom. On December 18 The Record reported that Gawkowski had not confirmed ransomware at Tauron. On December 19 Standerski said that data had been encrypted and that the attackers wanted payment to decrypt it.

**What is not public.** Neither company has explained how the intruders got in. No malware family, vulnerability, or technical indicator had been officially released in the sources reviewed.

## Attack Chain

### Stage 1: Initial access

The entry point is unknown for both companies.

### Stage 2: Attack on Orlen's business systems

Attackers deployed what the digital affairs minister called ransomware. Orlen isolated or shut down systems that support payments, logistics, and trading.

### Stage 3: Access to Tauron's customer data

An unauthorized party reached systems used by Tauron's retail companies and obtained customer data. Tauron restricted some system functions to contain the incident.

### Stage 4: Encryption and extortion at Tauron

According to Standerski, data at Tauron was encrypted and a ransom was demanded. Strefa Biznesu, citing unnamed sources, reported that the company did not intend to pay. No amount, deadline, or group name was given.

These stages summarize two separate incidents and do not imply that one group carried out both.

## Impact Assessment

**Orlen's operations.** Orlen runs about 3,500 fuel stations in seven countries. The reported effects were:

- **Poland:** problems with card payments, interrupted fuel deliveries from depots, a halt to Orlen's gas trading on the Polish Power Exchange, and delays in refueling aircraft at Warsaw Chopin Airport
- **Lithuania:** all 30 stations closed, with seven open again on the morning of December 18
- **Slovakia:** about 100 stations closed on December 17 and not yet reopened when Energetyka24 reported the next day
- **Czech Republic:** limits on wholesale orders and deliveries at Orlen Unipetrol, with no retail fuel shortage reported

Orlen said on December 18 that all depots were working and that stations accepted cards. On December 22, chief executive Ireneusz Fąfara said the group had not reached full capacity. He expected recovery work to take at least several weeks and was not certain that every station in Slovakia had reopened.

No theft of Orlen customer data had been confirmed in the sources reviewed.

**Tauron's customers.** As of December 23, Tauron says the breach covers identification, contact, and billing data, along with correspondence with the company. It says passwords to the Mój TAURON customer portal and the bank account numbers that customers pay from were not affected.

The public statement does not itemize the fields. Radio ESKA, describing the notice sent to customers, lists names, PESEL national identification numbers, customer numbers, and portal user names, along with phone numbers, email addresses, and postal addresses where customers had provided them. It also lists billing data: amounts due, payment deadlines, and the individual account numbers assigned for paying Tauron.

Tauron serves nearly 6 million customers. That is its total customer base, not a count of victims. The company has not published one.

Some customer services, including the e-Licznik metering app, were still limited when Rzeczpospolita reported on December 22. Gawkowski said that the incident did not threaten the operation of the Tauron group.

**The wider sector.** Grid operator PSE also reported a cyberattack that took its corporate website offline on December 21. PSE said that its operational systems and its data site for market participants were not disrupted. The sources reviewed do not connect that attack to Orlen or Tauron.

## Attribution

Responsibility had not been officially established for either incident as of December 24, 2026. Officials have given different signals about Orlen:

- Energy Minister Miłosz Motyka relayed the company's view that Russia was the most likely source. An Orlen spokesperson told Reuters that the attack probably came from the East.
- On December 18, Gawkowski declined to name anyone. He cautioned against assuming that Russia is behind every attack and said that investigators had to rule out a false trail.
- On December 19, Standerski said the method, complexity, and aim could point to Russian services and that these were not ordinary cybercriminals. He added that he could not say who was responsible and that the security services would decide.

On Tauron, Standerski described a financial motive. He said the two attacks were unrelated and differed in aim and complexity. Government spokesperson Adam Szłapka had earlier said that authorities had no information linking them.

The attacks came in the same week that Poland's Foreign Ministry blamed a unit of Russia's Federal Security Service for destructive attacks on Polish energy sites on December 29, 2025. The Record reported that authorities had not linked the new incidents to those earlier attacks.

## Timeline

### 2026-12-17 — Orlen and Tauron disclose incidents

Orlen reports a serious cyberattack after systems fail or are shut down. Tauron announces possible unauthorized access to customer data. Both receive support from state security and police cyber units.

### 2026-12-18 — Ransomware confirmed by minister

Gawkowski says that ransomware was used against Orlen. Media report a ransom demand to Tauron, citing unnamed sources. Orlen announces in the evening that all its fuel depots are working.

### 2026-12-19 — Deputy minister separates the two attacks

Standerski says the attack on Orlen was meant to destroy, that system data was recovered, and that Tauron faced encryption and a ransom demand.

### 2026-12-21 — Government meets state companies

The Ministry of State Assets issues 19 recommendations on cyber resilience to state-controlled companies.

### 2026-12-22 — Recovery still under way

Orlen's chief executive says the group is not yet at full capacity.

### 2026-12-23 — Tauron updates customers

Tauron lists the categories of data involved and starts sending individual notices. It says it is watching for signs that the data has been published.

## Remediation & Mitigation

Tauron says it has acted to stop further unauthorized access, brought in outside specialists, and reported the incident to CSIRT NASK, the data protection authority UODO, and law enforcement. The security service ABW and the police cybercrime bureau CBZC assisted both companies.

Tauron advises its customers to:

- Restrict the use of their PESEL national identification number, which is free through the mObywatel app or at a municipal office.
- Be cautious with unexpected texts, emails, and calls.
- Refuse requests for passwords, authorization codes, or banking details from anyone claiming to act for Tauron.
- Check suspicious information through the company's official channels.

The contents of the government's 19 recommendations were not described in the sources reviewed. As general practice, energy and fuel companies can:

- Separate payment, logistics, and customer systems from refinery and generation control systems.
- Rehearse manual or offline procedures for depots and stations, so that a precautionary shutdown does not stop sales.
- Keep offline backups of order, billing, and identity systems, and test how long a full restoration takes.
- Limit bulk exports from customer databases and alert on unusual volumes.

## Sources & References

- [Tauron: Informacja dotycząca incydentu bezpieczeństwa danych w TAURON Sprzedaż i TAURON Sprzedaż GZE](https://media.tauron.pl/pr/881766/informacja-dotyczaca-incydentu-bezpieczenstwa-danych-w-tauron-sprzedaz-i-tauron-sprzedaz-gze) — Tauron, 2026-12-17
- [Tauron: Aktualizacja dotycząca incydentu bezpieczeństwa danych w TAURON Sprzedaż i TAURON Sprzedaż GZE](https://media.tauron.pl/pr/882086/aktualizacja-dotyczaca-incydentu-bezpieczenstwa-danych-w-tauron-sprzedaz-i-tauron-sprzedaz-gze) — Tauron, 2026-12-23
- [The Record: Polish energy giants report cyberattacks, warn of service disruptions, possible data theft](https://therecord.media/poland-orlen-tauron-cyber-incidents-disruptions) — The Record, 2026-12-18
- [CyberDefence24: Orlen padł ofiarą ataku ransomware. Gawkowski potwierdza](https://cyberdefence24.pl/cyberbezpieczenstwo/cyberataki/orlen-padl-ofiara-ataku-ransomware-gawkowski-potwierdza) — CyberDefence24, 2026-12-18
- [TVN24: Orlen po cyberataku. Nowy komunikat](https://tvn24.pl/biznes/moto/orlen-po-cyberataku-nowy-komunikat-st9396078) — TVN24, 2026-12-18
- [Energetyka24: Cyberataki na Orlen i Tauron – co już wiemy? Okup, niszczycielski kod i stan po „czarnym czwartku”](https://energetyka24.com/gospodarka/spolki/cyberataki-na-orlen-i-tauron-co-juz-wiemy-okup-niszczycielski-kod-i-stan-po-czarnym-czwartku) — Energetyka24, 2026-12-18
- [Strefa Biznesu: Cyberatak na Tauron. Hakerzy żądają okupu. Spółka nie zamierza płacić](https://strefabiznesu.pl/cyberatak-na-tauron-hakerzy-zadaja-okupu-spolka-nie-zamierza-placic/ar/c3p2-29624115) — Strefa Biznesu, 2026-12-18
- [TVN24: Cyberatak na Orlen. Wiceminister: zniszczeń nie ma, dane zostały odzyskane](https://tvn24.pl/biznes/z-kraju/cyberatak-na-orlen-wiceminister-cyfryzacji-zniszczen-nie-ma-dane-zostaly-odzyskane-st9397201) — TVN24, 2026-12-20
- [Energetyka24: Atak na Orlen miał zniszczyć, w Tauronie chodziło o okup. Wiceminister wskazuje na Rosję](https://energetyka24.com/gospodarka/spolki/atak-na-orlen-mial-zniszczyc-w-tauronie-chodzilo-o-okup-wiceminister-wskazuje-na-rosje) — Energetyka24, 2026-12-20
- [Help Net Security: Cyberattacks hit two Polish energy firms, causing service disruptions and possible data theft](https://www.helpnetsecurity.com/2026/12/21/poland-energy-companies-cyberattacks-orlen-tauron/) — Help Net Security, 2026-12-21
- [CyberDefence24: Rząd reaguje na cyberataki. 19 rekomendacji dla państwowych spółek](https://cyberdefence24.pl/polityka-i-prawo/polska/rzad-reaguje-na-cyberataki-19-rekomendacji-dla-panstwowych-spolek) — CyberDefence24, 2026-12-21
- [Rzeczpospolita: Polska energetyka po fali cyberataków. Nie wszystkie systemy już działają](https://www.rp.pl/bezpieczenstwo/art45673551-polska-energetyka-po-fali-cyberatakow-nie-wszystkie-systemy-juz-dzialaja) — Rzeczpospolita, 2026-12-22
- [Radio ESKA: Hakerzy zaatakowali Tauron! Wyciekły PESEL-e, adresy i dane klientów. Spółka ostrzega](https://warszawa.eska.pl/cyberatak-na-tauron-dane-miliona-klientow-moga-trafic-w-rece-hakerow-aa-j9Q1-87L9-onNJ.html) — Radio ESKA, 2026-12-24
