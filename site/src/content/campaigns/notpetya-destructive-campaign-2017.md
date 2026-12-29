---
campaignId: "TP-CAMP-2017-0002"
title: "NotPetya Destructive Campaign: Sandworm Global Wiper Operation (2017)"
startDate: 2017-06-27
endDate: 2017-06-27
ongoing: false
attackType: "Destructive Wiper / Supply Chain Compromise"
severity: critical
sector: "Multi-sector — Finance, Energy, Government, Healthcare, Shipping, Pharmaceutical"
geography: "Global — primary targeting Ukraine; secondary collateral impact worldwide"
threatActor: "Sandworm"
attributionConfidence: A1
reviewStatus: "draft_ai"
confidenceGrade: A
generatedBy: "new-threat-intel-automation"
generatedDate: 2026-05-06
cves:
  - "CVE-2017-0144"
  - "CVE-2017-0145"
relatedIncidents:
  - "notpetya-wiper-attack-2017"
tags:
  - "notpetya"
  - "sandworm"
  - "gru"
  - "russia"
  - "wiper"
  - "supply-chain"
  - "medoc"
  - "eternalblue"
  - "ukraine"
  - "destructive"
sources:
  - url: "https://www.justice.gov/opa/pr/six-russian-gru-officers-charged-connection-worldwide-deployment-destructive-malware-and"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2020-10-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/archives/opa/press-release/file/1328521/dl"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2020-10-15"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://gov.uk/government/news/foreign-office-minister-condemns-russia-for-notpetya-attacks"
    publisher: "UK Foreign and Commonwealth Office"
    publisherType: government
    reliability: R1
    publicationDate: "2018-02-15"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.presidency.ucsb.edu/documents/statement-the-press-secretary-the-notpetya-cyber-attack"
    publisher: "The American Presidency Project"
    publisherType: research
    reliability: R1
    publicationDate: "2018-02-15"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.eeas.europa.eu/delegations/china/eu-imposes-first-ever-sanctions-against-cyber-attacks_en"
    publisher: "European External Action Service"
    publisherType: government
    reliability: R1
    publicationDate: "2020-07-30"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.theregister.com/2020/07/31/eu_sanctions_hackers"
    publisher: "The Register"
    publisherType: media
    reliability: R2
    publicationDate: "2020-07-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.gov.uk/government/publications/profile-gru-cyber-and-hybrid-threat-operations/profile-gru-cyber-and-hybrid-threat-operations"
    publisher: "UK Government"
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://blog.talosintelligence.com/the-medoc-connection/"
    publisher: "Cisco Talos"
    publisherType: vendor
    reliability: R1
    publicationDate: "2017-07-05"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.eset.com/blog/en/business-topics/prevention-and-awareness/analysis-of-telebots-cunning-backdoor/"
    publisher: "ESET"
    publisherType: vendor
    reliability: R1
    publicationDate: "2017-07-04"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.microsoft.com/en-us/security/blog/2017/06/27/new-ransomware-old-techniques-petya-adds-worm-capabilities/"
    publisher: "Microsoft Security Blog"
    publisherType: vendor
    reliability: R1
    publicationDate: "2017-06-27"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://learn.microsoft.com/en-us/security-updates/securitybulletins/2017/ms17-010"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2017-03-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://securelist.com/expetrpetyanotpetya-is-a-wiper-not-ransomware/78902/"
    publisher: "Kaspersky"
    publisherType: vendor
    reliability: R1
    publicationDate: "2017-06-28"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.malwarebytes.com/blog/news/2017/06/eternalpetya-lost-salsa20-key"
    publisher: "Malwarebytes"
    publisherType: vendor
    reliability: R1
    publicationDate: "2017-06-29"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://attack.mitre.org/software/S0368/"
    publisher: "MITRE ATT&CK"
    publisherType: research
    reliability: R1
    publicationDate: "2025-04-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.rferl.org/a/28597973.html"
    publisher: "Radio Free Europe/Radio Liberty"
    publisherType: media
    reliability: R2
    publicationDate: "2017-07-05"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1195.002"
    techniqueName: "Compromise Software Supply Chain"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Cisco Talos and the U.S. indictment describe malicious code placed in M.E.Doc software updates."
  - techniqueId: "T1003.001"
    techniqueName: "LSASS Memory"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE says NotPetya contains a modified version of Mimikatz to collect credentials for moving between systems."
  - techniqueId: "T1210"
    techniqueName: "Exploitation of Remote Services"
    tactic: "Lateral Movement"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft and MITRE report that NotPetya used the EternalBlue and EternalRomance exploits for SMBv1."
  - techniqueId: "T1047"
    techniqueName: "Windows Management Instrumentation"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft and MITRE report that NotPetya used WMIC to run itself on other computers."
  - techniqueId: "T1021.002"
    techniqueName: "SMB/Windows Admin Shares"
    tactic: "Lateral Movement"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE says NotPetya used PsExec, which works through the ADMIN$ share, to run commands on remote systems."
  - techniqueId: "T1486"
    techniqueName: "Data Encrypted for Impact"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft and MITRE report that NotPetya encrypted user files."
  - techniqueId: "T1561.002"
    techniqueName: "Disk Structure Wipe"
    tactic: "Impact"
    attack-version: "v19"
    confidence: probable
    evidence: "CrowdStrike and Malwarebytes describe the start of the disk being overwritten and the file table encrypted with a key that is then erased."
