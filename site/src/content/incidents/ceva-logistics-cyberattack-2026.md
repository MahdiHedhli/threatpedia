---
eventId: "TP-2026-0453"
title: "CEVA Logistics Cyberattack Disrupts European Retailers (2026)"
date: 2026-07-29
attackType: "Data Breach"
severity: "high"
sector: "Transportation"
geography: "Netherlands, Europe"
threatActor: "Unknown"
attributionConfidence: "A6"
reviewStatus: "draft_ai"
confidenceGrade: "B"
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs: []
tags:
  - "ceva-logistics"
  - "cma-cgm"
  - "logistics"
  - "retail"
  - "supply-chain"
  - "third-party-breach"
  - "data-breach"
  - "netherlands"
  - "bol"
  - "de-bijenkorf"
  - "valve"
sources:
  - url: "https://over.bol.com/en/news/security-incident-at-a-bol-logistics-warehousing-partner/"
    publisher: "bol"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-08-20"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://partnerplatform.bol.com/en/nadp/security-incident-logistics-partner-of-bol"
    publisher: "bol"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-08-20"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.aceandtate.com/us/security-incident"
    publisher: "Ace & Tate"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-09-14"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://techcrunch.com/2026/08/10/a-data-breach-at-shipping-giant-ceva-logistics-is-rippling-across-banks-retailers-steam-gamers-and-beyond/"
    publisher: "TechCrunch"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-10"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://bleepingcomputer.com/news/security/valve-notifies-steam-hardware-customers-of-a-data-breach"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-10"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://therecord.media/ceva-logistics-cyberattack-bol-steam-debijenkorf-ace-tate"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-11"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.accountant.nl/nieuws/2026/8/twaalf-meldingen-bij-autoriteit-persoonsgegevens-na-datalek-ceva/"
    publisher: "Accountant.nl"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-12"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bnr.nl/nieuws/tech-innovatie/10608544/ook-gegevens-van-personeel-ceva-logistics-gestolen-door-hackers"
    publisher: "BNR Nieuwsradio"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-19"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.ttm.nl/it/cybersecurity/ook-persoonsgegevens-ceva-medewerkers-buitgemaakt-bij-cyberaanval/178685/"
    publisher: "TTM"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-20"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.dutchitchannel.nl/news/758376/webshop-van-de-bijenkorf-weer-volledig-beschikbaar-na-cyberaanval-op-partner"
    publisher: "Dutch IT Channel"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-25"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.freightwaves.com/news/ceva-logistics-sued-over-theft-of-employee-records-during-data-breach"
    publisher: "FreightWaves"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-02"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.hartvannederland.nl/tech/nieuws/artikelen/bijenkorf-datalek-ceva"
    publisher: "Hart van Nederland"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-10"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.dutchitchannel.nl/news/757209/gestolen-klantgegevens-ceva-online-te-koop-aangeboden"
    publisher: "Dutch IT Channel"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-06"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.hartvannederland.nl/advies-en-tips/kopen-besparen/artikelen/bijenkorf-levertijd-bestelling-vertraging-datalek-ceva"
    publisher: "Hart van Nederland"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-10"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.hartvannederland.nl/advies-en-tips/waarschuwen/artikelen/datalek-bol-groter-klantgegevens-ceva"
    publisher: "Hart van Nederland"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-19"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1039"
    techniqueName: "Data from Network Shared Drive"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "TTM, citing information CEVA gave its staff, says an intruder reached the server that hosts a shared network drive with personnel files, and that data was copied and moved out."
---

## Summary

A cyberattack on CEVA Logistics disrupted eight warehouses in Europe in the summer of 2026 and exposed data about customers of several well-known brands. CEVA, which is owned by the French shipping group CMA CGM, stores and ships goods for other companies. Those hit include the Dutch web store bol, the department store De Bijenkorf, the eyewear chain Ace & Tate, the football club Ajax, the bank ING, and Valve, which sells Steam hardware.

Valve dates the attack to between July 29 and August 1. CEVA told affected customers on August 1.

**What was taken.** Ace & Tate says CEVA confirmed on September 10 that customers' personal data was accessed and copied. The data was mostly what is needed to deliver a parcel: names, addresses, phone numbers, email addresses, and order details. Records of current and former CEVA staff were copied as well, and some of those are far more sensitive.

**What is not known.** No one has published a total number of people affected. The attackers have not been named, and CEVA declined to tell TechCrunch whether it had received a ransom demand.

## Technical Analysis

CEVA has not explained how the attackers got in. Two parts of its systems are known to have been reached:

