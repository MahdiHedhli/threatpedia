---
eventId: "TP-2026-0428"
title: "UK Small-Scale Power Generator Cyberattack, July 2026"
date: 2026-08-22
attackType: "Operational Disruption"
severity: high
sector: "Energy & Utilities"
geography: "United Kingdom"
threatActor: "Unknown"
attributionConfidence: A4
reviewStatus: draft_ai
confidenceGrade: C
generatedBy: new-threat-intel
generatedDate: 2026-12-24
cves: []
relatedSlugs:
  - "plc-attacks-us-water-energy-2026"
  - "ukraine-power-grid-attack-2015"
  - "orlen-tauron-cyberattacks-2026"
tags:
  - "united-kingdom"
  - "energy"
  - "power-generation"
  - "critical-infrastructure"
  - "operational-technology"
  - "iran"
sources:
  - url: "https://www.gov.uk/government/speeches/security-minister-launches-national-cyber-action-plan"
    publisher: "UK Government"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-09"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.gov.uk/government/news/uk-sanctions-russian-spies-behind-cyber-attack-on-britain"
    publisher: "UK Government"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://hansard.parliament.uk/Commons/2026-12-14/debates/07EE920B-6A71-4946-930E-46285D30FB61/a"
    publisher: "UK Parliament"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://assets.publishing.service.gov.uk/media/6a71b7e4dc689ac736a47661/reshaping-cyber-regulation-in-downstream-gas-and-electricity-gov-response.pdf"
    publisher: "UK Government"
    publisherType: government
    reliability: R1
    publicationDate: "2026-08-05"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cert.europa.eu/publications/threat-intelligence/cb26-09/"
    publisher: "CERT-EU"
    publisherType: government
    reliability: R1
    publicationDate: "2026-09-03"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.irishtimes.com/world/uk/2026/08/23/iran-linked-hackers-accused-of-cyberattack-that-shut-down-british-power-plant/"
    publisher: "The Irish Times"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-23"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.helpnetsecurity.com/2026/08/24/uk-power-plant-cyberattack/"
    publisher: "Help Net Security"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.cybersecuritydive.com/news/uk-power-facility-disabled-Iran-cyberattack/828599/"
    publisher: "Cybersecurity Dive"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.levelblue.com/blogs/spiderlabs-blog/energy-disruption-in-uk-critical-infrastructure-and-the-growing-ot-cyber-threat"
    publisher: "LevelBlue"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-08-25"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.itv.com/news/2026-12-09/uk-to-show-actions-have-consequences-by-boosting-cyber-attack-capability"
    publisher: "ITV News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-09"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.al-monitor.com/originals/2026/12/britain-says-iran-highly-likely-behind-cyberattack-uk-company"
    publisher: "Reuters via Al-Monitor"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-09"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.yahoo.com/news/us/articles/russian-cyber-attack-took-power-161002549.html"
    publisher: "The Telegraph"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-14"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1489"
    techniqueName: "Service Stop"
    tactic: "Impact"
    attack-version: "v19"
    confidence: possible
    evidence: "The generator was reported offline for four days after a cyberattack. It is not public whether the attackers stopped it or the operator shut it down as a precaution, so this is only the nearest match."
---

## Summary

A small power generator in the United Kingdom was offline for four days in July 2026 after a cyberattack, according to The Telegraph, which first reported the incident on August 22. The Department for Energy Security and Net Zero confirmed an incident at a "small-scale energy generator" and said that the wider energy system was never at risk.

**The operator is unnamed.** Neither the government nor the National Cyber Security Centre (NCSC) has identified the company or the site, and CERT-EU says they cited security reasons. The day of the attack and the way the attackers got in are also not public.

Press reports linked the attack to Iran from the start. On December 9, Security Minister Dan Jarvis said that Iranian state actors had "highly likely" attacked industrial devices around the world in July and that a UK company was disrupted. He declined to name the company, and neither ITV News nor Reuters could establish whether it was the generator.

**A second UK energy attack is a separate case.** On December 14, the government blamed Russia's FSB for an attack in June 2026 on another unnamed energy target. The Telegraph treats the June and July attacks as two different incidents. The two are easily confused because both involved small sites and neither victim has been named.