---

## Executive Summary

NotPetya was a destructive attack on Ukraine that spread around the world on June 27, 2017. It looked like ransomware, but victims could not get their data back by paying. U.S. prosecutors say the ransom demand was a ruse.

The attackers prepared for more than two months. They got into the systems behind M.E.Doc, a Ukrainian tax and accounting program, and put a backdoor in three of its updates from April to June 2017. They then used that access to deliver NotPetya. Once inside a network, the malware spread by itself with stolen passwords and two leaked Windows exploits, and it reached companies far outside Ukraine.

In February 2018 the United Kingdom and the United States blamed the Russian military. In October 2020 the United States announced charges against six officers of Unit 74455 of the GRU, Russia's military intelligence service. Security companies know the unit as [Sandworm](/threat-actors/sandworm/).

This page covers how the operation was prepared and who was behind it. The [NotPetya attack page](/incidents/notpetya-wiper-attack-2017/) has the losses, victims, and recovery advice.

## Technical Analysis

**The backdoor.** ESET found it in a M.E.Doc library named `ZvitPublishedObjects.dll`. It collected each organization's EDRPOU number, the identifier for Ukrainian legal entities, so the attackers could tell which company they had reached. It also took proxy and email settings, including user names and passwords.

The backdoor had no control server of its own. It hid its traffic in M.E.Doc's normal requests to the vendor's update server. Cisco Talos found that the attackers had stolen an administrator's credentials, gained root access to that server, and changed its settings to pass the traffic to a server elsewhere.

**The malware.** NotPetya spread inside networks in two ways:

- **Exploits.** It used [EternalBlue](/zero-days/eternalblue-ms17-010-cve-2017-0144/) (CVE-2017-0144) and EternalRomance (CVE-2017-0145) against SMBv1, the old version of Windows file sharing. Microsoft had fixed both flaws in March 2017.
- **Stolen credentials.** It collected passwords with a tool that shares code with Mimikatz, then ran itself on other computers with PsExec or WMIC. This worked on patched computers too.

**The damage.** NotPetya encrypted files and overwrote the start of the disk. After a restart, it encrypted the Master File Table, the index Windows uses to find files. Malwarebytes found that the key for that table was erased afterward. The ID shown to victims was random and had no connection to the key. Kaspersky found the same flaw and concluded that the goal was destruction, not money.

**Compared with WannaCry.** [WannaCry](/campaigns/wannacry-ransomware-campaign-2017/) spread worldwide six weeks earlier with the same EternalBlue exploit. It was a separate operation, attributed to North Korea.