- **Order processing.** bol says two CEVA systems that handle orders for one of its distribution centers were affected. Ace & Tate also describes access to part of the systems that process its orders. Both say their own systems were not touched.
- **A shared network drive.** The trade publication TTM, citing information that CEVA gave its staff, says the attackers reached a server with a drive that came from CLS, a company CMA CGM bought in 2021. Several departments had saved personnel files there.

CEVA said the effect on operations was limited to eight warehouses and that no other systems worldwide were affected. It did not name the sites. bol named one of its own as Veerweg.

No source opened says that files were encrypted. Calling this a ransomware attack is not supported by what has been published.

## Attack Chain

### Stage 1: Entry

Not disclosed. Valve's dates suggest the attackers were active from July 29.

### Stage 2: Access to Client and Staff Data

The attackers reached order systems used for several clients and a server with staff files.

### Stage 3: Copying the Data

CEVA told staff that files were copied and moved to an outside location. It told Ace & Tate that customer data had been accessed and copied.

### Stage 4: Shutdown and Knock-On Effects

CEVA blocked the access. Clients stopped exchanging data with it and took products offline. Orders were delayed or canceled.

## Impact Assessment

### Customers of CEVA's Clients

| Company | What it said |
|---|---|
| bol | Names, addresses, email addresses, order and tracking details, and some phone numbers may have been accessed or copied. On August 19 it said more customer data was involved than first known. No payment data or passwords. |
| De Bijenkorf | Confirmed on September 10 that customers' personal data was accessed. Reported data: names, addresses, and phone numbers. |
| Ace & Tate | Contact, delivery, and order details, and possibly company names and VAT numbers of business customers. No prescription or payment data. |
| Valve | Names, addresses, phone numbers, email addresses, and the type and price of Steam hardware ordered in Europe. No payment data or passwords. |
| Ajax and ING | Shipping information of customers, according to TechCrunch |

None of these companies has given a number of customers. On August 12, the Dutch Data Protection Authority confirmed that 12 companies had reported possible leaks. It did not name them.

### CEVA Staff

The Dutch broadcaster BNR reported on August 19 that CEVA had told current and former staff that their data was copied. TTM says the files differ by person and may include salary and tax details, bank account numbers, copies of passports, and in some cases data about partners and children.

A former employee sued CEVA in a federal court in Texas in late August, seeking to represent a wider group. The suit claims that bank details and Social Security numbers were taken and that staff were not formally told. These are allegations, and no court has ruled on them.

### Deliveries

bol took the products stored at the affected site offline, including those of its selling partners, and began selling them again on August 20. Ace & Tate says CEVA's service resumed on August 27. On August 10, De Bijenkorf's website gave September 3 as the earliest delivery date. Its web store was fully available again by August 25.

### Was the Data Offered for Sale?

RTL Nieuws found customer data from CEVA for sale on the dark web, Dutch IT Channel reported on August 6. According to that report, CEVA had been hit in early May, and the attackers said they had taken a customer database then. CEVA said the data for sale was older and did not come from bol or De Bijenkorf. No source opened links the reported May attack to the one in late July. bol says it has found no sign of the data being offered, and Ace & Tate says CEVA's monitoring had found none either.

## Attribution

No group has been identified, and no source opened reports a claim of responsibility for this attack.

FreightWaves notes that a group called CoinbaseCartel was linked to an earlier ransomware attack on CEVA in September 2025. No source ties that group to the 2026 intrusion.

## Timeline

### 2026-07-29 — Attack Begins

Valve gives July 29 to August 1 as the period of the attack.

### 2026-08-01 — Clients Told

CEVA informs affected customers. Ace & Tate stops sharing data with CEVA the same day.

### 2026-08-03 — First Report to the Regulator

bol reports the incident to the Dutch Data Protection Authority. CEVA tells Ace & Tate that it cannot rule out that personal data was involved.

### 2026-08-05 — Customers Warned

bol informs customers and publishes a notice.

### 2026-08-07 — Valve Learns of the Breach

Valve learns that customer data was likely exposed. It has notified customers by August 10.

### 2026-08-19 — Wider Scope

bol tells customers that more data was involved than first known. BNR reports that staff data was also copied.

### 2026-08-20 — Gradual Restart

bol resumes sales from the affected site after CEVA confirms that the environment is safe.

### 2026-08 (late) — Lawsuit

A former employee files a proposed class action in Houston.

### 2026-09-10 — Copying Confirmed

CEVA tells Ace & Tate that customer data was accessed and copied. De Bijenkorf confirms that its customers are affected. Ace & Tate, which first emailed customers on August 6, contacts those affected again on September 14.

Searches on December 25, 2026, found no later statement from CEVA about the cause or the number of people affected.

## Remediation & Mitigation

CEVA says it blocked the access, brought in outside specialists, and is working with the authorities. Its clients paused data exchange until it was safe to resume.

