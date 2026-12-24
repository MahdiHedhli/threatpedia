---
name: "Qilin"
aliases:
  - "Agenda"
affiliation: "Cybercriminal (ransomware-as-a-service)"
motivation: "Financial / Extortion"
status: active
country: "Unknown"
firstSeen: "2022"
lastSeen: "2026"
targetSectors:
  - "Healthcare"
  - "Government"
  - "Manufacturing"
  - "Technology"
  - "Retail"
  - "Legal"
  - "Education"
targetGeographies:
  - "Global"
  - "Europe"
  - "North America"
  - "Asia"
tools:
  - "Qilin Windows encryptor"
  - "Qilin Linux/ESXi encryptor"
  - "data leak site"
  - "Mimikatz"
  - "PsExec"
  - "NetExec"
  - "Cobalt Strike"
  - "SmokeLoader"
  - "NETXLOADER"
  - "WinRAR"
  - "Impacket"
  - "Invoke-TheHash"
mitreMappings:
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "CIS, GuidePoint, Talos, and Arctic Wolf report entry through flaws in Fortinet, SAP NetWeaver, Cisco Secure FMC, and Palo Alto Networks products."
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "CIS reports a case that began with phished ScreenConnect administrator credentials."
  - techniqueId: "T1133"
    techniqueName: "External Remote Services"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "CIS lists external remote services such as RDP among common entry routes."
  - techniqueId: "T1566.002"
    techniqueName: "Spearphishing Link"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "CIS reports a case that began with a malicious link in an email, and MITRE maps the same technique."
  - techniqueId: "T1003.001"
    techniqueName: "LSASS Memory"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE reports that an embedded Mimikatz module dumps LSASS memory."
  - techniqueId: "T1685"
    techniqueName: "Disable or Modify Tools"
    tactic: "Defense Impairment"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE reports that the ransomware stops antivirus processes, and Talos observed custom antivirus killers."
  - techniqueId: "T1685.005"
    techniqueName: "Clear Windows Event Logs"
    tactic: "Defense Impairment"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE reports that the ransomware can clear Windows event logs."
  - techniqueId: "T1570"
    techniqueName: "Lateral Tool Transfer"
    tactic: "Lateral Movement"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE reports use of PsExec to distribute an encryptor to other hosts."
  - techniqueId: "T1021.004"
    techniqueName: "SSH"
    tactic: "Lateral Movement"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE reports that SSH is enabled on ESXi hosts to deploy the ransomware."
  - techniqueId: "T1572"
    techniqueName: "Protocol Tunneling"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Talos observed a SOCKS proxy and reverse SSH tunnel in intrusions that ended with Qilin ransomware."
  - techniqueId: "T1486"
    techniqueName: "Data Encrypted for Impact"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE reports encryption with AES-256 or ChaCha20 on Windows, Linux, and VMware ESXi."
  - techniqueId: "T1490"
    techniqueName: "Inhibit System Recovery"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE reports deletion of shadow copies and disabling of vCenter high availability features."
attributionConfidence: A4
attributionRationale: "Qilin is well documented as a ransomware service, and German authorities hold a Russian national suspected of a leading role. No verdict in that case was found, and outside affiliates carry out the intrusions. The evidence supports a Russian-linked criminal service but does not establish where all operators are based or any link to a state."
reviewStatus: "draft_ai"
generatedBy: "dangermouse-bot"
generatedDate: 2026-04-18
tags:
  - "qilin"
  - "agenda"
  - "ransomware"
  - "raas"
  - "double-extortion"