## Attack Chain

### Stage 1: Compromise M.E.Doc

The indictment says the attackers had access to the M.E.Doc software code and studied both the program and the EDRPOU system from April 2017.

### Stage 2: Distribute the Backdoor

Three M.E.Doc updates carried it. Updates released between them did not, according to ESET.

### Stage 3: Deliver NotPetya

On June 27, the attackers used the compromised update system to run NotPetya on computers with M.E.Doc installed. Microsoft saw the M.E.Doc updater start the malware at about 10:30 GMT.

### Stage 4: Spread

NotPetya scanned the local network and moved to other computers with the two exploits and stolen credentials.

### Stage 5: Destroy and Restart

It encrypted files, changed the boot record, and scheduled a restart 10 to 60 minutes later. The screen then demanded $300 in Bitcoin.

## MITRE ATT&CK Mapping

T1195.002 - Compromise Software Supply Chain: Malicious code was placed in M.E.Doc updates.

T1003.001 - LSASS Memory: A modified version of Mimikatz collected credentials.

T1210 - Exploitation of Remote Services: EternalBlue and EternalRomance attacked unpatched computers.

T1047 - Windows Management Instrumentation: WMIC ran the malware on other computers.

T1021.002 - SMB/Windows Admin Shares: PsExec ran the malware through administrative shares.

T1486 - Data Encrypted for Impact: User files were encrypted.

T1561.002 - Disk Structure Wipe: The start of the disk was overwritten, and the file table was encrypted with a key that was erased.

## Timeline

The start and end dates on this page cover June 27, 2017, the day NotPetya was released. Preparation began in April, and recovery took victims weeks or longer.

### 2017-04-14 — First Backdoored Update

M.E.Doc versions 10.01.175 to 10.01.176 carry the backdoor.

### 2017-05-15 — Second Backdoored Update

Versions 10.01.180 to 10.01.181 carry it as well.

### 2017-06-22 — Third Backdoored Update

ESET and Cisco Talos date versions 10.01.188 to 10.01.189 to June 22. The indictment says the attackers modified the file on June 21.

### 2017-06-27 — NotPetya Released

Server logs reviewed by Cisco Talos show malicious activity from 09:11 to 12:31 UTC. The attackers' relay server was wiped that evening.

### 2017-07-04 — Servers Seized

Ukrainian police seize servers belonging to Intellect Service, the developer of M.E.Doc.

### 2018-02-15 — Russia Blamed

The UK says the Russian military was "almost certainly responsible." The White House says the Russian military launched the attack as part of the Kremlin's effort to destabilize Ukraine.

### 2020-07-30 — EU Sanctions

The EU sanctions six people and three entities over several cyberattacks, including NotPetya. The Register reports that they include the GRU's Main Center for Special Technologies. The UK gives that as another name for Unit 74455.

### 2020-10-19 — U.S. Charges Announced

The U.S. Department of Justice announces an indictment returned four days earlier. All six defendants face the same seven counts, which also cover other attacks. The department describes NotPetya work by four of them: Yuriy Andrienko, Sergey Detistov, Pavel Frolov, and Petr Pliskin, who are accused of developing parts of the malware. For Anatoliy Kovalev and Artem Ochichenko it lists other activity. The defendants are presumed innocent unless proven guilty.

### 2026-07-13 — UK Profile Updated

The UK's updated profile of GRU cyber units still attributes NotPetya to Unit 74455, which is under UK sanctions.

## Remediation & Mitigation

- **Install MS17-010** or a later update, and turn off SMBv1. This stops the two exploits but not the spread through stolen credentials.
- **Block incoming SMB traffic** on TCP port 445 at the network edge, as Microsoft advises, and limit it between internal computers.
- **Change exposed passwords.** ESET advised all M.E.Doc users to change passwords for proxies and email accounts.

As general practice:

- Use a different local administrator password on each computer, and limit accounts that can administer many systems.
- Treat software updates from suppliers as a possible way in. Restrict what update programs can reach, and watch for unusual activity from them.
- Separate offices and subsidiaries on the network so that one infection does not reach them all.
- Keep offline backups, including directory servers, and practice a full rebuild.

