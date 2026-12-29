---
campaignId: "TP-CAMP-1996-0001"
title: "Moonlight Maze U.S. Government Espionage Campaign"
startDate: 1996-01-01
endDate: 1999-03-04
ongoing: false
attackType: "Espionage"
severity: high
sector: "Government / Defense"
geography: "United States"
threatActor: "Unknown"
attributionConfidence: A4
reviewStatus: "draft_ai"
confidenceGrade: B
generatedBy: "kernel-k"
generatedDate: 2026-05-14
cves: []
relatedIncidents: []
tags:
  - "moonlight-maze"
  - "espionage"
  - "government"
  - "defense"
  - "nasa"
  - "department-of-energy"
  - "unix"
  - "russian-linked-infrastructure"
sources:
  - url: "https://www.govinfo.gov/content/pkg/CHRG-106shrg68563/html/CHRG-106shrg68563.htm"
    publisher: "U.S. Senate Committee on the Judiciary"
    publisherType: government
    reliability: R1
    publicationDate: "1999-10-06"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.govinfo.gov/content/pkg/GOVPUB-D301-PURL-LPS102782/pdf/GOVPUB-D301-PURL-LPS102782.pdf"
    publisher: "U.S. Air Force Air University"
    publisherType: government
    reliability: R1
    publicationDate: "2007-12-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://securelist.com/penquins-moonlit-maze/77883/"
    publisher: "Kaspersky Securelist"
    publisherType: vendor
    reliability: R1
    publicationDate: "2017-04-03"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://media.kasperskycontenthub.com/wp-content/uploads/sites/43/2018/03/07180251/Penquins_Moonlit_Maze_PDF_eng.pdf"
    publisher: "Kaspersky GReAT"
    publisherType: vendor
    reliability: R1
    publicationDate: "2017-04-03"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/turla-linked-one-earliest-cyberespionage-operations/amp/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2017-04-04"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://irp.fas.org/news/1999/12/991221-cyber.htm"
    publisher: "Copley News Service via FAS Intelligence Resource Program"
    publisherType: media
    reliability: R2
    publicationDate: "1999-12-21"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attackVersion: "v19"
    confidence: probable
    evidence: "Kaspersky describes an early way in through phf, a program bundled with web servers of the time, which could expose the server's password file."
  - techniqueId: "T1068"
    techniqueName: "Exploitation for Privilege Escalation"
    tactic: "Privilege Escalation"
    attackVersion: "v19"
    confidence: confirmed
    evidence: "Kaspersky says the exploits it recovered were used almost only to gain higher privileges, and that all came from public sources."
  - techniqueId: "T1070"
    techniqueName: "Indicator Removal"
    tactic: "Stealth"
    attackVersion: "v19"
    confidence: confirmed
    evidence: "Kaspersky lists several tools that removed traces of the operators from system logs."
  - techniqueId: "T1040"
    techniqueName: "Network Sniffing"
    tactic: "Credential Access"
    attackVersion: "v19"
    confidence: confirmed
    evidence: "Kaspersky's recovered sniffers recorded FTP, POP3, Telnet, and rlogin traffic."
  - techniqueId: "T1005"
    techniqueName: "Data from Local System"
    tactic: "Collection"
    attackVersion: "v19"
    confidence: confirmed
    evidence: "The FBI's infrastructure protection chief told the Senate that the intruders took unclassified but sensitive defense research information."
  - techniqueId: "T1560"
    techniqueName: "Archive Collected Data"
    tactic: "Collection"
    attackVersion: "v19"
    confidence: probable
    evidence: "Kaspersky says nearly all files that passed through the monitored relay server were packed in compressed archives."
---

## Executive Summary

Moonlight Maze was the FBI's name for an investigation into break-ins at U.S. military, government, research, and university networks. The intrusions began as early as 1996 and became public in March 1999. The aim was to collect information, not to damage systems.

In October 1999, Michael Vatis, who led the FBI's National Infrastructure Protection Center, told a Senate panel that the intrusions "appear to originate in Russia." He said that the stolen material was unclassified but sensitive and included defense technical research. The United States had not said who was responsible, and an Air Force paper later noted that the point of origin was never confirmed.

In 2017, Kaspersky and academic researchers published an analysis of files from a relay server that the attackers had used. They found similarities with later tools of the group known as [Turla](/threat-actors/turla/), but said it was too early to conclude that the two are the same.

## Technical Analysis

**One server provides most of the evidence.** The attackers used a hacked computer in the United Kingdom, called HRTest, to hide where they were connecting from. Its administrator worked with London police and the FBI to record everything they did there. The logs run from October 1998 to March 1999. They contain 45 programs, 28 for Sun computers and 17 for Silicon Graphics machines, along with nine scripts.

**Mostly public tools.** Every exploit that Kaspersky identified came from public sources. The attackers often tried several until one gave them higher privileges. An early way in was `phf`, a small program shipped with web servers of the time.

**Watching and hiding.** The attackers installed programs that recorded network traffic, which at the time often carried passwords in readable form. They also used a keylogger and several tools that cleaned system logs.