sources:
  - url: "https://www.npa.go.jp/news/release/2026/20261008news.pdf"
    publisher: "Japan National Police Agency"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cert.europa.eu/publications/threat-intelligence/cb26-11/"
    publisher: "CERT-EU"
    publisherType: government
    reliability: R1
    publicationDate: "2026-11-06"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.hhs.gov/sites/default/files/qilin-threat-profile-tlpclear.pdf"
    publisher: "U.S. Department of Health and Human Services"
    publisherType: government
    reliability: R1
    publicationDate: "2024-06-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://attack.mitre.org/software/S1242/"
    publisher: "MITRE ATT&CK"
    publisherType: research
    reliability: R1
    publicationDate: "2026-04-23"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://blog.talosintelligence.com/fmc-ongoing-exploitation"
    publisher: "Cisco Talos"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-09-09"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://arcticwolf.com/resources/blog/exploitation-of-cve-2026-0257-leads-to-qilin-ransomware/"
    publisher: "Arctic Wolf"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-07-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://blog.checkpoint.com/security/check-point-releases-important-hotfix-for-vulnerabilities-in-deprecated-ikev1-vpn-protocol/"
    publisher: "Check Point"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-06-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.guidepointsecurity.com/wp-content/uploads/2026/01/GRIT-2026-Ransomware-and-Cyber-Threat-Report.pdf"
    publisher: "GuidePoint Security GRIT"
    publisherType: research
    reliability: R1
    publicationDate: "2026-01-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.cisecurity.org/insights/blog/qilin-top-ransomware-threat-to-sltts-in-q2-2025"
    publisher: "Center for Internet Security"
    publisherType: research
    reliability: R1
    publicationDate: "2025-09-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://research.checkpoint.com/2026/the-state-of-ransomware-q3-2026/"
    publisher: "Check Point Research"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.cyfirma.com/research/ransom-watch-tracking-ransomware-november-2026/"
    publisher: "CYFIRMA"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-12-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.breachsense.com/ransomware-reports/november-2026/"
    publisher: "Breachsense"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-12-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.zdfheute.de/politik/hackergruppe-qilin-nordrhein-westfalen-japan-100.html"
    publisher: "ZDF"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.radiohagen.de/artikel/nrw-gelingt-schlag-gegen-russische-hackerbande-2775646"
    publisher: "Radio Hagen"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://therecord.media/japan-germany-ransomware-arrest"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-09"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://therecord.media/doj-atf-cyberattack-qilin-ransomware"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-27"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://dataconomy.com/2026/09/01/qilin-leaks-atf-files-justice-department-hack/"
    publisher: "Dataconomy"
    publisherType: media
    reliability: R3
    publicationDate: "2026-09-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/die-linke-german-political-party-confirms-data-stolen-by-qilin-ransomware/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-03"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://infosecurity-magazine.com/news/asahi-15-million-customers"
    publisher: "Infosecurity Magazine"
    publisherType: media
    reliability: R2
    publicationDate: "2025-11-27"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://therecord.media/ransomware-attack-contributed-patient-death-uk-nhs"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2025-06-25"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

Qilin is a ransomware service that rents its malware and leak site to affiliates in return for a share of each ransom. It started as Agenda in 2022 and grew into the busiest ransomware brand of 2025, when GuidePoint counted 1,044 victims posted on its leak site, up from 154 the year before. Leak site totals reflect what the group claims, not confirmed attacks. Check Point still ranked it first in the third quarter of 2026.

In October 2026 the German state of North Rhine-Westphalia announced that a 28-year-old Russian national, suspected of a leading role in Qilin, had been detained in Japan and handed over to Germany. The person has not been officially named or convicted. Qilin kept posting victims afterward.

Affiliates choose the targets and carry out the break-ins, so methods differ from case to case. In 2026 those methods included flaws in Cisco, Check Point, and Palo Alto Networks products that sit at the network edge or manage it.

## Notable Campaigns

### 2022 to 2023: Agenda Becomes Qilin

The U.S. health department says the operation launched as Agenda in July 2022 and took the Qilin name by September of that year. Early versions were written in Go, later ones in Rust. A Linux version was identified in December 2023.

### 2024: Synnovis and London Hospitals

An attack on the pathology provider Synnovis in June 2024 disrupted blood testing at major London hospitals. King's College Hospital NHS Foundation Trust later said that a long wait for a blood test result, caused by the attack, was one of several factors that contributed to a patient's death.

### 2025: Rapid Growth

The rival service [RansomHub](/threat-actors/ransomhub/) shut down in April 2025. GuidePoint says Qilin's growth was probably fueled in part by affiliates who moved over from it. The Center for Internet Security (CIS) found that Qilin's share of reported ransomware incidents at U.S. state and local bodies rose from 9% in the first quarter to 24% in the second.

In October 2025 Qilin claimed the September attack on the Japanese brewer Asahi and said it had taken 27 GB of files. Asahi confirmed ransomware and said data on about 1.9 million people may have been exposed, but did not name the attacker.

### 2026: Die Linke and the ATF

Qilin listed the German party [Die Linke](/incidents/die-linke-qilin-ransomware-2026/) on 2026-04-01, after an attack in late March. The party said its membership database was not affected.

On 2026-08-26 Qilin listed the U.S. Bureau of Alcohol, Tobacco, Firearms and Explosives (ATF). The agency declared a major incident. It said the breach involved a standalone system holding information about targets of its investigations, which was not connected to its other systems. Qilin reportedly posted files on 2026-08-31; the ATF said it could not confirm their authenticity, nature, or scope.

### 2026: Firewall and VPN Flaws

