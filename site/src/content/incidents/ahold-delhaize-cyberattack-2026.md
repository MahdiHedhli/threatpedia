---
eventId: "TP-2026-0413"
title: "Ahold Delhaize Cyberattack Disrupts Grocery Chains in Europe and the United States"
date: 2026-10-11
attackType: "Intrusion / Business Disruption"
severity: high
sector: "Retail"
geography: "Netherlands, Belgium, United States"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: "draft_ai"
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-24
cves: []
relatedSlugs:
  - "european-refrigeration-controller-sabotage-campaign-2026"
  - "marks-spencer-scattered-spider-2025"
tags:
  - "ahold-delhaize"
  - "albert-heijn"
  - "retail"
  - "grocery"
  - "business-disruption"
  - "netherlands"
sources:
  - url: "https://newsroom.aholddelhaize.com/ahold-delhaize-takes-precautionary-measures-following-cybersecurity-incident/"
    publisher: "Ahold Delhaize"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://newsroom.aholddelhaize.com/update-on-ahold-delhaizes-cybersecurity-incident/"
    publisher: "Ahold Delhaize"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://newsroom.aholddelhaize.com/ahold-delhaize-update-on-status-of-cybersecurity-incident/"
    publisher: "Ahold Delhaize"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://newsroom.aholddelhaize.com/ahold-delhaize-reports-resilient-q3-2026-results-and-updates-2026-guidance-to-reflect-business-disruption-caused-by-recent-cybersecurity-incident/"
    publisher: "Ahold Delhaize"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-04"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.politie.nl/nieuws/2026/oktober/14/11-informatie-over-het-cybersecurityincident-bij-albert-heijn.html"
    publisher: "Politie (Dutch National Police)"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.devdiscourse.com/article/international/3991102-ahold-says-no-reason-to-see-link-in-french-dutch-cyber-issues"
    publisher: "Reuters via Devdiscourse"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://therecord.media/cyberattack-groceru-ahold-delhaize"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://nltimes.nl/2026/10/13/albert-heijn-parent-ahold-delhaize-finds-evidence-data-theft-cyber-incident"
    publisher: "NL Times"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.insurancejournal.com/news/east/2026/10/22/890010.htm"
    publisher: "Insurance Journal"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-22"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.computable.nl/2026/10/23/politie-start-strafrechtelijk-onderzoek-naar-cyberaanval-op-albert-heijn/"
    publisher: "Computable"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-23"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.dutchnews.nl/2026/11/albert-heijn-sister-chain-hit-as-fridge-hacks-spread-in-europe/"
    publisher: "DutchNews"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-02"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://nltimes.nl/2026/11/04/cyberattack-cost-albert-heijn-parent-ahold-delhaize-estimated-eu250-million"
    publisher: "NL Times"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-04"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/grocery-giant-ahold-delhaize-estimates-financial-toll-of-october-cyberattack/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-06"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://retailtrends.nl/news/80904/retailjaar-2026-hele-land-in-rep-en-roer-door-cyberhack-bij-albert-heijn"
    publisher: "RetailTrends"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-21"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1489"
    techniqueName: "Service Stop"
    tactic: "Impact"
    attack-version: "v19"
    confidence: possible
    evidence: "No attack technique has been published, so this mapping is tentative and reflects the outage only. The company says it took systems offline itself. Whether the attacker stopped any service is unknown."
---

## Summary

On October 11, 2026, security staff at the grocery group Ahold Delhaize saw suspicious traffic on company servers and took systems offline in Europe and the United States. The group owns Albert Heijn in the Netherlands, Delhaize in Belgium, and Stop & Shop, Food Lion, Hannaford and Giant Food in the United States.

Stores stayed open, but websites, apps and online orders went down at most of its brands. In the Netherlands, several distribution centers also stopped and some shelves were empty. The company said most of the disruption was contained within two weeks.

On October 19, it confirmed that the activity came from malicious actions by others. It has not said what kind of attack it was. It said it had no evidence at that point that sensitive customer, employee or partner data was taken. In November, it estimated the cost at €200 million to €250 million in fourth-quarter sales and €75 million to €100 million in operating income. Dutch police are investigating, and no attacker has been named.

## Technical Analysis

Very little is public about the intrusion itself. The company has not described how the attackers got in, which systems they reached, or whether any files were encrypted. On October 13, it said it would not share details that could weaken its security measures.

Two points are established:

