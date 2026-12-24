---
eventId: TP-2021-0004
title: Kaseya VSA Supply Chain Ransomware Attack
date: 2021-07-02
attackType: Supply Chain / Ransomware
severity: critical
sector: Technology
geography: Global
threatActor: REvil (Sodinokibi)
attributionConfidence: A1
reviewStatus: under_review
confidenceGrade: B
generatedBy: dangermouse-bot
generatedDate: 2026-04-16
cves:
  - CVE-2021-30116
relatedSlugs:
  - revil-sodinokibi
  - jbs-foods-ransomware-2021
tags:
  - supply-chain
  - ransomware
  - revil
  - sodinokibi
  - kaseya
  - msp
  - zero-day
  - cve-2021-30116
sources:
  - url: https://helpdesk.kaseya.com/hc/en-gb/articles/4403440684689-Important-Notice-July-2nd-2021
    publisher: Kaseya
    publisherType: vendor
    reliability: R1
    publicationDate: "2021-07-02"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.huntress.com/blog/rapid-response-kaseya-vsa-mass-msp-ransomware-incident
    publisher: Huntress
    publisherType: vendor
    reliability: R1
    publicationDate: "2021-07-02"
    accessDate: "2026-12-24"
    archived: false
  - url: https://csirt.divd.nl/2021/07/07/Kaseya-Limited-Disclosure/
    publisher: Dutch Institute for Vulnerability Disclosure
    publisherType: research
    reliability: R1
    publicationDate: "2021-07-07"
    accessDate: "2026-12-24"
    archived: false
  - url: https://csirt.divd.nl/2022/04/04/Kaseya-VSA-Full-Disclosure/
    publisher: Dutch Institute for Vulnerability Disclosure
    publisherType: research
    reliability: R1
    publicationDate: "2022-04-04"
    accessDate: "2026-12-24"
    archived: false
  - url: https://nvd.nist.gov/vuln/detail/CVE-2021-30116
    publisher: National Vulnerability Database
    publisherType: government
    reliability: R1
    publicationDate: "2026-08-14"
    accessDate: "2026-12-24"
    archived: false
  - url: https://nvd.nist.gov/vuln/detail/CVE-2021-30119
    publisher: National Vulnerability Database
    publisherType: government
    reliability: R1
    publicationDate: "2026-08-14"
    accessDate: "2026-12-24"
    archived: false
  - url: https://nvd.nist.gov/vuln/detail/CVE-2021-30120
    publisher: National Vulnerability Database
    publisherType: government
    reliability: R1
    publicationDate: "2026-08-14"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.justice.gov/opa/pr/ukrainian-arrested-and-charged-ransomware-attack-kaseya
    publisher: U.S. Department of Justice
    publisherType: government
    reliability: R1
    publicationDate: "2021-11-08"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.justice.gov/archives/opa/pr/sodinokibirevil-affiliate-sentenced-role-700m-ransomware-scheme
    publisher: U.S. Department of Justice
    publisherType: government
    reliability: R1
    publicationDate: "2024-05-01"
    accessDate: "2026-12-24"
    archived: false
  - url: https://oversightdemocrats.house.gov/sites/evo-subsites/democrats-oversight.house.gov/files/2021-09-29.CBM%20Comer%20to%20Wray-FBI%20re%20Ransomware.pdf
    publisher: U.S. House Committee on Oversight and Reform
    publisherType: government
    reliability: R1
    publicationDate: "2021-09-29"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.cbsnews.com/news/ransomware-hackers-70-million-revil
    publisher: CBS News
    publisherType: media
    reliability: R2
    publicationDate: "2021-07-06"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: T1190
    techniqueName: Exploit Public-Facing Application
    tactic: Initial Access
    attack-version: "v19"
    confidence: confirmed
    evidence: "Huntress describes attackers exploiting internet-facing VSA servers through an authentication bypass, a file upload, and SQL injection."
  - techniqueId: T1199
    techniqueName: Trusted Relationship
    tactic: Initial Access
    attack-version: "v19"
    confidence: confirmed
    evidence: "The ransomware reached businesses through the VSA servers of the service providers that managed their computers."
  - techniqueId: T1059.001
    techniqueName: PowerShell
    tactic: Execution
    attack-version: "v19"
    confidence: confirmed
    evidence: "Huntress published the PowerShell command that turned off Microsoft Defender protections."
  - techniqueId: T1486
    techniqueName: Data Encrypted for Impact
    tactic: Impact
    attack-version: "v19"
    confidence: confirmed
    evidence: "The attack encrypted files on computers managed through VSA."