- **Cisco Secure FMC.** Talos reported on 2026-09-09 that a ransomware operator it calls UAT-11988 entered through static credentials in the management software, tracked as [CVE-2026-20316](/zero-days/cisco-secure-firewall-management-center-cve-2026-20316/). It then used the device to map the network, stole credentials, and deployed Qilin on selected computers. Talos says the later steps matched those of Qilin affiliates.
- **Check Point VPN.** Check Point tied one intrusion that used [CVE-2026-50751](/zero-days/check-point-security-gateway-cve-2026-50751/) to a Qilin affiliate. It dates the earliest exploitation it saw to 2026-05-07, a month before its hotfix, but does not date the Qilin case.
- **Palo Alto Networks PAN-OS.** Arctic Wolf investigated several June 2026 intrusions that began with [CVE-2026-0257](/zero-days/palo-alto-networks-pan-os-cve-2026-0257/) and ended with Qilin ransomware. CERT-EU cites a separate October report of attempts by Qilin and INC operators.

### Late 2026: Fewer Listings

Counts fell in November 2026, but trackers disagree on the level. Breachsense recorded 73 claimed victims, down from 110 in October. CYFIRMA recorded 82, down from 179. They placed Qilin third and fourth for the month. Neither figure shows how many victims paid before being listed, and nothing reviewed ties the drop to the arrest.

## Technical Capabilities

**Business model.** GuidePoint says affiliates reportedly keep 80% of payments up to $3 million and 85% above that. In June 2025 the service added a "Call Lawyer" feature meant to put pressure on victims in negotiations. The U.S. health department noted that a 2023 recruitment post barred attacks on countries of the Commonwealth of Independent States.

**Getting in.** CIS lists phishing, flaws in internet-facing systems, and remote services such as RDP. Cases it cites involved phished ScreenConnect administrator logins, two FortiGate flaws (CVE-2024-21762 and CVE-2024-55591), and SAP NetWeaver CVE-2025-31324.

**Encryption.** MITRE describes versions for Windows, Linux, and VMware ESXi. The malware needs a password to run and can stop antivirus software, clear event logs, and restart a computer in safe mode to avoid detection. It deletes shadow copies, and affiliates can spread it with PsExec or Group Policy.

**Data theft.** Affiliates copy data before encrypting it and threaten to publish it. In the intrusions Talos studied, files were gathered on the firewall management device and downloaded from there.

### Defensive priorities

- Patch firewalls, VPN gateways, and their management consoles first, and keep management interfaces off the internet.
- Require multifactor authentication for remote access and for remote support tools.
- Alert on cleared event logs, safe mode restarts, new Group Policy tasks, and SSH being enabled on ESXi hosts.
- Restrict access to vCenter, and keep backups offline or immutable.

## Attribution

### The suspect held in Germany

Japan's National Police Agency confirmed on 2026-10-08 that Japanese authorities had located and detained a Russian national wanted under a German warrant and handed the person over under Japan's extradition law. It says Germany believes the suspect led the group. ZDF describes the suspect as one of the leading figures, said to have been responsible for building the attack systems. CERT-EU describes suspected membership and involvement in an attack on a German company; ZDF says Qilin attacked a company in North Rhine-Westphalia in September 2024. These are allegations. No official source has published a name, and no trial or verdict was found as of 2026-12-24.

Reports differ on the details. CERT-EU and The Record place the detention in Osaka; Radio Hagen says Tokyo. The media accounts agree on May 2026. German reports date the handover to the Friday before the announcement, which was 2026-10-02, while The Record says June. The cybercrime unit at the Cologne prosecutor's office and the state criminal police ran the investigation, called Operation Albus.

### Scale of the operation

German officials said Qilin had attacked nearly 4,000 organizations since 2024, demanded about $2.9 billion, and received more than $140 million. GuidePoint, writing before that announcement, reported at least $47 million in cryptocurrency payments to Qilin and its affiliates in 2025. The two totals rest on different evidence and periods.

### Who is behind it

German officials call Qilin a Russian group, and GuidePoint believes its affiliates work mainly from eastern Europe. GuidePoint also mentions limited reporting that North Korean actors may have deployed the ransomware. Because the service is open to outside affiliates, one arrest or one intrusion does not identify everyone who uses it. The country field therefore stays at Unknown.

[The Gentlemen](/threat-actors/the-gentlemen/), which several vendors trace to a former Qilin affiliate, is a separate operation.

## MITRE ATT&CK Profile

### Initial Access

T1190 (Exploit Public-Facing Application), T1078 (Valid Accounts), T1133 (External Remote Services), and T1566.002 (Spearphishing Link) reflect the range of affiliate entry routes.

### Credential Access

T1003.001 (LSASS Memory): an embedded Mimikatz module collects credentials.

### Defense Impairment

T1685 (Disable or Modify Tools) and T1685.005 (Clear Windows Event Logs): security software is stopped and logs are erased.

### Lateral Movement and Command and Control

T1570 (Lateral Tool Transfer), T1021.004 (SSH), and T1572 (Protocol Tunneling) cover the spread to Windows and ESXi hosts and the tunnels seen by Talos.

