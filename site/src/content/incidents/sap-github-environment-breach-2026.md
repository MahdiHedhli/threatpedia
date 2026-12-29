---
eventId: "TP-2026-0494"
title: "SAP Security Incident and Reported Source Code Tampering on GitHub"
date: 2026-11-26
attackType: "Unauthorized Access"
severity: high
sector: "Technology"
geography: "Germany"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: "draft_ai"
confidenceGrade: C
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "1password-backend-breach-2026"
  - "grafana-labs-github-environment-breach-2026"
  - "teampcp-supply-chain-campaign-2026"
tags:
  - "sap"
  - "github"
  - "source-code"
  - "token-theft"
  - "code-signing"
  - "software-supply-chain"
  - "project-granite"
sources:
  - url: "https://impulsant.dsag.de/formate/pressemeldung/dsag-im-austausch-mit-sap-ueber-mogliche-folgen-fur-anwenderunternehmen/"
    publisher: "DSAG"
    publisherType: community
    reliability: R1
    publicationDate: "2026-11-27"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://securitybridge.com/blog/sap-project-granite-incident/"
    publisher: "SecurityBridge"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-11-27"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.handelsblatt.com/technik/ki/sap-it-sicherheitsvorfall-haben-verdaechtige-aktivitaeten-identifiziert/100273138.html"
    publisher: "Handelsblatt"
    publisherType: media
    reliability: R1
    publicationDate: "2026-11-27"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://therecord.media/sap-germany-cyberattack-github"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-27"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.securityweek.com/sap-confirms-cyberattack-source-code-reportedly-compromised/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-27"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.netzwoche.ch/news/2026-11-30/sap-meldet-sicherheitsvorfall-in-seiner-github-umgebung"
    publisher: "Netzwoche"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-30"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://hackread.com/sap-security-incident-github-code-tampering/"
    publisher: "Hackread"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-01"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://sapinsider.org/articles/after-sap-s-github-incident-security-experts-outline-practical-steps-customers/"
    publisher: "SAPinsider"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-03"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://sapinsider.org/articles/sap-december-patch-day-github-incident-unresolved/"
    publisher: "SAPinsider"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-11"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1528"
    techniqueName: "Steal Application Access Token"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: possible
    evidence: "Der Spiegel, as cited by SecurityWeek and The Record, reports that attackers obtained authentication tokens of SAP employees. SAP has not confirmed this."
  - techniqueId: "T1213.003"
    techniqueName: "Code Repositories"
    tactic: "Collection"
    attack-version: "v19"
    confidence: possible
    evidence: "Der Spiegel, as cited by SecurityWeek and The Record, reports that the attackers copied and altered source code stored on GitHub. SAP has not confirmed this."
---

## Summary

SAP, the German maker of business software, confirmed a security incident on November 26, 2026, after Der Spiegel reported that hackers had entered its software development environment on GitHub. According to a source quoted by the magazine, the attackers used stolen employee tokens to copy and change source code.

SAP has confirmed much less than the press has reported. It says it found suspicious activity, acted to protect customers, and has no evidence so far of unauthorized access to customers' business data. It has not publicly named GitHub as the affected system or confirmed the token theft or the code changes, and it has not said whether software supplied to customers was affected. No report shows that altered code reached a customer.

On December 11, SAPinsider reported that the question of whether delivered software was affected was still open. A search on December 25 found no later statement from SAP on the scope or findings.

## Technical Analysis

### What is confirmed and what is reported

| Point | Status | Source |
| --- | --- | --- |
| Suspicious activity took place and SAP responded | Confirmed by SAP | SAP statements to the media and to user group DSAG |
| No evidence so far of access to customer business data | SAP's position | SAP statement of November 26 |
| The activity concerned GitHub | Reported | An internal letter partly seen by the news agency dpa |
| Employee authentication tokens were stolen | Reported, not confirmed | A source cited by Der Spiegel |
| Source code was copied and altered | Reported, not confirmed | A source cited by Der Spiegel |
| GitHub access was limited, automated development was paused, and signing keys were replaced | Reported, not confirmed | People in the company cited by Handelsblatt |

SAP's statement is about data. SecurityBridge, a firm that specializes in SAP security, points out that it does not address whether software is intact.

### Why the signing keys matter

Signing keys let customers check that software comes from the vendor and has not been changed. Replacing them is a sensible precaution after a suspected intrusion into a development environment. Hackread notes that a replacement does not prove that the old keys were stolen or misused. SAP has not explained the step.

### Which code was involved

SAP uses GitHub to develop products and also to publish developer tools, sample applications, and open source projects. The Record says it is unclear whether proprietary code was accessed.

## Attack Chain

The sequence below comes from press reports. SAP has not published one.

### Stage 1: Token theft

Attackers reportedly obtained authentication tokens belonging to SAP employees. How they did so is not known.

### Stage 2: Repository access

The tokens reportedly let them copy and modify source code on GitHub. Which repositories were involved has not been disclosed.

### Stage 3: Detection and containment

Handelsblatt, citing people in the company, says SAP detected the incident in the week before it became public. Under the internal name "Project Granite," SAP reportedly restricted GitHub access, paused automated development processes, and replaced signing keys.

## Impact Assessment

**Customers.** SAP software runs accounting, procurement, supply chain, and human resources work for companies around the world, so a change to its code could affect many organizations. That is the risk behind the concern, and nothing published shows that it happened. SecurityWeek states that none of the reports indicate that altered code was included in delivered software.