**For customers.** The main risk is a fake delivery message that quotes a real order. Do not use links in unexpected messages about parcels, refunds, or customs fees. Open the shop's own site or app instead. Ace & Tate says there is no need to change passwords because of this incident, and bol says none were accessed.

**For CEVA staff, past and present.** Watch bank accounts and credit records, and be careful with calls or emails that quote personal details.

General lessons for companies that share data with a logistics provider:

- Send only the fields needed for delivery, and agree on a short time for keeping them. Valve says CEVA kept delivery records for up to 90 days.
- Know which provider systems hold your customers' data, so that you can say quickly who is affected.
- Have a way to cut the data link and move orders to another site.
- After buying a company, find and clear out old shared drives, especially those with staff records.

## Sources & References

- [bol: Security Incident at a bol Warehousing Partner](https://over.bol.com/en/news/security-incident-at-a-bol-logistics-warehousing-partner/) — bol, 2026-08-20
- [bol: Security incident at a logistics warehousing partner of bol](https://partnerplatform.bol.com/en/nadp/security-incident-logistics-partner-of-bol) — bol, 2026-08-20
- [Ace & Tate: Security incident at our logistics partner](https://www.aceandtate.com/us/security-incident) — Ace & Tate, 2026-09-14
- [TechCrunch: A data breach at shipping giant Ceva Logistics is rippling across banks, retailers, Steam gamers, and beyond](https://techcrunch.com/2026/08/10/a-data-breach-at-shipping-giant-ceva-logistics-is-rippling-across-banks-retailers-steam-gamers-and-beyond/) — TechCrunch, 2026-08-10
- [BleepingComputer: Valve notifies Steam hardware customers of a data breach](https://bleepingcomputer.com/news/security/valve-notifies-steam-hardware-customers-of-a-data-breach) — BleepingComputer, 2026-08-10
- [The Record: Cyberattack on logistics giant Ceva hits retailers and Steam customers across Europe](https://therecord.media/ceva-logistics-cyberattack-bol-steam-debijenkorf-ace-tate) — The Record, 2026-08-11
- [Accountant.nl: Twaalf meldingen bij Autoriteit Persoonsgegevens na datalek CEVA](https://www.accountant.nl/nieuws/2026/8/twaalf-meldingen-bij-autoriteit-persoonsgegevens-na-datalek-ceva/) — Accountant.nl, 2026-08-12
- [BNR Nieuwsradio: Ook gegevens van personeel Ceva Logistics gestolen door hackers](https://www.bnr.nl/nieuws/tech-innovatie/10608544/ook-gegevens-van-personeel-ceva-logistics-gestolen-door-hackers) — BNR Nieuwsradio, 2026-08-19
- [TTM: Ook persoonsgegevens Ceva-medewerkers buitgemaakt bij cyberaanval](https://www.ttm.nl/it/cybersecurity/ook-persoonsgegevens-ceva-medewerkers-buitgemaakt-bij-cyberaanval/178685/) — TTM, 2026-08-20
- [Dutch IT Channel: Webshop van de Bijenkorf weer volledig beschikbaar na cyberaanval op partner](https://www.dutchitchannel.nl/news/758376/webshop-van-de-bijenkorf-weer-volledig-beschikbaar-na-cyberaanval-op-partner) — Dutch IT Channel, 2026-08-25
- [FreightWaves: Ceva Logistics sued over theft of employee records during data breach](https://www.freightwaves.com/news/ceva-logistics-sued-over-theft-of-employee-records-during-data-breach) — FreightWaves, 2026-09-02
- [Hart van Nederland: Bijenkorf-klanten getroffen door datalek na cyberaanval](https://www.hartvannederland.nl/tech/nieuws/artikelen/bijenkorf-datalek-ceva) — Hart van Nederland, 2026-09-10
- [Dutch IT Channel: Gestolen klantgegevens CEVA online te koop aangeboden](https://www.dutchitchannel.nl/news/757209/gestolen-klantgegevens-ceva-online-te-koop-aangeboden) — Dutch IT Channel, 2026-08-06
- [Hart van Nederland: Problemen bij webshops na datalek: klanten wachten weken langer op pakket](https://www.hartvannederland.nl/advies-en-tips/kopen-besparen/artikelen/bijenkorf-levertijd-bestelling-vertraging-datalek-ceva) — Hart van Nederland, 2026-08-10
- [Hart van Nederland: Datalek bij Bol groter dan gedacht: meer klantgegevens betrokken](https://www.hartvannederland.nl/advies-en-tips/waarschuwen/artikelen/datalek-bol-groter-klantgegevens-ceva) — Hart van Nederland, 2026-08-19
