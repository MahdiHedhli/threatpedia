---
eventId: TP-2011-0001
title: DigiNotar Certificate Authority Compromise
date: 2011-08-29
attackType: Certificate Authority Compromise
severity: critical
sector: Technology & Government
geography: Netherlands and Iran
threatActor: Unknown
attributionConfidence: A4
reviewStatus: draft_ai
confidenceGrade: A
generatedBy: kernel-k
generatedDate: 2026-04-30
cves: []
relatedSlugs: []
tags:
  - diginotar
  - certificate-authority
  - fraudulent-certificates
  - tls
  - pki
  - google
  - iran
  - man-in-the-middle
  - mozilla
  - microsoft
  - fox-it
sources:
  - url: https://security.googleblog.com/2011/08/update-on-attempted-man-in-middle.html
    publisher: Google
    publisherType: vendor
    reliability: R1
    publicationDate: "2011-08-29"
    accessDate: "2026-12-24"
    archived: false
  - url: https://learn.microsoft.com/en-us/security-updates/securityadvisories/2011/2607712
    publisher: Microsoft
    publisherType: vendor
    reliability: R1
    publicationDate: "2011-08-29"
    accessDate: "2026-12-24"
    archived: false
  - url: https://blog.mozilla.org/security/2011/09/02/diginotar-removal-follow-up/
    publisher: Mozilla
    publisherType: vendor
    reliability: R1
    publicationDate: "2011-09-02"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.sec.gov/Archives/edgar/data/1044777/000119312511241796/dex992.htm
    publisher: Fox-IT
    publisherType: research
    reliability: R1
    publicationDate: "2011-09-05"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.securityweek.com/hacker-forces-diginotar-bankruptcy/
    publisher: SecurityWeek
    publisherType: media
    reliability: R2
    publicationDate: "2011-09-20"
    accessDate: "2026-12-24"
    archived: false
  - url: https://onderzoeksraad.nl/en/onderzoek/the-diginotar-incident/
    publisher: Dutch Safety Board
    publisherType: government
    reliability: R1
    publicationDate: "2012-06-28"
    accessDate: "2026-12-24"
    archived: false
  - url: https://zoek.officielebekendmakingen.nl/blg-191225.pdf
    publisher: Fox-IT
    publisherType: research
    reliability: R1
    publicationDate: "2012-08-13"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: T1190
    techniqueName: Exploit Public-Facing Application
    tactic: Initial Access
    attackVersion: v19.0
    confidence: confirmed
    evidence: Fox-IT's final report says the intruder first got in through public web servers running an outdated version of DotNetNuke with known flaws.
  - techniqueId: T1588.004
    techniqueName: Digital Certificates
    tactic: Resource Development
    attackVersion: v19.0
    confidence: confirmed
    evidence: The intruder used DigiNotar's own certificate authority servers to issue at least 531 rogue certificates.
  - techniqueId: T1557
    techniqueName: Adversary-in-the-Middle
    tactic: Credential Access
    attackVersion: v19.0
    confidence: confirmed
    evidence: Google reported attempted man-in-the-middle attacks on its users with a fraudulent DigiNotar certificate, mainly affecting people in Iran.
  - techniqueId: T1070
    techniqueName: Indicator Removal
    tactic: Stealth
    attackVersion: v19.0
    confidence: confirmed
    evidence: Fox-IT found evidence that log files stored on compromised servers had been tampered with.
---

## Summary

DigiNotar was a Dutch certificate authority: a company that browsers and operating systems trusted to vouch for the identity of websites. In June and July 2011 an intruder took over its systems and issued at least 531 rogue certificates, including one that covered Google and all of its subdomains.

That certificate was used for weeks to intercept the traffic of about 300,000 people, almost all of them in Iran. The interception became public at the end of August 2011. Browser and operating system makers then stopped trusting DigiNotar, and the company was declared bankrupt in September 2011.

DigiNotar had found some of the rogue certificates in July and revoked them but, according to Mozilla, did not tell browser makers.

## Technical Analysis

The security firm Fox-IT investigated the breach and published an interim report on September 5, 2011 and a final report dated August 13, 2012. The final report supersedes the first in several places.

**Entry.** The intruder broke into the outer part of the network on June 17, 2011 through web servers running outdated versions of the DotNetNuke content management system with known flaws. The certificate authority servers could not be reached directly from the Internet, but the firewall had many exceptions, and the intruder tunneled inward through systems already compromised.

**Control.** All of the certificate authority servers belonged to one Windows domain, so a single domain administrator login opened all of them. The final report says that all eight were compromised. The interim report also found no antivirus software on the servers it examined and a password weak enough to guess by brute force.

**Issuance.** Attempts to sign certificates began on July 2, and the first rogue certificate was issued on July 10. The final list of 531 is described as not exhaustive. Logs were kept on the same servers the intruder controlled and had been tampered with, so missing entries prove nothing. Fox-IT found no proof of rogue certificates from the Dutch government's PKIoverheid program but could not rule them out.

**Interception.** A certificate for a domain is useful only to someone who can also redirect that domain's traffic. Fox-IT considered DNS cache poisoning the most likely method. Users could then have been shown a false Google site, or had their real traffic read, with no browser warning. Google said that Chrome users were protected because the browser detected the fraudulent certificate.

