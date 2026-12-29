---
eventId: "TP-2026-0452"
title: "TA458 Operation RoundPress Webmail Espionage and SOGo Zero-Day (2026)"
date: 2026-07-23
attackType: "Espionage"
severity: "high"
sector: "Government"
geography: "Eastern Europe"
threatActor: "TA458"
attributionConfidence: "A3"
reviewStatus: "draft_ai"
confidenceGrade: "B"
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves:
  - "CVE-2026-8496"
  - "CVE-2025-27915"
  - "CVE-2025-3929"
  - "CVE-2025-49113"
  - "CVE-2024-42009"
  - "CVE-2023-43770"
relatedSlugs:
  - "apt28"
  - "laundry-bear"
  - "synacor-zimbra-collaboration-suite-zcs--cve-2025-48700"
tags:
  - "ta458"
  - "operation-roundpress"
  - "spypress"
  - "russia"
  - "gru"
  - "webmail"
  - "sogo"
  - "zimbra"
  - "roundcube"
  - "mdaemon"
  - "cross-site-scripting"
  - "espionage"
sources:
  - url: "https://www.proofpoint.com/us/blog/threat-insight/ta458-roundpress-exploits"
    publisher: "Proofpoint"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-07-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.eset.com/blog/en/research/operation-roundpress/"
    publisher: "ESET"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-05-15"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://strikeready.com/blog/0day-ics-attack-in-the-wild/"
    publisher: "StrikeReady"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-09-30"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://kb.cert.org/vuls/id/487613"
    publisher: "CERT/CC"
    publisherType: research
    reliability: R1
    publicationDate: "2026-08-18"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://sogo.nu/news/2026/sogo-v5128-released.html"
    publisher: "Alinto"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-05-12"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2026-8496"
    publisher: "National Vulnerability Database"
    publisherType: government
    reliability: R1
    publicationDate: "2026-08-06"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2025-27915"
    publisher: "National Vulnerability Database"
    publisherType: government
    reliability: R1
    publicationDate: "2026-06-17"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2025-3929"
    publisher: "National Vulnerability Database"
    publisherType: government
    reliability: R1
    publicationDate: "2026-06-17"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2025-49113"
    publisher: "National Vulnerability Database"
    publisherType: government
    reliability: R1
    publicationDate: "2026-06-17"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2024-42009"
    publisher: "National Vulnerability Database"
    publisherType: government
    reliability: R1
    publicationDate: "2026-06-17"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2023-43770"
    publisher: "National Vulnerability Database"
    publisherType: government
    reliability: R1
    publicationDate: "2026-06-17"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.mdaemon.com/pages/downloads-critical-updates"
    publisher: "MDaemon Technologies"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-04-15"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://thehackernews.com/2025/10/zimbra-zero-day-exploited-to-target.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2025-10-06"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://hunt.io/blog/operation-roundish-apt28-roundcube-exploitation"
    publisher: "Hunt.io"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-03-11"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1586.002"
    techniqueName: "Email Accounts"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Proofpoint says TA458 sends exploit emails from compromised accounts as well as its own."
  - techniqueId: "T1203"
    techniqueName: "Exploitation for Client Execution"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Proofpoint says opening the email in a vulnerable webmail page is enough to run the attackers' script."
  - techniqueId: "T1059.007"
    techniqueName: "JavaScript"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Proofpoint and ESET describe SpyPress as JavaScript that runs in the victim's webmail session."
  - techniqueId: "T1114.002"
    techniqueName: "Remote Email Collection"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Proofpoint and ESET say SpyPress steals emails from the victim's mailbox."
  - techniqueId: "T1114.003"
    techniqueName: "Email Forwarding Rule"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "ESET describes a Roundcube payload that can create forwarding rules, and StrikeReady describes a Zimbra filter that forwarded all mail."
  - techniqueId: "T1505.003"
    techniqueName: "Web Shell"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Proofpoint says the Roundcube variant tries to place PHP web shells on the mail server."
---

## Summary

