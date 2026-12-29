---
eventId: "TP-2026-0430"
title: "Berlin State Government Data Theft and Leak by Rhysida, August 2026"
date: 2026-08-07
attackType: "Data Breach"
severity: critical
sector: "Government"
geography: "Germany"
threatActor: "Rhysida"
attributionConfidence: A1
reviewStatus: draft_ai
confidenceGrade: A
generatedBy: "new-threat-intel"
generatedDate: 2026-12-24
cves: []
relatedSlugs:
  - "rhysida"
tags:
  - "rhysida"
  - "berlin"
  - "germany"
  - "government"
  - "data-breach"
  - "data-extortion"
  - "terminalfix"
  - "personal-data"
sources:
  - url: "https://www.berlin.de/cyberangriff/informationen-fuer-buergerinnen-und-buerger/"
    publisher: "Berlin Senate Chancellery"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.berlin.de/rbmskzl/aktuelles/pressemitteilungen/2026/pressemitteilung.1706036.php"
    publisher: "Berlin Senate Chancellery"
    publisherType: government
    reliability: R1
    publicationDate: "2026-08-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.berlin.de/rbmskzl/aktuelles/bekanntmachungen/cyberangriff-1750452.php"
    publisher: "Berlin Senate Chancellery"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-11"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.berlin.de/sen/stadt/service/artikel.1717853.php"
    publisher: "Senatsverwaltung für Stadtentwicklung, Bauen und Wohnen"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-17"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.berlin.de/sen/wgp/ueber-uns/artikel.1751192.php"
    publisher: "Senatsverwaltung für Wissenschaft, Gesundheit und Pflege"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-14"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.berlin.de/sen/inneres/aktuelles/artikel.1752778.php"
    publisher: "Senatsverwaltung für Inneres und Sport"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-18"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.datenschutz-berlin.de/datenschutz/hinweise-zum-hackerangriff-auf-berlin/"
    publisher: "Berliner Beauftragte für Datenschutz und Informationsfreiheit"
    publisherType: government
    reliability: R1
    publicationDate: "2026-09-11"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://cert.europa.eu/publications/threat-intelligence/cb26-10/"
    publisher: "CERT-EU"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-02"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://research.hisolutions.com/2026/09/cyberangriff-auf-das-berliner-landesnetz/"
    publisher: "HiSolutions"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-09-10"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.berlin.de/aktuelles/10700588-958090-nach-hackerangriff-akute-gefaehrdung-fue.html"
    publisher: "Berlin.de"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-16"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/berlin-confirms-data-theft-after-rhysida-ransomware-attack-claims/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-31"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.tagesspiegel.de/berlin/rekonstruktion-des-berliner-hackerangriffs-wahrend-das-ultimatum-verstreicht-durchsuchen-mitarbeiter-per-hand-dokumente-16023082.html"
    publisher: "Tagesspiegel"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-15"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.tagesspiegel.de/berlin/hackerangriff-auf-berliner-verwaltung-auch-senatskanzlei-ist-von-datenleck-betroffen-16402711.html"
    publisher: "Tagesspiegel"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-13"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1204.004"
    techniqueName: "Malicious Copy and Paste"
    tactic: "Execution"
    attack-version: "v19"
    confidence: possible
    evidence: "HiSolutions says Germany's cybersecurity agency links the suspected first access to TerminalFix, a campaign of fake captcha pages that get users to run commands. Tagesspiegel describes a phishing link instead."
  - techniqueId: "T1039"
    techniqueName: "Data from Network Shared Drive"
    tactic: "Collection"
    attack-version: "v19"
    confidence: probable
    evidence: "The Senate Chancellery says the stolen data came mainly from shared and personal directories of employees."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The group demanded payment under threat of publication and published the data when Berlin refused."
---

## Summary

Between August 7 and 12, 2026, attackers copied several terabytes of files from the network of Berlin's state government. The Rhysida extortion group claimed the theft on August 28 and asked for 30 Bitcoin, about two million euros. Berlin refused to pay, and the data was published on the dark web on September 4.

The files came from two departments, called Senate administrations: one for urban development, building, and housing, and one for mobility, transport, climate protection, and the environment. In December 2026 the list grew. The Senate Chancellery, which is the mayor's office, and the departments for science and health and for the interior said that records of letters sent to them were also in the stolen data.

Berlin has not published a count of the people affected. The newspaper Tagesspiegel, which analyzed the published files, counts more than 540,000. As of December 22, 2026, the state was still working through the data.

## Technical Analysis

**What was taken.** The Senate Chancellery describes mostly loose files from shared and personal folders of employees, not the databases behind specialized government applications. That makes the review slow, because each file has to be checked for personal data.

**How the attackers got in.** Berlin has not published the cause. Two accounts exist:

- HiSolutions, a German security consultancy, says that Germany's Federal Office for Information Security (BSI) links the suspected first access to a campaign called TerminalFix. Fake captcha pages persuade people to run commands on their own computers. HiSolutions adds that the full course of the attack is not confirmed.
- Tagesspiegel reports that an employee of the transport department clicked a link in a phishing email.

The two could describe parts of one event, but no source reviewed says so. Tagesspiegel also describes weak habits that would have helped an intruder, such as passwords kept in text files and no requirement for a second login factor.

**No encryption reported.** Rhysida is known for ransomware that locks files. The sources reviewed describe only theft, extortion, and publication in Berlin.

### How much data

| Source | Figure |
|---|---|
| Rhysida's claim, reported by BleepingComputer on August 31 | 5.79 TB and about 1.44 million files |
| Tagesspiegel, September | About 5.8 TB and around 1.4 million documents; about 5.3 TB of it when the deadline passed |
| Berlin.de, October 16 | 1.4 million records published |

The state's own information page gives no size. CERT-EU, the security team for European Union institutions, repeats the figure of about 5.79 TB.

## Attack Chain

### Stage 1: First Access

An employee is thought to have been tricked, either through a fake captcha page or a phishing link. This stage is unconfirmed.

### Stage 2: Collection and Theft

Files were copied from August 7 to 12. The state says it has seen no attack on the network since August 13.

### Stage 3: Extortion

Rhysida claimed the attack on August 28 and offered the data for sale from 30 Bitcoin.

### Stage 4: Publication

The deadline passed on September 4 and the group released the files. HiSolutions and Tagesspiegel report a further package on September 6 that was said to include login details.

## Impact Assessment

**People whose data may be exposed.** The urban development department has published the most detailed list. It includes:

- applicants for a rent subsidy from 2016 to April 2020, with income, bank, and in some cases disability details
- job applicants and former employees, including personnel files
- parties to Berlin property contracts from November 2024 to August 14, 2026, with purchase prices, bank details, and copies of identity documents
- households that qualified for education benefits for children from 2015 to 2023, without the children's names
- people who wrote to the department between 2002 and April 2026

**Letters to the mayor and other departments.** The urban development department also ran a digital mail register for other offices. The register recorded the sender, dates, and a short description of each letter. The letters themselves were not taken, according to the Senate Chancellery. The register entries cover letters to the Chancellery from 2018 to August 2026 and to the interior department from April 2017 to August 2026. The science and health department gives periods from 2018 onward and says that in isolated cases an entry reproduces a whole letter.

**Sensitive government material.** HiSolutions, citing the Senate's review as of September 8, says that files marked for official use only, the lowest German classification level, were affected and that nothing with a higher marking had been found. Tagesspiegel reported material on critical infrastructure and civil protection. The interior senator said no evidence had been found that election data was compromised, BleepingComputer reported.

**Services.** The two departments were cut off from the state network on the evening of August 14 and reconnected by August 23. More than 2,000 employees lost internet and email access, according to Tagesspiegel.

## Attribution

[Rhysida](/threat-actors/rhysida/) claimed the attack and published the data. Berlin.de names the group, and CERT-EU says that the city administration confirmed its role. The state's current information page speaks only of a criminal group.

Rhysida runs as a service whose software is used by partners, and no one has been publicly named or charged for the Berlin attack in the sources reviewed. The State Criminal Police Office, the Berlin public prosecutor, and the BSI are among the bodies investigating.

## Timeline

### 2026-08-07 — Data Theft Begins

Files leave the network until August 12.

### 2026-08-13 — First Sign of Trouble

Tagesspiegel reports that a fault message about a central login server reached the state's IT service provider and was at first treated as routine.

### 2026-08-14 — Two Departments Isolated

The affected departments are disconnected from the state network.

### 2026-08-19 — Early Reassurance

Officials say that no sensitive data has left the network, according to Tagesspiegel. This turned out to be wrong.

### 2026-08-23 — Departments Reconnected

The Senate Chancellery says all departments are back online and that forensic work will continue for several weeks.

### 2026-08-28 — Rhysida Claims the Attack

The group demands 30 Bitcoin. By August 31 the mayor has said publicly that the city will not pay.

### 2026-09-04 — Data Published

The files appear on the dark web after the deadline passes.

### 2026-09-10 — Contact Point Opens

Berlin sets up a central address for people affected and keeps a public information page.

### 2026-10-16 — Acute Phase Declared Over

The Senate Chancellery says the attackers did not gain a lasting hold on the network. Analysis of the stolen data continues.

### 2026-12-11 — Mayor's Office Notifies the Public

The Senate Chancellery publishes a notice about its mail register. The science and health department follows on December 14 and the interior department on December 18.

## Remediation & Mitigation

**For people who dealt with the affected departments.** This follows advice from the state and its data protection authority.

