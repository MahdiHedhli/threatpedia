---
eventId: "TP-2026-0421"
title: "KillSec Ransomware Group Disrupted in Operation KillSwitch"
date: 2026-09-30
attackType: "Law Enforcement Disruption"
severity: high
sector: "Cybercrime Infrastructure"
geography: "Global"
threatActor: "KillSec"
attributionConfidence: A1
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: new-threat-intel
generatedDate: 2026-12-24
cves: []
relatedSlugs:
  - "lockbit"
  - "qilin"
  - "ransomhub"
tags:
  - "killsec"
  - "kill-security"
  - "operation-killswitch"
  - "ransomware-as-a-service"
  - "data-extortion"
  - "law-enforcement"
  - "infrastructure-seizure"
  - "europol"
  - "fbi"
sources:
  - url: "https://www.europol.europa.eu/media-press/newsroom/news/teenager-suspected-of-leading-killsec-ransomware-group-law-enforcement-seizes-servers-and-leak-site"
    publisher: "European Union Agency for Law Enforcement Cooperation"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.presseportal.de/blaulicht/pm/6337/6363236"
    publisher: "Hamburg Police"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/usao-pr/pr/dutch-national-indicted-and-arrested-unauthorized-computer-access-conspiracy"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://web.guardiacivil.es/es/destacados/noticias/Un-detenido-en-Espana-en-una-operacion-internacional-contra-el-grupo-de-ransomware-KillSec/"
    publisher: "Guardia Civil"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.admin.ch/en/newnsb/cBOoSTI5a7sc"
    publisher: "Swiss Federal Administration"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.group-ib.com/media-center/press-releases/operation-killswitch-killsec/"
    publisher: "Group-IB"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-10-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bitdefender.com/en-gb/blog/businessinsights/bitdefender-ransomware-threat-debrief-october-2026"
    publisher: "Bitdefender"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-10-06"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://darkwebsonar.io/blog/threat-pulse-killsec-takedown/"
    publisher: "DarkWebSonar"
    publisherType: vendor
    reliability: R3
    publicationDate: "2026-10-05"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://therecord.media/killsec-ransomware-raas-arrests-europe"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-01"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Hamburg police and the U.S. indictment, as summarized by the Justice Department, describe the exploitation of software vulnerabilities to enter victim systems."
  - techniqueId: "T1530"
    techniqueName: "Data from Cloud Storage"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Hamburg police say the group used poorly secured access points, especially to cloud storage, to copy internal data."
  - techniqueId: "T1486"
    techniqueName: "Data Encrypted for Impact"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Group-IB describes a Windows encryptor offered to affiliates and an ESXi version announced in November 2024."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Investigators say the group threatened to publish stolen data unless victims paid."
---

## Summary

On 2026-09-30, police in Europe and the United States took over the leak site of KillSec, a ransomware and data extortion group also known as Kill Security. The operation, called KillSwitch, was led by the Hamburg State Criminal Police Office and the Hamburg Public Prosecutor's Office with support from Europol and Eurojust. Officers shut down five servers, took control of five domains, and secured at least 110 terabytes of data.

Three people were provisionally arrested, and eight properties were searched in Greece, Romania, Spain, and the United Kingdom. Investigators identified a 16-year-old as the suspected main operator. The U.S. Justice Department separately announced the indictment of one man arrested in the United Kingdom. No conviction has been reported in the sources reviewed, and all suspects are presumed innocent.

Hamburg police link the group to about 1,000 suspected attacks worldwide since about 2024. About 500 had been identified as successful when the operation was announced, a count that investigators said could change.

## Technical Analysis

**Business model.** KillSec ran a ransomware-as-a-service platform. Group-IB, which contributed intelligence to the investigation, says affiliates first paid a $250 entry fee and gave the group 12% of each ransom; the group's share rose to 20% in January 2025. Each build of the ransomware needed approval from the administrators.

**Getting in.** Hamburg police say the group exploited software flaws and poorly secured access points, especially those leading to cloud storage. Group-IB adds phishing and password guessing against exposed Remote Desktop services. It says many victims suffered no network intrusion at all, because their data sat in cloud storage that was open to the public.

