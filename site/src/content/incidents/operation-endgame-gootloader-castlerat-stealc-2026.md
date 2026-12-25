---
eventId: "TP-2026-0423"
title: "Operation Endgame Disrupts Gootloader, CastleRAT, and StealC"
date: 2026-11-12
attackType: "Law Enforcement Disruption"
severity: high
sector: "Cybercrime Infrastructure"
geography: "Global"
threatActor: "Operators of Gootloader, CastleRAT, and StealC"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: new-threat-intel
generatedDate: 2026-12-24
cves: []
relatedSlugs:
  - "operation-endgame-socgholish-amadey-stealc-2026"
tags:
  - "operation-endgame"
  - "gootloader"
  - "castlerat"
  - "stealc"
  - "tag-150"
  - "seo-poisoning"
  - "malware-as-a-service"
  - "law-enforcement"
  - "europol"
  - "fbi"
  - "wordpress"
sources:
  - url: "https://www.europol.europa.eu/media-press/newsroom/news/64-million-victim-datasets-secured-in-international-operation-against-malware-networks"
    publisher: "European Union Agency for Law Enforcement Cooperation"
    publisherType: government
    reliability: R1
    publicationDate: "2026-11-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/opa/pr/gootloader-malware-disrupted-international-cyber-operation"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2026-11-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.presseportal.de/blaulicht/pm/7/6389442"
    publisher: "German Federal Criminal Police Office"
    publisherType: government
    reliability: R1
    publicationDate: "2026-11-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.politie.nl/en/news/2026/november/international-action-disables-cybercriminal-network.html"
    publisher: "Dutch National Police"
    publisherType: government
    reliability: R1
    publicationDate: "2026-11-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://politi.dk/national-enhed-for-saerlig-kriminalitet/nyhedsliste/skadelig-kode-fjernet-fra-over-600-hjemmesider/2026/11/12"
    publisher: "Danish Police"
    publisherType: government
    reliability: R1
    publicationDate: "2026-11-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.ic3.gov/CSA/2026/261116.pdf"
    publisher: "Federal Bureau of Investigation"
    publisherType: government
    reliability: R1
    publicationDate: "2026-11-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.shadowserver.org/news/castlerat-historical-bot-infection-special-report-stolen-credentials/"
    publisher: "The Shadowserver Foundation"
    publisherType: research
    reliability: R1
    publicationDate: "2026-11-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.recordedfuture.com/research/from-castleloader-to-castlerat-tag-150-advances-operations"
    publisher: "Recorded Future"
    publisherType: vendor
    reliability: R2
    publicationDate: "2025-09-04"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/police-dismantles-gootloader-castlerat-stealc-malware-infrastructure/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.helpnetsecurity.com/2026/11/12/europol-operation-endgame-malware-takedown/"
    publisher: "Help Net Security"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-12"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1608.006"
    techniqueName: "SEO Poisoning"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The FBI and German police say Gootloader operators manipulated search results so that their pages appeared next to legitimate resources."
  - techniqueId: "T1204.004"
    techniqueName: "Malicious Copy and Paste"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Recorded Future says CastleRAT infections often began with ClickFix pages that led victims to copy and run PowerShell commands."
  - techniqueId: "T1059.007"
    techniqueName: "JavaScript"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The FBI describes Gootloader as a JavaScript malware loader delivered in ZIP files and run by Windows Script Host."
  - techniqueId: "T1053.005"
    techniqueName: "Scheduled Task"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The FBI lists scheduled tasks among the methods Gootloader used from 2022 to 2024."
  - techniqueId: "T1056.001"
    techniqueName: "Keylogging"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Recorded Future reports keylogging in the C variant of CastleRAT."
---

## Summary

From 2026-11-09 to 2026-11-11, authorities working under Operation Endgame took down infrastructure behind three malware families: Gootloader, CastleRAT, and StealC. The results were made public on 2026-11-12. Europol reports that 235 servers and 257 domains were taken out of criminal hands and that 6.4 million sets of victim data were secured.

Danish police say 681 WordPress sites were cleaned of Gootloader. In the United States, the Justice Department announced the seizure of domains and the removal of Gootloader from more than 100 servers. It links the malware to ransomware attacks on at least 44 U.S. victims with losses of about $28.8 million.

The official releases reviewed report no arrests in this action and name no suspects. Dutch police say they have carried out additional investigations into the main suspect behind Gootloader, whom they do not name. StealC had already been hit in [June 2026](/incidents/operation-endgame-socgholish-amadey-stealc-2026/), after which its operators adapted their infrastructure and resumed.

