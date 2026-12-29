---
eventId: "TP-2026-0439"
title: "Yotpo Breach Exposes Shopper Data from Retailers Worldwide (December 2026)"
date: 2026-12-10
attackType: "Data Breach"
severity: high
sector: "Retail & Consumer"
geography: "Global"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs: []
tags:
  - "yotpo"
  - "retail"
  - "e-commerce"
  - "third-party-risk"
  - "data-breach"
  - "casio"
  - "barnes-and-noble"
  - "ikea"
  - "coop-norway"
  - "phishing"
sources:
  - url: "https://www.yotpo.com/blog/notice-of-security-incident/"
    publisher: "Yotpo"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-14"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.casio.co.jp/release/2026/1222-yotpo/"
    publisher: "Casio"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://us.lumene.com/pages/security-incident-at-our-service-provider-yotpo"
    publisher: "Lumene"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-14"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.calcalistech.com/ctechnews/article/esivr5cyu"
    publisher: "CTech by Calcalist"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-15"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/barnes-and-noble-discloses-data-breach-exposing-customer-info/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-15"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/casio-says-yotpo-breach-exposed-135-million-customer-records/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.abc.net.au/news/2026-12-17/yotpo-data-breach-hits-major-retailers-kathmandu-ripcurl/107511614"
    publisher: "ABC News (Australia)"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-17"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://decrypt.co/385337/ledger-customer-data-exposed-bitcoin-wallet-yotpo-breach"
    publisher: "Decrypt"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-17"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://therecord.media/british-brands-report-wave-of-christmas-breaches"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-18"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://thenightly.com.au/australia/listed-every-aussie-company-targeted-by-hacks-c-23282109"
    publisher: "The Nightly"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.techradar.com/pro/security/ikea-confirms-some-customer-details-exposed-following-data-breach-at-third-party-provider"
    publisher: "TechRadar"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-24"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.digi.no/sikkerhet/en-million-coop-kunder-rammet-av-dataangrep/7197886"
    publisher: "Digi.no"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-24"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://settlementinsight.com/yotpo-data-breach-lawsuit"
    publisher: "Settlement Insight"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-21"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: possible
    evidence: "Yotpo learned of the intrusion from a third party's claim to hold its data, and that party later contacted some merchants. The Record called such contact a common extortion tactic; no ransom demand has been published."
---

## Summary

Yotpo runs product reviews, loyalty programs, and marketing tools for online stores. In December 2026 it confirmed that an unauthorized party had entered some of its internal systems and downloaded data. The data came from orders placed with shops that use its services, so most of those affected were customers of the shops and may never have heard of Yotpo.

Yotpo told its business customers on December 10 that someone claimed to have its data. It sent reports to affected merchants on December 12 and said on December 14 that outside experts had confirmed the access was contained.

Yotpo has not published a total. The two largest figures reported by December 24, 2026 were 1,350,867 records at Casio and about one million people notified by Coop in Norway. Dozens of other brands have warned customers, including Barnes & Noble, IKEA, Ledger, Bonds, Kmart Australia, Rip Curl, Kathmandu, and Liverpool FC.

The exposed information mostly consists of names, email addresses, phone numbers, and order details. No group had publicly claimed the breach in the sources reviewed.

## Technical Analysis

Yotpo gave CTech the most direct description of the breach. It said a third party had gained access to certain internal data systems and downloaded data from them. Its public notice says less: a third party obtained unauthorized access to Yotpo data, including data from some merchants' stores.

The company has not disclosed:

- how the intruder got in, or when access began
- which internal systems were reached
- how many merchants or shoppers were affected
- whether merchant API keys were among the data taken

Yotpo did advise all merchants to rotate their API secret and their Loyalty API key, and called this a precaution. Since December 14, merchants have been able to generate a new API secret themselves.

The retailers' own websites were not reported as breached. Casio, Lumene, and Ledger each said their systems were not compromised. Each shop had passed customer and order data to Yotpo so that it could request reviews, run loyalty programs, or send marketing. One intrusion at the supplier therefore exposed many separate customer lists.

The age of the data varies. Ingka Group, the largest IKEA franchisee, said its exposed records concern people who posted reviews before and during 2024. Data shared with a supplier can remain there long after the purchase it relates to.

## Attack Chain

### Stage 1: Access to Yotpo's internal systems

