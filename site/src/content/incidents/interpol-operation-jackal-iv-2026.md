---
eventId: TP-2026-0526
title: "Interpol Operation Jackal IV Against West African Organized Crime"
date: 2026-08-25
attackType: "Online Fraud and Money Laundering"
severity: medium
sector: "Law Enforcement / Cybercrime"
geography: Global
threatActor: "Multiple threat actors"
attributionConfidence: A4
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: new-threat-intel
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "interpol-operation-ramz-mena-cybercrime-crackdown-2026"
tags:
  - "operation-jackal"
  - "interpol"
  - "cybercrime"
  - "black-axe"
  - "romance-scam"
  - "investment-scam"
  - "business-email-compromise"
  - "money-laundering"
  - "crime-as-a-service"
sources:
  - url: "https://www.interpol.int/en/News-and-Events/News/2026/58-arrests-in-global-effort-to-dismantle-West-African-organized-crime-groups"
    publisher: "INTERPOL"
    publisherType: government
    reliability: R1
    publicationDate: "2026-08-25"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.interpol.int/en/News-and-Events/News/2024/INTERPOL-operation-strikes-major-blow-against-West-African-financial-crime"
    publisher: "INTERPOL"
    publisherType: government
    reliability: R1
    publicationDate: "2024-07-16"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://cert.europa.eu/publications/threat-intelligence/cb26-09/"
    publisher: "CERT-EU"
    publisherType: government
    reliability: R1
    publicationDate: "2026-09-03"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://cyberscoop.com/interpol-operation-jackal-iv-black-axe-arrests/"
    publisher: "CyberScoop"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-25"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.helpnetsecurity.com/2026/08/25/interpol-jackal-iv-west-african-crime-groups-arrests/"
    publisher: "Help Net Security"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-25"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.darkreading.com/threat-intelligence/interpols-jackal-iv-west-african-crime-infrastructure"
    publisher: "Dark Reading"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-26"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://witness.co.za/news/2026/08/25/south-africa-nets-39-in-global-crime-syndicate-crackdown/"
    publisher: "The Witness"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-25"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "INTERPOL describes romance, investment, and business email compromise fraud, including an investment scam in Romania with an estimated EUR 143 million stolen."
  - techniqueId: "T1583.001"
    techniqueName: "Domains"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: probable
    evidence: "INTERPOL says that a network identified in Argentina is suspected of supplying website domains to West African crime groups."
---

## Summary

On 2026-08-25, INTERPOL announced the results of Operation Jackal IV, a police operation against West African organized crime groups and the money they earn from online fraud. It ran from November 2025 to June 2026 in 23 countries. INTERPOL counted 58 arrests, 39 of them in South Africa, and 263 identified suspects.

The aims were to disrupt money laundering, identify the most important targets, seize assets, and support arrests and prosecutions. INTERPOL named Black Axe as one example of the groups involved. The crimes include romance scams, investment and cryptocurrency scams, business email compromise, money laundering, and the sexual extortion of minors.

INTERPOL presented the figures as preliminary, because many cases were still under investigation. It named no suspects and reported no convictions.

## Technical Analysis

This was a set of national investigations that INTERPOL coordinated. It was not a response to a single intrusion, and INTERPOL published no malware names, domains, or other technical indicators. Its announcement does describe how the groups are organized.

**Outsourcing.** Some groups bought services from outside providers, a model that INTERPOL calls Crime-as-a-Service. It said that the purchases were often made on the dark web and covered money laundering and other key tasks. In Argentina, police identified a network suspected of supplying website domains and laundering support to West African groups.

**Division of labor.** The Johannesburg group split its staff into "conversion" and "retention" agents, who handled different stages of the scam.

**Laundering through many small steps.** One account in the Italian case moved EUR 845,000 in 560 transactions with 20 financial instruments. The wider network used shell companies, money transfer services, and cash withdrawals to hide where funds came from.

**Sexual extortion of minors.** INTERPOL reported a rise in West African groups targeting children, some as young as 14. Offenders usually make contact through social media.

## Attack Chain

The cases were separate and shared no single path. The stages below combine the methods that INTERPOL and Help Net Security describe.

### Stage 1: Contact

Criminals approach victims with a false relationship or an offer of high returns from stocks or cryptocurrency. The Johannesburg group is said to have targeted retirees in English-speaking countries.

### Stage 2: Payment

Victims are persuaded to send money. In the Romanian case, funds went to electronic wallets that the group controlled.

### Stage 3: Continued Pressure

The "retention" role in the Johannesburg group dealt with people who had already paid. In sexual extortion cases, offenders threaten to send private images to the victim's contacts unless they are paid.

### Stage 4: Laundering

Money passes through shell companies, transfer services, and many small transactions, sometimes with the help of paid outside providers.

## Impact Assessment

INTERPOL published four national examples:

| Country | People | Money and assets |
|---|---|---|
| South Africa | 39 arrested after raids on seven Johannesburg locations | USD 2.67 million seized, 257 bank accounts blocked |
| Argentina | 196 identified, 17 arrested | Not published |
| Romania | 11 arrested | About EUR 330,000 in cash and cryptocurrency, six properties, and several luxury watches seized |
| Italy | 1 identified | EUR 845,000 passed through one account |