TA458, a group that Proofpoint says is likely run by Russian military intelligence (the GRU), has been attacking government and military webmail with emails that run malicious code as soon as they are opened. In March 2026, Proofpoint found it using an unknown flaw in SOGo, an open-source mail and calendar server. The maker, Alinto, fixed the flaw on May 12, 2026. It is now CVE-2026-8496.

The security company ESET first described this activity in May 2025 and named it Operation RoundPress. Proofpoint's report of July 23, 2026, adds SOGo and Kerio to the list of targeted products, and says some attacks now aim to take over the mail server, not only one mailbox.

**Who was targeted.** Proofpoint names mainly Ukrainian government bodies, plus government and military organizations in Eastern Europe, in countries including Albania, Greece, Moldova, and Türkiye. Chemical, telecommunications, and technology companies were targeted occasionally. The report gives no number of victims and does not name any.

**Who is behind it is not settled.** ESET linked the operation to Sednit, a name for [APT28](/threat-actors/apt28/), with medium confidence. Proofpoint tracks TA458 separately from APT28.

## Technical Analysis

### The "Half-Click" Method

All the entry flaws are cross-site scripting: the webmail page fails to clean an incoming message, so script hidden in it runs in the reader's browser. Proofpoint calls this a half-click exploit. The target only has to open the message in a vulnerable webmail page. There is no link to click and no attachment to open.

The script acts with the access of the logged-in user. It does not infect the computer.

### Flaws Used

| Product | Flaw | Unknown to the vendor when used? | Fixed in |
|---|---|---|---|
| SOGo | CVE-2026-8496 | Yes, March 2026 | 5.12.8 (May 12, 2026) |
| Zimbra (Classic Web Client) | CVE-2025-27915 | Yes, according to Proofpoint and StrikeReady | 9.0.0 Patch 44, 10.0.13, 10.1.5 (January 27, 2025) |
| MDaemon | CVE-2025-3929 | Yes, according to Proofpoint | 25.0.2, with fixes for older branches (April 15, 2025) |
| Roundcube | CVE-2024-42009 | No | 1.5.8, 1.6.8 |
| Roundcube | CVE-2023-43770 | No | 1.4.14, 1.5.4, 1.6.3 |
| Roundcube | CVE-2025-49113, a second step that needs a signed-in user and runs code on the server | No, as far as reported | 1.5.10, 1.6.11 |
| Kerio | No CVE issued | Not stated | Proofpoint calls the affected product old and outdated |

ESET's 2025 report covered other flaws: CVE-2024-11182, an MDaemon zero-day fixed in November 2024; CVE-2024-27443 in Zimbra; and an old flaw in Horde that it could not identify.

### The SOGo Flaw

SOGo did not properly clean the description text of a calendar invitation. The CERT Coordination Center (CERT/CC) says script in a malicious invitation can run when the user simply views it. Version 5.12.7 is confirmed vulnerable, and Alinto says earlier versions are affected too. The severity score is 6.1 out of 10, which is medium, because the attack needs the user to view the message.

CERT/CC says the flaw has been exploited. The National Vulnerability Database (NVD) copy read for this summary, from October 2026, showed no entry in the U.S. catalog of known exploited vulnerabilities.

### SpyPress

SpyPress is the attackers' JavaScript malware. Its versions differ by product. Proofpoint says all of them steal credentials, contacts, and emails. ESET also found that:

- the MDaemon version could steal the secret behind two-factor authentication and create an app password, which lets a mail program sign in without the second factor;
- the Roundcube version could create a rule that forwards new mail to the attackers, and that rule keeps working after the malicious message is closed.

**A move to the server.** Since at least July 2025, the Roundcube version has dropped some of its theft functions and gained backdoors. It uses CVE-2025-49113 to run code on the mail server, then tries six ways to keep access, including reverse shells and web shells. Proofpoint says SpyPress can gain lasting access only on MDaemon and Roundcube.

## Attack Chain

### Stage 1: Sending the Email