- Be suspicious of messages that claim to come from a Berlin authority, even when they mention a real case. Call back on a number you already know.
- Do not pay to a new bank account before checking by phone.
- Ignore unsolicited offers to check whether you are in the leak or to delete your data from the dark web.
- Check bank statements, change reused passwords, and turn on two-factor authentication.
- Report misuse to the police. In Germany, cards and bank access can be blocked by calling 116 116.
- Do not search for or download the published files. This last point is general advice.

**For public bodies and other organizations.** These are general recommendations drawn from the events above.

- Teach staff that a real captcha never asks them to paste or run a command, and restrict PowerShell and the Windows Run box where possible.
- Require phishing-resistant multifactor authentication, and remove passwords stored in files.
- Delete or archive old files. Much of the exposed data was years old.
- Check what data one department processes for others. A shared mail register spread this breach to offices whose own systems were not the target.
- Alert on large outbound transfers. The copying here lasted about six days.
- Avoid saying that no data was taken until the evidence supports it.

## Sources & References

- [Berlin Senate Chancellery: Cyberangriff auf das Landesnetz: Informationen für Bürgerinnen und Bürger](https://www.berlin.de/cyberangriff/informationen-fuer-buergerinnen-und-buerger/) — Berlin Senate Chancellery, 2026-12-22
- [Berlin Senate Chancellery: Senatsverwaltungen wieder ans Landesnetz Berlin angebunden](https://www.berlin.de/rbmskzl/aktuelles/pressemitteilungen/2026/pressemitteilung.1706036.php) — Berlin Senate Chancellery, 2026-08-23
- [Berlin Senate Chancellery: Cyberangriff: Benachrichtigung für betroffene Bürgerinnen und Bürger](https://www.berlin.de/rbmskzl/aktuelles/bekanntmachungen/cyberangriff-1750452.php) — Berlin Senate Chancellery, 2026-12-11
- [Senatsverwaltung für Stadtentwicklung, Bauen und Wohnen: Datenschutzvorfall: Cyberangriff auf das Landesnetz Berlin](https://www.berlin.de/sen/stadt/service/artikel.1717853.php) — Senatsverwaltung für Stadtentwicklung, Bauen und Wohnen, 2026-12-17
- [Senatsverwaltung für Wissenschaft, Gesundheit und Pflege: Datenschutzvorfall: Cyberangriff auf das Landesnetz Berlin](https://www.berlin.de/sen/wgp/ueber-uns/artikel.1751192.php) — Senatsverwaltung für Wissenschaft, Gesundheit und Pflege, 2026-12-14
- [Senatsverwaltung für Inneres und Sport: Cyberangriff: Benachrichtigung für betroffene Bürgerinnen und Bürger](https://www.berlin.de/sen/inneres/aktuelles/artikel.1752778.php) — Senatsverwaltung für Inneres und Sport, 2026-12-18
- [Berliner Beauftragte für Datenschutz und Informationsfreiheit: Cyberangriff auf das Landesnetz Berlin](https://www.datenschutz-berlin.de/datenschutz/hinweise-zum-hackerangriff-auf-berlin/) — Berliner Beauftragte für Datenschutz und Informationsfreiheit, 2026-09-11
- [CERT-EU: Cyber Brief 26-10 - September 2026](https://cert.europa.eu/publications/threat-intelligence/cb26-10/) — CERT-EU, 2026-10-02
- [HiSolutions: Cyberangriff auf das Berliner Landesnetz](https://research.hisolutions.com/2026/09/cyberangriff-auf-das-berliner-landesnetz/) — HiSolutions, 2026-09-10
- [Berlin.de: Nach Hackerangriff: Akute Gefährdung für Verwaltung gebannt](https://www.berlin.de/aktuelles/10700588-958090-nach-hackerangriff-akute-gefaehrdung-fue.html) — Berlin.de, 2026-10-16
- [BleepingComputer: Berlin confirms data theft after Rhysida ransomware attack claims](https://www.bleepingcomputer.com/news/security/berlin-confirms-data-theft-after-rhysida-ransomware-attack-claims/) — BleepingComputer, 2026-08-31
- [Tagesspiegel: Rekonstruktion des Berliner Hackerangriffs: Während das Ultimatum verstreicht, durchsuchen Mitarbeiter per Hand Dokumente](https://www.tagesspiegel.de/berlin/rekonstruktion-des-berliner-hackerangriffs-wahrend-das-ultimatum-verstreicht-durchsuchen-mitarbeiter-per-hand-dokumente-16023082.html) — Tagesspiegel, 2026-09-15
- [Tagesspiegel: Hackerangriff auf Berliner Verwaltung: Auch Senatskanzlei ist von Datenleck betroffen](https://www.tagesspiegel.de/berlin/hackerangriff-auf-berliner-verwaltung-auch-senatskanzlei-ist-von-datenleck-betroffen-16402711.html) — Tagesspiegel, 2026-12-13
