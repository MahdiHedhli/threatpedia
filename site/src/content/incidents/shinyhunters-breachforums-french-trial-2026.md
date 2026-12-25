---
eventId: TP-2026-0570
title: "Two French Nationals Face Trial in France and US Charges over ShinyHunters Extortion and BreachForums"
date: 2026-12-21
attackType: Data Extortion
severity: high
sector: Multiple Sectors
geography: France / United States / Global
threatActor: "ShinyHunters"
attributionConfidence: A1
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: new-threat-intel
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "shinyhunters"
  - "fbi-fbijobs-peoplesoft-shinyhunters-breach-2026"
  - "shinyhunters-clop-leak-site-hijack-2026"
tags:
  - "shinyhunters"
  - "breachforums"
  - "indictment"
  - "law-enforcement"
  - "france"
  - "data-extortion"
  - "extortion-as-a-service"
  - "stolen-data-market"
sources:
  - url: "https://www.justice.gov/usao-wdwa/pr/two-members-shinyhunters-hacking-group-and-founders-breachforums-indicted"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.justice.gov/opa/pr/two-members-shinyhunters-hacking-group-and-founders-breachforums-indicted"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://techcrunch.com/2025/06/26/us-french-authorities-confirm-arrest-of-breachforums-hackers"
    publisher: "TechCrunch"
    publisherType: media
    reliability: R2
    publicationDate: "2025-06-26"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.linformaticien.com/magazine/cybersecurite/63604-interpellation-de-quatre-hackers-francais-derriere-breach-forums.html"
    publisher: "L'Informaticien"
    publisherType: media
    reliability: R2
    publicationDate: "2025-06-27"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://incyber.org/article/shiny-hunters-justice-us-accuse-deux-francais/"
    publisher: "INCYBER NEWS"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/us-charges-shinyhunters-members-over-breachforums-operation/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.darkreading.com/cyberattacks-data-breaches/alleged-shinyhunters-hackers-breachforums-founders-indicted"
    publisher: "Dark Reading"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://ppc.land/shinyhunters-suspect-took-6-9m-and-shortchanged-fellow-hackers-us-says/"
    publisher: "PPC Land"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-22"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1566"
    techniqueName: "Phishing"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: probable
    evidence: "PPC Land's reading of the US indictment says the group allegedly used phishing in the thefts from more than 60 companies. The allegation has not been tested in court."
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: probable
    evidence: "PPC Land's reading of the US indictment says stolen developer credentials were allegedly used to reach company data. The allegation has not been tested in court."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: probable
    evidence: "The US Department of Justice alleges that one defendant demanded more than $30 million from at least 30 victims and received more than $6.9 million between July 2023 and June 2025."
---

## Summary

Two French nationals are in custody in France, where they face trial, and are also charged in the United States over alleged roles in the [ShinyHunters](/threat-actors/shinyhunters/) data theft group and the BreachForums marketplace. The US Department of Justice announced the American charges on December 21, 2026, when an indictment returned in December 2025 was unsealed in Seattle.

US prosecutors allege that both took part in thefts of data from more than 60 companies in 2020 and 2021, and that they set up a version of BreachForums in June 2023 and ran it until June 2025. One of the two is also accused of extorting at least 30 organizations between July 2023 and June 2025.

Both defendants are presumed innocent, and nothing described here has been proven in court. No French trial date, court order, or list of French charges had been found as of December 25, 2026.

## Technical Analysis

### The alleged data thefts, 2020 to 2021

The Justice Department says that a financially motivated group formed in France by January 2020, broke into private companies, and sold the stolen data on dark web forums. PPC Land, which reviewed the indictment, reports that the group allegedly relied on phishing and on stolen developer credentials. In one example, it allegedly reached a US design marketplace through an intern's account.

A US indictment in 2021 charged three other alleged members. One was extradited, convicted, and sentenced to three years in prison in 2024. At that sentencing, the court estimated the losses from the group's activity in 2020 and 2021 at more than $6 million.

