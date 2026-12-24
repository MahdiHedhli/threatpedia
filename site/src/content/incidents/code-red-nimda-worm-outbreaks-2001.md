---
eventId: TP-2001-0001
title: Code Red and Nimda Worm Outbreaks
date: 2001-07-12
attackType: Internet Worm
severity: high
sector: Cross-Sector
geography: Global
threatActor: Unknown
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: A
generatedBy: kernel-k
generatedDate: 2026-04-30
cves:
  - CVE-2001-0500
  - CVE-2000-0884
  - CVE-2001-0154
relatedSlugs:
  - iloveyou-worm-outbreak-2000
  - sql-slammer-worm-2003
tags:
  - code-red
  - nimda
  - internet-worm
  - iis
  - windows
  - web-server
  - denial-of-service
  - email-worm
  - caida
sources:
  - url: https://www.caida.org/archive/code-red/
    publisher: CAIDA
    publisherType: research
    reliability: R1
    publicationDate: "2001-07-24"
    accessDate: "2026-12-24"
    archived: false
  - url: https://learn.microsoft.com/en-us/security-updates/securitybulletins/2001/ms01-033
    publisher: Microsoft
    publisherType: vendor
    reliability: R1
    publicationDate: "2001-06-18"
    accessDate: "2026-12-24"
    archived: false
  - url: https://news.microsoft.com/2001/07/30/government-and-industry-groups-warn-code-red-internet-worm-ready-for-serious-strike-urge-preventative-measures/
    publisher: Microsoft
    publisherType: vendor
    reliability: R2
    publicationDate: "2001-07-30"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.govinfo.gov/content/pkg/GAOREPORTS-GAO-01-1073T/html/GAOREPORTS-GAO-01-1073T.htm
    publisher: U.S. Government Accountability Office
    publisherType: government
    reliability: R1
    publicationDate: "2001-08-29"
    accessDate: "2026-12-24"
    archived: false
  - url: https://archives.fbi.gov/archives/news/testimony/cyber-security
    publisher: FBI
    publisherType: government
    reliability: R1
    publicationDate: "2001-08-29"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.f-secure.com/v-descs/nimda
    publisher: F-Secure
    publisherType: vendor
    reliability: R1
    publicationDate: "2001-09-18"
    accessDate: "2026-12-24"
    archived: false
  - url: https://learn.microsoft.com/en-us/security-updates/securitybulletins/2001/ms01-020
    publisher: Microsoft
    publisherType: vendor
    reliability: R1
    publicationDate: "2001-03-29"
    accessDate: "2026-12-24"
    archived: false
  - url: https://kb.cert.org/vuls/id/111677
    publisher: CERT/CC
    publisherType: research
    reliability: R1
    publicationDate: "2000-11-20"
    accessDate: "2026-12-24"
    archived: false
  - url: https://learn.microsoft.com/en-us/security-updates/securitybulletins/2001/ms01-044
    publisher: Microsoft
    publisherType: vendor
    reliability: R1
    publicationDate: "2001-08-15"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.nextgov.com/digital-government/2001/09/worm-not-linked-to-attacks/215562/
    publisher: Nextgov
    publisherType: media
    reliability: R2
    publicationDate: "2001-09-19"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: T1190
    techniqueName: Exploit Public-Facing Application
    tactic: Initial Access
    attack-version: "v19"
    confidence: confirmed
    evidence: "CAIDA describes Code Red's use of the IIS .ida overflow; F-Secure describes Nimda's use of the IIS Unicode flaw."
    notes: Both worms infected Internet-facing IIS servers without user action.
  - techniqueId: T1566.001
    techniqueName: "Spearphishing Attachment"
    tactic: Initial Access
    attack-version: "v19"
    confidence: confirmed
    evidence: "F-Secure reports that Nimda mass-mailed itself with an attachment named README.EXE."
    notes: Applies to Nimda only; the mailing was indiscriminate.
  - techniqueId: T1189
    techniqueName: "Drive-by Compromise"
    tactic: Initial Access
    attack-version: "v19"
    confidence: confirmed
    evidence: "F-Secure reports that Nimda altered pages on infected servers so that visiting browsers were infected."
    notes: Applies to Nimda only.
  - techniqueId: T1498
    techniqueName: Network Denial of Service
    tactic: Impact
    attack-version: "v19"
    confidence: confirmed
    evidence: "CAIDA describes Code Red's timed flood against www1.whitehouse.gov."
    notes: Applies to Code Red only.
