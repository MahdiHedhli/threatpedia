---
eventId: "TP-2026-0509"
title: "Progress ShareFile Storage Zone Controller Emergency Shutdown, July 2026"
date: 2026-07-10
attackType: "Precautionary Shutdown (no confirmed attack)"
severity: high
sector: "Technology"
geography: "Global"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves:
  - "CVE-2026-15724"
  - "CVE-2026-16137"
  - "CVE-2026-16139"
  - "CVE-2026-133833"
relatedSlugs:
  - "moveit-transfer-clop-mass-exploitation-2023"
  - "progress-loadmaster-cve-2026-8037"
tags:
  - "progress-software"
  - "sharefile"
  - "storage-zones-controller"
  - "cve-2026-15724"
  - "path-traversal"
  - "service-disruption"
  - "precautionary-shutdown"
  - "file-transfer"
sources:
  - url: "https://support.sharefile.com/s/article/ShareFile-Storage-Zone-Controller-SZC-Service-Disruption-Guidance-Login-Issues-and-Access-Information"
    publisher: "Progress ShareFile"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-07-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://support.sharefile.com/s/article/Security-vulnerability-fix-for-ShareFile-Storage-Zones-Controller-5-x-and-6-x-November-2026"
    publisher: "Progress ShareFile"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-14"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2026-15724"
    publisher: "National Vulnerability Database"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-24"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2026-16137"
    publisher: "National Vulnerability Database"
    publisherType: government
    reliability: R1
    publicationDate: "2026-09-02"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2026-16139"
    publisher: "National Vulnerability Database"
    publisherType: government
    reliability: R1
    publicationDate: "2026-09-02"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2026-133833"
    publisher: "National Vulnerability Database"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-17"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/progress-urges-sharefile-customers-to-shut-down-servers-over-credible-threat/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-10"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/progress-confirms-sharefile-zero-day-flaw-behind-storage-zone-shutdown/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-14"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.theregister.com/security/2026/07/13/progress-orders-emergency-sharefile-server-shutdown-over-mystery-security-threat/5270281"
    publisher: "The Register"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-13"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://thehackernews.com/2026/07/urgent-progress-tells-sharefile.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-10"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.helpnetsecurity.com/2026/07/13/progress-sharefile-security-threat/"
    publisher: "Help Net Security"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-13"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.securityweek.com/progress-confirms-zero-day-vulnerability-behind-sharefile-disruption/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-15"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://fieldeffect.com/blog/progress-sharefile-storage-zone-controllers-taken-offline-threat"
    publisher: "Field Effect"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-07-10"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://blackkite.com/blog/sharefiles-silent-zero-day-inside-progresss-emergency-storage-zone-controller-shutdown"
    publisher: "Black Kite"
    publisherType: vendor
    reliability: R3
    publicationDate: "2026-07-16"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: possible
    evidence: "Progress shut down internet-reachable controllers over an external threat and then patched a path traversal flaw. This maps the risk only: Progress reported no unauthorized access, and CISA's assessment in the NVD record lists no known exploitation."
---

## Summary

On July 10, 2026, Progress Software told ShareFile customers to switch off every server that ran its Storage Zones Controller. It said it had learned of a credible external threat to the product. It had already cut off access to ShareFile accounts that used the controller, and it told customers that this step was not enough.

ShareFile is a file-sharing service. The controller, also called a Storage Zone Controller or SZC, is a Windows program that lets a customer keep files on its own servers while using ShareFile's cloud to sign in and manage them.

This was a precaution, not a confirmed breach. Progress has said throughout that it has no sign of unauthorized access to any ShareFile account or data, and that it identified no active threat. No source reviewed shows a customer that was compromised.

Progress released patched versions on July 14, and controllers could return to service once updated. A week later it told customers that they had to update again.

## Technical Analysis

### The Flaw Behind the Shutdown

Progress said its investigation found a high-severity path traversal flaw, a type of error that lets a request reach files outside the folder it should be limited to. It affected all 5.x and 6.x versions. The details match CVE-2026-15724, published on July 21 with a score of 8.7.

To use the flaw, an attacker would already need to be signed in as an administrator. That person could read files, write files to other folders, or map the server's folders.

SecurityWeek and BleepingComputer called it a zero-day. In this case the term does not mean that attacks were seen. Progress said that it fixed the flaw before it was publicly known. CISA's assessment in the NVD record, dated July 23, lists no known exploitation.