- **The shutdown was the company's own decision.** Its statements say systems were taken offline as a precaution. Its November report adds that this followed its protocols for cybersecurity incidents. The Record noted early on that it was unclear whether the attack or the precaution caused each outage, and the company has not separated the two.
- **The activity was malicious.** The October 19 update says the investigation, supported by outside experts, confirmed this.

Neither the company's statements nor the police statement calls the event ransomware.

## Attack Chain

### Stage 1: Intrusion

Unknown. No entry point or start date has been published.

### Stage 2: Detection

RetailTrends says the suspicious traffic was noticed on Sunday, October 11. Dutch broadcaster NOS, cited by The Record, also dates the outage to that afternoon.

### Stage 3: Defensive shutdown

The company disconnected systems, including brand websites and apps. The effect differed from brand to brand.

### Stage 4: Staged recovery

By October 13, it had started bringing some systems back. Services returned over the following two weeks.

## Impact Assessment

### Netherlands

Albert Heijn's website, app and customer service were unavailable, and deliveries stopped. Electronic shelf labels showed old promotional prices, according to NOS as cited by The Record. Etos and Gall & Gall were also affected. Several distribution centers came to a standstill, and some products ran out in stores, NL Times reported.

NL Times later wrote that Albert Heijn went almost two weeks without being able to deliver online orders, keep its shelves stocked or show correct prices on the electronic labels.

### Belgium

Delhaize customers could not place new online orders or reach customer service at first, although the site and app still opened, according to VRT as cited by The Record. The company said online sales in Belgium were fully working by October 19.

### United States

Websites and online shopping at Stop & Shop, Hannaford, Food Lion and Giant Food were down for about eight days, Insurance Journal reported. It dates the US shutdown to October 12. Stores and pharmacies stayed open, and checkout and refrigeration systems were not affected.

### Finances

These are the company's estimates of November 4, 2026:

| Measure | Expected effect |
| --- | --- |
| Fourth-quarter net sales | €200 million to €250 million lower |
| Fourth-quarter operating income | €75 million to €100 million lower |
| Response and repair costs in 2026 | Marginal |
| 2026 growth in underlying earnings per share | Low single digits, down from mid to high single digits |
| 2026 free cash flow | About €2.1 billion, down from at least €2.3 billion |

The company links the lower cash flow partly to new rules on supplier payments in Serbia, not only to the attack. Its online store Bol was not affected.

### Data

The last clear statement on data dates from October 19 and was worded as provisional, because the investigation was still running. The November results release does not address the question. No later statement was found in the company's newsroom or in press searches on December 24, 2026.

## Attribution

No attacker has been named by the company or the police, and the sources listed here report no claim of responsibility.

An earlier case should not be confused with this one. In November 2024, a ransomware attack disrupted several of the group's US brands. The INC Ransom group claimed it, and the company later said that personal information of more than 2.2 million people was compromised, according to SecurityWeek. None of the sources connects the two.

### Refrigeration attacks

Attackers tampered with refrigeration at French supermarkets on the same weekend. On October 12, an Ahold Delhaize spokesperson said there was no reason to see a link, Reuters reported. The Dutch National Cyber Security Centre also saw no reason to believe that the incidents in the European food sector were connected.

On November 2, refrigeration systems at Delhaize stores in Belgium and Luxembourg were tampered with in a second wave. Delhaize told NOS it was investigating whether this was linked to the October attack, according to DutchNews. No published result of that inquiry was found.

## Timeline

### 2026-10-11 — Suspicious traffic detected
The company starts disconnecting systems.

### 2026-10-12 — First public statement
The company reports a security issue in its network and says stores are open.

### 2026-10-13 — Recovery begins
It says some systems are being restarted and that it has no evidence of data theft.

### 2026-10-14 — Police statement
Dutch police say no criminal investigation is running and that the company has been invited to file a report. They add that it met its legal duty to report the incident to the authorities.

### 2026-10-19 — Attack confirmed
The company confirms malicious activity and says it has filed a police report.

### 2026-10-22 — US services back
Insurance Journal reports that the US websites and online shopping are available again.

### 2026-10-23 — Criminal investigation confirmed
A police spokesperson confirms an investigation to the news agency ANP. Albert Heijn reopens online ordering to all customers with about a third of its delivery capacity.

### 2026-11-02 — Delhaize refrigeration tampering
Delhaize confirms an incident affecting refrigeration in some stores and looks into a possible link to October.

### 2026-11-04 — Cost estimate
The company publishes the expected impact and lowers its 2026 outlook. It says work to restore normal operations fully is continuing.

## Remediation & Mitigation

The company says it worked with outside specialists, notified the Dutch National Cyber Security Centre within 24 hours of finding the malicious activity, and restored systems in stages.

