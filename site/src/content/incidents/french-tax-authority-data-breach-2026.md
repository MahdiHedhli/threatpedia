---
eventId: "TP-2026-0459"
title: "French Tax Authority (DGFiP) Taxpayer and Land Registry Data Theft"
date: 2026-06-23
attackType: "Data Breach / Compromised Credentials"
severity: high
sector: "Government"
geography: "France"
threatActor: "ZeroBytes (claimed)"
attributionConfidence: A4
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: new-threat-intel
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "french-ants-portal-data-breach-2026"
tags:
  - "france"
  - "dgfip"
  - "tax-data"
  - "land-registry"
  - "compromised-credentials"
  - "infostealer"
  - "cnil"
  - "gdpr"
sources:
  - url: "https://presse.economie.gouv.fr/?p=182374"
    publisher: "French Ministry of the Economy and Finance"
    publisherType: government
    reliability: R1
    publicationDate: "2026-08-14"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://cnil.fr/fr/mise-en-demeure-dgfip"
    publisher: "CNIL"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-10"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://cnil.fr/sites/default/files/2026-12/med_dgfip.pdf"
    publisher: "CNIL"
    publisherType: government
    reliability: R1
    publicationDate: "2026-11-26"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://questions.assemblee-nationale.fr/dyn/17/questions/QANR5L17QE17797.pdf"
    publisher: "Assemblée nationale"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-27"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://presse.economie.gouv.fr/la-direction-generale-des-finances-publiques-poursuit-le-renforcement-de-la-securite-de-son-systeme-dinformation/"
    publisher: "French Ministry of the Economy and Finance"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-10"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.impots.gouv.fr/actualite/vol-de-donnees-suite-des-acces-illegitimes-au-systeme-dinformation-de-la-dgfip"
    publisher: "DGFiP"
    publisherType: government
    reliability: R1
    publicationDate: "2026-09-14"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.impots.gouv.fr/sites/default/files/media/2_actu/2026-08_acces_illegitime_donnees/faq_acces_illegitime_donnes_fiscales_particuliers.pdf"
    publisher: "DGFiP"
    publisherType: government
    reliability: R1
    publicationDate: "2026-08-24"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.impots.gouv.fr/sites/default/files/media/2_actu/2026-08_acces_illegitime_donnees/faq_acces_illegitime_donnes_fiscales_professionnels.pdf"
    publisher: "DGFiP"
    publisherType: government
    reliability: R1
    publicationDate: "2026-08-24"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.incibe.es/en/incibe-cert/publications/cybersecurity-highlights/arrests-linked-cyberattacks-against-french-tax-authority"
    publisher: "INCIBE-CERT"
    publisherType: government
    reliability: R1
    publicationDate: "2026-09-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.boursorama.com/actualite-economique/actualites/piratage-du-fisc-un-deuxieme-suspect-age-de-16-ans-mis-en-examen-6adf73bd84284bd44da017c46e8540ef"
    publisher: "AFP via Boursorama"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-29"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The CNIL decision says compromised accounts of tax agents and of an outside surveyor were used to reach the two applications."
  - techniqueId: "T1133"
    techniqueName: "External Remote Services"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The CNIL describes entry through remote access portals that lacked multifactor authentication."
  - techniqueId: "T1213.006"
    techniqueName: "Databases"
    tactic: "Collection"
    attack-version: "v19"
    confidence: probable
    evidence: "Taxpayer and land registry records were extracted in bulk from the e-contacts and SPDC applications."
---

## Summary

Attackers used stolen credentials to take data on more than 1 million people and businesses from France's tax authority, the Direction générale des Finances publiques (DGFiP), in the summer of 2026. The total comes from the French data protection authority, CNIL, which counts two separate breaches. One exposed taxpayer records in an internal messaging application called e-contacts. The other exposed land registry data on a server used by outside professionals.

The DGFiP learned that data had been stolen only after the thefts were claimed on August 12 and 13. Its first public figure, on August 14, was 678,000 individuals and professionals. Later official figures put the first breach at about 604,000 and the second at about 432,000.

User accounts on impots.gouv.fr, their passwords, and bank details were not taken, according to the DGFiP. The CNIL published a formal notice on December 10, 2026, that gives the responsible ministry six months to correct security failures. Two suspects have been placed under formal investigation.

## Technical Analysis

