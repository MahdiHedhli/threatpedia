---
eventId: "TP-2026-0443"
title: "Belgian State Security Phone Data Breach Through Ivanti EPMM (Reported June 2026)"
date: 2026-06-19
attackType: "Data Breach"
severity: "high"
sector: "Government"
geography: "Belgium"
threatActor: "Unknown"
attributionConfidence: "A6"
reviewStatus: "draft_ai"
confidenceGrade: "C"
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "ivanti-epmm-cve-2026-1340"
  - "ivanti-endpoint-manager-mobile-epmm-cve-2026-6973"
tags:
  - "belgium"
  - "vsse"
  - "state-security"
  - "intelligence-service"
  - "ivanti-epmm"
  - "mobile-device-management"
  - "government"
  - "data-breach"
  - "espionage"
sources:
  - url: "https://www.rtbf.be/article/des-cybercriminels-ont-pirate-les-donnees-gsm-des-agents-de-la-surete-de-l-etat-11743607"
    publisher: "RTBF"
    publisherType: media
    reliability: R2
    publicationDate: "2026-06-19"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://cert.europa.eu/publications/threat-intelligence/cb26-07/"
    publisher: "CERT-EU"
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-01"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.brusselstimes.com/belgium/2200967/gsm-data-from-state-security-agents-hacked"
    publisher: "The Brussels Times"
    publisherType: media
    reliability: R2
    publicationDate: "2026-06-19"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.techzine.com/news/security/142341/belgian-state-security-hit-by-ivanti-data-breach/"
    publisher: "Techzine"
    publisherType: media
    reliability: R2
    publicationDate: "2026-06-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://itdaily.com/news/security/belgian-state-security-service-hit-by-data-breach/"
    publisher: "ITdaily"
    publisherType: media
    reliability: R3
    publicationDate: "2026-06-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://ccb.belgium.be/advisories/warning-remote-code-execution-ivanti-epmm-endpoint-manager-mobile-patch-immediately"
    publisher: "Centre for Cybersecurity Belgium"
    publisherType: government
    reliability: R1
    publicationDate: "2026-02-05"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://cert.europa.eu/publications/security-advisories/2025-018"
    publisher: "CERT-EU"
    publisherType: government
    reliability: R1
    publicationDate: "2025-05-15"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.helpnetsecurity.com/2025/05/23/chinese-cyber-spies-are-using-ivanti-epmm-flaws-to-breach-eu-us-organizations/"
    publisher: "Help Net Security"
    publisherType: media
    reliability: R2
    publicationDate: "2025-05-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.securityweek.com/ivanti-exploitation-surges-as-zero-day-attacks-traced-back-to-july-2025/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-02-19"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.brusselstimes.com/1462020/belgian-intelligence-loses-private-data-to-chinese-hackers"
    publisher: "The Brussels Times"
    publisherType: media
    reliability: R2
    publicationDate: "2025-02-26"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: probable
    evidence: "RTBF reports, and CERT-EU repeats, that attackers exploited flaws in Ivanti Endpoint Manager Mobile. The service has not confirmed the method, and the specific flaws have not been named."
---

## Summary

Belgium's civilian intelligence service, State Security (VSSE), was hit between May 2025 and spring 2026 by a cyberattack that reached data from staff phones, according to the public broadcaster RTBF. It reported on June 19, 2026, that the attackers used flaws in Ivanti Endpoint Manager Mobile (EPMM), the software that RTBF says the service uses to secure staff phones and manage their access rights.

RTBF says names and phone numbers of staff may have been stolen. Its sources say the attackers never reached the internal network that carries classified information.

**Almost everything known comes from RTBF and its unnamed sources.** State Security declined to comment. The EU's computer emergency team, CERT-EU, summarized the case in its June brief and cited RTBF. No Belgian official statement was found in searches on December 25, 2026, and no attacker has been identified.

## Technical Analysis

EPMM is a server that controls an organization's mobile devices. It holds details of each phone and its user, which makes it useful to a spy even if no phone is broken into.

**How they got in.** RTBF says the attackers used flaws in EPMM and reached the place where the information was stored. No report opened names the flaws. Two sets of EPMM flaws that need no login were exploited during the period:

| Flaws | Disclosed | Known exploitation |
|---|---|---|
| CVE-2025-4427 and CVE-2025-4428, used together | May 13, 2025 | Before disclosure, in a limited number of cases |
| CVE-2026-1281 and [CVE-2026-1340](/zero-days/ivanti-epmm-cve-2026-1340/) | January 29, 2026 | Before disclosure; Germany's cyber agency traced EPMM attacks back to July 2025 |

The reported start in May 2025 matches the first pair in time. That is not proof that they were used here. The later flaw [CVE-2026-6973](/zero-days/ivanti-endpoint-manager-mobile-epmm-cve-2026-6973/), disclosed in May 2026, requires administrator access, and no source links it to this case.

**What the platform can reveal.** RTBF says the attackers accessed telephony and email data from service phones. It then cites Ivanti's own guidance on what an attacker can read from a breached EPMM server: names, phone numbers, email addresses, phone identifiers, and the GPS position of devices. The second list describes what the flaws make possible. It does not confirm that locations of Belgian agents were taken.

## Attack Chain

### Stage 1: Entry Through the Management Server

According to RTBF, the attackers exploited EPMM, and the attack began in May 2025. The Brussels Times, citing RTBF, describes it as software from an outside company.

### Stage 2: Access to Stored Data

RTBF reports that they reached telephony and email data from service phones. How often they returned, and whether they had access for the whole period, has not been reported.

### Stage 3: Discovery

