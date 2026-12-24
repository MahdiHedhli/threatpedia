---
eventId: TP-2011-0002
title: RSA SecurID Breach
date: 2011-03-17
attackType: Authentication Infrastructure Compromise
severity: high
sector: Technology & Defense
geography: United States
threatActor: "Unnamed China-linked actor"
attributionConfidence: A4
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: kernel-k
generatedDate: 2026-05-17
cves:
  - CVE-2011-0609
relatedSlugs: []
tags:
  - rsa
  - securid
  - two-factor-authentication
  - authentication
  - token-seeds
  - emc
  - lockheed-martin
  - spearphishing
  - poison-ivy
  - cve-2011-0609
sources:
  - url: https://www.sec.gov/Archives/edgar/data/790070/000119312511070159/dex991.htm
    publisher: EMC
    publisherType: vendor
    reliability: R1
    publicationDate: "2011-03-17"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.sec.gov/Archives/edgar/data/790070/000119312511070159/dex992.htm
    publisher: RSA
    publisherType: vendor
    reliability: R1
    publicationDate: "2011-03-17"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.theregister.com/security/2011/04/04/rsa-explains-how-attackers-breached-its-systems/1047267
    publisher: The Register
    publisherType: media
    reliability: R2
    publicationDate: "2011-04-04"
    accessDate: "2026-12-24"
    archived: false
  - url: https://news.lockheedmartin.com/2011-05-28-Lockheed-Martin-Customer-Program-and-Employee-Data-Secure
    publisher: Lockheed Martin
    publisherType: vendor
    reliability: R1
    publicationDate: "2011-05-28"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.infoworld.com/article/2621507/after-hack--rsa-offers-to-replace-securid-tokens.html
    publisher: InfoWorld
    publisherType: media
    reliability: R2
    publicationDate: "2011-06-07"
    accessDate: "2026-12-24"
    archived: false
  - url: https://siliconangle.com/2011/07/28/emc-layout-on-compromised-rsa-amounted-to-66-million/
    publisher: SiliconANGLE
    publisherType: media
    reliability: R2
    publicationDate: "2011-07-28"
    accessDate: "2026-12-24"
    archived: false
  - url: https://breakingdefense.com/2012/03/china-attacked-internet-security-company-rsa-cyber-commander-te/
    publisher: Breaking Defense
    publisherType: media
    reliability: R2
    publicationDate: "2012-03-27"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.armed-services.senate.gov/download/2012/03/27/hearing-032712
    publisher: U.S. Senate Committee on Armed Services
    publisherType: government
    reliability: R1
    publicationDate: "2012-03-27"
    accessDate: "2026-12-24"
    archived: false
  - url: https://schneier.com/blog/archives/2021/05/the-story-of-the-2011-rsa-hack
    publisher: Schneier on Security
    publisherType: research
    reliability: R2
    publicationDate: "2021-05-27"
    accessDate: "2026-12-24"
    archived: false
  - url: https://nvd.nist.gov/vuln/detail/CVE-2011-0609
    publisher: National Vulnerability Database
    publisherType: government
    reliability: R1
    publicationDate: "2026-06-16"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.adobe.com/support/security/advisories/apsa11-01.html
    publisher: Adobe
    publisherType: vendor
    reliability: R1
    publicationDate: "2011-03-14"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: T1566.001
    techniqueName: Spearphishing Attachment
    tactic: Initial Access
    attackVersion: v19.0
    confidence: confirmed
    evidence: The Register, reporting RSA's own account, described two phishing emails with an attached Excel file named "2011 Recruitment plan.xls".
  - techniqueId: T1203
    techniqueName: Exploitation for Client Execution
    tactic: Execution
    attackVersion: v19.0
    confidence: confirmed
    evidence: The spreadsheet carried a zero-day exploit for the Adobe Flash flaw CVE-2011-0609.
  - techniqueId: T1074
    techniqueName: Data Staged
    tactic: Collection
    attackVersion: v19.0
    confidence: confirmed
    evidence: RSA's account, as reported by The Register, said data was copied to internal staging servers, then compressed and encrypted.
  - techniqueId: T1048
    techniqueName: Exfiltration Over Alternative Protocol
    tactic: Exfiltration
    attackVersion: v19.0
    confidence: confirmed
    evidence: The same account said password-protected RAR files were sent by FTP to a compromised machine at a hosting provider.
