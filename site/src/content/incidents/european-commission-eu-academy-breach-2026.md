---
eventId: "TP-2026-0477"
title: "European Commission Cyberattack and EU Academy Data Breach"
date: 2026-10-22
attackType: "Data Breach"
severity: high
sector: "Government"
geography: "European Union"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: "draft_ai"
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "european-commission-trivy-breach-2026"
  - "artex-agentic-framework-intrusion-wave-2026"
tags:
  - "european-commission"
  - "eu-academy"
  - "government"
  - "eu"
  - "data-breach"
  - "personal-data"
  - "ai-assisted-attack"
  - "service-disruption"
sources:
  - url: "https://audiovisual.ec.europa.eu/en/media/video/I-298395"
    publisher: "European Commission"
    publisherType: government
    reliability: R1
    publicationDate: "2026-11-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://audiovisual.ec.europa.eu/en/media/video/I-298222"
    publisher: "European Commission"
    publisherType: government
    reliability: R1
    publicationDate: "2026-11-19"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.cert.europa.eu/blog/from-penetration-testing-to-cyber-threat-beware-of-artex"
    publisher: "CERT-EU"
    publisherType: government
    reliability: R1
    publicationDate: "2026-11-05"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://therecord.media/european-commission-confirms-cyberattack-using-ai"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-19"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.securityweek.com/european-commission-confirms-ai-assisted-cyberattack-disrupted-services/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-20"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://ny1.com/nyc/all-boroughs/ap-top-news/2026/11/23/european-commission-warns-eu-academy-users-of-data-leak-after-ai-driven-cyberattack"
    publisher: "Associated Press"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.euronews.com/2026/11/23/exclusive-china-backed-hackers-suspected-behind-ongoing-eu-commission-cyberattack"
    publisher: "Euronews"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bankinfosecurity.com/eu-commission-confirms-data-theft-in-ai-assisted-hack-a-33509"
    publisher: "BankInfoSecurity"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-24"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://thecyberexpress.com/eu-academy-data-breach-exposes-users-names/"
    publisher: "The Cyber Express"
    publisherType: media
    reliability: R3
    publicationDate: "2026-11-24"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/european-commission-confirms-data-theft-in-eu-academy-breach/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-24"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1588.007"
    techniqueName: "Artificial Intelligence"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The Commission's spokesperson said that the campaign involved misuse of a publicly available AI tool. The Commission did not name the tool."
---

## Summary

The European Commission detected a cyberattack on its systems on October 22, 2026. It took several internal applications offline and later confirmed that names and email addresses of people registered on EU Academy had been leaked. EU Academy is an online learning platform on EU policy that is open to people outside the institutions.

The Commission disclosed the attack on November 19 and the EU Academy breach on November 23. Its spokesperson said that the attackers had used a publicly available artificial intelligence (AI) tool, which he did not name. The Commission has not said how the attackers got in, how many users are affected, or who was responsible.