### The Second Round of Fixes

A Progress support page dated July 21 lists 5.12.6 and 6.0.3 as the fixed versions. It says that customers who had installed the July 14 versions, 5.12.5 and 6.0.2, needed to update again. It does not explain why.

Two more flaws were published on August 17, both scored 7.2. The first requires valid credentials for a storage zone. The second requires a signed-in zone administrator:

| CVE | Affected versions | What it allows |
|---|---|---|
| CVE-2026-16137 | 5.12.5 and earlier | Writing files to other folders, which may lead to code execution |
| CVE-2026-16139 | 5.12.5 and 6.0.2, and earlier | The same; code execution is possible on 5.x and unconfirmed on 6.x |

### What Remains Unexplained

Progress has not said what the threat was, who reported it, or who was behind it. The head of the security company watchTowr told SecurityWeek that a flaw open only to administrators seemed a poor explanation for such a drastic response.

Help Net Security reported that some commenters suspected an attack that used CVE-2026-2699 and CVE-2026-2701. These two flaws, made public in April 2026 and fixed in 5.12.4, could be combined to run code without signing in. Progress has not linked them to the shutdown.

## Attack Chain

No attack has been confirmed, so the stages below describe the vendor's response.

### Stage 1: Warning Received

Progress says a credible source told it about a possible threat to the controller.

### Stage 2: Cloud Access Cut Off

Progress disabled ShareFile accounts connected to a controller.

### Stage 3: Customers Told to Power Down

An email told customers to shut down the Windows servers by hand. The Register reported that Progress also telephoned customers.

### Stage 4: Patch and Return to Service

Cloud access came back first, on July 12, while the controllers stayed off. Patched versions followed on July 14.

## Impact Assessment

**Lost access.** Organizations that used a controller lost access to ShareFile until cloud service returned at about 5 p.m. Eastern time on July 12. Files stored behind a controller stayed out of reach through ShareFile until the server was patched. That meant an interruption of about four days or more. Field Effect noted that Progress had not indicated any effect on customers who use only the cloud service.

**Number of customers.** Progress has not said how many were affected. Black Kite's internet searches in July returned between 330 and 4,391 results depending on the search used. Those figures count pages that look like the product, not customers or vulnerable servers.

**Data.** Progress reports no evidence that any customer account or data was accessed. The Hacker News pointed out that this wording does not rule out problems on the controllers themselves. Organizations should check their own servers.

**Context.** Progress also makes MOVEit Transfer, which was used in [mass data theft by the Clop group in 2023](/incidents/moveit-transfer-clop-mass-exploitation-2023/). No source links that group to this event.

## Attribution

No person or group has been named, and Progress has not described the threat beyond calling it external and credible. No claim of responsibility appears in the sources reviewed.

## Timeline

### 2026-07-10 — Shutdown Order

Customers are told to turn off their controllers. BleepingComputer, writing that day, says the email had gone out the night before. ShareFile's status page lists these customers as not operational.

### 2026-07-11 — First Support Article

Progress says it has no indication of unauthorized access.

### 2026-07-12 — Cloud Access Restored

Access returns at about 5 p.m. Eastern time. Controllers must remain off.

### 2026-07-14 — Flaw Confirmed and Patched

Versions 5.12.5 and 6.0.2 are released, and updated controllers can go back online.

### 2026-07-21 — CVE Published and Second Update Required

CVE-2026-15724 is published. Progress names 5.12.6 and 6.0.3 as the fixed versions. Its support page says that access is disabled for organizations with a controller until they upgrade.

### 2026-08-17 — Two More Flaws Published

CVE-2026-16137 and CVE-2026-16139 are recorded as fixed by the second update.

### 2026-12-14 — Further Critical Fixes Announced

Progress describes six more flaws, fixed in 5.12.8 and 6.1. It says that, when combined, they could let an attacker without an account write files to the server and possibly run code. The most severe, CVE-2026-133833, affects 6.0.0 to 6.0.3 and is scored 9.1. It lets an attacker without an account forge access tokens to read and change files. The notice does not say whether any of the six have been used in attacks. CISA's assessment of CVE-2026-133833 that day recorded no known exploitation.

## Remediation & Mitigation

