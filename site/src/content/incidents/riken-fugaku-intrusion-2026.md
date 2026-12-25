---
eventId: "TP-2026-0544"
title: "RIKEN Fugaku Supercomputer Intrusion (November 2026)"
date: 2026-11-10
attackType: "Unauthorized Access"
severity: high
sector: "Research & Education"
geography: "Japan"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs: []
tags:
  - "riken"
  - "fugaku"
  - "rikyu"
  - "supercomputer"
  - "high-performance-computing"
  - "research"
  - "japan"
  - "ssh-keys"
  - "misconfiguration"
  - "data-breach"
sources:
  - url: "https://www.riken.jp/pr/news/2026/20261116_2/index.html"
    publisher: "RIKEN"
    publisherType: research
    reliability: R1
    publicationDate: "2026-11-16"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.riken.jp/en/news_pubs/news/2026/20261116_2/index.html"
    publisher: "RIKEN"
    publisherType: research
    reliability: R1
    publicationDate: "2026-11-17"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.riken.jp/pr/news/2026/20261120_1/index.html"
    publisher: "RIKEN"
    publisherType: research
    reliability: R1
    publicationDate: "2026-11-20"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.riken.jp/en/news_pubs/news/2026/20261120_1/index.html"
    publisher: "RIKEN"
    publisherType: research
    reliability: R1
    publicationDate: "2026-11-20"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.mext.go.jp/content/20261203-mxt_jyohoka01-000053694_012.pdf"
    publisher: "RIKEN"
    publisherType: research
    reliability: R1
    publicationDate: "2026-12-03"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.mext.go.jp/b_menu/daijin/detail/mext_00752.html"
    publisher: "Ministry of Education, Culture, Sports, Science and Technology (Japan)"
    publisherType: government
    reliability: R1
    publicationDate: "2026-11-17"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.mext.go.jp/b_menu/daijin/detail/mext_00753.html"
    publisher: "Ministry of Education, Culture, Sports, Science and Technology (Japan)"
    publisherType: government
    reliability: R1
    publicationDate: "2026-11-20"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.itmedia.co.jp/news/article/2611/17/2000003253/"
    publisher: "ITmedia NEWS"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-17"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/japan-takes-fugaku-supercomputer-offlline-after-cyberattack/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-17"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://scan.netsecurity.ne.jp/article/2026/12/10/57012.html"
    publisher: "ScanNetSecurity"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-10"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "RIKEN says the intruder used a public status dashboard as a foothold into the internal operations network, exploiting a combination of individual settings and not a software vulnerability."
  - techniqueId: "T1552.004"
    techniqueName: "Private Keys"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "RIKEN found traces that 430 SSH private keys were collected from the home directories of some Fugaku users."
---

## Summary

RIKEN, Japan's national research institute, shut down the Fugaku supercomputer on November 14, 2026, after an intruder reached its internal operations network. The intruder got in through a public web page that showed the machine's operating status and was active between November 10 and 13.

RIKEN reports three groups of affected data:

- registration details of 4,222 Fugaku users
- names and email addresses of up to 375 users of Rikyu, a second RIKEN supercomputer used for AI research
- 430 SSH private keys that some Fugaku users had stored in their home directories to reach other systems

The intruder tried some of the stolen credentials against outside systems. RIKEN has found no concrete evidence that research results leaked.

In its first notice, RIKEN listed fixing the exploited software vulnerability among its next steps. On December 3 it told a government committee that no software vulnerability had been exploited and that a combination of individual settings was to blame.

No attacker has been named. The latest official document found, dated December 3, gives no restart date, and a search on December 25 found no report that Fugaku was back in service.

## Technical Analysis

Fugaku is run by the RIKEN Center for Computational Science and has been in shared use by universities and companies since March 2021. RIKEN's account describes an attack on the systems used to operate the machine and manage its users.

**Entry point.** A dashboard on the open internet displayed Fugaku's operating status. RIKEN says the intruder used it as a foothold into the operations network. One of the planned fixes is to separate public services from the management network, which suggests that the two were not fully separated before.

**Cause.** RIKEN's explanation changed:

