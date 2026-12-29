---
eventId: "TP-2026-0522"
title: "Ransom Cartel Creator Sentenced to 16 Years in U.S. Prison"
date: 2026-08-05
attackType: "Law Enforcement Disruption"
severity: medium
sector: "Multiple"
geography: "United States; International"
threatActor: "Ransom Cartel"
attributionConfidence: A1
reviewStatus: "draft_ai"
confidenceGrade: A
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "kaseya-vsa-supply-chain-attack-2021"
  - "killsec-operation-killswitch-takedown-2026"
tags:
  - "ransom-cartel"
  - "ransomware-as-a-service"
  - "sentencing"
  - "law-enforcement"
  - "revil"
  - "extradition"
  - "initial-access-brokers"
  - "double-extortion"
sources:
  - url: "https://www.justice.gov/usao-edva/pr/belarusian-leader-international-ransomware-scheme-known-ransom-cartel-sentenced-16"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2026-08-05"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://storage.courtlistener.com/recap/gov.uscourts.vaed.539297/gov.uscourts.vaed.539297.48.0.pdf"
    publisher: "U.S. District Court for the Eastern District of Virginia"
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-29"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.justice.gov/usao-edva/pr/leader-international-malvertising-and-ransomware-schemes-extradited-poland-face"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2024-08-12"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.justice.gov/usao-nj/pr/leader-international-malvertising-and-ransomware-schemes-extradited-poland-face"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2024-08-12"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.interior.gob.es/opencms/es/detalle/articulo/Detenido-en-Espana-el-lider-de-una-importante-red-internacional-de-ciberdelincuencia-00001/"
    publisher: "Spanish Ministry of the Interior"
    publisherType: government
    reliability: R1
    publicationDate: "2024-08-17"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://unit42.paloaltonetworks.com/ransom-cartel-ransomware/"
    publisher: "Palo Alto Networks Unit 42"
    publisherType: vendor
    reliability: R1
    publicationDate: "2022-10-14"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.findlaw.com/legalblogs/courtside/creator-of-ransom-cartel-gets-16-years-for-cybercrimes/"
    publisher: "FindLaw"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-12"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://thehackernews.com/2026/08/ransom-cartel-creator-gets-16-years-in.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-06"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://therecord.media/belarus-hacker-ransomware-sentenced"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-06"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/police-arrest-creator-of-ransom-cartel-reveton-ransomware-operations/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2024-08-13"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The Justice Department says participants received stolen credentials, and Unit 42 reports that intrusions typically began with compromised credentials for VPN, RDP, or SSH access."
  - techniqueId: "T1021.001"
    techniqueName: "Remote Desktop Protocol"
    tactic: "Lateral Movement"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Unit 42 observed Ransom Cartel affiliates moving between systems over RDP."
  - techniqueId: "T1567.002"
    techniqueName: "Exfiltration to Cloud Storage"
    tactic: "Exfiltration"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Unit 42 reports the use of Rclone to copy stolen data to cloud sharing sites."
  - techniqueId: "T1486"
    techniqueName: "Data Encrypted for Impact"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The Justice Department says participants were given tools to lock victims' computers. Unit 42 saw both Windows and VMware ESXi systems encrypted."
---

## Summary

Maksim Silnikau, a Belarusian national who created and ran the Ransom Cartel ransomware operation, was sentenced to 16 years in prison on August 5, 2026. U.S. District Judge Rossie D. Alston Jr. imposed the sentence in the Eastern District of Virginia. The convictions are for conspiracy to commit offenses against the United States, conspiracy to commit wire fraud, and aggravated identity theft.

The Justice Department says Ransom Cartel participants attacked at least 18 companies worldwide between 2021 and 2023. Victims included businesses in California, New York, and Nebraska. The attackers stole data, locked computers, and demanded payment for a decryption key or for a promise not to publish what they had taken.

Silnikau was arrested in July 2023 and extradited to the United States from Poland in August 2024. He was also charged in New Jersey in a separate case over malicious advertising. A July 2026 filing by Virginia prosecutors says he pleaded guilty to charges there as well. The charges against two other men in that case are allegations.

## Technical Analysis

The Justice Department describes a service in which one administrator equipped many attackers. Starting in May 2021, Silnikau built the operation and recruited participants on cybercrime forums. Participants received information about compromised computers, including stolen credentials, along with tools to encrypt them. A hidden website let them watch and control attacks, talk to victims and to each other, send and negotiate demands, and split the money.