**First breach: e-contacts.** The CNIL's decision says an attacker used one tax agent's compromised account on May 7 to open a remote portal and then the agent's work mailbox. On June 23, a second agent's account gave access to e-contacts, the application that handles messages from taxpayers. The connection passed through a Ministry of Education virtual private network (VPN) that had already been compromised and then a portal named ADER. Data was extracted until June 25. A third agent's account was used in the same way on July 22 and 23, and extraction resumed where it had stopped.

**Source of the credentials.** The CNIL found that about 30 tax agents' accounts had been compromised. Some passwords were taken by information-stealing malware on personal computers that agents used for work.

**Second breach: land registry server.** The professional land registry server, known as SPDC, is open to notaries, surveyors, and banks. The attacker took over a surveyor's account on July 27 after gaining control of that person's email. The portal's second check was a code sent by email, so control of the mailbox defeated it. The CNIL does not accept an emailed code as multifactor authentication. Data was extracted from August 2 to August 8.

**Why it was missed.** The CNIL says some e-contacts queries were not logged and that no alert existed for unusual behavior. It also says the DGFiP received logs from the ADER portal but did not analyze them. The CNIL counted 1.42 million requests on the land registry server between July 28 and August 9. The DGFiP had noticed and closed some unauthorized access in June and July, but said its checks had not shown that data was taken.

**Vacant estates portal.** On August 17, the DGFiP found a vulnerability in a separate portal for unclaimed estates, and the portal was closed. A malicious third party then claimed access, and the DGFiP confirmed that data had been extracted. It says the portal holds only public information. The ministry counts this as a third incident, while the CNIL's decision covers the first two.

## Attack Chain

### Stage 1: Credential Theft

Tax agents' accounts were compromised, some through malware on personal devices. An outside surveyor's account was taken over through control of that person's email.

### Stage 2: Remote Access

The attacker signed in through portals that did not require strong multifactor authentication.

### Stage 3: Taxpayer Data Extraction

Records were taken from e-contacts in June and again in July.

### Stage 4: Land Registry Data Extraction

A surveyor's account was used to collect property records in early August.

### Stage 5: Public Claim

A malicious actor claimed the thefts on August 12 and 13. The data was also offered for sale.

## Impact Assessment

**Official counts.** The figures below come from the CNIL's decision.

| Breach | Individuals | Professionals |
|---|---|---|
| e-contacts | 352,926 | 251,143 |
| Land registry server | 430,975 | 1,079 |

The ministry gave parliament similar rounded figures in October: 353,000 individuals and 252,000 professionals in the first case, and 432,000 users in the second. Neither authority says how many people appear in both. The sources reviewed do not explain the difference between these totals and the initial 678,000.

**Individuals.** Stolen e-contacts records include names and civil status, contact details, tax identification number, family situation, reference income, and withholding rate. They also list exchanges with the tax office. The DGFiP says the content of messages may have been taken for fewer than 250 individuals, without attachments.

**Professionals.** The data includes company name, registration number, address, and general information about messages. The DGFiP says the content of messages may have been accessed for fewer than 2,076 professionals, without attachments.

**Property owners.** The land registry data covers identity, address, and rights over certain parcels, according to the ministry.

**Misuse.** The DGFiP said on December 10 that it knew of no documented harm caused by the theft. The data could still support convincing tax-themed fraud.

## Attribution

A group using the name ZeroBytes claimed the breach in August, according to Agence France-Presse (AFP). Official statements refer only to a malicious actor.

The Paris prosecutor's office opened an investigation on July 31, and the national anti-cybercrime office is leading it. AFP reports that two people have been placed under formal investigation, a step in French procedure that is not a finding of guilt. An 18-year-old was arrested on August 18 and later placed in pretrial detention, according to Spain's INCIBE-CERT. A minor who had been arrested and released in August was placed under judicial supervision in October, AFP reports. Prosecutors suspect the minor of belonging to ZeroBytes. The allegations have not been tested in court.

## Timeline

### 2026-05-07 — Agent's Mailbox Accessed

A compromised account is used on a remote portal, according to the CNIL.

### 2026-06-23 — First Extraction Begins

Data is taken from e-contacts until June 25.

### 2026-07-22 — Extraction Resumes

A third agent's account is used until July 23.

### 2026-07-31 — Criminal Investigation Opens

The Paris prosecutor's office begins its inquiry after initial complaints.

### 2026-08-02 — Land Registry Extraction Begins

Property data is taken until August 8.

### 2026-08-12 — Theft Claimed

France's cybersecurity agency, ANSSI, alerts the DGFiP that tax data is being offered for sale. A claim about the land registry data follows on August 13.

### 2026-08-14 — Public Disclosure

The ministry announces 678,000 people and businesses affected. The CNIL is notified.