### Impact

T1486 (Data Encrypted for Impact) and T1490 (Inhibit System Recovery): data is encrypted and recovery options are removed.

## Sources & References

- [Japan National Police Agency: ロシア国籍ランサムウェア被疑者逮捕に関するドイツの広報について](https://www.npa.go.jp/news/release/2026/20261008news.pdf) — Japan National Police Agency, 2026-10-08
- [CERT-EU: Cyber Brief 26-11 - October 2026](https://cert.europa.eu/publications/threat-intelligence/cb26-11/) — CERT-EU, 2026-11-06
- [U.S. Department of Health and Human Services: Qilin, aka Agenda Ransomware](https://www.hhs.gov/sites/default/files/qilin-threat-profile-tlpclear.pdf) — U.S. Department of Health and Human Services, 2024-06-18
- [MITRE ATT&CK: Qilin, Agenda, Software S1242](https://attack.mitre.org/software/S1242/) — MITRE ATT&CK, 2026-04-23
- [Cisco Talos: Active exploitation of Cisco Secure Firewall Management Center vulnerabilities](https://blog.talosintelligence.com/fmc-ongoing-exploitation) — Cisco Talos, 2026-09-09
- [Arctic Wolf: Cookie Crumbles: How Exploitation of CVE-2026-0257 Leads to Qilin Ransomware](https://arcticwolf.com/resources/blog/exploitation-of-cve-2026-0257-leads-to-qilin-ransomware/) — Arctic Wolf, 2026-07-20
- [Check Point: Active Exploitation of Check Point VPN Authentication Bypass (CVE-2026-50751)](https://blog.checkpoint.com/security/check-point-releases-important-hotfix-for-vulnerabilities-in-deprecated-ikev1-vpn-protocol/) — Check Point, 2026-06-08
- [GuidePoint Security GRIT: 2026 Ransomware and Cyber Threat Report](https://www.guidepointsecurity.com/wp-content/uploads/2026/01/GRIT-2026-Ransomware-and-Cyber-Threat-Report.pdf) — GuidePoint Security GRIT, 2026-01-01
- [Center for Internet Security: Qilin: Top Ransomware Threat to SLTTs in Q2 2025](https://www.cisecurity.org/insights/blog/qilin-top-ransomware-threat-to-sltts-in-q2-2025) — Center for Internet Security, 2025-09-11
- [Check Point Research: The State of Ransomware Q3 2026](https://research.checkpoint.com/2026/the-state-of-ransomware-q3-2026/) — Check Point Research, 2026-11-18
- [CYFIRMA: RANSOM WATCH : TRACKING RANSOMWARE, November 2026](https://www.cyfirma.com/research/ransom-watch-tracking-ransomware-november-2026/) — CYFIRMA, 2026-12-10
- [Breachsense: November 2026 Ransomware Report: 977 Victims, 78 Groups](https://www.breachsense.com/ransomware-reports/november-2026/) — Breachsense, 2026-12-01
- [ZDF: NRW gelingt Erfolg gegen russische Hackergruppe "Qilin"](https://www.zdfheute.de/politik/hackergruppe-qilin-nordrhein-westfalen-japan-100.html) — ZDF, 2026-10-07
- [Radio Hagen: NRW gelingt Schlag gegen russische Hackerbande](https://www.radiohagen.de/artikel/nrw-gelingt-schlag-gegen-russische-hackerbande-2775646) — Radio Hagen, 2026-10-08
- [The Record: Japan confirms arrest of Russian Qilin operative, extradition to Germany](https://therecord.media/japan-germany-ransomware-arrest) — The Record, 2026-10-09
- [The Record: DOJ firearms agency says hackers breached system containing investigation targets](https://therecord.media/doj-atf-cyberattack-qilin-ransomware) — The Record, 2026-08-27
- [Dataconomy: Hackers leak sensitive files allegedly stolen from ATF](https://dataconomy.com/2026/09/01/qilin-leaks-atf-files-justice-department-hack/) — Dataconomy, 2026-09-01
- [BleepingComputer: Die Linke German political party confirms data stolen by Qilin ransomware](https://www.bleepingcomputer.com/news/security/die-linke-german-political-party-confirms-data-stolen-by-qilin-ransomware/) — BleepingComputer, 2026-04-03
- [Infosecurity Magazine: Asahi Confirms 1.5 Million Customers Affected in Major Cyber-Attack](https://infosecurity-magazine.com/news/asahi-15-million-customers) — Infosecurity Magazine, 2025-11-27
- [The Record: Ransomware attack contributed to patient's death, says Britain's NHS](https://therecord.media/ransomware-attack-contributed-patient-death-uk-nhs) — The Record, 2025-06-25