INTERPOL estimates that the Romanian call center scheme stole and laundered EUR 143 million worldwide. It gave no total for losses or for the number of victims.

### Figures that do not match

- **Arrests.** The three countries in the table with arrests add up to 67, which is more than INTERPOL's total of 58. INTERPOL does not explain the gap. One possible reason is that the total leaves out Romania's 11 arrests: the other two countries add up to 56, and an early list of participants omitted Romania. No source reviewed confirms this, so the figures should not be added together.
- **Countries.** INTERPOL's page says 23 countries and lists 23. Help Net Security and The Witness reported 22 on the day of the announcement. The list of 22 that Dark Reading published a day later is the same except that Romania is missing.
- **Italian amount.** INTERPOL converts EUR 845,000 to USD 736,000. That does not fit the rate it uses for Romania, where the dollar figure is higher than the euro figure. Only the euro amount is used here.

### Participating countries

Argentina, Australia, Austria, Canada, Côte d'Ivoire, France, Germany, Indonesia, Ireland, Italy, Japan, Malaysia, the Netherlands, Nigeria, Portugal, Romania, South Africa, Spain, Sweden, Switzerland, the United Arab Emirates, the United Kingdom, and the United States.

INTERPOL sent support teams to Argentina and South Africa. Portugal's Polícia Judiciária hosted a review meeting in Lisbon after the operation.

## Attribution

INTERPOL links the operation to West African organized crime groups "such as the Black Axe." It does not say which group each arrested person is thought to belong to. An arrest in this operation is therefore no proof of a link to Black Axe.

INTERPOL's account of the Romanian call center does not mention a West African link. Those arrested everywhere are suspects. No names, nationalities, or charges appear in the announcement, and The Witness gave none for the 39 people held in South Africa.

Jackal is a recurring operation. INTERPOL said in July 2024 that Jackal III had led to about 300 arrests, more than 400 further suspects, over 720 blocked bank accounts, and USD 3 million in seized assets in 21 countries. Those totals cover less than three months of work in 2024. They come from a different set of cases and do not show whether the groups have grown or shrunk.

## Timeline

### 2024-07-16 — Results of Jackal III Published

INTERPOL reports on the previous phase, which ran from 2024-04-10 to 2024-07-03.

### 2025-11 — Jackal IV Begins

The eight-month operational period starts.

### 2026-06 — Operational Period Ends

INTERPOL gives no dates for the individual raids and arrests.

### 2026-08-25 — Results Announced

INTERPOL publishes its figures and says that many cases remain open.

### 2026-09-03 — European Participation Noted

CERT-EU's monthly brief repeats INTERPOL's totals and lists the EU countries that took part.

## Remediation & Mitigation

INTERPOL published no technical indicators or protective advice with its announcement. General steps that fit the crimes described:

**For organizations:**

- Confirm changes to bank details and urgent payment requests by calling a number that is already on file. Do not use contact details from the message itself.
- Require phishing-resistant multifactor authentication for email accounts, and review automatic forwarding rules.
- Contact the bank at once after a fraudulent transfer, then report the case to police. Early reports give the best chance of freezing the money.

**For individuals and families:**

- Check with the financial regulator whether an investment firm is licensed before sending money.
- Treat a request for money or cryptocurrency from someone met only online as a warning sign.
- Tell children that threats over private images can be reported safely, and that they are not to blame. Keep the messages, stop replying, and contact police.

**For banks and payment firms:**

- Look for accounts that receive funds and quickly pass them on in many small amounts through several payment methods, as in the Italian case.

## Sources & References

- [INTERPOL: 58 arrests in global effort to dismantle West African organized crime groups](https://www.interpol.int/en/News-and-Events/News/2026/58-arrests-in-global-effort-to-dismantle-West-African-organized-crime-groups) — INTERPOL, 2026-08-25
- [INTERPOL: INTERPOL operation strikes major blow against West African financial crime](https://www.interpol.int/en/News-and-Events/News/2024/INTERPOL-operation-strikes-major-blow-against-West-African-financial-crime) — INTERPOL, 2024-07-16
- [CERT-EU: Cyber Brief 26-09 - August 2026](https://cert.europa.eu/publications/threat-intelligence/cb26-09/) — CERT-EU, 2026-09-03
- [CyberScoop: Interpol targets Black Axe's illicit financial web in latest international sting](https://cyberscoop.com/interpol-operation-jackal-iv-black-axe-arrests/) — CyberScoop, 2026-08-25
- [Help Net Security: INTERPOL crackdown on West African crime rings uncovers troubling new trend](https://www.helpnetsecurity.com/2026/08/25/interpol-jackal-iv-west-african-crime-groups-arrests/) — Help Net Security, 2026-08-25
- [Dark Reading: Interpol's Jackal IV Disrupts West African Crime Infrastructure](https://www.darkreading.com/threat-intelligence/interpols-jackal-iv-west-african-crime-infrastructure) — Dark Reading, 2026-08-26
- [The Witness: South Africa nets 39 in global crime syndicate crackdown](https://witness.co.za/news/2026/08/25/south-africa-nets-39-in-global-crime-syndicate-crackdown/) — The Witness, 2026-08-25