---

## Summary

On July 2, 2021, criminals used flaws in Kaseya VSA to spread REvil ransomware, also called Sodinokibi. VSA is software that IT service providers use to manage their customers' computers. The attackers broke into providers' VSA servers and sent the ransomware out as a fake update.

Kaseya said fewer than 60 of its customers were compromised, all of them running VSA on their own servers. Through them, it estimated, fewer than 1,500 other businesses were hit. In Sweden, the grocery chain Coop closed most of its 800 stores because its cash register supplier was affected.

REvil asked for $70 million to unlock every victim. Kaseya got a working decryption tool on July 21 and said it had not paid a ransom. A Ukrainian man charged over the attack was sentenced to 13 years and seven months in a U.S. prison in 2024.

## Technical Analysis

Huntress found that the attackers used three weaknesses in sequence on each VSA server. An authentication bypass gave them a session. A flaw let them upload files. SQL injection then ran their code.

The Dutch Institute for Vulnerability Disclosure (DIVD) had found seven flaws in VSA in early April 2021 and reported them to Kaseya on April 6. Kaseya had fixed some of them and was working on the rest when the attack came. DIVD said on July 7 that the attackers had used two flaws, one of which it had already reported.

The U.S. National Vulnerability Database lists CVE-2021-30116 as exploited in July 2021. The flaw exposed a login for the VSA agent on a public download page. The database rates it 9.8 out of 10. CISA added it to its catalog of exploited vulnerabilities on November 3, 2021.

Two more of the reported flaws are less clear. CVE-2021-30119 is a cross-site scripting flaw, and CVE-2021-30120 lets someone skip two-factor authentication. CISA data in their records marks both as actively exploited, but neither is in CISA's catalog, and the Huntress and DIVD reports do not say they were used in this attack.

## Attack Chain

### Stage 1: VSA Servers

The attackers exploited VSA servers that were reachable from the internet and uploaded an encoded copy of the ransomware, `agent.crt`.

### Stage 2: Fake Update

The servers sent out a task called "Kaseya VSA Agent Hot-fix" to the computers they managed.

### Stage 3: Defenses Turned Off

On each computer, a PowerShell command switched off Microsoft Defender's real-time protection and other features. Windows' own `certutil` tool then decoded the file into `agent.exe`.

### Stage 4: Encryption

The program placed an old, genuine Microsoft Defender file, `MsMpEng.exe`, next to a malicious `mpsvc.dll`. The genuine file loaded the malicious one, which encrypted the computer. The attackers timed this to happen everywhere at 16:30 UTC.

## Impact Assessment

CBS News reported victims in at least 17 countries. The attack came at the start of the July 4 holiday weekend, when many U.S. offices had few staff. Ransom demands ranged from $45,000 for most victims to $5 million for larger ones.

Kaseya shut down its cloud service as a precaution but found no sign that cloud customers were compromised. The service was fully restored on July 12.

In September 2021, leaders of a U.S. House committee asked the FBI to explain reports that it had held a decryption tool for nearly three weeks while it planned to disrupt the attackers. The letter says REvil's platform then reportedly went offline.

## Attribution

Huntress said on the day of the attack that it strongly believed a REvil affiliate was responsible.

On November 8, 2021, the U.S. Justice Department announced charges against Yaroslav Vasinskyi, a Ukrainian arrested in Poland on October 8, over the Kaseya attack. Vasinskyi later pleaded guilty to an 11-count indictment and was sentenced on May 1, 2024, with an order to pay more than $16 million. The department said Vasinskyi took part in more than 2,500 REvil attacks.

The same 2021 announcement covered the seizure of $6.1 million linked to Yevgeniy Polyanin, a Russian. Polyanin is charged over other REvil attacks, including attacks in Texas in 2019, and not over Kaseya. Polyanin is presumed innocent unless proven guilty.