**Customers**

- Watch for messages that use the outage as a pretext, such as refund offers or requests to confirm an account.
- Reset a password reused across shopping accounts. This is general advice: no source reports stolen customer passwords.

**Retailers and distributors**

- Decide in advance who may disconnect systems, and rehearse it. Include online sales, warehouses and price labels, not only store tills.
- Separate warehouse and pricing systems from corporate networks and from other brands, so that one precaution does not stop all of them.
- Keep a manual way to order stock and print prices for at least two weeks.
- Plan the order in which services return, starting with store supply.
- Prepare to file a police report early. Dutch police stressed that quick information from victims is essential to an investigation.

## Sources & References

- [Ahold Delhaize: Ahold Delhaize takes precautionary measures following cybersecurity incident](https://newsroom.aholddelhaize.com/ahold-delhaize-takes-precautionary-measures-following-cybersecurity-incident/) — Ahold Delhaize, 2026-10-12
- [Ahold Delhaize: Update on Ahold Delhaize's cybersecurity incident](https://newsroom.aholddelhaize.com/update-on-ahold-delhaizes-cybersecurity-incident/) — Ahold Delhaize, 2026-10-13
- [Ahold Delhaize: Ahold Delhaize update on status of cybersecurity incident](https://newsroom.aholddelhaize.com/ahold-delhaize-update-on-status-of-cybersecurity-incident/) — Ahold Delhaize, 2026-10-19
- [Ahold Delhaize: Ahold Delhaize reports resilient Q3 2026 results and updates 2026 guidance to reflect business disruption caused by recent cybersecurity incident](https://newsroom.aholddelhaize.com/ahold-delhaize-reports-resilient-q3-2026-results-and-updates-2026-guidance-to-reflect-business-disruption-caused-by-recent-cybersecurity-incident/) — Ahold Delhaize, 2026-11-04
- [Politie (Dutch National Police): Informatie over het cybersecurityincident bij Albert Heijn](https://www.politie.nl/nieuws/2026/oktober/14/11-informatie-over-het-cybersecurityincident-bij-albert-heijn.html) — Politie (Dutch National Police), 2026-10-14
- [Reuters via Devdiscourse: Ahold says no reason to see link in French, Dutch cyber issues](https://www.devdiscourse.com/article/international/3991102-ahold-says-no-reason-to-see-link-in-french-dutch-cyber-issues) — Reuters via Devdiscourse, 2026-10-12
- [The Record: Cyber incident hits grocery stores in US, Netherlands and Belgium](https://therecord.media/cyberattack-groceru-ahold-delhaize) — The Record, 2026-10-13
- [NL Times: Albert Heijn parent Ahold Delhaize finds no evidence of data theft after cyber incident](https://nltimes.nl/2026/10/13/albert-heijn-parent-ahold-delhaize-finds-evidence-data-theft-cyber-incident) — NL Times, 2026-10-13
- [Insurance Journal: Eastern States' Supermarkets Back Online After Cyber Incident](https://www.insurancejournal.com/news/east/2026/10/22/890010.htm) — Insurance Journal, 2026-10-22
- [Computable: Politie start strafrechtelijk onderzoek naar cyberaanval op Albert Heijn](https://www.computable.nl/2026/10/23/politie-start-strafrechtelijk-onderzoek-naar-cyberaanval-op-albert-heijn/) — Computable, 2026-10-23
- [DutchNews: Hackers tamper with fridges at 17 Dutch firms as attacks spread](https://www.dutchnews.nl/2026/11/albert-heijn-sister-chain-hit-as-fridge-hacks-spread-in-europe/) — DutchNews, 2026-11-02
- [NL Times: Cyberattack cost Albert Heijn parent Ahold Delhaize estimated €250 million](https://nltimes.nl/2026/11/04/cyberattack-cost-albert-heijn-parent-ahold-delhaize-estimated-eu250-million) — NL Times, 2026-11-04
- [SecurityWeek: Grocery Giant Ahold Delhaize Estimates Financial Toll of October Cyberattack](https://www.securityweek.com/grocery-giant-ahold-delhaize-estimates-financial-toll-of-october-cyberattack/) — SecurityWeek, 2026-11-06
- [RetailTrends: Retailjaar 2026: Hele land in rep en roer door cyberincident bij Albert Heijn](https://retailtrends.nl/news/80904/retailjaar-2026-hele-land-in-rep-en-roer-door-cyberhack-bij-albert-heijn) — RetailTrends, 2026-12-21