TA458 sends messages from its own accounts and from compromised ones, sometimes through proxy services. One lure to Ukrainian organizations in March 2026 came from a compromised sender.

### Stage 2: Opening the Message

The target opens the email in a vulnerable webmail page, and the script runs. Proofpoint notes that some messages went to organizations that did not use the targeted product.

### Stage 3: Theft From the Mailbox

SpyPress collects credentials, contacts, and emails and sends them to the attackers' servers.

### Stage 4: Keeping Access

Depending on the product, the attackers may add a forwarding rule or an app password, or install backdoors on a Roundcube server.

## Impact Assessment

A successful attack exposes what the user can see in webmail: mail, contacts, and sometimes sign-in secrets. On Roundcube, one opened message could give the attackers a way to run code on the mail server itself.

No source opened confirms how many mailboxes were read. ESET listed targets seen in 2024: government bodies, defense companies, and others in Ukraine, Bulgaria, Romania, Greece, Serbia, Cyprus, Cameroon, and Ecuador.

**The Brazil case is disputed.** StrikeReady reported in September 2025 that an attacker posing as the Libyan Navy's protocol office had used the Zimbra flaw against Brazil's military. StrikeReady did not name the group. Proofpoint now says that activity was TA458. Zimbra said it found no evidence of the flaw being used against Brazilian organizations, according to The Hacker News.

## Attribution

Proofpoint assesses that TA458 is likely a Russian military intelligence operation. No government statement naming TA458 was found in searches on December 25, 2026.

The published views differ on which part of the GRU is involved:

| Source | View |
|---|---|
| ESET, May 2025 | Medium confidence that Sednit (APT28) runs RoundPress. The evidence is a similar sender address and a server set up in the same unusual way as in other Sednit activity. |
| Hunt.io, March 2026 | Medium-high confidence that a separate Roundcube toolkit, "Operation Roundish", fits APT28. It reports 14 overlaps in technique with RoundPress, seven of them exact matches. |
| Proofpoint, July 2026 | TA458 is distinct from Operation Roundish. It sees no overlap in targets with TA422, its name for APT28, which governments identify as GRU Unit 26165. |

Proofpoint says a different GRU unit is possible. It calls a link to Unit 20728 plausible but says it has no data to prove it.

**Not the same as Laundry Bear.** [Laundry Bear](/threat-actors/laundry-bear/), which Proofpoint calls TA488, is another Russian group that uses half-click exploits. It used a different Zimbra flaw, CVE-2025-66376. Proofpoint published the two reports as a series.

## Timeline

### 2023 — First Activity

ESET dates Operation RoundPress to this year, when it targeted only Roundcube.

### 2025-01-27 — Zimbra Fix

Zimbra fixes CVE-2025-27915. Proofpoint's earliest listed emails with this exploit are from January 2025. It separately dates the campaign that StrikeReady saw to April 2025, which is after the fix; StrikeReady itself says only "earlier in 2025".

### 2025-04-15 — MDaemon Fix

MDaemon issues the update for CVE-2025-3929. Proofpoint first saw the exploit in April 2025.

### 2025-05-15 — ESET Report

ESET publishes its findings on Operation RoundPress.

### 2025-07 — Backdoors on Roundcube

By this month, the Roundcube version of SpyPress has begun to change toward lasting access.

### 2025-10-07 — Zimbra Flaw Listed as Exploited

CISA adds CVE-2025-27915 to its catalog of known exploited vulnerabilities.

### 2026-03 — SOGo and Kerio Attacks Found

Proofpoint finds TA458 using flaws in both products and reports them to the makers.

### 2026-05-12 — SOGo Fix

Alinto releases SOGo 5.12.8 and credits a Proofpoint researcher.

### 2026-07-23 — Proofpoint Report

Proofpoint publishes its findings and indicators.

### 2026-08-06 — CERT/CC Warning

CERT/CC publishes its note on the SOGo flaw.

## Remediation & Mitigation