---

## Summary

In March 2011 RSA, then the security division of EMC, said that attackers had broken into its systems and taken information related to SecurID, its widely used two-factor authentication product. RSA warned that the information could weaken the protection SecurID gave to customers if combined with other attacks.

That warning proved right. On June 6, 2011 RSA said the stolen information had been used as part of an attempted attack on Lockheed Martin, the U.S. defense contractor, and offered to replace tokens for customers who asked.

In March 2012 the head of U.S. Cyber Command cited the RSA theft while answering a Senate question about technology stolen by China. No formal U.S. attribution to a named group was found.

## Technical Analysis

The Register reported RSA's own description of the attack on April 4, 2011. Two phishing emails were sent over two days to two small groups of employees. The subject line was "2011 Recruitment Plan," and an Excel file of nearly the same name was attached. Some recipients took the message out of their junk mail folder.

The spreadsheet carried an exploit for an unpatched flaw in Adobe Flash, CVE-2011-0609, which installed a variant of the Poison Ivy remote access tool. The attacker then moved to accounts with more privileges, gathered data on internal staging servers, and sent it out by FTP as password-protected RAR files to a compromised machine at a hosting provider.

RSA's March 2011 letter did not say what had been taken, only that some of it related to SecurID. SecurID tokens produce their codes from a secret "seed" value, so the open question was whether seeds had been stolen. In 2021 the security writer Bruce Schneier, pointing to a WIRED feature on the breach, wrote that the attackers had been able to copy the seed values.

Adobe warned on March 14, 2011 that CVE-2011-0609 was being attacked through Flash files embedded in Excel attachments. It affected desktop versions of Flash Player up to 10.2.152.33, and up to 10.2.154.18 in Chrome. Adobe fixed it in 10.2.153.1, and in 10.2.154.25 for Chrome. CISA added it to its catalog of known exploited vulnerabilities on June 8, 2022. The catalog's advice is to disconnect the product if it is still in use, because it is no longer supported.

## Attack Chain

### Stage 1: Phishing

Small groups of employees received an Excel attachment presented as a recruitment plan.

### Stage 2: Exploit and Backdoor

Opening the file triggered the Flash exploit and installed Poison Ivy.

### Stage 3: Higher Privileges

The attacker worked up to more valuable administrator accounts.

### Stage 4: Staging and Theft

Data was collected, compressed, encrypted, and sent out by FTP.

### Stage 5: Use Against a Customer

Information taken from RSA was later used in an attempted attack on Lockheed Martin.

## Impact Assessment

Every organization using SecurID had to judge how far it could still rely on the product. RSA told customers in March that the stolen information did not allow a successful direct attack. In June it said it remained highly confident in SecurID while accepting that customers' tolerance for risk might have changed.

Lockheed Martin said that it detected an attack on its network on May 21, 2011 and that no customer, program, or employee personal data was compromised. Its statement did not mention RSA.

EMC spent $66 million in the second quarter of 2011 on dealing with the breach, including replacement tokens and transaction monitoring for corporate customers, according to press reports of its earnings call.

## Attribution

RSA called the attack an advanced persistent threat and did not name anyone in the documents cited here.

On March 27, 2012 General Keith Alexander, then head of U.S. Cyber Command and the National Security Agency, was asked in the Senate Armed Services Committee for examples of technologies that had been stolen. He said that a great deal of defense equipment was being stolen by the Chinese and gave the RSA breach as the most recent public example. He added that if this could be done to RSA, most other companies were vulnerable.

Breaking Defense reported the remarks as blaming China for the RSA theft. The transcript shows the link was made by context: he did not say in one sentence that China had attacked RSA, and he named no unit or group. Schneier also describes the 2021 WIRED feature as an account of Chinese hacking.

## Timeline

### 2011-03-14 — Adobe Warns of the Flash Flaw