| Date | RIKEN's position |
| --- | --- |
| November 16 | The exact method was still being investigated. Planned measures included dealing with the software vulnerability that was exploited. |
| December 3 | The intruder took advantage of several individual settings in combination, not a software vulnerability. |

RIKEN has not said which settings were involved. By that account, installing updates alone would not have prevented the intrusion.

**Inside the network.** The intruder manipulated several internal servers. RIKEN found changes on some of them, including malicious programs. Neither the programs nor any indicators have been published.

**Administrator keys.** Japan's education and science minister said on November 17 that RIKEN had reported a further finding on November 14: a key giving administrator access to servers that make up Fugaku had been taken outside. RIKEN replaced its management keys that evening.

**User keys.** The 430 keys fall into two groups. For 233 there was no passphrase, so anyone holding the file could use it wherever it was still accepted. The other 197 had a passphrase. RIKEN's notices differ slightly in wording. The Japanese text says there are traces that the keys were collected and moved, while the English version says they were collected and exfiltrated.

## Attack Chain

### Stage 1: Foothold through the dashboard

Between November 10 and 13, the intruder used the public status page to enter the internal operations network.

### Stage 2: Control of internal servers

The intruder operated several servers without authorization and installed malicious programs on some of them.

### Stage 3: Access to user records

RIKEN later found traces of access to the registration data held in the user authentication system.

### Stage 4: Collection of keys and files

SSH private keys were gathered from some users' home directories. Research data files stored there may also have been taken.

### Stage 5: Attempts against other systems

The intruder tried to connect to other systems with some of the credentials. RIKEN has confirmed traces of outside connections but no other misuse.

## Impact Assessment

**People.** RIKEN's figures add up to at most 4,597 registered users:

| Group | Number | Data |
| --- | --- | --- |
| Fugaku users | 4,222 | Name, email address, user ID, postal address, affiliation, phone number, and a record of how identity was checked |
| Rikyu users | Up to 375 | Name and email address |

The English version of the first notice gives 4,224 Fugaku users in one place and 4,222 in another. Both Japanese notices, the second English notice, and the December 3 document all say 4,222.

The identity record shows only which type of document was used. RIKEN has not found that the documents themselves leaked.

**Other institutions.** The 430 keys are the most serious part of the breach for organizations outside RIKEN, because they were kept for connecting to other supercomputers and cloud services. RIKEN has not said how many users owned them, which systems they opened, or whether any outside organization was breached.

**Research data.** Files in home directories may have been copied. RIKEN says nothing concrete shows that research results leaked. It was still checking whether the files contain personal data about third parties.

**Service.** All running and queued jobs were stopped on November 15. The minister said on November 20 that the restart date was undecided, and RIKEN's December 3 document gave none.

## Attribution

RIKEN refers only to an external third party. A reporter asked the minister on November 20 who was behind the intrusion, and the answer pointed to RIKEN's continuing investigation. BleepingComputer also reported that RIKEN had not linked the attack to any group. No claim of responsibility appears in the sources reviewed.

RIKEN has briefed the Saitama and Hyogo prefectural police and says it is cooperating with their investigation.

## Timeline

All times are Japan Standard Time and come from RIKEN's notices unless stated otherwise.

### 2026-11-10 — Intrusion begins

This is the start of the period in which RIKEN says its operations network was accessed.

### 2026-11-12 — Suspicious traffic detected

RIKEN begins investigating with its contractor.

### 2026-11-13 — Intrusion confirmed

RIKEN confirms unauthorized access at 16:33, informs the ministry at 20:59, and isolates the system used for entry at 22:07.

### 2026-11-14 — Fugaku shut down

Operations stop and outside access is cut at 04:30. Management keys are replaced at 20:20.

### 2026-11-15 — Users notified

RIKEN emails users at 16:18, stops all jobs, and disables every user's public login key. Partner institutions in Japan's shared computing network, HPCI, had been told that morning.

### 2026-11-16 — First public notice

RIKEN discloses the breach, reports it to the Personal Information Protection Commission, and briefs the police.

### 2026-11-20 — Second notice

RIKEN confirms the wider set of registration data and the 430 keys. It announces an investigative committee that will include outside experts.