### The alleged forum operation, 2023 to 2025

BreachForums was a place to buy and sell stolen databases and credentials. BleepingComputer refers to the version at issue as BreachForums v2. According to the Justice Department, it had more than 292,000 members by March 2025.

PPC Land's account of the indictment describes how the forum allegedly made money. Registration was free, while paid membership gave access to closed sections. Users could spend credits on databases held by the forum. From July 2023, one defendant allegedly held buyers' money until files arrived and kept 3% of each deal. An automated escrow service without that fee followed in December 2023 for paying members. The forum's library allegedly held data from more than 970 organizations by July 2024.

### Alleged extortion as a service

Prosecutors say that one defendant adopted the ShinyHunters name no later than 2023. In some cases this defendant allegedly carried out the intrusion. In others, different criminals did the hacking and the defendant handled the threats and payment.

The Justice Department alleges that victims were told that ShinyHunters had stolen their data when it had not, and that data was not always destroyed after payment. It also alleges that partners in the scheme were misled about the size of ransoms. PPC Land reports that the indictment gives four examples of victims that paid without having their data destroyed.

## Attack Chain

The stages below summarize allegations by US prosecutors.

### Stage 1: Access to company data

Company accounts were reached through phishing and stolen credentials, or by other criminals who later sought help with extortion.

### Stage 2: Theft of databases

Customer records and other data were copied from the victims' systems.

### Stage 3: Extortion

Victims were asked to pay to prevent publication.

### Stage 4: Sale

Data was offered on criminal forums. The Justice Department cites the alleged sale in January 2024 of a telecommunications company's database with 70 million customer records, including Social Security numbers.

## Impact Assessment

| Alleged conduct | Scale, according to US prosecutors |
|---|---|
| Data thefts, 2020 to 2021 | More than 60 companies |
| Extortion, July 2023 to June 2025 | At least 30 organizations; more than $30 million demanded; more than $6.9 million received |
| BreachForums, June 2023 to June 2025 | More than 292,000 members by March 2025 |

French reporting on the 2025 arrests said that data from the retailer Boulanger, the telecom operator SFR, and the employment agency France Travail had appeared on BreachForums. That describes where the data was offered. It does not mean that the defendants are accused of those breaches.