An unauthorized party entered one or more internal data systems. The method and starting date have not been published.

### Stage 2: Download of merchant data

The intruder copied shopper and order data belonging to some of Yotpo's merchants.

### Stage 3: Claim to Yotpo

A third party said it had accessed Yotpo data. Yotpo says it learned of the matter this way and told customers on December 10.

### Stage 4: Contact with merchants

The third party also messaged some merchants. Yotpo asked recipients not to reply, open attachments, or click links, and to forward the messages to its security team. The Record noted that this kind of contact is a common extortion tactic. The contents of the messages have not been made public.

### Stage 5: Possible release of data

TechRadar reported on December 24 that IKEA said data had apparently reached the dark web and that it had notified police. The amount, the location, and whether data from other merchants is included are not known.

## Impact Assessment

**Scale.** Yotpo says it works with more than 35,000 brands, but only some stores were affected. That number describes its customer base and not the size of the breach. Figures given by individual companies measure different things:

- **Casio:** 1,350,867 records from its online stores in Japan, the United States, and the United Kingdom, as of December 22. Casio gave no regional breakdown, and records are not the same as people.
- **Coop (Norway):** about one million customers of the Obs and Obs Bygg stores, notified on December 23, according to the technology news site Digi.no.

**Type of data.** It differs by store, so a shopper needs the notice from the shop itself:

- Barnes & Noble: names, contact details, and order details, but not payment data
- Casio: some or all of name, email address, and phone number
- Lumene: names, email addresses, and some phone numbers, without purchase history
- Ledger: names, email addresses, and order date, number, and product
- Kmart Australia: names, email addresses, order numbers, and products bought, according to The Nightly
- KMD Brands (Rip Curl, Kathmandu, and Oboz): addresses as well as contact and order details, according to The Nightly
- IKEA: names, nicknames, and email addresses of people who posted reviews

ABC News reported that Yotpo said no card details, bank details, or passwords were stolen. Yotpo's public notice does not list any of these among the affected data, but it also does not explicitly rule them out.

**Risk to shoppers.** The main danger is convincing fraud. A message that quotes a real order number and product can pass as a delivery problem or a refund. The risk is greater for Ledger customers, because a list of people who bought hardware wallets shows who may hold cryptocurrency. Ledger said devices, software, and recovery phrases were not affected.

**Effect on retailers.** Bonds switched off product reviews until it is satisfied with Yotpo's security. Casio stopped its use of the service for reviews and marketing data. Ledger suspended its integration and changed its credentials. All this happened during the holiday sales season.

**Regulators and courts.** Casio reported the matter to Japan's Personal Information Protection Commission, Lumene to the Finnish data protection ombudsman, Ledger to the French authority, and Coop to the Norwegian one. A proposed nationwide class action against Yotpo was filed on December 17 in federal court in New York (case 1:26-cv-11142), and a second lawsuit followed on December 18. The claims have not been tested.

## Attribution

Yotpo has not identified the intruder and refers only to a third party. BleepingComputer found no claim by an extortion or ransomware group as of December 15, and later coverage reviewed names none.

The Record counted at least 22 brands in Britain that warned customers of incidents in ten days, several involving other suppliers. It found no evidence that these belonged to a single campaign beyond the groups that shared a supplier. Two retailers reporting a breach in the same week does not mean that both were Yotpo customers or that the same attacker was involved.

## Timeline

### 2026-12-10 — First notice to merchants

Yotpo tells business customers that a third party claims to have accessed its data.

### 2026-12-11 — Public notice

Yotpo publishes its security notice, which it later updates.

### 2026-12-12 — Reports to affected stores

Merchants whose data was involved receive a summary and a list of affected shoppers.

### 2026-12-13 — Download confirmed

Yotpo confirms unauthorized access and the removal of data, according to Lumene and CTech.

### 2026-12-14 — Access contained

Yotpo says outside experts have confirmed containment. Barnes & Noble and Lumene notify customers.

### 2026-12-17 — Lawsuit and more brands

A proposed class action is filed in New York. Ledger's notice is reported, and ABC News lists more than 20 affected retailers across Australia, New Zealand, and the United Kingdom.

### 2026-12-22 — Casio publishes its figure

Casio reports 1,350,867 potentially affected records.

