---
eventId: "TP-2026-0412"
title: "Maileva Data Breach Affecting 22 Million Mail Recipients in France"
date: 2026-09-16
attackType: "Data Breach"
severity: high
sector: "Business Services"
geography: "France"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: "draft_ai"
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-24
cves: []
relatedSlugs:
  - "french-ants-portal-data-breach-2026"
  - "cegedim-sante-health-breach-2026"
tags:
  - "maileva"
  - "docaposte"
  - "la-poste"
  - "france"
  - "data-breach"
  - "third-party-risk"
  - "personal-data"
sources:
  - url: "https://www.lapostegroupe.com/fr/actualite/cyberattaque-de-maileva-ce-quil-faut-savoir"
    publisher: "La Poste Groupe"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-15"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.moselis.fr/mieux-nous-connaitre/nos-actualites/2026/12/11/information-relative-a-un-incident-de-securite-chez-notre-prestataire-maileva/"
    publisher: "Moselis"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://ewatchers.org/info/2026-11-18-maileva-les-coordonnees-de-22-millions-de-personnes-et-39-millions-de-courriers-qui-leur-etaient-envoyes-compromis-279"
    publisher: "eWatchers"
    publisherType: community
    reliability: R2
    publicationDate: "2026-11-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://ewatchers.org/info/2026-09-28-maileva-les-services-d-envoi-de-courriers-suspendus-suite-a-des-acces-non-autorises-a-des-comptes-clients-258"
    publisher: "eWatchers"
    publisherType: community
    reliability: R2
    publicationDate: "2026-09-28"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://frenchbreaches.com/alertes/maileva-mufora09gh9so92vdk"
    publisher: "FrenchBreaches"
    publisherType: media
    reliability: R3
    publicationDate: "2026-11-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://bourse.fortuneo.fr/actualites/une-filiale-de-la-poste-victime-d-un-vol-de-donnees-massif-22-millions-de-personnes-concernees-5065642"
    publisher: "AFP via Fortuneo"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.cyberattaque.org/maileva-les-revelations-exclusives-du-hacker-presume-de-la-poste/"
    publisher: "Cyberattaque.org"
    publisherType: media
    reliability: R3
    publicationDate: "2026-11-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://next.ink/267710/cyberattaque-sur-maileva-filiale-de-la-poste-22-millions-de-personnes-exposees/"
    publisher: "Next"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.solutions-numeriques.com/cyberattaque-maileva-six-jours-de-coupure-apres-une-tentative-de-detournement-de-la-plateforme/"
    publisher: "Solutions Numériques"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-30"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://fuitesinfos.fr/article/2026-10-09-maileva"
    publisher: "Fuites Infos"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-12"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: possible
    evidence: "A Maileva notice of October 5, quoted by eWatchers and FrenchBreaches, says an outside attacker exploited an application flaw to reach the production system. It does not name the flaw or say where it was exposed."
  - techniqueId: "T1213"
    techniqueName: "Data from Information Repositories"
    tactic: "Collection"
    attack-version: "v19"
    confidence: probable
    evidence: "The same notice confirms unauthorized access to the database that tracks mailings, and Maileva later confirmed the theft of names and postal addresses."
---

## Summary

Maileva, a French service that prints and sends letters for businesses, was attacked in mid-September 2026. Its management later confirmed that the names and postal addresses of about 22 million people had been stolen. They are the recipients of letters sent by its client companies.

Maileva belongs to Docaposte, a subsidiary of La Poste. It suspended its platform on September 23 and said it was fully back on September 29. At that time it spoke of attempts to send mail illegitimately. The scale of the data theft became public on November 13 and 14.

Maileva says it informed all of its 20,000 business clients, the data protection authority CNIL and the cybersecurity agency ANSSI. It filed a criminal complaint on September 18. The authorities have named no attacker. In November, an anonymous person claimed the attack and a US$1 million ransom demand, but this has not been confirmed. Whether letters themselves were opened is not settled: Maileva's own notice does not confirm it, while several clients have warned that it was possible.

## Technical Analysis

### How the attacker got in

Maileva has published no technical account. The most detailed description comes from a notice dated October 5, sent to clients and quoted by eWatchers and FrenchBreaches. It says an outside attacker used an application flaw to reach the production system, and it confirms unauthorized access to the database that tracks mailings. The flaw is not identified.

