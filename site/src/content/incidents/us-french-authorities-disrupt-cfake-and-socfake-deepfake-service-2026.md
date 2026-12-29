---
eventId: TP-2026-0381
title: "U.S. and French Authorities Disrupt CFAKE and SOCFAKE Deepfake Service"
date: 2026-06-12
attackType: Law Enforcement Disruption
severity: high
sector: Online Abuse / Cybercrime Infrastructure
geography: United States / France
threatActor: "CFake site administrator (convicted in Paris)"
attributionConfidence: A1
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: penfold-bot
generatedDate: 2026-06-18
generation:
  provider: xAI
  model: grok-build
  tool: grok
  agent: penfold-bot
  lane: ernest-penfold-grok-draft
  surface: grok-build
  promptProfile: ernest-penfold-grok-draft-article
cves: []
relatedSlugs: []
tags:
  - deepfake
  - nonconsensual-intimate-images
  - cfake
  - socfake
  - domain-seizure
  - take-it-down-act
  - law-enforcement-disruption
sources:
  - url: "https://www.justice.gov/opa/pr/united-states-seizes-domain-names-publishing-nude-digital-forgeries-famous-women"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2026-06-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.tribunal-de-paris.justice.fr/sites/default/files/2026-06/2026-06-12%20-%20CP%20Cfake%20plateforme%20de%20deepfakes.pdf"
    publisher: "Paris Prosecutor's Office"
    publisherType: government
    reliability: R1
    publicationDate: "2026-06-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://actu.orange.fr/societe/fait-divers/un-informaticien-parisien-condamne-a-un-an-de-prison-ferme-pour-avoir-gere-le-plus-important-site-de-deepfakes-pornographiques-magic-CNT000002qpjpA.html"
    publisher: "Orange Actualités"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.biondi.legal/actualites/deepfakes-pornographiques-un-an-de-prison-ferme-pour-ladministrateur-du-site-cfake"
    publisher: "Biondi Legal"
    publisherType: community
    reliability: R3
    publicationDate: "2026-07-08"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: T1583.001
    techniqueName: Domains
    tactic: Resource Development
    attack-version: "v19"
    confidence: possible
    evidence: The U.S. Department of Justice seized two domain names used to operate the service.
atlasMappings: []
framework-mappings: []
---

## Summary

In June 2026, U.S. and French authorities shut down CFake, a long-running website that published sexual deepfakes of women without their consent. The U.S. Department of Justice seized its two domain names, CFAKE and SOCFAKE, on June 11 under a warrant based on the TAKE IT DOWN Act. French authorities had arrested the site's administrator in Nice the day before.

In July 2026, a Paris criminal court convicted the administrator and sentenced him to two years in prison, one of them suspended, and a fine of EUR 10,000. The court awarded EUR 5,000 in damages to each of 13 civil parties.

French prosecutors put the number of people depicted at about 14,000.

## Technical Analysis

This was a case of image-based abuse carried out through a website, not a computer intrusion. The Paris prosecutor's office said the platform had existed since 2007 and carried more than 300,000 images and about 7,000 videos, with roughly 50 items added each day. It had about 200,000 user accounts, drew nearly 4 million views a month, and earned money from advertising.

In the United States, a federal judge found probable cause that the domains were being used to commit crimes under the TAKE IT DOWN Act. That law, enacted in May 2025, makes it a federal crime to publish sexually explicit digital forgeries of an identifiable adult without consent under certain conditions. In France, the administrator was prosecuted under two provisions: one on running an online platform that enables illegal transactions, and one on complicity in distributing sexual deepfakes made without consent.

## Attack Chain

### Stage 1: Operation of the Site

The administrator ran the platform from 2007. He told the court it had drifted toward sexual material posted by its users.

### Stage 2: Publication and Revenue

Users uploaded material to the site, and advertising produced income for its operator.

### Stage 3: Investigation and Seizure

Italy's Postal and Cybersecurity Police first flagged the site to U.S. investigators. The Justice Department passed information to Paris on May 5, 2026, and the arrest and domain seizures followed in June.

## Impact Assessment

The harm fell on the people depicted. Prosecutors counted about 14,000 victims from many countries, and the court recognized moral harm to each of the 13 who joined the case as civil parties.

Investigators seized the administrator's computer equipment and 34.7 ether, worth about EUR 48,500, which prosecutors described as advertising income from the site.

## Attribution

The Paris prosecutor's office identified the administrator only as Cyrille B., an IT specialist from Nice with no criminal record. According to Orange Actualités, he admitted the facts from the time he was taken into custody and said in court that the site ran on its own and gave him extra income. The Justice Department's release does not name him.

The two sentencing reports used here do not say whether he appealed.

## Timeline

### 2026-05-05 — U.S. Information Sent to Paris

The Justice Department's Computer Crime and Intellectual Property Section sends information to French prosecutors.

### 2026-06-10 — Arrest in Nice

The administrator is arrested and his home is searched.

### 2026-06-11 — Domains Seized

U.S. authorities take control of the two domain names. The French statement gives the date as June 12.

### 2026-06-12 — Case Announced

Both countries publish statements, and French prosecutors request pretrial detention.

### 2026-07-08 — Sentence Reported

The conviction and sentence are reported after a trial scheduled for July 7.

## Remediation & Mitigation

People depicted in such material can report it to the police and ask platforms to remove it. The TAKE IT DOWN Act in the United States and Article 226-8-1 of the French Penal Code both make publication without consent a crime.

Hosting companies, registrars, and advertising networks should act quickly on verified reports of non-consensual sexual imagery and preserve account, payment, and server records for investigators.

## Sources & References

- [U.S. Department of Justice: United States Seizes Domain Names Publishing Nude Digital Forgeries of Famous Women](https://www.justice.gov/opa/pr/united-states-seizes-domain-names-publishing-nude-digital-forgeries-famous-women) — U.S. Department of Justice, 2026-06-12
- [Paris Prosecutor's Office: CFake press release of June 12, 2026](https://www.tribunal-de-paris.justice.fr/sites/default/files/2026-06/2026-06-12%20-%20CP%20Cfake%20plateforme%20de%20deepfakes.pdf) — Paris Prosecutor's Office, 2026-06-12
- [Orange Actualités: Un informaticien parisien condamné à un an de prison ferme pour avoir géré le plus important site de deepfakes pornographiques](https://actu.orange.fr/societe/fait-divers/un-informaticien-parisien-condamne-a-un-an-de-prison-ferme-pour-avoir-gere-le-plus-important-site-de-deepfakes-pornographiques-magic-CNT000002qpjpA.html) — Orange Actualités, 2026-07-08
- [Biondi Legal: Deepfakes pornographiques : un an de prison ferme pour l'administrateur du site CFake](https://www.biondi.legal/actualites/deepfakes-pornographiques-un-an-de-prison-ferme-pour-ladministrateur-du-site-cfake) — Biondi Legal, 2026-07-08