Adobe said the flaw was being used in attacks through Excel files.

### 2011-03-17 — RSA Discloses the Breach

RSA published a letter to customers and a list of recommended actions.

### 2011-04-04 — Method Reported

The Register described the phishing emails, the Flash exploit, and the way data was removed.

### 2011-05-21 — Lockheed Martin Attacked

The company detected an attack on its network and announced it a week later.

### 2011-06-06 — Link Confirmed

RSA said information taken in March had been used in the attempted attack on Lockheed Martin, and offered replacement tokens.

### 2011-07 — Cost Reported

EMC put its second-quarter spending on the breach at $66 million.

### 2012-03-27 — Senate Testimony

General Alexander raised the RSA breach in an answer about Chinese theft of technology.

### 2022-06-08 — Flash Flaw Listed

CISA added CVE-2011-0609 to its catalog of known exploited vulnerabilities.

## Remediation & Mitigation

RSA's March 2011 advice to SecurID customers included strong password and PIN policies, least privilege for security administrators, closer monitoring of Active Directory and of changes to user rights, tighter control of the servers that run security software, and a review of help desk practices. In June it added token replacement.

The lasting lessons are general ones:

- Ask authentication vendors what secrets they hold about your deployment and how those secrets would be replaced after a breach.
- Keep systems that store such secrets away from networks where staff read email and browse the web.
- Treat a supplier's breach as a warning of attacks on yourself, and watch for logins that use valid codes from unexpected places.
- Remove Adobe Flash Player wherever it survives.

An earlier version left out RSA's June 2011 confirmation and the 2012 testimony. Both were added on 2026-12-24.

## Sources & References

- [EMC: Open Letter to RSA Customers](https://www.sec.gov/Archives/edgar/data/790070/000119312511070159/dex991.htm) — EMC, 2011-03-17
- [RSA: Required Actions for SecurID Installations](https://www.sec.gov/Archives/edgar/data/790070/000119312511070159/dex992.htm) — RSA, 2011-03-17
- [The Register: RSA explains how attackers breached its systems](https://www.theregister.com/security/2011/04/04/rsa-explains-how-attackers-breached-its-systems/1047267) — The Register, 2011-04-04
- [Lockheed Martin: Lockheed Martin Customer, Program and Employee Data Secure](https://news.lockheedmartin.com/2011-05-28-Lockheed-Martin-Customer-Program-and-Employee-Data-Secure) — Lockheed Martin, 2011-05-28
- [InfoWorld: After hack, RSA offers to replace SecurID tokens](https://www.infoworld.com/article/2621507/after-hack--rsa-offers-to-replace-securid-tokens.html) — InfoWorld, 2011-06-07
- [SiliconANGLE: EMC Layout on Compromised RSA Amounted to $66 Million](https://siliconangle.com/2011/07/28/emc-layout-on-compromised-rsa-amounted-to-66-million/) — SiliconANGLE, 2011-07-28
- [Breaking Defense: China Attacked Internet Security Company RSA, Cyber Commander Tells SASC](https://breakingdefense.com/2012/03/china-attacked-internet-security-company-rsa-cyber-commander-te/) — Breaking Defense, 2012-03-27
- [U.S. Senate Committee on Armed Services: Hearing to Receive Testimony on U.S. Strategic Command and U.S. Cyber Command](https://www.armed-services.senate.gov/download/2012/03/27/hearing-032712) — U.S. Senate Committee on Armed Services, 2012-03-27
- [Schneier on Security: The Story of the 2011 RSA Hack](https://schneier.com/blog/archives/2021/05/the-story-of-the-2011-rsa-hack) — Schneier on Security, 2021-05-27
- [National Vulnerability Database: CVE-2011-0609 Detail](https://nvd.nist.gov/vuln/detail/CVE-2011-0609) — National Vulnerability Database, 2026-06-16
- [Adobe: Security Advisory for Adobe Flash Player, Adobe Reader and Acrobat (APSA11-01)](https://www.adobe.com/support/security/advisories/apsa11-01.html) — Adobe, 2011-03-14