The person who claims the attack gives a different account. They told Cyberattaque.org that they found credentials left in the code of a billing tool and moved on from there to other servers. The site could not confirm this.

### What the systems held

According to those two accounts of the notice:

- **Recipients:** title or gender, name and postal address.
- **Senders at client companies:** account user name, login identifier, email address, and the name of the file that was mailed.
- **Billing system:** identity of billing contacts, invoice amounts and client companies' IBANs.

The tracking database held 39 million mailing references. Merging repeat mailings to the same person gives about 22 million people, so the two figures describe the same data. FrenchBreaches adds that records may go back as far as ten years, depending on the client's contract.

File names matter because they can hint at what a letter was about, even if the letter was not opened.

## Attack Chain

### Stage 1: Entry

The notice dates the first suspicious activity to September 9 and its detection to September 16.

### Stage 2: Access to mailing records

The attacker reached the tracking database. Maileva has not said how long the access lasted or how the data was taken out.

### Stage 3: Attempted misuse of the platform

In September, Maileva told clients that a cybercriminal had tried to gain access in order to send letters illegitimately. It blocked the accounts concerned and shut the platform. It has not said whether any fraudulent letter was sent.

## Impact Assessment

**Recipients.** Maileva's management told AFP that the exposed data was first name, last name and postal address, and that bank details were not affected. That statement concerns recipients. The IBANs mentioned in the October notice belong to client companies.

**Contents of letters.** FrenchBreaches says the October notice does not confirm that letters or attachments were viewed or extracted. Clients describe their own exposure in different ways:

| Organization | What it told people, as reported |
| --- | --- |
| Santé au Travail en Cornouaille (occupational health) | No evidence that contents were viewed or extracted |
| Flandre Opale Habitat (housing) | Possible access to letters from the past ten years, with items such as client number or invoice amount |
| Hôpital Foch (hospital) | Payment reminders from September 9 to 23 may have been viewed, with invoice number, date of care and amount due; type of care and bank details excluded |
| Primagaz (energy) | Reminder letters, with client reference, amounts and invoice details; bank data and passwords excluded |
| Moselis (housing) | Identity data, postal address and mailing data |

The rows for the first four come from Next and Fuites Infos, which summarize the organizations' notices. Moselis published its own.

**Services.** Clients could not send mail through the platform for about six days. La Poste says that no data was altered or destroyed.

**Notification.** La Poste says only the companies that sent the letters can inform recipients. Notices have therefore arrived one client at a time, some of them in December. Maileva puts the number of affected clients at several thousand, according to Fuites Infos. There is no public total of people who have been told.

## Attribution

The attacker is unknown. On November 20, 2026, Cyberattaque.org published statements from an anonymous person who claims the attack. The person says they asked for US$1 million to destroy the data and threatens to publish it in stages. They also claim to hold identity documents, bank documents and letters, which goes well beyond what Maileva has confirmed.

The site could not confirm the person's identity, their access or the origin of the files they sent. It did find that some of the electronic invoice links they supplied still opened on November 19. It says this does not prove when the links were taken or that the invoicing platform was breached. Maileva declined to comment further because of the investigation.

The Paris prosecutor's office told AFP that an investigation is open into an attack on an automated data processing system, Next reports. A Paris police cybercrime brigade is in charge. Searches on December 24, 2026, found no report of an arrest and no published CNIL decision.

## Timeline

### 2026-09-09 — First suspicious activity
Date given in Maileva's October notice.

### 2026-09-16 — Detection
Maileva detects the activity, according to the same notice.

### 2026-09-18 — Complaint filed
La Poste later gives this date for the criminal complaint.

### 2026-09-23 — Platform shut down
Maileva stops all services at 7:00. FrenchBreaches says CNIL was notified that evening.

### 2026-09-29 — Services restored
Reopening starts on September 28. Docaposte declares the services fully operational a day later.

### 2026-10-05 — Notice to clients
Maileva describes the flaw, the database access and the types of data.

### 2026-11-13 — Scale becomes public
Maileva confirms the figure of 22 million in a written reply to a specialist website. It repeats it to AFP the next day.

### 2026-11-15 — La Poste statement
The group publishes a summary and says it will not comment further during the investigation. The page does not state the number of people.