**Extortion with or without encryption.** Group-IB describes a Windows encryptor and an ESXi version announced in November 2024. Many incidents involved only data theft. KillSec named victims on its leak site, published files when they did not pay, and sold some data outright. Group-IB saw asking prices from $5,000 to $500,000.

**Use of AI.** Hamburg police say the group used artificial intelligence to build and run its infrastructure and to pick potential victims. The release gives no further detail.

**Overlap with other groups.** Group-IB says some affiliates also worked with [LockBit](/threat-actors/lockbit/), [RansomHub](/threat-actors/ransomhub/), [Qilin](/threat-actors/qilin/), and Bashe.

## Attack Chain

This record covers a law enforcement action. The stages summarize how investigators and Group-IB describe the group's attacks and how the infrastructure was shut down.

### Stage 1: Finding Exposed Systems

The group looked for unpatched software, weak remote access, and open cloud storage.

### Stage 2: Data Theft

Members copied internal files to servers under the group's control. Some attacks also used ransomware to encrypt systems.

### Stage 3: Extortion

Victims were listed on the leak site and told to pay to prevent publication. Data was published or sold when they did not.

### Stage 4: Seizure

Police searched the properties, detained suspects, shut down the servers, and redirected the group's domains to a law enforcement notice.

## Impact Assessment

Counts of KillSec's activity differ because they measure different things:

| Source | Figure | What it counts |
|---|---|---|
| Hamburg police | About 1,000 | Suspected attacks worldwide, at least 70 in Germany |
| Hamburg police | About 500 | Suspected attacks identified as successful so far |
| Guardia Civil | More than 280 | Victims of the roughly 500 successful attacks |
| Group-IB | 274 | Organizations named on the leak site |
| DarkWebSonar | 293 | Leak-site posts from March 2024 to September 2026 |

Leak-site entries are the group's own claims. DarkWebSonar describes its own count as a record of claims rather than confirmed compromises.

Group-IB places about 35% of the listed organizations in the United States and 17% in India, with financial services and healthcare most affected. The Guardia Civil says some victims are believed to have paid ransoms of about €500,000 in cryptocurrency, and that one attack on an organization in Catalonia in early 2025 caused close to €1 million in damage.

The U.S. case describes a breach of an organization in Puerto Rico in March 2025, in which samples of patient data were posted on the leak site and about 180 GB of data was later released. It also describes breaches in California, Washington State, and Louisiana. Switzerland has pursued its own case since July 2025 over attacks on several Swiss companies between October 2023 and June 2025.

## Attribution

The legal status of the people involved differs:

- **Suspected main operator (arrested).** A 16-year-old. Hamburg police describe this person as the alleged administrator and main operator. The authorities have not named the teenager.
- **Fouad Eltibrizi (indicted and arrested).** The Justice Department says a federal grand jury in Puerto Rico indicted the Dutch national, who allegedly used the name "Archduke," on 2026-09-16. Eltibrizi was arrested in the United Kingdom on 2026-09-30. The charges allege conspiracy to access computers without authorization for gain, damage protected computers, and send extortion threats between about March and November 2025. The maximum sentence is 10 years. Extradition was pending at the time of the announcement.
- **Third arrest.** Officials announced three provisional arrests. The releases reviewed do not say what role the third person is suspected of.
- **Other suspects (identified).** Hamburg police describe a suspected developer, now 18, who was a minor during some of the alleged offenses, and two others suspected of acting as a negotiator and an affiliate. The release does not say which of them were arrested.

Hamburg police list ten participating countries: Belgium, Finland, Germany, Greece, the Netherlands, Romania, Spain, Switzerland, the United Kingdom, and the United States.

### After the takedown

Searches on 2026-12-24 found no reliable report of a new KillSec leak site, a successor name, or a conviction. That is not proof that the group is finished. Bitdefender, which supported the operation, warned in October that rebranding is common after takedowns and that backup infrastructure and affiliates may remain. DarkWebSonar notes that seizing a site does not recover data that has already been sold or published.

## Timeline