Unit 42, the research team at Palo Alto Networks, analyzed the ransomware in October 2022. Its main findings were:

- **Entry.** Intruders usually began with compromised credentials for VPN, RDP, or SSH access. There was evidence that some access had been bought from brokers.
- **Tools.** Affiliates used Mimikatz, LaZagne, and DonPAPI to collect credentials, RDP and PuTTY to move between systems, and Rclone to copy data out.
- **Targets.** Both Windows computers and VMware ESXi servers were encrypted.
- **Pressure.** Besides publishing stolen data, the group threatened to send it to a victim's partners and competitors.

### Relationship to REvil

Ransom Cartel appeared as [REvil](/threat-actors/revil-sodinokibi/) was disappearing, and the two shared code. Unit 42 concluded that the operators had access to an earlier version of REvil's source code but not to its newest features. It titled this a possible connection and did not call Ransom Cartel a rebrand. The Record also says it is unclear whether the group was a direct successor. The Justice Department's release on the sentence, as reviewed, draws no link to REvil.

## Attack Chain

These stages combine the Justice Department's description with Unit 42's analysis. They describe the operation in general, not one victim.

### Stage 1: Access Supplied

Participants received stolen credentials and other details about computers that had already been compromised.

### Stage 2: Movement and Data Theft

Intruders gathered more credentials, moved through the network, and copied data to cloud storage.

### Stage 3: Encryption

Windows and ESXi systems were encrypted with the Ransom Cartel tool.

### Stage 4: Negotiation and Payment

Demands were sent and negotiated through the hidden website. In the 2024 charges, prosecutors alleged that payments were moved through cryptocurrency mixers, BleepingComputer reported.

## Impact Assessment

| Measure | Figure | Source |
| --- | --- | --- |
| Companies attacked, 2021 to 2023 | At least 18 | Justice Department |
| Amount the group tried to extort | At least $5.2 million | Prosecutors' sentencing filing |
| Losses of 18 identified victims | More than $6.7 million, called a conservative figure | Prosecutors' sentencing filing |
| Prison term | 16 years | Justice Department |

The two dollar figures come from the prosecutors' filing of July 29, 2026, not from the release on the sentence. The filing says a group of law firms that shared an infrastructure provider was attacked in May 2023, and that two of them paid ransoms of $125,000 and $300,000. FindLaw reports that Silnikau must pay full restitution. The Hacker News noted that the official announcement gives no restitution or forfeiture amount.

The official documents reviewed do not name any victim. The Justice Department's 2024 release refers only to an attack on a New York company on November 16, 2021 and one on a California company on March 5, 2022.

The Justice Department says the July 2023 arrest interrupted the growth of the operation. The sentencing filing says the group's activity stopped in 2023 after the arrest.

## Attribution

Responsibility for running Ransom Cartel rests on convictions in federal court, case number 1:23-cr-108. FindLaw reports that Silnikau pleaded guilty to three of the charges and that prosecutors agreed to drop the remaining Virginia counts. The Justice Department's release does not say when the plea was entered. It does say that Silnikau had been active on Russian-language cybercrime forums since at least 2005 and belonged to the Direct Connection site from 2011 to 2016.

### The New Jersey case

In August 2024 the U.S. Attorney for New Jersey announced charges against three men:

- Maksim Silnikau, a national of Belarus and Ukraine, whose online names included "J.P. Morgan," "xxx," and "lansky";
- Volodymyr Kadariya, a national of Belarus and Ukraine;
- Andrei Tarasov, a Russian national.

The charges describe a scheme from October 2013 to March 2022 that used deceptive online advertisements to spread malware, including through the Angler Exploit Kit.

The sentencing filing in Virginia says Silnikau pleaded guilty to unrelated charges in New Jersey. It does not say which charges or when, and it refers to any sentence there as a separate matter. The Hacker News and FindLaw described his New Jersey case in August 2026 as still open. No New Jersey announcement of a plea or sentence was found as of December 25, 2026.

The Hacker News reported that Kadariya and Tarasov were still at large. They have not been tried and are presumed innocent.

British authorities have also linked Silnikau to Reveton, a screen-locking scheme of the early 2010s. That is not among the offenses in the Virginia convictions.

## Timeline

### 2021-05 — Operation Begins

Silnikau starts building Ransom Cartel, according to the Justice Department.

### 2021-11-16 — New York Company Attacked

This is the earliest attack date in the 2024 charging announcement.

### 2022-10-14 — Technical Analysis Published