### 2026-12-03 — Cause explained

RIKEN tells the ministry's HPCI planning committee that a combination of settings, not a software vulnerability, was exploited.

## Remediation & Mitigation

RIKEN plans to separate public services from the management network, rebuild affected servers, review the network design, use AI-based security tools, and clarify who does what in operations and maintenance. It will decide on a restart after these steps.

**For people who used Fugaku or Rikyu:**

- Remove any key or access token that was stored on Fugaku from every system that accepts it, then issue a new one. Do this for keys with a passphrase too.
- Check recent logins on those systems, starting from November 10.
- Be wary of email that mentions Fugaku or RIKEN. The institute says it never asks for passwords by email.

**For other computing centers and cloud administrators:**

- Look for accounts whose owners also use Fugaku, and ask them to confirm that their keys have been replaced.
- Search SSH logs from November 10 onward for logins with known user keys from unfamiliar addresses.

**For any organization that runs a public status page**, these general measures reduce the risk seen here:

- Host the page away from the systems it reports on, and send data to it in one direction only.
- Review how settings work together across the page, its server, and the network. A vulnerability scan alone can miss a chain of individually acceptable settings.
- Discourage users from keeping private keys on shared systems. Offer short-lived certificates or hardware-backed keys.
- Limit where each key may connect from, and alert when a program reads many users' key files.

## Sources & References

- [RIKEN: スーパーコンピュータ「富岳」および「理究（りきゅう）」への不正アクセスによる個人情報漏えいの可能性について (Japanese)](https://www.riken.jp/pr/news/2026/20261116_2/index.html) — RIKEN, 2026-11-16
- [RIKEN: Notice regarding a possible personal information leak affecting Fugaku and RIKYU users](https://www.riken.jp/en/news_pubs/news/2026/20261116_2/index.html) — RIKEN, 2026-11-17
- [RIKEN: スーパーコンピュータ「富岳」および「理究（りきゅう）」への不正アクセスに関する調査状況について（第2報） (Japanese)](https://www.riken.jp/pr/news/2026/20261120_1/index.html) — RIKEN, 2026-11-20
- [RIKEN: Status of the investigation into unauthorized access to the supercomputers Fugaku and RIKYU (Second notice)](https://www.riken.jp/en/news_pubs/news/2026/20261120_1/index.html) — RIKEN, 2026-11-20
- [RIKEN: 「富岳」運用系システムへの不正なアクセスについて (Japanese, PDF published by MEXT)](https://www.mext.go.jp/content/20261203-mxt_jyohoka01-000053694_012.pdf) — RIKEN, 2026-12-03
- [Ministry of Education, Culture, Sports, Science and Technology (Japan): 関芳弘文部科学大臣記者会見録（令和8年11月17日） (Japanese)](https://www.mext.go.jp/b_menu/daijin/detail/mext_00752.html) — Ministry of Education, Culture, Sports, Science and Technology (Japan), 2026-11-17
- [Ministry of Education, Culture, Sports, Science and Technology (Japan): 関芳弘文部科学大臣記者会見録（令和8年11月20日） (Japanese)](https://www.mext.go.jp/b_menu/daijin/detail/mext_00753.html) — Ministry of Education, Culture, Sports, Science and Technology (Japan), 2026-11-20
- [ITmedia NEWS: スパコン「富岳」不正アクセスで運用停止 研究データや外部接続用SSH鍵など流出の可能性 他システムへの接続試行も確認 (Japanese)](https://www.itmedia.co.jp/news/article/2611/17/2000003253/) — ITmedia NEWS, 2026-11-17
- [BleepingComputer: Japan takes Fugaku supercomputer offlline after cyberattack](https://www.bleepingcomputer.com/news/security/japan-takes-fugaku-supercomputer-offlline-after-cyberattack/) — BleepingComputer, 2026-11-17
- [ScanNetSecurity: 「富岳」不正アクセス 原因は脆弱性ではなく設定の組み合わせ (Japanese)](https://scan.netsecurity.ne.jp/article/2026/12/10/57012.html) — ScanNetSecurity, 2026-12-10
