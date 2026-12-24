---
eventId: TP-2026-0048
title: Patriot Regional ECC Cyberattack Disrupts Massachusetts Towns
date: 2026-03-31
attackType: ransomware
severity: high
sector: Government / Emergency Services
geography: United States (Massachusetts)
threatActor: Unknown
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: new-threat-intel-automation
generatedDate: 2026-05-06
cves: []
relatedSlugs: []
tags:
  - "ransomware"
  - "emergency-services"
  - "government"
  - "municipal"
  - "massachusetts"
  - "911"
sources:
  - url: "https://news.jgpr.net/2026/04/01/the-town-of-pepperell-pepperell-police-pepperell-fire-and-patriot-regional-communications-center-responding-to-serious-cyberattack/"
    publisher: "Town of Pepperell"
    publisherType: government
    reliability: R1
    publicationDate: "2026-04-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.town.pepperell.ma.us/AgendaCenter/ViewFile/Minutes/_04292026-4678"
    publisher: "Town of Pepperell"
    publisherType: government
    reliability: R1
    publicationDate: "2026-04-29"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.dunstable-ma.gov/home/news/town-dunstable-cybersecurity-update"
    publisher: "Town of Dunstable"
    publisherType: government
    reliability: R1
    publicationDate: "2026-04-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.townsendpd.org/townsend-public-safety-and-patriot-regional-communications-center-working-with-vendors-in-response-to-cyberattack/"
    publisher: "Townsend Police Department"
    publisherType: government
    reliability: R1
    publicationDate: "2026-04-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.govtech.com/security/massachusetts-towns-impacted-by-emergency-comms-cyber-attack"
    publisher: "Government Technology"
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-02"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://therecord.media/massachusetts-emergency-alert-cyberattack"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-03"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.wcvb.com/article/cyberattack-town-public-safety-systems-patriot-regional/70908585"
    publisher: "WCVB"
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-01"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1486"
    techniqueName: "Data Encrypted for Impact"
    tactic: "Impact"
    attack-version: "v19"
    confidence: "probable"
    evidence: "Pepperell's town administrator told the Select Board that the town's network suffered a ransomware attack and about a week of disrupted access. Encryption itself was not described."
---

## Summary

On March 31, 2026, a cyberattack hit computer systems of the town of Pepperell, Massachusetts, and the Patriot Regional Emergency Communications Center, which is based there. The center answers emergency calls and dispatches responders for Pepperell, Ashby, Dunstable, Groton, and Townsend.

Business and nonemergency phone lines went down in several of the towns. The 911 system kept working, and police and fire crews continued to respond.

Pepperell's town administrator later told the Select Board that it was a ransomware attack, that the town lost normal access to its network for about a week, and that it did not pay. The attacker has not been identified.

## Technical Analysis

Little technical detail is public. The town said in April that the attack came from outside and was not caused by a staff mistake. It has not named the ransomware, the way in, or the systems that were encrypted.

The first statements called it only a "serious cyberattack." The word ransomware comes from the minutes of the April 29 Select Board meeting, which speak of the town's network. The center has not published its own account of the cause in the sources checked.

The Record noted that the center's system is linked to CodeRED, an emergency alert service that a ransomware group took down in November 2025. No official has said that the two events are connected.

## Attack Chain

### Stage 1: Intrusion

The attack came from outside the town's network. The entry point is not public.

### Stage 2: Disruption

Leaders learned of the attack early on March 31. Town and public safety computers and business phone lines were affected.

### Stage 3: Containment

Dunstable's police and fire departments cut all their system connections to the center as a precaution. Pepperell and the center brought in their insurer, outside specialists, and state and federal law enforcement.

## Impact Assessment

**Emergency service.** The 911 phone system ran normally throughout, according to the towns. Neighboring departments could still reach the center through mutual aid channels.

**Phone lines.** Effects differed by town:

- Pepperell and the center lost nonemergency and business lines. Callers were given another number.
- Townsend's lines were down briefly and were restored by April 1.
- Dunstable's main police and fire office lines were down while the investigation continued. The town found no sign that its own systems were hit.
- Groton said its police and fire business lines were down.
- Ashby was among the towns that reported effects on police and fire departments.

**Data.** On April 1, Pepperell and Townsend said there was no evidence that private information had been shared. Pepperell said specialists were still working out what data might have been compromised. As of December 24, 2026, searches found no public result of that review.

## Attribution

No one has been publicly blamed, and the sources checked report no claim of responsibility.

## Timeline

### 2026-03-31 — Attack Discovered

Town and dispatch center leaders learn of the attack early in the morning.

### 2026-04-01 — Towns Go Public

Pepperell, Townsend, and Dunstable publish statements. Townsend says its phone lines are restored.

### 2026-04-03 — Wider Coverage

The Record reports that federal law enforcement has been told and that business lines are still out of service.

### 2026-04-29 — Ransomware Confirmed

Pepperell's Select Board hears that the attack was ransomware, that access was disrupted for about a week, and that no ransom was paid.

## Remediation & Mitigation

Pepperell has not published a list of the changes it made after the attack.

For shared dispatch centers and the towns that use them, the case supports some general steps:

- keep 911 call handling separate from office networks and business phones, and test that separation
- plan in advance how each town can disconnect from a shared center without losing dispatch
- give the public a backup nonemergency number that does not depend on the same phone system
- keep offline backups and practice restoring them
- tell residents what a data review found, even if the answer is that nothing was taken

**Correction, December 24, 2026.** An earlier version dated the attack April 1, left out Groton, and said that crews had gone back to manual radio dispatch and that a separate network had protected 911. The date and list of towns were fixed. The other two statements were removed because no source checked supports them.

## Sources & References

- [Town of Pepperell: The Town of Pepperell, Pepperell Police, Pepperell Fire and Patriot Regional Communications Center Responding to Serious Cyberattack](https://news.jgpr.net/2026/04/01/the-town-of-pepperell-pepperell-police-pepperell-fire-and-patriot-regional-communications-center-responding-to-serious-cyberattack/) — Town of Pepperell, 2026-04-01
- [Town of Pepperell: Select Board Meeting Minutes, April 29, 2026](https://www.town.pepperell.ma.us/AgendaCenter/ViewFile/Minutes/_04292026-4678) — Town of Pepperell, 2026-04-29
- [Town of Dunstable: Town of Dunstable Cybersecurity Update](https://www.dunstable-ma.gov/home/news/town-dunstable-cybersecurity-update) — Town of Dunstable, 2026-04-01
- [Townsend Police Department: Townsend Public Safety and Patriot Regional Communications Center Working with Vendors in Response to Cyberattack](https://www.townsendpd.org/townsend-public-safety-and-patriot-regional-communications-center-working-with-vendors-in-response-to-cyberattack/) — Townsend Police Department, 2026-04-01
- [Government Technology: Massachusetts Towns Impacted by Emergency Comms Cyber Attack](https://www.govtech.com/security/massachusetts-towns-impacted-by-emergency-comms-cyber-attack) — Government Technology, 2026-04-02
- [The Record: Massachusetts emergency communications system impacted by cyberattack](https://therecord.media/massachusetts-emergency-alert-cyberattack) — The Record, 2026-04-03
- [WCVB: 'Serious cyberattack' impacts phones, public safety systems in several Massachusetts towns](https://www.wcvb.com/article/cyberattack-town-public-safety-systems-patriot-regional/70908585) — WCVB, 2026-04-01