---

## Summary

Three separate worms hit Microsoft's web server software, Internet Information Services (IIS), in the summer and autumn of 2001. Code Red began to spread on July 12, Code Red II on August 4, and Nimda on September 18. They were different programs, but all relied on weaknesses for which Microsoft had already published patches.

The Cooperative Association for Internet Data Analysis (CAIDA) measured the largest burst: a second version of Code Red infected more than 359,000 computers in less than 14 hours on July 19. The worm was programmed to flood the White House website, whose numerical Internet address had to be changed.

Nimda needed no single route. It spread by email, through shared folders, from infected websites to visitors' browsers, and by attacking IIS servers, including those that Code Red II had left with a backdoor. Nobody has been publicly identified as the author of any of the three.

## Technical Analysis

**Code Red** used a buffer overflow in `idq.dll`, the IIS extension for indexing queries (CVE-2001-0500). A long web request was enough to run code with full control of the server, even if the indexing service was turned off. Microsoft published the patch, MS01-033, on June 18, 2001, crediting eEye Digital Security, and the worm followed 24 days later.

The first version chose its targets from a list that was the same on every infected machine, so it spread slowly. The version that appeared at about 10:00 UTC on July 19 used a random list and spread much faster. Both lived only in memory: a reboot removed them, but an unpatched server could be infected again. Both versions also defaced some web pages with the words "Hacked by Chinese."

**Code Red II** used the same flaw but was, in CAIDA's words, "completely unrelated" to the original. It installed a backdoor that gave remote attackers full access, so a reboot did not clean the server.

**Nimda** combined several methods, according to F-Secure:

- **Email.** It mailed itself with an attachment named `README.EXE`. A flaw in Internet Explorer 5.01 and 5.5 (CVE-2001-0154) could launch the attachment automatically. Microsoft had patched that flaw on March 29, 2001, in MS01-020.
- **Web servers.** It attacked IIS through the Unicode directory traversal flaw (CVE-2000-0884), public since October 2000, and through backdoors such as the one left by Code Red II.
- **Web browsing.** It altered pages on infected servers so that visitors' browsers received the worm.
- **Shared folders.** It copied itself onto network shares.

Nimda also infected local program files, shared the `C:` drive with full access, and added a guest account to the system. It affected Windows 95, 98, Me, NT 4, and 2000.

## Attack Chain

### Stage 1: Finding Targets

All three worms scanned the Internet for IIS servers. Nimda also collected email addresses from infected computers.

### Stage 2: Entry

Code Red and Code Red II sent a request that triggered the indexing overflow. Nimda used the Unicode flaw, existing backdoors, email, web pages, or shared folders.

### Stage 3: Changes to the System

Code Red defaced some sites and stayed in memory. Code Red II installed a backdoor. Nimda altered web pages and program files and opened up file sharing.

### Stage 4: Spread and Disruption

Infected machines scanned for more targets. On set days of the month, Code Red switched to flooding `www1.whitehouse.gov`.

## Impact Assessment

Counts of Code Red infections differ with the method and the period covered:

- **CAIDA:** more than 359,000 computers in less than 14 hours on July 19. About 43 percent were in the United States, 11 percent in South Korea, 5 percent in China, and 4 percent in Taiwan.
- **National Infrastructure Protection Center:** more than 250,000 systems within nine hours of a single day.
- **Joint alert of July 29** by government and industry groups, including Microsoft: more than 350,000 systems between July 12 and 19. It also said the worm slowed Internet performance by 40 percent on July 19.
- **SANS Internet Storm Center**, cited by the FBI: 661,044 unique addresses by August 8, with 150,000 to 175,000 machines infected at that point.
- **Computer Economics**, cited by the General Accounting Office (GAO, now the Government Accountability Office): 975,000 servers in total.

The most-quoted cost, about $2.4 billion for Code Red, is an estimate by the consulting firm Computer Economics, repeated by the FBI and GAO in testimony on August 29, 2001.