RTBF says State Security found the intrusion while inspecting its computer systems in the months before the report. The exact date is not public.

## Impact Assessment

| Data | Status |
|---|---|
| Names and phone numbers of staff | May have been stolen, according to RTBF |
| Email addresses | Reported as exposed by Techzine and ITdaily, citing an internal investigation |
| Details of people contacted from the phones | May be affected, according to RTBF |
| Phone identifiers and GPS positions | Possible through the flaws; not confirmed for this case |
| Classified information | Not reached, according to RTBF's sources |

**Why contact data matters.** Lists of names and numbers could help a foreign service identify intelligence staff, target them, or map whom they speak to. RTBF reports that agents know the risks of phones and email, and that contact with human sources is not made from addresses that could be tied to the service.

No report opened gives the number of people affected.

## Attribution

No one has been identified. RTBF says the intrusion cannot currently be attributed to a specific actor.

Several outlets mention UNC5221, a suspected Chinese espionage group. That link concerns other attacks. In May 2025, EclecticIQ and Wiz tied the use of CVE-2025-4427 and CVE-2025-4428 against organizations in Europe, the United States, and Asia to the group. Techzine notes that no formal attribution exists for the Belgian case, and several actors have exploited EPMM.

**A separate earlier breach.** Belgian media reported in February 2025 that attackers had intercepted about 10 percent of State Security's incoming and outgoing email between 2021 and May 2023 through a flaw in a Barracuda security product. That operation was reported to be the work of Chinese state-backed hackers. RTBF says no formal link has been made between the two.

## Timeline

### 2025-05 — Reported Start

RTBF places the beginning of the intrusion in this month. Ivanti discloses two exploited EPMM flaws on May 13.

### 2026-01-29 — New EPMM Flaws

Ivanti discloses CVE-2026-1281 and CVE-2026-1340. The Centre for Cybersecurity Belgium warns the next day, and by February 5 tells users to assume compromise.

### 2026 spring — Reported End

RTBF gives spring 2026 as the end of the attack. ITdaily reports that the leak has been closed.

### 2026-06-19 — Public Report

RTBF publishes its findings. The federal prosecutor's office does not answer the broadcaster's question about whether it has opened an investigation, and the committee that oversees the intelligence services declines to comment.

### 2026-07-01 — CERT-EU Summary

CERT-EU lists the case in its brief for June.

## Remediation & Mitigation

Several sources told RTBF that State Security had taken measures, but would not describe them.

For organizations that run EPMM:

- **Look for past compromise, not only missing patches.** The Belgian center warned that a backdoor may remain on a fully updated system. It advises an investigation that includes disk images and memory.
- **Search back far enough.** The dates RTBF reports suggest checking from May 2025. German authorities advised July 2025 for the later flaws.
- **Replace secrets.** The center advises new passwords for all system accounts and new private keys used on the system.
- **Watch traffic from the server** for movement to internal systems.
- **Move to a current release.** The linked pages list fixed versions, including those for flaws found after January 2026.

General precautions for services whose staff could be targeted:

- Limit what the management server collects, and turn off location collection where it is not needed.
- Keep the server's administration pages off the internet.
- Treat a breach of this server as exposure of every enrolled user and device, and warn the people concerned.

## Sources & References

- [RTBF: Des cybercriminels ont piraté les données GSM des agents de la Sûreté de l'État](https://www.rtbf.be/article/des-cybercriminels-ont-pirate-les-donnees-gsm-des-agents-de-la-surete-de-l-etat-11743607) — RTBF, 2026-06-19
- [CERT-EU: Cyber Brief 26-07 - June 2026](https://cert.europa.eu/publications/threat-intelligence/cb26-07/) — CERT-EU, 2026-07-01
- [The Brussels Times: Data of Belgian State Security agents hacked](https://www.brusselstimes.com/belgium/2200967/gsm-data-from-state-security-agents-hacked) — The Brussels Times, 2026-06-19
- [Techzine: Belgian State Security hit by Ivanti data breach](https://www.techzine.com/news/security/142341/belgian-state-security-hit-by-ivanti-data-breach/) — Techzine, 2026-06-22
- [ITdaily: Belgian State Security Service hit by data breach](https://itdaily.com/news/security/belgian-state-security-service-hit-by-data-breach/) — ITdaily, 2026-06-22
- [Centre for Cybersecurity Belgium: Warning: Remote Code Execution in Ivanti EPMM Endpoint Manager Mobile, Patch Immediately!](https://ccb.belgium.be/advisories/warning-remote-code-execution-ivanti-epmm-endpoint-manager-mobile-patch-immediately) — Centre for Cybersecurity Belgium, 2026-02-05
- [CERT-EU: Zero-Day Vulnerabilities in Ivanti EPMM](https://cert.europa.eu/publications/security-advisories/2025-018) — CERT-EU, 2025-05-15
- [Help Net Security: Chinese cyber spies are using Ivanti EPMM flaws to breach EU, US organizations](https://www.helpnetsecurity.com/2025/05/23/chinese-cyber-spies-are-using-ivanti-epmm-flaws-to-breach-eu-us-organizations/) — Help Net Security, 2025-05-23
- [SecurityWeek: Ivanti Exploitation Surges as Zero-Day Attacks Traced Back to July 2025](https://www.securityweek.com/ivanti-exploitation-surges-as-zero-day-attacks-traced-back-to-july-2025/) — SecurityWeek, 2026-02-19
- [The Brussels Times: Belgian intelligence loses private data to Chinese hackers](https://www.brusselstimes.com/1462020/belgian-intelligence-loses-private-data-to-chinese-hackers) — The Brussels Times, 2025-02-26