**Update.** Install 5.12.8 on the 5.x line or 6.1 on the 6.x line. These are the fixed versions in Progress's December 14 notice, and they replace every version named in July. Progress recommends the latest 6.x version.

**Check for signs of intrusion.** Field Effect advises these steps:

- Keep system, application, and web server logs.
- Review recent administrator activity on the controller.
- Look for unexpected files in web folders and storage locations.
- Identify every controller that can be reached from the internet.

**Reduce exposure.** The following are general measures:

- Limit administrator accounts for the controller, and protect them with multifactor authentication.
- Restrict network access to the controller to the addresses that need it.
- Remove controllers that are no longer used.

**Prepare for a supplier shutdown.** This event shows that a vendor may withdraw a service with little notice. Know which work depends on it, keep a second way to reach essential files, and keep contact details for the supplier current.

## Sources & References

- [Progress ShareFile: ShareFile Storage Zones Controller (SZC) Service Disruption Guidance, Login Issues, and Access Information](https://support.sharefile.com/s/article/ShareFile-Storage-Zone-Controller-SZC-Service-Disruption-Guidance-Login-Issues-and-Access-Information) — Progress ShareFile, 2026-07-21
- [Progress ShareFile: Security vulnerability fix for ShareFile Storage Zones Controller 5.x and 6.x (November 2026)](https://support.sharefile.com/s/article/Security-vulnerability-fix-for-ShareFile-Storage-Zones-Controller-5-x-and-6-x-November-2026) — Progress ShareFile, 2026-12-14
- [National Vulnerability Database: CVE-2026-15724 detail](https://nvd.nist.gov/vuln/detail/CVE-2026-15724) — National Vulnerability Database, 2026-10-24
- [National Vulnerability Database: CVE-2026-16137 detail](https://nvd.nist.gov/vuln/detail/CVE-2026-16137) — National Vulnerability Database, 2026-09-02
- [National Vulnerability Database: CVE-2026-16139 detail](https://nvd.nist.gov/vuln/detail/CVE-2026-16139) — National Vulnerability Database, 2026-09-02
- [National Vulnerability Database: CVE-2026-133833 detail](https://nvd.nist.gov/vuln/detail/CVE-2026-133833) — National Vulnerability Database, 2026-12-17
- [BleepingComputer: Progress urges ShareFile admins to shut down servers over 'credible' threat](https://www.bleepingcomputer.com/news/security/progress-urges-sharefile-customers-to-shut-down-servers-over-credible-threat/) — BleepingComputer, 2026-07-10
- [BleepingComputer: Progress confirms ShareFile zero-day flaw behind Storage Zone shutdown](https://www.bleepingcomputer.com/news/security/progress-confirms-sharefile-zero-day-flaw-behind-storage-zone-shutdown/) — BleepingComputer, 2026-07-14
- [The Register: Progress orders emergency ShareFile server shutdown over mystery security threat](https://www.theregister.com/security/2026/07/13/progress-orders-emergency-sharefile-server-shutdown-over-mystery-security-threat/5270281) — The Register, 2026-07-13
- [The Hacker News: URGENT - Progress Tells ShareFile Customers to Shut Down Storage Zone Controllers Over Security Threat](https://thehackernews.com/2026/07/urgent-progress-tells-sharefile.html) — The Hacker News, 2026-07-10
- [Help Net Security: Security threat prompts Progress to disable ShareFile accounts, tell customers to shut down servers](https://www.helpnetsecurity.com/2026/07/13/progress-sharefile-security-threat/) — Help Net Security, 2026-07-13
- [SecurityWeek: Progress Confirms Zero-Day Vulnerability Behind ShareFile Disruption](https://www.securityweek.com/progress-confirms-zero-day-vulnerability-behind-sharefile-disruption/) — SecurityWeek, 2026-07-15
- [Field Effect: Progress ShareFile Storage Zone Controllers taken offline following security threat](https://fieldeffect.com/blog/progress-sharefile-storage-zone-controllers-taken-offline-threat) — Field Effect, 2026-07-10
- [Black Kite: ShareFile's Silent Zero-Day: Inside Progress's Emergency Storage Zone Controller Shutdown](https://blackkite.com/blog/sharefiles-silent-zero-day-inside-progresss-emergency-storage-zone-controller-shutdown) — Black Kite, 2026-07-16