### 2026-12-23 — Coop notifies about one million people

Coop had received confirmation on December 21 that its customers were affected, Digi.no reports.

### 2026-12-24 — IKEA confirms exposure

Reports carry Ingka Group's confirmation that review data was involved.

## Remediation & Mitigation

Yotpo says it disabled the affected access, added security measures, and is still monitoring its systems. Incident response firm Code Blue is assisting.

**For merchants that use Yotpo:**

- Rotate the API secret and the Loyalty API key, then update every custom integration that uses them.
- Find the December 12 report. If it cannot be located, an account owner should contact Yotpo support.
- Do not answer messages from the intruder. Keep them, forward them to Yotpo, and share them with police where appropriate.
- Check notification deadlines in every country where affected customers live.

**For shoppers:**

- Be careful with messages about an order, refund, or delivery, even if the details are correct. Go to the shop's website directly.
- Never enter a wallet recovery phrase in response to a message. Ledger says it will never ask for one.
- Ask the shop, not Yotpo, which of your details were involved.

**For any company that shares customer data with a marketing supplier**, these general steps limit the damage from a breach like this one:

- Send only the fields the feature needs. A review request rarely needs a phone number or postal address.
- Set a retention period, and confirm deletion when it ends or when the contract does.
- Keep a list of suppliers that hold customer data, with a contact for each and a plan for switching off the integration.

## Sources & References

- [Yotpo: Notice of Security Incident](https://www.yotpo.com/blog/notice-of-security-incident/) — Yotpo, 2026-12-14
- [Casio: Notice Regarding Information Leak Due to Unauthorized Access to Outsourcing Provider Yotpo (Japanese)](https://www.casio.co.jp/release/2026/1222-yotpo/) — Casio, 2026-12-22
- [Lumene: Security incident at our service provider Yotpo](https://us.lumene.com/pages/security-incident-at-our-service-provider-yotpo) — Lumene, 2026-12-14
- [CTech by Calcalist: Yotpo breach exposes customer data at Barnes & Noble and retailers across Europe](https://www.calcalistech.com/ctechnews/article/esivr5cyu) — CTech by Calcalist, 2026-12-15
- [BleepingComputer: Barnes & Noble discloses data breach exposing customer info](https://www.bleepingcomputer.com/news/security/barnes-and-noble-discloses-data-breach-exposing-customer-info/) — BleepingComputer, 2026-12-15
- [BleepingComputer: Casio says Yotpo breach exposed 1.35 million customer records](https://www.bleepingcomputer.com/news/security/casio-says-yotpo-breach-exposed-135-million-customer-records/) — BleepingComputer, 2026-12-23
- [ABC News (Australia): Yotpo data breach hits Australian major retailers. Here's what you should know](https://www.abc.net.au/news/2026-12-17/yotpo-data-breach-hits-major-retailers-kathmandu-ripcurl/107511614) — ABC News (Australia), 2026-12-17
- [Decrypt: Ledger Customer Data Exposed Again, This Time Through Bitcoin Wallet Maker's Reviews Vendor](https://decrypt.co/385337/ledger-customer-data-exposed-bitcoin-wallet-yotpo-breach) — Decrypt, 2026-12-17
- [The Record: More than 20 brands hit in 10 days as Britain's Christmas cyber breach wave spreads](https://therecord.media/british-brands-report-wave-of-christmas-breaches) — The Record, 2026-12-18
- [The Nightly: Listed: Every Australian business, charity and agency hit in December's cyberattack wave](https://thenightly.com.au/australia/listed-every-aussie-company-targeted-by-hacks-c-23282109) — The Nightly, 2026-12-23
- [TechRadar: IKEA confirms some customer details exposed following data breach at third-party provider](https://www.techradar.com/pro/security/ikea-confirms-some-customer-details-exposed-following-data-breach-at-third-party-provider) — TechRadar, 2026-12-24
- [Digi.no: Én million Coop-kunder rammet av dataangrep (Norwegian)](https://www.digi.no/sikkerhet/en-million-coop-kunder-rammet-av-dataangrep/7197886) — Digi.no, 2026-12-24
- [Settlement Insight: Yotpo Data Breach Lawsuit: Class Action Filed, Stores Affected](https://settlementinsight.com/yotpo-data-breach-lawsuit) — Settlement Insight, 2026-12-21
