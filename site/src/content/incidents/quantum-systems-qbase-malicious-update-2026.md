---
eventId: "TP-2026-0486"
title: "Quantum Systems Cyberattack and Reported Malicious QBase Update"
date: 2026-11-12
attackType: "Supply Chain Compromise"
severity: high
sector: "Defense"
geography: "Germany"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: new-threat-intel
generatedDate: 2026-12-25
cves: []
relatedSlugs: []
tags:
  - "quantum-systems"
  - "qbase"
  - "drones"
  - "defense-industry"
  - "germany"
  - "bundeswehr"
  - "software-supply-chain"
  - "malicious-update"
sources:
  - url: "https://www.bundesregierung.de/breg-de/aktuelles/regierungspressekonferenz-vom-13-november-2026-2461076"
    publisher: "German Federal Government"
    publisherType: government
    reliability: R1
    publicationDate: "2026-11-13"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://cert.europa.eu/publications/threat-intelligence/cb26-12/"
    publisher: "CERT-EU"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-01"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.aol.co.uk/articles/quantum-systems-says-grounded-german-092623000.html"
    publisher: "Reuters via AOL"
    publisherType: media
    reliability: R1
    publicationDate: "2026-11-13"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.handelsblatt.com/technik/forschung-innovation/quantum-systems-drohnenhersteller-meldet-massiven-cyberangriff/100269533.html"
    publisher: "Handelsblatt"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-12"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.tagesspiegel.de/politik/dpa-drohnenhersteller-generalstaatsanwalt-ermittelt-nach-cyberattacke-auf-quantum-16282526.html"
    publisher: "dpa via Tagesspiegel"
    publisherType: media
    reliability: R1
    publicationDate: "2026-11-13"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.produktion.de/ruestung-aerospace/cyberangriff-auf-quantum-systems-bundeswehr-zieht-drohnen-laut-bericht-vorsorglich-ab/2766860"
    publisher: "PRODUKTION"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-13"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.wiwo.de/unternehmen/industrie/quantum-systems-cyberangriff-offenbart-bedrohung-fuer-ruester/100269735.html"
    publisher: "WirtschaftsWoche"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-13"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/german-military-drone-operations-disrupted-by-cyberattack/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-13"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.techradar.com/pro/security/hackers-try-to-plant-malware-into-ukraine-bound-drones-germanys-quantum-systems-says-theres-no-risk-after-cyberattack-failed"
    publisher: "TechRadar"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-19"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1195.002"
    techniqueName: "Compromise Software Supply Chain"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: probable
    evidence: "CERT-EU describes the attack as involving a malicious update to the company's QBase software. German media reports say malware was placed on an update server. The company has not said publicly what was targeted."
---

## Summary

Quantum Systems, a German drone manufacturer near Munich, said on November 12, 2026, that it had been the target of a cyberattack by "hostile actors." It had detected the attack at the end of October. The company said that its own teams and the authorities had contained the threat.

CERT-EU, the cybersecurity service for European Union institutions, says the attack involved a malicious update to the company's QBase software, which is used to plan drone flights. Several media reports say the file went out to customers, but they conflict on whether it reached the German armed forces, the Bundeswehr. TechRadar, citing Der Spiegel, says it reached Bundeswehr servers but no drones. WirtschaftsWoche reports that the Bundeswehr was never affected because the army uses different software.

The Bundeswehr temporarily stopped flying the company's drones as a precaution, according to a company spokesperson quoted by Reuters. The company said on November 13 that the drones were back in use. The German Defense Ministry would neither confirm nor deny the reports.

No one has been publicly blamed. Prosecutors in Bamberg are investigating unknown suspects.

## Technical Analysis

**What the company says.** Quantum Systems confirmed an active attack on its systems and said it had been contained. According to the news agency dpa, it did not say what the attackers were after. The company says operating its systems poses no risk to users.

**What media reports add.** Citing Der Spiegel, TechRadar reports that malware was disguised as a normal QBase update. Security checks at the receiving end found it, the report says, before it reached any aircraft. The news agency dpa cites the Süddeutsche Zeitung as saying that malware was placed on a server used for updates.

WirtschaftsWoche reports that attackers gained access to a company server at the end of October and sent out the manipulated update the following week. It says the malware was apparently installed on two customer laptops, which company sources said were isolated and replaced.

**What is not known.** None of the sources reviewed explains how the attackers got in or what the malware was designed to do. The reports conflict on whether Bundeswehr systems received the file, and the ministry has not settled the point. CERT-EU says the number of affected customers remained unclear. No indicators of compromise were found in public sources.

## Attack Chain

The outline below rests on media reports and CERT-EU's summary. The company has not confirmed these steps in detail.

### Stage 1: Access to the Company

Attackers entered the company's internal systems, reportedly at the end of October. The method has not been published.

### Stage 2: Update Server Misused

Malware was reportedly placed on an update server and made to look like a QBase update.

### Stage 3: Delivery to Customers

The file reportedly reached several customers. Reports differ on whether the Bundeswehr was among them.

### Stage 4: Discovery

Checks reportedly found the file before it was passed on to drones.

## Impact Assessment