### 2026-08-17 — Notifications Begin

Individuals in the first breach start to receive messages. Professionals follow on August 24 and people in the land registry breach on August 27.

### 2026-10-27 — Figures Given to Parliament

A written ministry answer describes three incidents and planned safeguards.

### 2026-10-29 — Second Suspect Reported

AFP reports the formal investigation of a second suspect.

### 2026-12-10 — CNIL Notice Published

The CNIL makes its decision of November 26 public.

## Remediation & Mitigation

**What the CNIL requires.** Within six months, the ministry must:

1. Apply retention limits to e-contacts data, which had not been purged since 2016.
2. Use multifactor authentication for the land registry server.
3. Prohibit personal devices for business applications.
4. Restrict e-contacts access to staff who need it and separate records by local office.
5. Map its information systems fully.
6. Log all e-contacts activity and monitor logs automatically for abnormal use.

If it complies, the case will be closed. Otherwise, the CNIL can begin a process that may lead to a sanction.

**What the DGFiP says it has done.** Since August, agents can open their applications only from managed work computers. Notaries and surveyors have had two-factor authentication since October. The DGFiP has reduced or removed some partners' access and plans to issue USB security keys to staff.

**Affected people.** The DGFiP advises ignoring unsolicited requests for codes or bank details and going directly to impots.gouv.fr instead of following a link. It says the tax administration does not ask for confidential information by email, text, or phone. Changing the account password is optional because passwords were not taken. Fraud can be reported through cybermalveillance.gouv.fr.

**Other organizations.** This case supports several general measures:

1. Do not rely on emailed codes as a second factor.
2. Reset credentials and end active sessions when a password appears in stolen data.
3. Limit how many records one account can view, and alert on bulk queries.
4. Apply the same controls to partner accounts as to staff accounts.

## Sources & References

- [French Ministry of the Economy and Finance: Accès illégitimes au système d'information de la Direction générale des Finances publiques](https://presse.economie.gouv.fr/?p=182374) — French Ministry of the Economy and Finance, 2026-08-14
- [CNIL: Cybersécurité : la CNIL met en demeure la direction générale des finances publiques (DGFiP)](https://cnil.fr/fr/mise-en-demeure-dgfip) — CNIL, 2026-12-10
- [CNIL: Décision n° MED-2026-199 du 26 novembre 2026](https://cnil.fr/sites/default/files/2026-12/med_dgfip.pdf) — CNIL, 2026-11-26
- [Assemblée nationale: Question écrite n° 17797 et réponse du ministère](https://questions.assemblee-nationale.fr/dyn/17/questions/QANR5L17QE17797.pdf) — Assemblée nationale, 2026-10-27
- [French Ministry of the Economy and Finance: La Direction générale des Finances publiques poursuit le renforcement de la sécurité de son système d'information](https://presse.economie.gouv.fr/la-direction-generale-des-finances-publiques-poursuit-le-renforcement-de-la-securite-de-son-systeme-dinformation/) — French Ministry of the Economy and Finance, 2026-12-10
- [DGFiP: Vol de données suite à des accès illégitimes au système d'information de la DGFiP](https://www.impots.gouv.fr/actualite/vol-de-donnees-suite-des-acces-illegitimes-au-systeme-dinformation-de-la-dgfip) — DGFiP, 2026-09-14
- [DGFiP: Foire aux questions (FAQ) pour les particuliers](https://www.impots.gouv.fr/sites/default/files/media/2_actu/2026-08_acces_illegitime_donnees/faq_acces_illegitime_donnes_fiscales_particuliers.pdf) — DGFiP, 2026-08-24
- [DGFiP: Foire aux questions (FAQ) pour les professionnels](https://www.impots.gouv.fr/sites/default/files/media/2_actu/2026-08_acces_illegitime_donnees/faq_acces_illegitime_donnes_fiscales_professionnels.pdf) — DGFiP, 2026-08-24
- [INCIBE-CERT: Arrests Linked to Cyberattacks Against the French Tax Authority](https://www.incibe.es/en/incibe-cert/publications/cybersecurity-highlights/arrests-linked-cyberattacks-against-french-tax-authority) — INCIBE-CERT, 2026-09-22
- [AFP via Boursorama: Piratage du fisc : un deuxième suspect, âgé de 16 ans, mis en examen](https://www.boursorama.com/actualite-economique/actualites/piratage-du-fisc-un-deuxieme-suspect-age-de-16-ans-mis-en-examen-6adf73bd84284bd44da017c46e8540ef) — AFP via Boursorama, 2026-10-29
