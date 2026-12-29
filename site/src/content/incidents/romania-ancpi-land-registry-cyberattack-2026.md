---
eventId: "TP-2026-0399"
title: "Romania Land Registry (ANCPI) Ransomware Attack"
date: 2026-07-14
attackType: "Ransomware and Data Theft"
severity: critical
sector: "Government"
geography: "Romania"
threatActor: "ByteToBreach"
attributionConfidence: A1
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: new-threat-intel
generatedDate: 2026-12-24
cves:
  - "CVE-2021-35464"
  - "CVE-2021-22205"
relatedSlugs: []
tags:
  - "romania"
  - "ancpi"
  - "land-registry"
  - "e-terra"
  - "bytetobreach"
  - "ransomware"
  - "double-extortion"
  - "government"
  - "vmware-esxi"
  - "unpatched-systems"
sources:
  - url: "https://www.go4it.ro/wp-content/uploads/2026/07/DNSC-T66-v2026.07.22-Anexa-tehnica-incident-ANCPI.pdf"
    publisher: "DNSC"
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-22"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://gov.ro/ro/media/comunicate/stadiul-repunerii-in-functiune-a-sistemului-informatic-e-terra-in-urma-incidentului-de-securitate-cibernetica"
    publisher: "Government of Romania"
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-27"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cert.europa.eu/publications/threat-intelligence/cb26-08/"
    publisher: "CERT-EU"
    publisherType: government
    reliability: R1
    publicationDate: "2026-08-03"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cert.europa.eu/publications/threat-intelligence/cb26-09/"
    publisher: "CERT-EU"
    publisherType: government
    reliability: R1
    publicationDate: "2026-09-03"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://therecord.media/romania-cyberattack-land-registry"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://hotnews.ro/hackerul-care-sustine-ca-a-spart-serverele-agentiei-pentru-cadastru-despre-datele-furate-nu-le-vand-chiar-oricui-2303303"
    publisher: "HotNews.ro"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://curierulnational.ro/dnsc-face-precizari-privind-informatiile-aparute-in-spatiul-public-referitoare-la-incidentul-ancpi/"
    publisher: "Curierul Național"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-03"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.digi24.ro/digieconomic/digital/e-terra-revine-treptat-la-normal-extrasele-de-carte-funciara-pot-fi-solicitate-din-nou-ce-servicii-ancpi-raman-oprite-114239"
    publisher: "Digi Economic"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.oradesibiu.ro/2026/12/07/myeterra-a-repornit-proprietarii-pot-lua-din-nou-gratuit-extrasul-de-carte-funciara-online/"
    publisher: "Ora de Sibiu"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-07"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: probable
    evidence: "DNSC concludes that initial access came through a flaw in an internet-facing OpenAM/ForgeRock server, which it calls the most likely starting point."
  - techniqueId: "T1505.003"
    techniqueName: "Web Shell"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "DNSC describes a JSP web shell placed on the OpenAM server."
  - techniqueId: "T1552"
    techniqueName: "Unsecured Credentials"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "DNSC maps this technique and describes device passwords recovered from reversibly encrypted storage."
  - techniqueId: "T1213"
    techniqueName: "Data from Information Repositories"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "DNSC maps this technique; the attacker reached source code repositories for the e-Terra platform."
  - techniqueId: "T1486"
    techniqueName: "Data Encrypted for Impact"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "DNSC found that the attacker's ransomware encrypted virtual machines on several ESXi hosts."
  - techniqueId: "T1490"
    techniqueName: "Inhibit System Recovery"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "DNSC maps this technique and reports deleted virtual machine backups."
---

## Summary

A ransomware attack on Romania's National Agency for Cadastre and Land Registration (ANCPI) halted property transactions across the country in July 2026. The agency's systems went down on July 14, including e-Terra, the national platform for land registry and cadastral records. Notaries could not obtain the extracts needed for sales and mortgages.

e-Terra returned in stages on August 11 and 12, about four weeks later. MyEterra, the version for the public, was restored in December.

Romania's National Cyber Security Directorate (DNSC) attributed the attack to ByteToBreach, a financially motivated actor that had claimed it and offered data for sale. DNSC found that virtual machines were encrypted and deleted after an intrusion that began on July 10. The government says the central cadastral database, which holds property and ownership records, was not affected.

## Technical Analysis

DNSC's interim technical analysis, dated July 22, is the most detailed account. DNSC did not publish it: the document was an annex to a briefing for other state authorities and later appeared online. On September 3, DNSC confirmed that it was genuine but said that it was not the final report, which had not yet been issued. The findings below should be read as preliminary. The authors themselves warn that logging was missing in critical areas, and several findings rest on screenshots and files published by the attacker instead of on the agency's own logs.