## Technical Analysis

**Gootloader** gives attackers their first access to a network. Its operators placed pages on compromised WordPress sites and manipulated search engines so that the pages ranked near legitimate results. The FBI says recent lures were aimed at U.S. lawyers and buyers of legal technology. The download was a ZIP file with a JavaScript loader. The FBI lists PowerShell, scheduled tasks, and payloads stored in the Windows registry among the later stages. According to the Justice Department, the operators sold access to infected computers to ransomware groups.

Danish police believe the attackers entered many of the websites with stolen passwords and then installed a backdoor.

**CastleRAT** is a remote access trojan first seen in 2025. Recorded Future attributed it in September 2025 to an actor it calls TAG-150 and described two versions, one in Python and one in C. The C version can record keystrokes, capture the screen, and transfer files. Infections often began with "ClickFix" pages that persuade visitors to run a command themselves, or with fake software repositories on GitHub.

**StealC** steals passwords and other data and can load further malware. Germany's Federal Criminal Police Office (BKA) says important StealC servers ran at Virtualine/Omegatech, which it describes as a bulletproof host, a provider that shields criminal customers from complaints. According to the BKA, Frankfurt police and the Dutch high-tech crime unit shut the service down at the end of October 2026.

## Attack Chain

This record covers a law enforcement action. The stages show how the three malware families were used and how the operation interrupted them.

### Stage 1: Luring Victims

Gootloader relied on search results that led to compromised websites. CastleRAT was spread through deceptive verification pages and fake software downloads.

### Stage 2: Infection

A script or command run by the victim installed the malware. StealC collected passwords, while CastleRAT gave its operators remote control.

### Stage 3: Handover

Stolen credentials and access to infected computers were passed on or sold. Ransomware attacks followed in some Gootloader cases.

### Stage 4: Disruption

Authorities seized servers and domains, cleaned websites, and started to notify victims.

## Impact Assessment

| Malware | Servers | Domains | Other results |
|---|---|---|---|
| Gootloader | 14 | 218 | 681 websites cleaned |
| CastleRAT | 120 | 39 | Stolen data shared with notification services |
| StealC | 102 | None reported | 80 of the servers were taken down by Dutch police |

The server counts per family, published by Dutch police, add up to 236, one more than Europol's total. The releases do not explain the difference.

Several other figures need to be read with their source:

- **Stolen data.** The BKA says the 6.4 million credentials belong to more than 40,000 victims. Shadowserver received a CastleRAT data set with about 2.8 million records and 2.5 million unique login combinations.
- **Gootloader infections.** The Justice Department says at least 25,000 computers have been infected since 2018. The BKA says millions of systems have been infected since 2020.
- **Gootloader websites.** The FBI had identified more than 1,000 infected WordPress sites and 216 domains controlled by the administrator as of October 2026.
- **Money.** The Justice Department describes the $28.8 million as losses. The FBI refers to more than $28 million in ransom payments.

## Attribution

No official release reviewed names the people behind the three services. The Justice Department says warrants were unsealed but lists no defendants or charges. The BKA says 47 arrest warrants have been issued since Operation Endgame began in 2024. That is a total for the whole operation, not a result of this action.

The TAG-150 label for CastleRAT is one vendor's name for an activity cluster and does not identify a person.

BleepingComputer lists nine participating countries: Bulgaria, Canada, Denmark, Germany, Moldova, the Netherlands, Poland, the United Kingdom, and the United States. The Justice Department also credits French and Australian police. Europol and Eurojust supported the work.

### After the takedown

- **StealC is the precedent.** The BKA says the operators adapted their infrastructure and put it back into service after the June 2026 action. Dutch police followed the new versions of the malware until the second takedown.
- **No confirmed return so far.** Searches on 2026-12-24 found no reliable report that Gootloader, CastleRAT, or StealC had resumed since the November action. Six weeks is too short to conclude that they are gone.
- **Existing infections remain a risk.** Seizing servers does not clean infected computers or change stolen passwords. The FBI published its Gootloader warning on 2026-11-16, four days after the takedown was announced.

## Timeline

### 2025-09-04 — CastleRAT Described

Recorded Future published its analysis of CastleRAT and the actor it calls TAG-150.

### 2026-06-24 — First Action Against StealC