### 2024 — KillSec Active as a Ransomware Service

Group-IB and Bitdefender date the start of the group's ransomware service to 2024.

### 2024-11 — ESXi Version Announced

KillSec advertised ransomware for VMware ESXi hosts.

### 2025-03 — Puerto Rico Breach

According to the U.S. indictment, conspirators stole and later published data from an organization in Puerto Rico.

### 2025-07-31 — Swiss Proceedings Opened

The Office of the Attorney General of Switzerland opened criminal proceedings against unknown persons.

### 2026-09-16 — U.S. Indictment

A federal grand jury in Puerto Rico returned the indictment against Eltibrizi.

### 2026-09-30 — Operation KillSwitch

Authorities seized the leak site and servers, searched eight properties, and made three provisional arrests.

### 2026-10-01 — Public Announcements

Europol, Hamburg police, the Guardia Civil, the Swiss authorities, and the Justice Department published their statements.

## Remediation & Mitigation

- **Check cloud storage first.** Find storage buckets and file shares that are open to the public, and close those that do not need to be. This was one of the group's main sources of data.
- **Protect remote access.** Remove Remote Desktop from the internet, require multifactor authentication, and limit repeated login attempts.
- **Patch internet-facing software** promptly, giving priority to flaws that are known to be exploited.
- **Review suppliers.** Group-IB saw the group move toward healthcare software and IT service providers from late 2025. Ask providers how they store and protect your data.
- **Keep offline backups** and restrict administrative access to virtualization hosts.
- **Former victims** should treat stolen data as still in circulation. Reset exposed credentials, watch for fraud that uses the data, and report the case to the police if that has not been done.

## Sources & References

- [European Union Agency for Law Enforcement Cooperation: Teenager Suspected of Leading KillSec Ransomware Group as Law Enforcement Seizes Servers and Leak Site](https://www.europol.europa.eu/media-press/newsroom/news/teenager-suspected-of-leading-killsec-ransomware-group-law-enforcement-seizes-servers-and-leak-site) — European Union Agency for Law Enforcement Cooperation, 2026-10-01
- [Hamburg Police: Teenager steht im Verdacht, KillSec-Ransomware-Gruppe angeführt zu haben](https://www.presseportal.de/blaulicht/pm/6337/6363236) — Hamburg Police, 2026-10-01
- [U.S. Department of Justice: Dutch National Indicted and Arrested for Unauthorized Computer Access Conspiracy](https://www.justice.gov/usao-pr/pr/dutch-national-indicted-and-arrested-unauthorized-computer-access-conspiracy) — U.S. Department of Justice, 2026-10-01
- [Guardia Civil: Un detenido en España en una operación internacional contra el grupo de ransomware KillSec](https://web.guardiacivil.es/es/destacados/noticias/Un-detenido-en-Espana-en-una-operacion-internacional-contra-el-grupo-de-ransomware-KillSec/) — Guardia Civil, 2026-10-01
- [Swiss Federal Administration: Cybercrime: Computer Network Used by Ransomware Group Dismantled in Coordinated International Operation](https://www.admin.ch/en/newnsb/cBOoSTI5a7sc) — Swiss Federal Administration, 2026-10-01
- [Group-IB: Group-IB Supports International Operation KillSwitch Targeting the KillSec Ransomware-as-a-Service Group](https://www.group-ib.com/media-center/press-releases/operation-killswitch-killsec/) — Group-IB, 2026-10-01
- [Bitdefender: Bitdefender Threat Debrief | October 2026](https://www.bitdefender.com/en-gb/blog/businessinsights/bitdefender-ransomware-threat-debrief-october-2026) — Bitdefender, 2026-10-06
- [DarkWebSonar: Threat Pulse: KillSec's Leak Site Is Down. The Data Is Not.](https://darkwebsonar.io/blog/threat-pulse-killsec-takedown/) — DarkWebSonar, 2026-10-05
- [The Record: Police Disrupt KillSec Ransomware, Arrest Suspected Teenage Leader](https://therecord.media/killsec-ransomware-raas-arrests-europe) — The Record, 2026-10-01