The arrests did not end activity under the ShinyHunters name. BleepingComputer reported that criminals continue to use it, and the [breach of the FBI's recruitment portal](/incidents/fbi-fbijobs-peoplesoft-shinyhunters-breach-2026/) took place in September 2026, when both defendants had been in custody for about a year or longer. The Justice Department's announcement does not connect either defendant to the 2026 intrusions.

## Attribution

### Proceedings in France

The US Attorney's Office in Seattle describes the two as arrested and facing trial in France. It thanks the Paris judicial court and the Paris police cybercrime brigade, known as BL2C, for investigating and prosecuting them. INCYBER NEWS also reports that they are awaiting trial in France.

French officials have said less in public. In June 2025, the Paris prosecutor, Laure Beccuau, announced the arrest of four people suspected of being the main administrators of BreachForums, TechCrunch reported. Beccuau said that another suspect had been arrested in France in February 2025. L'Informaticien wrote that the prosecutor's office had opened its investigation in August 2024 on suspicion that some of the forum's administrators were French, and that the FBI and the US Justice Department supported it. The Justice Department says that one of the two US defendants was arrested in June 2025 and the other in September 2025. It does not say how they relate to the people whose arrests Paris announced.

As of December 25, 2026, the French reports reviewed gave neither a trial date nor the offenses to be tried.

### Charges in the United States

Both defendants are charged with conspiracy and conspiracy to commit wire fraud. One also faces counts of wire fraud and aggravated identity theft. The announcement does not say whether the United States is seeking extradition.

Prosecutors further allege that one defendant prepared for a possible arrest by sharing access to ShinyHunters accounts, so that others could carry on and create doubt about who was in custody. If that is right, activity under the name after an arrest is weak evidence about who controls it.

## Timeline

### 2020-01 — Group active

US prosecutors say ShinyHunters had formed by this month.

### 2023-06 — BreachForums version launched

The two defendants allegedly establish the forum and run it until June 2025.

### 2024-08 — French investigation opens

### 2025-06 — Arrests in France

The Paris prosecutor announces four arrests. One of the two US defendants is arrested this month, according to the Justice Department.

### 2025-09 — Second defendant arrested in France

### 2025-10 — Extortion site domain seized

The FBI takes down a BreachForums domain that ShinyHunters was using to publish stolen data, BleepingComputer reported. This was after both arrests.

### 2025-12 — Indictment returned under seal

A federal grand jury in Seattle returns the charges.

### 2026-12-21 — Indictment unsealed

The Justice Department announces the charges and says that both defendants face prosecution in France.

## Remediation & Mitigation

The case offers several practical points for organizations, as general guidance:

- Do not treat a promise to delete stolen data as reliable. Prosecutors allege that data was kept after victims had paid.
- Ask for proof of who holds the data, and assume that the party making threats may not be the party that broke in. Investigate the intrusion separately from the negotiation.
- Do not take a group name as attribution. The ShinyHunters name has allegedly been used by several people and for thefts by others.
- Use phishing-resistant multi-factor authentication for developers, contractors, and interns, and limit how much customer data each account can reach.
- Search code repositories and shared documents for exposed credentials, and replace any that are found.
- Report extortion attempts to the police early. In France, this can support cases handled by the Paris cybercrime prosecutors, and in the United States, reports go to the FBI's Internet Crime Complaint Center.

## Sources & References

- [U.S. Department of Justice: Two members of "ShinyHunters" hacking group and founders of "BreachForums" indicted](https://www.justice.gov/usao-wdwa/pr/two-members-shinyhunters-hacking-group-and-founders-breachforums-indicted) — U.S. Department of Justice, 2026-12-21
- [U.S. Department of Justice: Two Members of ShinyHunters Hacking Group and Founders of BreachForums Indicted (Office of Public Affairs)](https://www.justice.gov/opa/pr/two-members-shinyhunters-hacking-group-and-founders-breachforums-indicted) — U.S. Department of Justice, 2026-12-21
- [TechCrunch: US, French authorities confirm arrest of BreachForums hackers](https://techcrunch.com/2025/06/26/us-french-authorities-confirm-arrest-of-breachforums-hackers) — TechCrunch, 2025-06-26
- [L'Informaticien: Interpellation de quatre hackers français derrière Breach Forums](https://www.linformaticien.com/magazine/cybersecurite/63604-interpellation-de-quatre-hackers-francais-derriere-breach-forums.html) — L'Informaticien, 2025-06-27
- [INCYBER NEWS: Shiny Hunters : la justice US accuse deux Français](https://incyber.org/article/shiny-hunters-justice-us-accuse-deux-francais/) — INCYBER NEWS, 2026-12-22
- [BleepingComputer: US charges ShinyHunters members with operating BreachForums hacker forum](https://www.bleepingcomputer.com/news/security/us-charges-shinyhunters-members-over-breachforums-operation/) — BleepingComputer, 2026-12-22
- [Dark Reading: Alleged ShinyHunters Members & BreachForums Founders Indicted](https://www.darkreading.com/cyberattacks-data-breaches/alleged-shinyhunters-hackers-breachforums-founders-indicted) — Dark Reading, 2026-12-22
- [PPC Land: ShinyHunters suspect took $6.9m and shortchanged fellow hackers, US says](https://ppc.land/shinyhunters-suspect-took-6-9m-and-shortchanged-fellow-hackers-us-says/) — PPC Land, 2026-12-22