## Technical Analysis

No technical account of the July attack has been published. As of December 24, 2026, no source reviewed gives:

- how the attackers gained access
- which control equipment or software was involved
- whether attackers changed or stopped any generating equipment
- any malware, address, or other indicator

LevelBlue made the same point in August. It noted that the plant may have been taken offline as a precaution or during recovery, and that a four-day outage does not by itself prove that attackers controlled the machinery. Cybersecurity Dive reported that officials did not say whether programmable logic controllers, the devices that run industrial equipment, had been tampered with.

Jarvis's December statement mentions "industrial devices" but no maker, model, or method. In the United States, attackers were disrupting industrial controllers at [water and energy utilities](/campaigns/plc-attacks-us-water-energy-2026/) during the same period. No official source reviewed connects those events with the UK generator.

## Attack Chain

### Stage 1: Initial access

Not public.

### Stage 2: Activity inside the site

Not public. It is not known whether the attackers reached the control systems or only the office network.

### Stage 3: Loss of generation

The generator stopped supplying power for four days, according to The Telegraph's sources. Officials have not confirmed the length of the outage in the statements reviewed, and they have not said who shut the plant down.

## Impact Assessment

**Electricity supply.** The government said that there was no risk to the wider system. Reports describe no effect on customers. The Irish Times, carrying a Guardian report, said the NCSC was understood not to have received reports of outages from regulated power station operators.

**The operator.** Costs, damage, and any loss of data have not been disclosed.

**Regulation.** The case drew attention to smaller sites. Under UK network security rules, electricity generation counts as an essential service only at a combined capacity of 2 gigawatts or more. In a response published on August 5, before the attack was reported, the government had already said that it would assess whether that threshold should change. The same document promises proposals by the end of 2027 for basic cyber resilience requirements covering every company licensed by the energy regulator, Ofgem. It aims to have a basic level in place across the sector by the end of 2030.

## Attribution

**The July generator attack.** The UK government has not publicly said who attacked this generator. When Energy Minister Michael Shanks and the energy department confirmed the incident in August, their published comments did not mention Iran. The link comes from The Telegraph's unnamed sources and later press coverage. CERT-EU, the cybersecurity service of the European Union institutions, also described the attackers as Iran-linked in its monthly brief, but that is not a UK finding. Cybersecurity Dive reported that a group calling itself APT Iran denied Iranian involvement in a Telegram post seen by Check Point researchers. That denial is unverified.

**The December 9 statement on Iran.** Jarvis's wording covers a worldwide attack on industrial devices in July and one disrupted UK company. He told reporters there was a "clear link" between activity directed by Iran and the effect on a UK organization, but he would not name it. The month fits the generator case. The government has not confirmed that they are the same event, and Reuters said it could not immediately confirm it either.

**The June attack blamed on Russia.** The government said on December 14 that FSB Centre 16 had "almost certainly" attacked a target in the energy sector in June, and it sanctioned the unit. It called this the first known offensive cyberattack on the UK by the Russian state. Shanks told Parliament that the target was small and declined to identify it, citing security. The Telegraph reported that this attack also took a small generator offline, for a period that officials would not disclose. The Kremlin rejected the accusation.

| | June 2026 | July 2026 |
|---|---|---|
| Target | Small energy target, unnamed | Small-scale generator, unnamed |
| Reported outage | Yes, length not disclosed | Four days |
| Blamed on | FSB Centre 16, by the UK government | Iran-linked hackers, by press reports |
| First made public | December 14 | August 22 |

## Timeline

### 2026-06 — Separate attack on an energy target

An unnamed UK energy target is attacked. The government blames Russia's FSB six months later.

### 2026-07 — Generator goes offline

A small generator is out of service for four days. The exact dates are not public.

### 2026-08-22 — First report

The Telegraph reports the shutdown and links it to Iran.

### 2026-08-23 — Government comment

The energy department's comment, confirming an incident at a small-scale generator, appears in press reports. By the next day, Shanks had said that officials briefed energy company chiefs and shared security advice.