### 2026-11-20 — Unconfirmed claim
Cyberattaque.org publishes the statements of a person who says they carried out the attack and demanded a ransom.

### 2026-12-11 — Clients still notifying
Moselis publishes its notice, two months after it learned of the access to Maileva's database.

## Remediation & Mitigation

Moselis lists the steps that Maileva reported: a review of the platform's components, security patches, checks for hidden persistence, new technical secrets and keys, expired client passwords, tighter monitoring, and watching the dark web.

**People who may be affected**

- Be careful with letters, calls or messages that quote a real address, invoice or landlord and ask for payment or new bank details.
- Check a payment request through a phone number or website you already know, not through the one in the message.
- Archipel Habitat, a housing body in Rennes, has also warned of callers posing as its staff.

**Client companies**

- Maileva's notice says a postal address alone does not automatically require informing individuals. It leaves clients to weigh other factors, such as what file names or letters reveal.
- Change any password that was also used for Maileva, and replace API keys.
- Warn finance teams about fraud that uses real invoice amounts or IBANs.

**Organizations that outsource mail**

- Agree how long the provider keeps addresses, file names and letter copies, and have old records deleted.
- Use neutral file names that say nothing about a person's health, debts or case.
- Settle in the contract who notifies individuals and how quickly the provider must supply a list of them.

## Sources & References

- [La Poste Groupe: Cyberattaque de Maileva, ce qu'il faut savoir](https://www.lapostegroupe.com/fr/actualite/cyberattaque-de-maileva-ce-quil-faut-savoir) — La Poste Groupe, 2026-11-15
- [Moselis: Information relative à un incident de sécurité chez notre prestataire MAILEVA](https://www.moselis.fr/mieux-nous-connaitre/nos-actualites/2026/12/11/information-relative-a-un-incident-de-securite-chez-notre-prestataire-maileva/) — Moselis, 2026-12-11
- [eWatchers: MAILEVA – Les coordonnées de 22 millions de personnes et 39 millions de courriers qui leur étaient envoyés compromis](https://ewatchers.org/info/2026-11-18-maileva-les-coordonnees-de-22-millions-de-personnes-et-39-millions-de-courriers-qui-leur-etaient-envoyes-compromis-279) — eWatchers, 2026-11-18
- [eWatchers: MAILEVA – Les services d'envoi de courriers suspendus suite à des accès non autorisés à des comptes clients](https://ewatchers.org/info/2026-09-28-maileva-les-services-d-envoi-de-courriers-suspendus-suite-a-des-acces-non-autorises-a-des-comptes-clients-258) — eWatchers, 2026-09-28
- [FrenchBreaches: Maileva (groupe La Poste) : 22 millions de personnes touchées par une cyberattaque](https://frenchbreaches.com/alertes/maileva-mufora09gh9so92vdk) — FrenchBreaches, 2026-11-13
- [AFP via Fortuneo: Une filiale de La Poste victime d'un vol de données massif, 22 millions de personnes concernées](https://bourse.fortuneo.fr/actualites/une-filiale-de-la-poste-victime-d-un-vol-de-donnees-massif-22-millions-de-personnes-concernees-5065642) — AFP via Fortuneo, 2026-11-14
- [Cyberattaque.org: Maileva : les révélations exclusives du hacker présumé de La Poste](https://www.cyberattaque.org/maileva-les-revelations-exclusives-du-hacker-presume-de-la-poste/) — Cyberattaque.org, 2026-11-20
- [Next: Cyberattaque sur Maileva, filiale de la Poste : 22 millions de personnes exposées](https://next.ink/267710/cyberattaque-sur-maileva-filiale-de-la-poste-22-millions-de-personnes-exposees/) — Next, 2026-11-16
- [Solutions Numériques: Cyberattaque Maileva : six jours de coupure après une tentative de détournement de la plateforme](https://www.solutions-numeriques.com/cyberattaque-maileva-six-jours-de-coupure-apres-une-tentative-de-detournement-de-la-plateforme/) — Solutions Numériques, 2026-09-30
- [Fuites Infos: Maileva : 22 millions de personnes touchées, onze organisations clientes détaillent leurs courriers exposés](https://fuitesinfos.fr/article/2026-10-09-maileva) — Fuites Infos, 2026-12-12