**Entry point.** DNSC concludes that the attacker first exploited CVE-2021-35464, a flaw known since 2021, in an internet-facing OpenAM/ForgeRock login server. It calls that server the most likely starting point. A web shell on the server gave access to administrative credentials and then to a user directory.

**Spread.** The attacker went on to compromise a payment application server and a GitLab server that had not been patched against CVE-2021-22205. A password recovered from GitLab had been reused elsewhere. The intruder also gained access to monitoring tools and to stored credentials for network devices.

**Control of the virtual environment.** On July 13 the attacker logged in to the vCenter management server with an administrator account. The software version was no longer supported.

**Weaknesses.** DNSC says the attack succeeded because several problems combined. Firewalls were outdated or unsupported, production machines could reach the management network, passwords were reused, and antivirus software ran only on employee workstations. The Record quoted DNSC director Dan Cimpean as saying it "wasn't a very complex attack."

**How many machines.** ANCPI's first assessment was that about 100 of 700 virtual machines had been deleted. DNSC later found evidence of 1,083 machines in the environment. It gives no total for those that were encrypted. ANCPI's IT staff said the deleted backups were mainly of test machines.

## Attack Chain

### Stage 1: Initial Access

On July 10, the attacker exploited the exposed login server, according to DNSC. The time comes from the attacker's own screenshots.

### Stage 2: Credential Theft and Lateral Movement

Between July 11 and 13, stolen and reused credentials opened the payment server, GitLab, monitoring systems, and network devices.

### Stage 3: Data Theft

Source code, directory data, and network information were copied. The command history suggests that the disk image of a domain controller was also sent to an outside server.

### Stage 4: Encryption and Deletion

After taking over vCenter on July 13, the attacker deleted virtual machines and backups and ran ransomware on several ESXi hosts. A ransom note was left on one of them.

## Impact Assessment

**Property market.** Land registry services, official email, and the applications used by notaries, lawyers, and surveyors went offline. The Record reported that transactions nationwide came to a standstill, weeks before a planned rise in value-added tax on new homes. About 94,000 requests were pending when the systems failed, and ANCPI extended the legal deadlines for them.

**Length of the outage.** CERT-EU's July brief refers to a week offline. The interruption to e-Terra lasted longer. Staff and notaries regained access on August 11, and surveyors, court experts, and bailiffs on August 12. Other public platforms stayed offline at that point. ANCPI announced the return of MyEterra on December 7. Accounts from the older ePay platform were moved there, and existing MyEterra users must change their passwords and turn on two-step sign-in.

**Registry data.** The government said on July 27 that there was no evidence the attackers had reached the central cadastral database. DNSC considered it very unlikely that the attacker held its contents. ANCPI shut the database down after discovering the attack, and a replica exists at another site.

**User data.** This is less settled. The Record reported on July 20 that investigators had found no evidence of stolen personal data. Two days later, DNSC described the extraction of user directory records containing names, email addresses, and password hashes. The attacker put the number at about 2 million, a figure that DNSC did not verify. On July 27, the government said it was still examining whether user data was affected. No later official conclusion was found.

**Source code.** DNSC says code for e-Terra and for the national address register, RENNS, was exposed.

## Attribution

DNSC names ByteToBreach and describes it as probably one person or a small group that sells both access and data. It suggests a possible origin in Algeria or Greece, with moderate confidence. Romanian authorities quoted by The Record do not consider it state-backed. The security company KELA has published the name of an alleged operator, which Romanian authorities have not verified.

A person claiming to be the hacker told Euronews Romania that the motive was purely financial and apologized to citizens and ANCPI's IT staff. The same person denied asking for 10 million euros, HotNews.ro reported. DNSC calls the case double extortion and found a ransom note, but its analysis gives no amount. No source reviewed says that a ransom was paid.

CERT-EU reports that researchers also linked ByteToBreach to a ransomware attack on Hungary's State Treasury disclosed on August 2.

The government says judicial authorities have opened a criminal investigation. Searches through December 24, 2026, found no report of an arrest or charges.

## Timeline

### 2026-07-10 — Intrusion Begins

DNSC dates the first access to this day, based on the attacker's screenshots.

### 2026-07-13 — Attacker Controls vCenter

An administrator account is used to log in to the virtualization platform.

### 2026-07-14 — Systems Fail

ANCPI detects the attack and reports it to DNSC. One section of DNSC's analysis gives July 13 as the detection date, but its detailed timeline uses July 14 at 5:45.