This is a separate incident from the [March 2026 breach of the Commission's Amazon cloud environment](/incidents/european-commission-trivy-breach-2026/). Officials have not linked the two, The Record reported.

## Technical Analysis

**What the Commission has confirmed.** Spokesperson Thomas Regnier described the activity as a cyber campaign and a series of incidents. It was detected on October 22 and confirmed on October 26 after a first investigation. The Commission then shut down several applications as a precaution. By November 19 it said that most were working again and that many elements had been contained.

**Systems affected.** The Commission named EU Academy but declined to say which other services were targeted. News reports are more specific:

- POLITICO reported disruption lasting more than 10 days, according to accounts of its story in The Record and SecurityWeek. The services included the Sysper personnel system, the medical reimbursement system, and translation tools.
- BankInfoSecurity says pay statements, time management, and medical reimbursement were taken offline as a precaution and have been restored.

Both accounts describe services that were unavailable. Neither establishes that data was taken from them.

**Use of AI.** The spokesperson called the campaign AI-generated and said it involved a publicly available tool. He would not identify it. Reports differ on this point:

- POLITICO, as cited by The Record, reported that CERT-EU, the cybersecurity service for EU institutions, had identified the tool as ARTEX.
- BleepingComputer attributes the naming of ARTEX to the Commission itself. That does not match the Commission's November 19 briefing.
- CERT-EU itself wrote on November 5 that AI-driven activity against EU bodies had highly likely involved ARTEX. The Associated Press noted that this did not confirm an attack on the Commission.

No source reviewed describes what the tool did in this attack. The broader use of ARTEX is covered under the [ARTEX intrusion wave](/campaigns/artex-agentic-framework-intrusion-wave-2026/).

**Entry method.** Not disclosed. No vulnerability, malware, or technical indicators have been published for this incident.

## Attack Chain

### Stage 1: Access to Commission systems

Attackers reached Commission systems by a method that has not been made public. The Commission detected them on October 22.

### Stage 2: Movement or probing

Euronews, citing a threat assessment, reported that the attackers did not seem to be after specific systems or people. They appeared to be testing how far they could get into the Commission's networks. The Commission has not confirmed that assessment.

### Stage 3: Data leak

Names and email addresses of EU Academy users were taken. When this happened has not been stated.

## Impact Assessment

**EU Academy users.** The confirmed data types are names and email addresses. The Commission says the scale is still under investigation and has given no number. The sources reviewed contain no confirmation that passwords or course records were exposed.

**Commission staff.** On November 19 the spokesperson said there was no evidence of a data breach affecting staff as a whole. That wording does not rule out effects on individual employees. BankInfoSecurity later reported him as saying that no internal staff information was breached.

**Services.** Several internal applications were unavailable for a time. Public access to EU Academy was disabled. A separate notice says the platform is offline from November 11, 2026, to January 14, 2027, while a new version is built. That notice does not mention the attack, according to The Cyber Express. Users will need new accounts when it returns, and their learning history will not carry over.

**Extortion.** The Commission said it was not aware of any ransom demand.

**Notification.** Users were told through a general message on the EU Academy website and not by individual email. The Commission also informed the European Data Protection Supervisor.

**Status.** On November 23 the spokesperson declined to say that the incident was over. No later official findings, user count, or attribution were found as of December 25, 2026.

## Attribution

The Commission has made no attribution and says it will not do so before its investigation is complete.

Euronews reported on November 23 that the Commission suspects a network of hackers backed by China, citing two unnamed sources. The report says the suspicion rests partly on the use of ARTEX, which was developed in China. Use of a public tool does not identify an attacker, because anyone who obtains it can run it. China denies sponsoring such hacking, the report notes.

No group has publicly claimed the attack in the sources reviewed.

## Timeline

### 2026-10-22 — Attack detected

The Commission finds the first signs of the campaign.

### 2026-10-26 — Attack confirmed

An initial investigation confirms the incident. Preventive measures include taking applications offline.

### 2026-11-05 — CERT-EU warning on ARTEX

CERT-EU publishes a general warning about the framework. It does not mention an attack on the Commission.

### 2026-11-19 — Public disclosure

The Commission confirms the attack, which POLITICO has also reported. It says it had kept quiet so that its defensive measures would work.

### 2026-11-23 — EU Academy breach confirmed

The Commission says names and email addresses of users were leaked and that the platform has been closed to the public.

## Remediation & Mitigation

**At the Commission.** The institution took applications offline, restored most of them, and added security measures to EU Academy. It says it is in close contact with CERT-EU.

**For EU Academy users.** The website notice warns of targeted phishing, impersonation, and spam. It advises users to:

- be wary of unexpected emails and messages
- refuse to share personal information with unknown contacts who mention EU Academy
- contact a data protection authority if they believe their data has been misused

The planned move to a new platform creates an obvious theme for fake messages, such as requests to create a new account. As a general precaution, users should open the official site directly and not follow a link in an email. Anyone who used their EU Academy password elsewhere may want to change it, although no password exposure has been confirmed.

**For public institutions running training or outreach sites.** These are general steps, not findings from this case. The first two follow CERT-EU's advice in its ARTEX warning:

- Reduce the number of systems exposed to the internet, keep administrative interfaces off public networks, and patch exposed systems first.
- Require multi-factor authentication on critical services, and monitor privileged accounts.
- Keep public platforms separate from internal networks and personnel systems.
- Hold only the user data that is needed, and delete inactive accounts.
- Prepare a way to notify users directly when the number affected is not yet known.

## Sources & References

- [European Commission: EC Midday press briefing of 23/11/2026](https://audiovisual.ec.europa.eu/en/media/video/I-298395) — European Commission, 2026-11-23
- [European Commission: EC Midday press briefing of 19/11/2026](https://audiovisual.ec.europa.eu/en/media/video/I-298222) — European Commission, 2026-11-19
- [CERT-EU: From Penetration Testing to Cyber Threat: Beware of ARTEX](https://www.cert.europa.eu/blog/from-penetration-testing-to-cyber-threat-beware-of-artex) — CERT-EU, 2026-11-05
- [The Record: European Commission confirms cyberattack, says hackers used AI tool](https://therecord.media/european-commission-confirms-cyberattack-using-ai) — The Record, 2026-11-19
- [SecurityWeek: European Commission Confirms AI-Assisted Cyberattack Disrupted Services](https://www.securityweek.com/european-commission-confirms-ai-assisted-cyberattack-disrupted-services/) — SecurityWeek, 2026-11-20
- [Associated Press: European Commission warns EU Academy users of data leak after AI-driven cyberattack](https://ny1.com/nyc/all-boroughs/ap-top-news/2026/11/23/european-commission-warns-eu-academy-users-of-data-leak-after-ai-driven-cyberattack) — Associated Press, 2026-11-23
- [Euronews: Exclusive: China-backed hackers suspected behind ongoing EU Commission cyberattack](https://www.euronews.com/2026/11/23/exclusive-china-backed-hackers-suspected-behind-ongoing-eu-commission-cyberattack) — Euronews, 2026-11-23
- [BankInfoSecurity: EU Commission Confirms Data Theft in AI-Assisted Hack](https://www.bankinfosecurity.com/eu-commission-confirms-data-theft-in-ai-assisted-hack-a-33509) — BankInfoSecurity, 2026-11-24
- [The Cyber Express: European Commission Shuts Down EU Academy After Hackers Leak User Data](https://thecyberexpress.com/eu-academy-data-breach-exposes-users-names/) — The Cyber Express, 2026-11-24
- [BleepingComputer: European Commission confirms data theft in EU Academy breach](https://www.bleepingcomputer.com/news/security/european-commission-confirms-data-theft-in-eu-academy-breach/) — BleepingComputer, 2026-11-24