**A hidden channel.** Some tools were based on LOKI2, a public program that hides communication in unusual network traffic. This matters because Penquin Turla, a tool used in attacks from 2011, was also based on LOKI2.

### Attribution

The available evidence points to Russia as the source of the connections. Kaspersky says the operators mainly used addresses from Russian internet providers. That does not show who they were or whom they worked for.

Kaspersky called the Turla connection a circumstantial argument. The researchers believe that a later operation, Storm Cloud, may be the missing link, but little is known about it. No government statement that names those responsible for Moonlight Maze was found in searches on December 24, 2026.

## Attack Chain

### Stage 1: Entry

The attackers used known flaws in Unix systems that could be reached from the internet, including the `phf` program.

### Stage 2: Higher Privileges

They ran public exploits by trial and error to gain more control.

### Stage 3: Traffic Capture

They recorded FTP, POP3, Telnet, and rlogin sessions.

### Stage 4: Relays

They connected through hacked computers in other countries. Kaspersky names the United Kingdom, Canada, Norway, and Thailand.

### Stage 5: Theft

They packed files into compressed archives and moved them through HRTest by FTP.

## MITRE ATT&CK Mapping

### Initial Access

T1190 - Exploit Public-Facing Application: Kaspersky describes an early way in through phf, a program bundled with web servers of the time, which could expose the server's password file.

### Privilege Escalation

T1068 - Exploitation for Privilege Escalation: Kaspersky says the exploits it recovered were used almost only to gain higher privileges, and that all came from public sources.

### Stealth

T1070 - Indicator Removal: Kaspersky lists several tools that removed traces of the operators from system logs.

### Credential Access

T1040 - Network Sniffing: Kaspersky's recovered sniffers recorded FTP, POP3, Telnet, and rlogin traffic.

### Collection

T1005 - Data from Local System: The FBI's infrastructure protection chief told the Senate that the intruders took unclassified but sensitive defense research information.

T1560 - Archive Collected Data: Kaspersky says nearly all files that passed through the monitored relay server were packed in compressed archives.

## Timeline

### 1996 — Earliest Intrusions

Kaspersky's timeline says that the break-ins began as early as 1996.

### 1998-07 — FBI Investigation

The FBI was investigating under the name Moonlight Maze by July 1998.

### 1998-10 — Monitoring of HRTest

The surviving logs from the relay server begin.

### 1999-03 — Public Reports

News reports revealed the investigation in early March. The attackers stopped using HRTest at once. The sources do not say when the wider campaign ended, so the end date on this page marks only the end of what was visible.

### 1999-04 — Task Force in Moscow

An FBI task force traveled to Moscow.

### 1999-10-06 — Senate Hearing

Vatis confirmed the investigation in public and said that it involved many federal agencies and foreign partners.

### 1999-12-21 — No Culprit Named

Copley News Service reported that the FBI was still uncertain who was responsible.

### 2017-04-03 — Technical Analysis

Kaspersky and its academic partners published the HRTest findings.

## Remediation & Mitigation

This is a historical case, and its tools targeted systems that are now obsolete. The methods still have modern forms:

- Remove sample programs and services that you do not need from internet-facing servers, and patch the rest.
- Replace Telnet, FTP, and rlogin with encrypted alternatives. Recorded traffic then reveals no passwords.
- Send logs to a separate system, because an intruder with full control can erase local ones.
- Look for large archives and unusual transfers between systems that do not normally communicate.
- Keep evidence. Researchers could study this campaign nearly 20 years later because an administrator had saved the records.

## Sources & References

- [U.S. Senate Committee on the Judiciary: Critical Information Infrastructure Protection: The Threat Is Real](https://www.govinfo.gov/content/pkg/CHRG-106shrg68563/html/CHRG-106shrg68563.htm) — U.S. Senate Committee on the Judiciary, 1999-10-06
- [U.S. Air Force Air University: Air Force and the Cyberspace Mission: Defending the Air Force's Computer Network in the Future](https://www.govinfo.gov/content/pkg/GOVPUB-D301-PURL-LPS102782/pdf/GOVPUB-D301-PURL-LPS102782.pdf) — U.S. Air Force Air University, 2007-12-01
- [Kaspersky Securelist: Penquin's Moonlit Maze](https://securelist.com/penquins-moonlit-maze/77883/) — Kaspersky Securelist, 2017-04-03
- [Kaspersky GReAT: Penquin's Moonlit Maze PDF](https://media.kasperskycontenthub.com/wp-content/uploads/sites/43/2018/03/07180251/Penquins_Moonlit_Maze_PDF_eng.pdf) — Kaspersky GReAT, 2017-04-03
- [SecurityWeek: Turla Linked to One of the Earliest Cyberespionage Operations](https://www.securityweek.com/turla-linked-one-earliest-cyberespionage-operations/amp/) — SecurityWeek, 2017-04-04
- [Copley News Service via FAS Intelligence Resource Program: Pentagon giving cyberwarfare high priority](https://irp.fas.org/news/1999/12/991221-cyber.htm) — Copley News Service via FAS Intelligence Resource Program, 1999-12-21