Correction, 2026-12-24: until this date the page said that the M.E.Doc update that carried the malware was distributed on June 27, 2017. The backdoor had been in updates since April 14, so checks limited to June 27 would miss it. The page also said that all six defendants were charged for roles in NotPetya. The charges are shared, but the Justice Department describes NotPetya work by only four.

## Sources & References

- [U.S. Department of Justice: Six Russian GRU Officers Charged in Connection with Worldwide Deployment of Destructive Malware and Other Disruptive Actions in Cyberspace](https://www.justice.gov/opa/pr/six-russian-gru-officers-charged-connection-worldwide-deployment-destructive-malware-and) — U.S. Department of Justice, 2020-10-19
- [U.S. Department of Justice: United States v. Andrienko et al., Indictment](https://www.justice.gov/archives/opa/press-release/file/1328521/dl) — U.S. Department of Justice, 2020-10-15
- [UK Foreign and Commonwealth Office: Foreign Office Minister condemns Russia for NotPetya attacks](https://gov.uk/government/news/foreign-office-minister-condemns-russia-for-notpetya-attacks) — UK Foreign and Commonwealth Office, 2018-02-15
- [The American Presidency Project: Statement by the Press Secretary on the "NotPetya" Cyber-Attack](https://www.presidency.ucsb.edu/documents/statement-the-press-secretary-the-notpetya-cyber-attack) — The American Presidency Project, 2018-02-15
- [European External Action Service: EU imposes the first ever sanctions against cyber-attacks](https://www.eeas.europa.eu/delegations/china/eu-imposes-first-ever-sanctions-against-cyber-attacks_en) — European External Action Service, 2020-07-30
- [The Register: EU tries to get serious on cybercrime with first sanctions against Wannacry, NotPetya, CloudHopper crews](https://www.theregister.com/2020/07/31/eu_sanctions_hackers) — The Register, 2020-07-31
- [UK Government: Profile: GRU cyber and hybrid threat operations](https://www.gov.uk/government/publications/profile-gru-cyber-and-hybrid-threat-operations/profile-gru-cyber-and-hybrid-threat-operations) — UK Government, 2026-07-13
- [Cisco Talos: The MeDoc Connection](https://blog.talosintelligence.com/the-medoc-connection/) — Cisco Talos, 2017-07-05
- [ESET: Analysis of TeleBots' cunning backdoor](https://www.eset.com/blog/en/business-topics/prevention-and-awareness/analysis-of-telebots-cunning-backdoor/) — ESET, 2017-07-04
- [Microsoft Security Blog: New ransomware, old techniques: Petya adds worm capabilities](https://www.microsoft.com/en-us/security/blog/2017/06/27/new-ransomware-old-techniques-petya-adds-worm-capabilities/) — Microsoft Security Blog, 2017-06-27
- [Microsoft: Microsoft Security Bulletin MS17-010 - Critical](https://learn.microsoft.com/en-us/security-updates/securitybulletins/2017/ms17-010) — Microsoft, 2017-03-14
- [Kaspersky: ExPetr/Petya/NotPetya is a Wiper, Not Ransomware](https://securelist.com/expetrpetyanotpetya-is-a-wiper-not-ransomware/78902/) — Kaspersky, 2017-06-28
- [Malwarebytes: EternalPetya and the lost Salsa20 key](https://www.malwarebytes.com/blog/news/2017/06/eternalpetya-lost-salsa20-key) — Malwarebytes, 2017-06-29
- [MITRE ATT&CK: NotPetya, Software S0368](https://attack.mitre.org/software/S0368/) — MITRE ATT&CK, 2025-04-16
- [Radio Free Europe/Radio Liberty: Ukrainian Police Raid Software Firm Linked To Cyberattack](https://www.rferl.org/a/28597973.html) — Radio Free Europe/Radio Liberty, 2017-07-05