Authorities announced the takedown of StealC and Amadey infrastructure. StealC's operators later adapted their infrastructure and resumed.

### 2026-10 — Hosting Provider Shut Down

German and Dutch investigators shut down the hosting service that supported important StealC servers, according to the BKA.

### 2026-11-09 — Action Begins

Coordinated measures against the three malware families started and continued until November 11.

### 2026-11-12 — Results Announced

Europol, the Justice Department, and police in Germany, the Netherlands, and Denmark published the results.

### 2026-11-13 — CastleRAT Data Shared

Shadowserver sent a special report on stolen CastleRAT credentials to national response teams and network owners.

### 2026-11-16 — FBI Warning on Gootloader

The FBI released FLASH CC-111626-MW with technical details and advice.

## Remediation & Mitigation

**For organizations, especially law firms:**
- Block or restrict Windows Script Host, or use application control to stop scripts from user folders.
- Warn staff that search results for contract templates and legal forms can lead to malware. Provide approved sources for such documents.
- Teach users never to paste commands from a website into Windows Run or a terminal.
- If a Gootloader or CastleRAT infection is suspected, disconnect the computer, preserve evidence, and change credentials from a clean device. Rebuild the system if further malware or persistence is found.

**For WordPress site owners:**
- Change credentials, require multifactor authentication for administrators, and remove unused plugins and themes.
- Compare site files with a known good copy, and look for unknown accounts, plugins, and pages. Danish police say backdoors were installed on many of the cleaned sites.
- Review Google Search Console for legal search terms unrelated to the site, which can show that a site is being used for Gootloader lures.
- Restore from a clean backup only after closing the entry point.

**For people affected by stolen credentials:** check the Dutch police "Check your hack" service or Have I Been Pwned, and change every password used on an infected device.

## Sources & References

- [European Union Agency for Law Enforcement Cooperation: 6.4 Million Victim Datasets Secured in International Operation Against Malware Networks](https://www.europol.europa.eu/media-press/newsroom/news/64-million-victim-datasets-secured-in-international-operation-against-malware-networks) — European Union Agency for Law Enforcement Cooperation, 2026-11-12
- [U.S. Department of Justice: Gootloader Malware Disrupted in International Cyber Operation](https://www.justice.gov/opa/pr/gootloader-malware-disrupted-international-cyber-operation) — U.S. Department of Justice, 2026-11-12
- [German Federal Criminal Police Office: Pressemitteilung der Generalstaatsanwaltschaft Frankfurt am Main -ZIT- und des Bundeskriminalamtes](https://www.presseportal.de/blaulicht/pm/7/6389442) — German Federal Criminal Police Office, 2026-11-12
- [Dutch National Police: International Action Disables Cybercriminal Network](https://www.politie.nl/en/news/2026/november/international-action-disables-cybercriminal-network.html) — Dutch National Police, 2026-11-12
- [Danish Police: Skadelig kode fjernet fra over 600 hjemmesider](https://politi.dk/national-enhed-for-saerlig-kriminalitet/nyhedsliste/skadelig-kode-fjernet-fra-over-600-hjemmesider/2026/11/12) — Danish Police, 2026-11-12
- [Federal Bureau of Investigation: Gootloader Malware Using SEO Poisoning and Compromised Websites to Gain Initial Access](https://www.ic3.gov/CSA/2026/261116.pdf) — Federal Bureau of Investigation, 2026-11-16
- [The Shadowserver Foundation: CastleRAT Historical Bot Infection Special Report (Stolen Credentials)](https://www.shadowserver.org/news/castlerat-historical-bot-infection-special-report-stolen-credentials/) — The Shadowserver Foundation, 2026-11-13
- [Recorded Future: From CastleLoader to CastleRAT: TAG-150 Advances Operations with Multi-Tiered Infrastructure](https://www.recordedfuture.com/research/from-castleloader-to-castlerat-tag-150-advances-operations) — Recorded Future, 2025-09-04
- [BleepingComputer: Police Dismantle Gootloader, CastleRAT, StealC Malware Infrastructure](https://www.bleepingcomputer.com/news/security/police-dismantles-gootloader-castlerat-stealc-malware-infrastructure/) — BleepingComputer, 2026-11-12
- [Help Net Security: Operation Endgame Malware Takedown Turns Up Over 6 Million Stolen Logins](https://www.helpnetsecurity.com/2026/11/12/europol-operation-endgame-malware-takedown/) — Help Net Security, 2026-11-12