GAO told Congress that the Defense Department briefly shut its public websites, that Treasury's Financial Management Service was infected and disconnected itself from the Internet, and that the worm reportedly affected Hotmail, Qwest's Internet customers, and FedEx deliveries. No comparable count or cost for Nimda appears in the sources consulted here.

## Attribution

No author has been publicly identified. GAO's testimony said Code Red was believed to have started at a university in Guangdong, China, without giving evidence. CAIDA wrote that there was no evidence either for or against the involvement of Chinese hackers, despite the defacement text.

Nimda appeared one week after the September 11 attacks. Attorney General John Ashcroft said at the time that there was no evidence linking the two. F-Secure notes that Nimda contains a hidden text string mentioning "R.P.China"; such a string can be written by anyone.

## Timeline

### 2001-06-18 — Patch for the Indexing Flaw

Microsoft published MS01-033, and eEye published details of the flaw.

### 2001-07-12 — Code Red Appears

The first, slow-spreading version began to infect unpatched IIS servers.

### 2001-07-19 — Rapid Spread

The second version infected more than 359,000 computers in less than 14 hours.

### 2001-07-29 — Joint Alert

Government and industry groups warned that Code Red would start spreading again on July 31.

### 2001-08-04 — Code Red II Appears

A separate worm used the same flaw to install backdoors.

### 2001-08-15 — Cumulative IIS Patch

Microsoft published MS01-044, which included all earlier IIS 5.0 patches.

### 2001-09-18 — Nimda Appears

The CERT Coordination Center saw a large rise in scanning that morning.

## Remediation & Mitigation

Patching IIS stopped Code Red. Servers that had been hit by Code Red II needed more: the federal incident response center, FedCIRC, advised reformatting the disk and reinstalling the software, because the backdoor remained after patching. F-Secure likewise recommended rebuilding web servers compromised by Nimda. MS01-020 or Internet Explorer 6 closed the hole that let email attachments run by themselves.

The products involved are long out of support and should not be in use. The general lessons still hold:

- Patch Internet-facing servers within days of a critical fix.
- Remove server features that are not used; Code Red's target ran even where indexing was turned off.
- Rebuild a server that may have a backdoor instead of only patching it.
- Block outbound connections that web servers do not need, which limits a worm's spread.

## Sources & References

- [CAIDA: CAIDA Analysis of Code-Red](https://www.caida.org/archive/code-red/) — CAIDA, 2001-07-24
- [Microsoft: Microsoft Security Bulletin MS01-033 - Critical](https://learn.microsoft.com/en-us/security-updates/securitybulletins/2001/ms01-033) — Microsoft, 2001-06-18
- [Microsoft: Government and Industry Groups Warn "Code Red" Internet Worm Ready for Serious Strike; Urge Preventative Measures](https://news.microsoft.com/2001/07/30/government-and-industry-groups-warn-code-red-internet-worm-ready-for-serious-strike-urge-preventative-measures/) — Microsoft, 2001-07-30
- [U.S. Government Accountability Office: Information Security: Code Red, Code Red II, and SirCam Attacks Highlight Need for Proactive Measures](https://www.govinfo.gov/content/pkg/GAOREPORTS-GAO-01-1073T/html/GAOREPORTS-GAO-01-1073T.htm) — U.S. Government Accountability Office, 2001-08-29
- [FBI: Cyber Security](https://archives.fbi.gov/archives/news/testimony/cyber-security) — FBI, 2001-08-29
- [F-Secure: Net-Worm:W32/Nimda](https://www.f-secure.com/v-descs/nimda) — F-Secure, 2001-09-18
- [Microsoft: Microsoft Security Bulletin MS01-020 - Critical](https://learn.microsoft.com/en-us/security-updates/securitybulletins/2001/ms01-020) — Microsoft, 2001-03-29
- [CERT/CC: Microsoft IIS 4.0 / 5.0 vulnerable to directory traversal via extended unicode in url](https://kb.cert.org/vuls/id/111677) — CERT/CC, 2000-11-20
- [Microsoft: Microsoft Security Bulletin MS01-044 - Critical](https://learn.microsoft.com/en-us/security-updates/securitybulletins/2001/ms01-044) — Microsoft, 2001-08-15
- [Nextgov: Worm not linked to attacks](https://www.nextgov.com/digital-government/2001/09/worm-not-linked-to-attacks/215562/) — Nextgov, 2001-09-19