### 2026-07-17 — Hacker Speaks to the Press

ByteToBreach's claims, including the deletion of backups, are reported in Romania.

### 2026-07-22 — DNSC Completes Interim Analysis

The document sets out the intrusion path and the security failures behind it.

### 2026-07-27 — Government Confirms Ransomware

It says the attack encrypted and deleted part of the virtual infrastructure. Applications are being moved to the government cloud.

### 2026-08-11 — e-Terra Restarts

Agency staff and notaries are the first to regain access. Other professional users follow the next day.

### 2026-09-03 — DNSC Comments on the Circulating Document

The directorate says the July analysis is not its final report. Searches through December 24, 2026, did not find a final version.

### 2026-12-07 — MyEterra Returns

ANCPI announces that owners can again obtain free extracts online.

## Remediation & Mitigation

**What Romania did.** The government said ANCPI was moving e-Terra to the government cloud, segmenting its network, requiring multifactor authentication for privileged accounts, and adding continuous monitoring. DNSC and two other state bodies were running independent security tests ahead of the restart.

**ePay users.** The government advised them to change their passwords, especially if reused elsewhere, and to be wary of unsolicited requests for personal or financial information.

**Similar organizations.** DNSC's recommendations and findings point to these priorities:

1. Patch internet-facing login and code-hosting systems. The flaws described here had been public for about five years.
2. Isolate virtualization management from production networks, and retire unsupported versions.
3. Require multifactor authentication for VPN and privileged accounts, and stop password reuse between systems.
4. Keep immutable, offsite backups that cannot be deleted from the same management plane, and test them.
5. Run endpoint protection on servers as well as workstations.
6. Send logs to a central system and keep them long enough to investigate.
7. Prepare a manual or standby process for registries on which other transactions depend.

## Sources & References

- [DNSC: Analiză tehnică intermediară cu privire la incidentul de securitate cibernetică produs în infrastructura ANCPI (copy hosted by Go4IT)](https://www.go4it.ro/wp-content/uploads/2026/07/DNSC-T66-v2026.07.22-Anexa-tehnica-incident-ANCPI.pdf) — DNSC, 2026-07-22
- [Government of Romania: Stadiul repunerii în funcțiune a sistemului informatic e-Terra, în urma incidentului de securitate cibernetică](https://gov.ro/ro/media/comunicate/stadiul-repunerii-in-functiune-a-sistemului-informatic-e-terra-in-urma-incidentului-de-securitate-cibernetica) — Government of Romania, 2026-07-27
- [CERT-EU: Cyber Brief 26-08 - July 2026](https://cert.europa.eu/publications/threat-intelligence/cb26-08/) — CERT-EU, 2026-08-03
- [CERT-EU: Cyber Brief 26-09 - August 2026](https://cert.europa.eu/publications/threat-intelligence/cb26-09/) — CERT-EU, 2026-09-03
- [The Record: Romania races to restore land registry after cyberattack disrupts property market](https://therecord.media/romania-cyberattack-land-registry) — The Record, 2026-07-20
- [HotNews.ro: Hackerul care susține că a spart serverele Agenției pentru Cadastru, despre datele furate: „Nu le vând chiar oricui”](https://hotnews.ro/hackerul-care-sustine-ca-a-spart-serverele-agentiei-pentru-cadastru-despre-datele-furate-nu-le-vand-chiar-oricui-2303303) — HotNews.ro, 2026-07-17
- [Curierul Național: DNSC face precizări privind informațiile apărute în spațiul public referitoare la incidentul ANCPI](https://curierulnational.ro/dnsc-face-precizari-privind-informatiile-aparute-in-spatiul-public-referitoare-la-incidentul-ancpi/) — Curierul Național, 2026-09-03
- [Digi Economic: e-Terra revine treptat la normal. Extrasele de carte funciară pot fi solicitate din nou. Ce servicii ANCPI rămân oprite](https://www.digi24.ro/digieconomic/digital/e-terra-revine-treptat-la-normal-extrasele-de-carte-funciara-pot-fi-solicitate-din-nou-ce-servicii-ancpi-raman-oprite-114239) — Digi Economic, 2026-08-12
- [Ora de Sibiu: MyEterra a repornit: proprietarii pot lua din nou gratuit extrasul de carte funciară, online](https://www.oradesibiu.ro/2026/12/07/myeterra-a-repornit-proprietarii-pot-lua-din-nou-gratuit-extrasul-de-carte-funciara-online/) — Ora de Sibiu, 2026-12-07