## Timeline

### 2021-04-06 — Flaws Reported

DIVD reports its findings to Kaseya.

### 2021-07-02 — Attack

Ransomware spreads through VSA servers. Kaseya tells customers to turn off their servers.

### 2021-07-11 — Patch Released

Kaseya releases VSA 9.5.7a. Huntress confirms that it blocks the attack.

### 2021-07-21 — Decryption Tool

Kaseya obtains the tool from a third party and announces it the next day.

### 2021-11-08 — Charges Announced

The U.S. Justice Department announces charges over the attack.

### 2024-05-01 — Sentence

Vasinskyi is sentenced in Texas.

## Remediation & Mitigation

Version 9.5.7a fixed CVE-2021-30116. It dates from July 2021, and several updates followed within weeks, so anyone running VSA should be on a current, supported version.

Lessons that apply to any remote management software:

- Do not expose the management server to the whole internet. Allow only known addresses or a VPN.
- Require multifactor authentication for every administrator.
- Alert when a management tool turns off security software or sends the same task to every computer.
- Avoid broad antivirus exclusions for the tool's working folders.
- Businesses that use a service provider should keep their own offline backups.

Huntress published file hashes and other technical indicators in the report listed below.

On December 24, 2026, this page corrected the patch date from July 9 to July 11, 2021. It also stopped stating as fact that CVE-2021-30119 and CVE-2021-30120 were used in the attack.

## Sources & References

- [Kaseya: Important Notice July 2nd, 2021](https://helpdesk.kaseya.com/hc/en-gb/articles/4403440684689-Important-Notice-July-2nd-2021) — Kaseya, 2021-07-02
- [Huntress: Rapid Response: Mass MSP Ransomware Incident](https://www.huntress.com/blog/rapid-response-kaseya-vsa-mass-msp-ransomware-incident) — Huntress, 2021-07-02
- [Dutch Institute for Vulnerability Disclosure: Kaseya VSA Limited Disclosure](https://csirt.divd.nl/2021/07/07/Kaseya-Limited-Disclosure/) — Dutch Institute for Vulnerability Disclosure, 2021-07-07
- [Dutch Institute for Vulnerability Disclosure: Kaseya Full Disclosure](https://csirt.divd.nl/2022/04/04/Kaseya-VSA-Full-Disclosure/) — Dutch Institute for Vulnerability Disclosure, 2022-04-04
- [National Vulnerability Database: CVE-2021-30116](https://nvd.nist.gov/vuln/detail/CVE-2021-30116) — National Vulnerability Database, 2026-08-14
- [National Vulnerability Database: CVE-2021-30119](https://nvd.nist.gov/vuln/detail/CVE-2021-30119) — National Vulnerability Database, 2026-08-14
- [National Vulnerability Database: CVE-2021-30120](https://nvd.nist.gov/vuln/detail/CVE-2021-30120) — National Vulnerability Database, 2026-08-14
- [U.S. Department of Justice: Ukrainian Arrested and Charged with Ransomware Attack on Kaseya](https://www.justice.gov/opa/pr/ukrainian-arrested-and-charged-ransomware-attack-kaseya) — U.S. Department of Justice, 2021-11-08
- [U.S. Department of Justice: Sodinokibi/REvil Affiliate Sentenced for Role in $700M Ransomware Scheme](https://www.justice.gov/archives/opa/pr/sodinokibirevil-affiliate-sentenced-role-700m-ransomware-scheme) — U.S. Department of Justice, 2024-05-01
- [U.S. House Committee on Oversight and Reform: Letter to FBI Director Wray on Ransomware](https://oversightdemocrats.house.gov/sites/evo-subsites/democrats-oversight.house.gov/files/2021-09-29.CBM%20Comer%20to%20Wray-FBI%20re%20Ransomware.pdf) — U.S. House Committee on Oversight and Reform, 2021-09-29
- [CBS News: Hackers demand $70 million to end biggest ransomware attack on record](https://www.cbsnews.com/news/ransomware-hackers-70-million-revil) — CBS News, 2021-07-06