### 2026-12-09 — UK statement on Iran

Jarvis says Iranian state actors were highly likely behind a July attack on industrial devices. He does not name the UK company that was disrupted.

### 2026-12-14 — UK statement on Russia

The government attributes the June attack to FSB Centre 16 and announces sanctions.

## Remediation & Mitigation

No advice specific to this incident has been published, because the method is unknown. The following steps are general practice for operators of small power sites:

- Remove control devices and operator screens from the public internet. Put remote access, including access by maintenance contractors, behind a VPN with multifactor authentication.
- Separate control networks from office networks, and restrict which computers can change controller settings.
- Replace default passwords on controllers, gateways, and modems.
- Keep offline copies of controller programs and settings, and practice restoring them. Recovery time decides how long a small site stays offline.
- Prepare a way to run or safely stop the plant by hand if control systems cannot be trusted.
- Record remote sessions and changes to controller programs, and keep those logs away from the control network.
- Report incidents to the NCSC, even where the site is below the legal reporting threshold.

Companies that manage many small sites through one remote platform should treat that platform as critical, because a single intrusion could affect all of them.

## Sources & References

- [UK Government: Security Minister launches National Cyber Action Plan](https://www.gov.uk/government/speeches/security-minister-launches-national-cyber-action-plan) — UK Government, 2026-12-09
- [UK Government: UK sanctions Russian spies behind cyber-attack on Britain](https://www.gov.uk/government/news/uk-sanctions-russian-spies-behind-cyber-attack-on-britain) — UK Government, 2026-12-14
- [UK Parliament: Critical Energy Infrastructure Security](https://hansard.parliament.uk/Commons/2026-12-14/debates/07EE920B-6A71-4946-930E-46285D30FB61/a) — UK Parliament, 2026-12-14
- [UK Government: Reshaping cyber regulation in downstream gas and electricity: government response to consultation](https://assets.publishing.service.gov.uk/media/6a71b7e4dc689ac736a47661/reshaping-cyber-regulation-in-downstream-gas-and-electricity-gov-response.pdf) — UK Government, 2026-08-05
- [CERT-EU: Cyber Brief 26-09 - August 2026](https://cert.europa.eu/publications/threat-intelligence/cb26-09/) — CERT-EU, 2026-09-03
- [The Irish Times: Iran-linked hackers accused of cyberattack that shut down British power plant](https://www.irishtimes.com/world/uk/2026/08/23/iran-linked-hackers-accused-of-cyberattack-that-shut-down-british-power-plant/) — The Irish Times, 2026-08-23
- [Help Net Security: Suspected Iran-linked attack knocked UK power plant offline for days](https://www.helpnetsecurity.com/2026/08/24/uk-power-plant-cyberattack/) — Help Net Security, 2026-08-24
- [Cybersecurity Dive: UK power facility disabled for days after suspected state-linked cyberattack](https://www.cybersecuritydive.com/news/uk-power-facility-disabled-Iran-cyberattack/828599/) — Cybersecurity Dive, 2026-08-24
- [LevelBlue: Energy Disruption in UK Critical Infrastructure and the Growing OT Cyber Threat](https://www.levelblue.com/blogs/spiderlabs-blog/energy-disruption-in-uk-critical-infrastructure-and-the-growing-ot-cyber-threat) — LevelBlue, 2026-08-25
- [ITV News: UK to show 'actions have consequences' by boosting cyber attack capability](https://www.itv.com/news/2026-12-09/uk-to-show-actions-have-consequences-by-boosting-cyber-attack-capability) — ITV News, 2026-12-09
- [Reuters via Al-Monitor: Britain says Iran highly likely behind cyberattack on UK company](https://www.al-monitor.com/originals/2026/12/britain-says-iran-highly-likely-behind-cyberattack-uk-company) — Reuters via Al-Monitor, 2026-12-09
- [The Telegraph: Russian cyber attack took power plant offline](https://www.yahoo.com/news/us/articles/russian-cyber-attack-took-power-161002549.html) — The Telegraph, 2026-12-14