## Attack Chain

### Stage 1: Web Server Compromise

The intruder exploited outdated web servers in mid-June 2011.

### Stage 2: Movement to the Certificate Servers

Compromised systems were used as stepping stones to the certificate authority servers, where the intruder held domain administrator rights.

### Stage 3: Rogue Certificates

At least 531 certificates were issued from July 10.

### Stage 4: Interception

The Google certificate was used against users in Iran. Requests to check it rose sharply from August 4.

## Impact Assessment

Fox-IT counted 298,140 unique IP addresses that had checked the rogue Google certificate. It called this a rough estimate of the number of users, since addresses can be shared and some browsers do not make the check. The interim report placed more than 99 percent of addresses in Iran, and the final report about 95 percent. Email contents and Google login details may have been exposed.

In the Netherlands the breach undermined government services, because DigiNotar also issued certificates under PKIoverheid. The Dutch Safety Board later examined how the government protects its digital communication with citizens.

DigiNotar filed for bankruptcy on September 19, 2011 and was declared bankrupt by a Dutch court the next day, eight months after VASCO Data Security had bought it for $12.9 million.

## Attribution

No one has been officially named in the sources cited here. Fox-IT's final report says that several independent traces point to a perpetrator in Iran, including an address that showed briefly without the intruder's usual proxy. It passed identifying details to the Dutch authorities and did not publish them.

A phrase left in a script on a DigiNotar server had also been found after the breach of the certificate company Comodo in March 2011, which suggests a link. A person using the name "Comodohacker" claimed responsibility and said they had acted alone. That is the hacker's own claim.

Fox-IT did not say that the Iranian state was responsible.

## Timeline

### 2011-06-17 — First Intrusion

The outer network was breached through web servers.

### 2011-07-10 — First Rogue Certificates

The Google certificate was among those created on this day.

### 2011-07-19 — DigiNotar Finds Rogue Certificates

The company found 128 and revoked them. Another 129 were found the next day, and more were revoked on July 21 and 27.

### 2011-08-04 — Certificate Used in Iran

Checks of the Google certificate rose sharply.

### 2011-08-28 — Discovery

A Gmail user in Iran posted on a Google support forum about a browser warning caused by the rogue certificate.

### 2011-08-29 — Vendors Respond

DigiNotar revoked the certificate. Google and Microsoft published notices.

### 2011-09-02 — Mozilla Explains Full Removal

Mozilla dropped an exemption for Dutch government certificates after the government withdrew its assurance.

### 2011-09-05 — Interim Report

Fox-IT's first findings were published.

### 2011-09-19 — Bankruptcy Filing

DigiNotar filed for bankruptcy. A Dutch court declared it bankrupt on September 20.

### 2012-06-28 — Dutch Safety Board Report

The board published its investigation.

### 2012-08-13 — Final Report

Fox-IT completed its definitive report.

## Remediation & Mitigation

Trust was withdrawn by software updates. Microsoft's update KB2616676 placed eleven DigiNotar root certificates in the Windows Untrusted Certificate Store, and Google and Mozilla rejected all of the company's certificates. Organizations that used DigiNotar had to obtain certificates elsewhere.

The case supports these measures for certificate authorities and other operators of trusted infrastructure:

- Keep signing systems separate from office and web networks, and do not join them to one shared domain.
- Store logs where someone who controls the servers cannot change them.
- Tell browser makers at once when a rogue certificate is found.
- Patch public web servers, which are often the way in.

An earlier version relied only on the interim report and did not explain how the intruder got in. It was updated on 2026-12-24 from Fox-IT's final report.

## Sources & References

- [Google: An update on attempted man-in-the-middle attacks](https://security.googleblog.com/2011/08/update-on-attempted-man-in-middle.html) — Google, 2011-08-29
- [Microsoft: Microsoft Security Advisory 2607712: Fraudulent Digital Certificates Could Allow Spoofing](https://learn.microsoft.com/en-us/security-updates/securityadvisories/2011/2607712) — Microsoft, 2011-08-29
- [Mozilla: DigiNotar Removal Follow Up](https://blog.mozilla.org/security/2011/09/02/diginotar-removal-follow-up/) — Mozilla, 2011-09-02
- [Fox-IT: Interim Report: DigiNotar Certificate Authority breach "Operation Black Tulip"](https://www.sec.gov/Archives/edgar/data/1044777/000119312511241796/dex992.htm) — Fox-IT, 2011-09-05
- [SecurityWeek: Hacker Forces DigiNotar Into Bankruptcy](https://www.securityweek.com/hacker-forces-diginotar-bankruptcy/) — SecurityWeek, 2011-09-20
- [Dutch Safety Board: The DigiNotar incident](https://onderzoeksraad.nl/en/onderzoek/the-diginotar-incident/) — Dutch Safety Board, 2012-06-28
- [Fox-IT: Black Tulip: Report of the investigation into the DigiNotar Certificate Authority breach](https://zoek.officielebekendmakingen.nl/blg-191225.pdf) — Fox-IT, 2012-08-13