**Update the webmail server.** The versions in the table are the minimum. Zimbra has fixed [other exploited flaws](/zero-days/synacor-zimbra-collaboration-suite-zcs--cve-2025-48700/) since then, so move to the newest supported release. Replace webmail products that no longer get updates.

**Updating does not remove an attacker.** On servers that ran an affected version:

- Look for forwarding rules and mail filters that users did not create.
- Look for unknown app passwords, and revoke them.
- Reset passwords, and set up two-factor authentication again for affected users.
- On Roundcube servers, look for unexpected PHP files and for shells or download tools started by the web server.
- Search web and DNS logs for the domains below.

**Reduce exposure.** Limit access to webmail to a VPN where possible, and consider a mail program in place of webmail for people at high risk.

### Published Indicators

Proofpoint lists these SpyPress control servers, with the month each was first seen:

- `share-ya[.]space` (May 2025)
- `xwe[.]us` (June 2025)
- `xsza[.]net` (February 2026)
- `zxzaq[.]com` (February 2026)
- `upgybj[.]store` (February 2026)
- `hgmydr[.]wiki` (March 2026)

StrikeReady lists `ffrk[.]net` for the 2025 Zimbra attack. Proofpoint's report also has file hashes and network detection rules.

## Sources & References

- [Proofpoint: Operation RoundPress Rolls on with More Half-Click Webmail Zero-Days from TA458](https://www.proofpoint.com/us/blog/threat-insight/ta458-roundpress-exploits) — Proofpoint, 2026-07-23
- [ESET: Operation RoundPress targeting high-value webmail servers](https://www.eset.com/blog/en/research/operation-roundpress/) — ESET, 2025-05-15
- [StrikeReady: 0day .ICS attack in the wild](https://strikeready.com/blog/0day-ics-attack-in-the-wild/) — StrikeReady, 2025-09-30
- [CERT/CC: Alinto SOGo v5.12.7 vulnerable to cross-site scripting via malformed ICS calendar invitations](https://kb.cert.org/vuls/id/487613) — CERT/CC, 2026-08-18
- [Alinto: SOGo v5.12.8 released](https://sogo.nu/news/2026/sogo-v5128-released.html) — Alinto, 2026-05-12
- [National Vulnerability Database: CVE-2026-8496 Detail](https://nvd.nist.gov/vuln/detail/CVE-2026-8496) — National Vulnerability Database, 2026-08-06
- [National Vulnerability Database: CVE-2025-27915 Detail](https://nvd.nist.gov/vuln/detail/CVE-2025-27915) — National Vulnerability Database, 2026-06-17
- [National Vulnerability Database: CVE-2025-3929 Detail](https://nvd.nist.gov/vuln/detail/CVE-2025-3929) — National Vulnerability Database, 2026-06-17
- [National Vulnerability Database: CVE-2025-49113 Detail](https://nvd.nist.gov/vuln/detail/CVE-2025-49113) — National Vulnerability Database, 2026-06-17
- [National Vulnerability Database: CVE-2024-42009 Detail](https://nvd.nist.gov/vuln/detail/CVE-2024-42009) — National Vulnerability Database, 2026-06-17
- [National Vulnerability Database: CVE-2023-43770 Detail](https://nvd.nist.gov/vuln/detail/CVE-2023-43770) — National Vulnerability Database, 2026-06-17
- [MDaemon Technologies: Critical Updates, Security Alerts, and Bulletins](https://www.mdaemon.com/pages/downloads-critical-updates) — MDaemon Technologies, 2025-04-15
- [The Hacker News: Zimbra Zero-Day Exploited to Target Brazilian Military via Malicious ICS Files](https://thehackernews.com/2025/10/zimbra-zero-day-exploited-to-target.html) — The Hacker News, 2025-10-06
- [Hunt.io: Operation Roundish: Uncovering an APT28 Roundcube Toolkit Used Against Ukrainian Government Targets](https://hunt.io/blog/operation-roundish-apt28-roundcube-exploitation) — Hunt.io, 2026-03-11