Unit 42 describes the ransomware and its possible connection with REvil.

### 2023-07-18 — Arrest in Spain

Silnikau is arrested, on a date BleepingComputer attributes to the UK National Crime Agency. Spain's interior ministry, which does not name the suspect, puts the arrest in Estepona, in the province of Málaga.

### 2024-08-12 — First U.S. Court Appearance

After extradition from Poland, Silnikau appears in federal court in Newark. The Virginia and New Jersey charges are announced the same day. The sources reviewed do not explain the move from Spain to Poland.

### 2026-07-29 — Prosecutors File Sentencing Position

The filing gives loss figures and mentions the New Jersey plea.

### 2026-08-05 — Sentence

The court in Alexandria, Virginia, imposes a 16-year term.

## Remediation & Mitigation

The sentence removes one administrator. It does not reach the people who carried out the attacks as participants, and the official release does not name any of them.

Organizations can use the case to check these general points, which follow from the entry and movement methods described above:

- Require multi-factor authentication on VPN, RDP, and SSH access, and do not expose RDP to the internet.
- Reset credentials quickly when they appear in stolen-data collections, since this operation supplied such credentials to its attackers.
- Restrict management access to VMware ESXi hosts and keep their logs elsewhere.
- Alert on Rclone, credential-dumping tools, and large transfers to cloud storage.
- Keep offline or immutable backups, and test recovery of virtual machines.

Companies that were attacked by Ransom Cartel and have not reported it can contact the FBI or the U.S. Secret Service, which investigated the case.

## Sources & References

- [U.S. Department of Justice: Belarusian leader of international ransomware scheme known as "Ransom Cartel" sentenced to 16 years in prison](https://www.justice.gov/usao-edva/pr/belarusian-leader-international-ransomware-scheme-known-ransom-cartel-sentenced-16) — U.S. Department of Justice, 2026-08-05
- [U.S. District Court for the Eastern District of Virginia: Position of the United States with Respect to Sentencing, United States v. Silnikau, No. 1:23-cr-108](https://storage.courtlistener.com/recap/gov.uscourts.vaed.539297/gov.uscourts.vaed.539297.48.0.pdf) — U.S. District Court for the Eastern District of Virginia, 2026-07-29
- [U.S. Department of Justice: Leader of international malvertising and ransomware schemes extradited from Poland to face cybercrime charges (Eastern District of Virginia)](https://www.justice.gov/usao-edva/pr/leader-international-malvertising-and-ransomware-schemes-extradited-poland-face) — U.S. Department of Justice, 2024-08-12
- [U.S. Department of Justice: Leader of International Malvertising and Ransomware Schemes Extradited from Poland to Face Cybercrime Charges (District of New Jersey)](https://www.justice.gov/usao-nj/pr/leader-international-malvertising-and-ransomware-schemes-extradited-poland-face) — U.S. Department of Justice, 2024-08-12
- [Spanish Ministry of the Interior: Detenido en España el líder de una importante red internacional de ciberdelincuencia](https://www.interior.gob.es/opencms/es/detalle/articulo/Detenido-en-Espana-el-lider-de-una-importante-red-internacional-de-ciberdelincuencia-00001/) — Spanish Ministry of the Interior, 2024-08-17
- [Palo Alto Networks Unit 42: Ransom Cartel Ransomware: A Possible Connection With REvil](https://unit42.paloaltonetworks.com/ransom-cartel-ransomware/) — Palo Alto Networks Unit 42, 2022-10-14
- [FindLaw: Creator of "Ransom Cartel" Gets 16 Years for Cybercrimes](https://www.findlaw.com/legalblogs/courtside/creator-of-ransom-cartel-gets-16-years-for-cybercrimes/) — FindLaw, 2026-08-12
- [The Hacker News: Ransom Cartel Creator Gets 16 Years in Prison for Operating Ransomware-as-a-Service](https://thehackernews.com/2026/08/ransom-cartel-creator-gets-16-years-in.html) — The Hacker News, 2026-08-06
- [The Record: Belarusian cybercriminal behind Ransom Cartel gets 16-year prison sentence](https://therecord.media/belarus-hacker-ransomware-sentenced) — The Record, 2026-08-06
- [BleepingComputer: Ransom Cartel, Reveton ransomware owner arrested, charged in US](https://www.bleepingcomputer.com/news/security/police-arrest-creator-of-ransom-cartel-reveton-ransomware-operations/) — BleepingComputer, 2024-08-13