**German armed forces.** The company says the Bundeswehr was the only customer to ground its systems. Handelsblatt, citing the company, reports a flight ban within Germany that began on a Friday afternoon and lasted until early in the week of the announcement. The Financial Times reported that the grounding kept Quantum Systems out of a recent military exercise, according to Reuters.

**Position of the ministry.** At the government press conference on November 13, a Defense Ministry spokesperson said the ministry had seen the reports and referred questions to the company. The spokesperson declined to discuss operational readiness and did not say when the ministry learned of the attack.

**Other customers.** The company says its fleet kept operating normally elsewhere.

**Data.** None of the sources reviewed reports data theft.

## Attribution

The attackers have not been identified. The company refers only to hostile actors. It believes it was targeted because its work matters to its customers' security, and it points to a pattern of attacks on European defense companies that support Ukraine.

The news agency dpa noted on November 13 that no one had publicly said whether Russia or a Russian group was responsible. No later attribution was found in searches on December 25, 2026.

The Bamberg public prosecutor general's office leads the criminal investigation through its cybercrime unit, together with the Bavarian State Criminal Police Office. Germany's domestic intelligence service, its military counterintelligence service, and the Federal Office for Information Security are also examining the attack, dpa reports.

## Timeline

### 2026-10 — Attack Detected

The company detects the attack at the end of the month. No exact day has been given.

### 2026-11-12 — Public Disclosure

Quantum Systems publishes a statement in the evening. On the same day, the Financial Times reports that the Bundeswehr has grounded the company's drones.

### 2026-11-13 — Drones Reported Back in Use

The company says the fleet is operating normally, including in Germany. The Defense Ministry declines to confirm or deny the reports. Prosecutors in Bamberg confirm an investigation.

### 2026-12-01 — CERT-EU Summary

CERT-EU includes the case in its November brief and describes the grounding as reported.

## Remediation & Mitigation

**Company response.** Quantum Systems says its IT and security teams contained the attack together with the authorities, and that the attack was formally reported.

**For software suppliers.** The following is general advice for protecting an update channel:

1. Sign updates with keys kept apart from build and update servers.
2. Compare published files with the approved build, and alert on any difference.
3. Limit who can publish an update, and require a second person to approve it.
4. Agree in advance how customers will be warned and how an update will be withdrawn.

**For organizations that receive updates.** Also as general advice:

1. Check the signature of each update and test it on a separate system before wider use.
2. Keep planning and control computers off general office networks.
3. Keep records of which update was installed where and when, so that affected systems can be found quickly.
4. Ask suppliers directly for file details if they report a compromised update.

## Sources & References

- [German Federal Government: Regierungspressekonferenz vom 13. November 2026](https://www.bundesregierung.de/breg-de/aktuelles/regierungspressekonferenz-vom-13-november-2026-2461076) — German Federal Government, 2026-11-13
- [CERT-EU: Cyber Brief 26-12 - November 2026](https://cert.europa.eu/publications/threat-intelligence/cb26-12/) — CERT-EU, 2026-12-01
- [Reuters via AOL: Quantum Systems says grounded German military drones flying again after cyberattack](https://www.aol.co.uk/articles/quantum-systems-says-grounded-german-092623000.html) — Reuters via AOL, 2026-11-13
- [Handelsblatt: Quantum Systems: Drohnenhersteller meldet massiven Cyberangriff](https://www.handelsblatt.com/technik/forschung-innovation/quantum-systems-drohnenhersteller-meldet-massiven-cyberangriff/100269533.html) — Handelsblatt, 2026-11-12
- [dpa via Tagesspiegel: Drohnenhersteller: Generalstaatsanwalt ermittelt nach Cyberattacke auf Quantum](https://www.tagesspiegel.de/politik/dpa-drohnenhersteller-generalstaatsanwalt-ermittelt-nach-cyberattacke-auf-quantum-16282526.html) — dpa via Tagesspiegel, 2026-11-13
- [PRODUKTION: Cyberangriff auf Quantum Systems: Bundeswehr zieht Drohnen laut Bericht vorsorglich ab](https://www.produktion.de/ruestung-aerospace/cyberangriff-auf-quantum-systems-bundeswehr-zieht-drohnen-laut-bericht-vorsorglich-ab/2766860) — PRODUKTION, 2026-11-13
- [WirtschaftsWoche: Quantum Systems: Cyberangriff offenbart Bedrohung für Rüster](https://www.wiwo.de/unternehmen/industrie/quantum-systems-cyberangriff-offenbart-bedrohung-fuer-ruester/100269735.html) — WirtschaftsWoche, 2026-11-13
- [BleepingComputer: German military drone operations disrupted by cyberattack](https://www.bleepingcomputer.com/news/security/german-military-drone-operations-disrupted-by-cyberattack/) — BleepingComputer, 2026-11-13
- [TechRadar: Hackers try to plant malware into Ukraine-bound drones — Germany's Quantum Systems says there's 'no risk' after cyberattack failed](https://www.techradar.com/pro/security/hackers-try-to-plant-malware-into-ukraine-bound-drones-germanys-quantum-systems-says-theres-no-risk-after-cyberattack-failed) — TechRadar, 2026-11-19