**Questions from users.** DSAG, a German-language SAP user group, asked SAP on November 27 for the period in which the development environment could have been compromised, whether code was copied or changed, and which software versions, updates, and cloud services were delivered in that time. It also asked SAP to check the integrity of what it delivered. The group told members that it lacked the facts to give specific instructions.

**Internal disruption.** Many development teams were affected by the emergency measures, according to Handelsblatt. SAP has not described any effect on its products or services.

## Attribution

SAP has not named an attacker, and the reports do not either. Sources told Der Spiegel that artificial intelligence may have helped the attackers. SAP has not confirmed this, and SecurityBridge says no report explains what role it played.

Two other events have been mentioned alongside this one:

- **The April package compromise.** On April 29, 2026, malicious versions of SAP open source npm packages were published in the wave known as Mini Shai-Hulud. SecurityBridge, citing SAP's guidance, says GitHub tokens were among the secrets that the malware could steal. Both SecurityBridge and The Record say that no link to the November incident has been shown. The wave is described under [TeamPCP](/campaigns/teampcp-supply-chain-campaign-2026/).
- **A ransomware listing.** The Gentlemen group named SAP on its leak site in late October. SecurityWeek says it is unclear whether SAP or another company was the one compromised, and that the two events do not appear to be connected.

## Timeline

### 2026-04-29 — Earlier package compromise
Malicious versions of SAP open source npm packages are published. No link to the later incident has been established.

### Week of 2026-11-16 — Reported detection
SAP detects the incident, according to people in the company cited by Handelsblatt. It later alerts employees in an internal letter, according to dpa.

### 2026-11-26 — Report and confirmation
Der Spiegel publishes its report. SAP confirms suspicious activity the same evening.

### 2026-11-27 — Users ask for details
DSAG publishes its questions to SAP. Handelsblatt reports the emergency measures.

### 2026-11-30 — Scope still open
Netzwoche reports that SAP has not said whether companies that take code from its GitHub repositories should do anything.

### 2026-12-03 — No customer instructions
SAPinsider reports that SAP has not said which environments were involved or whether software was altered, and that the investigation continues.

### 2026-12-11 — Still unresolved after Patch Day
SAPinsider reports that neither SAP nor the vendors analyzing its December security notes have tied any of them to the incident, and that SAP has not said whether delivered code was affected.

## Remediation & Mitigation

As of November 30, SAP's public guidance contained no patch or workaround specific to this incident, according to a security firm quoted by Hackread. No list of affected products was found in a search on December 25. Specialists quoted by SAPinsider and SecurityBridge suggest these steps for SAP customers:

- Keep installing security updates, and get them only from SAP's official channels. Delaying patches would leave known flaws open.
- Keep a record of notes, support packages, kernel updates, and dependencies installed since early November, so they can be checked quickly if SAP names affected versions.
- List the SAP open source components in use, including those from npm, Maven, and GitHub, and pin versions known to be good.
- Treat an unexplained signature failure on SAP software as a reason to contact SAP.
- Watch for code changes in production that did not come through the normal transport route.
- Follow SAP's Trust Center and SAP for Me for any statement.

**For organizations that develop software.** These are general practices:

- Use short-lived tokens with narrow rights, and tie them to managed devices where possible.
- Require review and signed commits on protected branches, and alert on direct pushes and on bulk cloning.
- Keep signing keys in hardware or a managed service, separate from build systems, and rehearse how to replace them.
- Be able to rebuild and compare a release from a known-good commit, so that customers can get a clear answer about integrity.

## Sources & References

- [DSAG: DSAG im Austausch mit SAP über mögliche Folgen für Anwenderunternehmen](https://impulsant.dsag.de/formate/pressemeldung/dsag-im-austausch-mit-sap-ueber-mogliche-folgen-fur-anwenderunternehmen/) — DSAG, 2026-11-27
- [SecurityBridge: SAP's "Project Granite" incident: The facts so far](https://securitybridge.com/blog/sap-project-granite-incident/) — SecurityBridge, 2026-11-27
- [Handelsblatt: SAP: IT-Sicherheitsvorfall – Kunden fordern „lückenlose" Aufklärung](https://www.handelsblatt.com/technik/ki/sap-it-sicherheitsvorfall-haben-verdaechtige-aktivitaeten-identifiziert/100273138.html) — Handelsblatt, 2026-11-27
- [The Record: Software giant SAP confirms cyber incident amid reports of source code breach](https://therecord.media/sap-germany-cyberattack-github) — The Record, 2026-11-27
- [SecurityWeek: SAP Confirms Cyberattack, Source Code Reportedly Compromised](https://www.securityweek.com/sap-confirms-cyberattack-source-code-reportedly-compromised/) — SecurityWeek, 2026-11-27
- [Netzwoche: SAP meldet Sicherheitsvorfall in seiner Github-Umgebung](https://www.netzwoche.ch/news/2026-11-30/sap-meldet-sicherheitsvorfall-in-seiner-github-umgebung) — Netzwoche, 2026-11-30
- [Hackread: SAP Investigates Security Incident After Reports of GitHub Code Tampering](https://hackread.com/sap-security-incident-github-code-tampering/) — Hackread, 2026-12-01
- [SAPinsider: After SAP's GitHub Incident, Security Experts Outline Practical Steps Customers Can Take](https://sapinsider.org/articles/after-sap-s-github-incident-security-experts-outline-practical-steps-customers/) — SAPinsider, 2026-12-03
- [SAPinsider: SAP December Patch Day: GitHub Incident Still Unresolved](https://sapinsider.org/articles/sap-december-patch-day-github-incident-unresolved/) — SAPinsider, 2026-12-11
