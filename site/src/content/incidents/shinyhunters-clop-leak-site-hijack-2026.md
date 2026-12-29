---
eventId: "TP-2026-0558"
title: "ShinyHunters Hijack of the Cl0p Leak Site (September 2026)"
date: 2026-09-18
attackType: "Website Compromise and Extortion"
severity: medium
sector: "Cybercriminal Infrastructure"
geography: "Global"
threatActor: "ShinyHunters"
attributionConfidence: A1
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves:
  - "CVE-2026-42608"
relatedSlugs:
  - "shinyhunters"
  - "cl0p-group"
  - "ptc-windchill-flexplm-clop-mass-exploitation-2026"
  - "fbi-fbijobs-peoplesoft-shinyhunters-breach-2026"
tags:
  - "shinyhunters"
  - "cl0p"
  - "clop"
  - "leak-site"
  - "defacement"
  - "extortion"
  - "grav-cms"
  - "cve-2026-42608"
  - "path-traversal"
  - "tor"
sources:
  - url: "https://www.bleepingcomputer.com/news/security/shinyhunters-hacks-clop-leak-site-threatens-to-extort-ransomware-gang/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-19"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/shinyhunters-hacked-clop-leak-site-using-grav-cms-path-traversal-flaw/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-25"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2026-42608"
    publisher: "National Vulnerability Database"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-26"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.malwarebytes.com/blog/news/2026/09/shinyhunters-hacks-rival-extortion-gang-and-takes-over-its-dark-web-site"
    publisher: "Malwarebytes"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-09-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://socradar.io/blog/clop-hack-shinyhunters-hijacks-data-leak-site/"
    publisher: "SOCRadar"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-09-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.darkreading.com/cyberattacks-data-breaches/shinyhunters-hacked-clop-what-about-clops-victims"
    publisher: "Dark Reading"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.cynet.com/blog/september-2026-cyberthreat-intel-report-shinyhunters-hacked-clop-then-went-after-the-fbi/"
    publisher: "Cynet"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-10-12"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/oracle-ebusiness-suite-zero-day-exploitation"
    publisher: "Google Threat Intelligence Group"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-10-09"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://nltimes.nl/2026/10/08/russian-hackers-publish-stolen-shell-philips-data-dark-web"
    publisher: "NL Times"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-08"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "ShinyHunters said it exploited a flaw in the Grav software behind the site, and Grav confirmed to BleepingComputer that the description matched CVE-2026-42608."
  - techniqueId: "T1491.002"
    techniqueName: "External Defacement"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "BleepingComputer saw Cl0p's leak site replaced with ShinyHunters branding and messages."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "ShinyHunters publicly demanded an eight-figure payment from Cl0p. No source reviewed reports that it was paid."
---

## Summary

On the night of September 18, 2026, the extortion group [ShinyHunters](/threat-actors/shinyhunters/) broke into the dark web leak site of a rival, [Cl0p](/threat-actors/cl0p-group/), and replaced it with its own branding. Cl0p uses that site to name companies whose data it says it has stolen. ShinyHunters demanded an eight-figure payment and a public apology. It also threatened to reveal which companies had paid Cl0p after its 2025 attacks on Oracle E-Business Suite.

The takeover of the site is well supported. BleepingComputer saw the changes itself, the maker of the site's software confirmed that the flaw ShinyHunters described is real, and Cl0p acknowledged that it had not updated its Grav plugin. What was taken is not established. ShinyHunters claimed to hold source code, server logs, and the private keys for the site's address. Cl0p said the server held only website content and moved to a new address.

No list of paying companies had been published as of September 28, 2026, according to the security firm Cynet. Searches on December 25, 2026, found no later report of one, and no evidence that Cl0p paid.

## Technical Analysis

The leak site ran Grav, an open-source content management system, in version 1.7.43. ShinyHunters told BleepingComputer that it used an unauthenticated file upload weakness in the way Grav handles forms. Grav's developers confirmed that the description was accurate and matched CVE-2026-42608.

That flaw is a path traversal in a Grav core component called FormFlash. The National Vulnerability Database (NVD) says an attacker without an account could create folders and write a file outside the intended location. NVD rates it 9.1 under CVSS 3.1. Its record did not list the flaw as known to be exploited by CISA when last changed on October 26, 2026.

The fix had a gap that affected this site. BleepingComputer reported that Grav corrected the flaw in the 2.0 beta series and published an advisory in April 2026, but did not carry the fix back to the older 1.7 series. Sites on 1.7 therefore had no patched release in their own series until version 1.7.53.4 appeared on September 24, 2026, after the attack.

### What is confirmed and what is claimed

| Statement | Basis |
|---|---|
| The site was altered and then fully replaced | Seen by BleepingComputer |
| The entry point was CVE-2026-42608 | Said by ShinyHunters; flaw and description confirmed by Grav |
| The site's Grav plugin had not been updated | Admitted by Cl0p |
| Source code, plugins, and server logs were stolen | Claimed by ShinyHunters, not verified |
| The site's Tor private keys were stolen | Claimed by ShinyHunters, not verified |
| ShinyHunters holds details of companies that paid Cl0p | Claimed by ShinyHunters, no proof shown |
| The server held only website content | Claimed by Cl0p, not verified |

The keys matter because they define a Tor site's address. Whoever holds a copy can run a site at the same address on another server. If the claim is true, Cl0p could not safely keep using the old one.

## Attack Chain

### Stage 1: First File

On Friday, September 18, ShinyHunters uploaded a small taunting text file through the Grav flaw. BleepingComputer confirmed that the file could be downloaded from Cl0p's site.

### Stage 2: Full Defacement

Several hours later the whole site had been replaced. It showed ShinyHunters' Pokémon-themed logo and a link to that group's own leak site. SOCRadar dates the full defacement to September 19.

### Stage 3: Public Extortion

ShinyHunters listed Cl0p as a victim, set a 72-hour limit for contact, and said the price would rise every 24 hours without a reply. Later notes demanded all the money Cl0p had made from the Oracle campaign, with interest.

### Stage 4: Contact and Relocation

On September 21 a plain message attributed to Cl0p appeared on the site. It said the email address supplied by ShinyHunters did not work and suggested using an earlier platform. By September 25 Cl0p had moved to a new Tor address and said the old one would be retired.

## Impact Assessment

**For Cl0p.** The group lost control of its main pressure tool for several days, during its extortion of companies named in the [PTC Windchill campaign](/incidents/ptc-windchill-flexplm-clop-mass-exploitation-2026/). The disruption did not stop its operations. On October 8, 2026, NL Times reported that Cl0p had published data it attributed to Shell and Philips.

**For companies named by Cl0p.** The attack may have added a second group with an interest in their data, but this is not shown. Dark Reading reported that it was unknown whether ShinyHunters had obtained any information about Cl0p's victims. ShinyHunters' threat concerned payments: company names, amounts, and Bitcoin addresses. Publication could expose organizations that never disclosed a payment.

**For organizations that pay ransoms.** The case shows that data and payment records held by a criminal group can be exposed by other criminals. Darren Guccione of Keeper Security told Dark Reading that a promise to delete stolen data cannot be verified.

No exact amount has been reported beyond the description "eight-figure." No financial loss to either group is confirmed.

## Attribution

ShinyHunters claimed the attack directly to BleepingComputer, put its name and logo on the hijacked site, and linked to its own leak site. In the statements reviewed, Cl0p did not dispute who was responsible. The name ShinyHunters has been used by different people over time, and no source reviewed identifies the individuals involved here.

**Stated motive.** ShinyHunters described the attack as revenge. It says it disrupted Cl0p's Oracle campaign in 2025 and that a Cl0p representative then threatened to kill its members. BleepingComputer has not verified the threat. Cl0p told the outlet that it does not know ShinyHunters and has never worked with the group.

**The Oracle dispute.** ShinyHunters also claims that the exploit used by Cl0p against Oracle E-Business Suite was originally its own. Google's account from October 2025 does not support a simple version of that story. Google said a leaked exploit posted on October 3, 2025, in a Telegram group named Scattered Lapsus$ Hunters overlapped in part with what investigators found, but that it lacked the evidence to tie the July 2025 activity to that exploit. At that time it did not assess that the ShinyHunters cluster it tracks as UNC6240 was involved in the July activity.

**After the attack.** Cl0p's entry later vanished from ShinyHunters' leak site. BleepingComputer noted that this often happens when talks are under way. Cl0p denied negotiating, and ShinyHunters declined to explain.

## Timeline

### 2025-10-03 — Oracle Exploit Leaked

An exploit for Oracle E-Business Suite appeared in a Telegram group. Oracle released an emergency patch for CVE-2025-61882 the next day.

### 2026-04-27 — Grav Advisory Published

Grav disclosed the path traversal flaw, fixed only in the 2.0 beta series, according to BleepingComputer.

### 2026-05-11 — CVE Record Published

NVD published CVE-2026-42608.

### 2026-09-18 — Leak Site Breached

ShinyHunters uploaded a text file to Cl0p's site.

### 2026-09-19 — Site Replaced and Demands Made

The takeover was reported publicly. ShinyHunters set a 72-hour limit for contact.

### 2026-09-21 — Message Attributed to Cl0p

The defacement was removed and a short message to ShinyHunters appeared in its place. ShinyHunters also dates its attack on the [FBI's recruitment portal](/incidents/fbi-fbijobs-peoplesoft-shinyhunters-breach-2026/), a separate incident, to that night.

### 2026-09-24 — Grav 1.7 Fixed

Grav released version 1.7.53.4 for the older series.

### 2026-09-25 — Flaw Confirmed and Cl0p Responds

BleepingComputer published Grav's confirmation, Cl0p's denial that valuable data was lost, and the move to a new address.

### 2026-10-08 — Further Cl0p Data Reported

NL Times reported the publication of files attributed to Shell and Philips.

## Remediation & Mitigation

**For anyone running Grav:**

- Update the 1.7 series to 1.7.53.4 or later, or move to a current 2.0 release. Updating only the Form plugin is not enough, because the flaw is in Grav's core.
- Review the server for folders and files that Grav did not create, especially from before the update.
- Check whether a security fix reaches the release series in use. An advisory may cover only the newest one.

**For organizations named by Cl0p, or that have dealt with it:**

- Treat stolen data as still exposed, whatever was agreed with the group.
- Prepare for contact from a second party that claims to hold the same data or knowledge of a payment. Ask for proof, and involve legal counsel and law enforcement before replying.
- Do not visit either group's site to check for a listing. Use an incident response firm or a threat intelligence provider.
- Review earlier disclosure decisions in case payment details become public.

**For defenders in general:** patch the flaws that Cl0p has used, and watch for new extortion emails that cite its name. The hijack of one site does not show that either group has become less active.

## Sources & References

- [BleepingComputer: ShinyHunters hacks Clop leak site, threatens to extort ransomware gang](https://www.bleepingcomputer.com/news/security/shinyhunters-hacks-clop-leak-site-threatens-to-extort-ransomware-gang/) — BleepingComputer, 2026-09-19
- [BleepingComputer: ShinyHunters hacked Clop leak site using Grav CMS path traversal flaw](https://www.bleepingcomputer.com/news/security/shinyhunters-hacked-clop-leak-site-using-grav-cms-path-traversal-flaw/) — BleepingComputer, 2026-09-25
- [National Vulnerability Database: CVE-2026-42608 Detail](https://nvd.nist.gov/vuln/detail/CVE-2026-42608) — National Vulnerability Database, 2026-10-26
- [Malwarebytes: ShinyHunters hacks rival extortion gang and takes over its dark web site](https://www.malwarebytes.com/blog/news/2026/09/shinyhunters-hacks-rival-extortion-gang-and-takes-over-its-dark-web-site) — Malwarebytes, 2026-09-21
- [SOCRadar: Clop Hack: ShinyHunters Hijacks Data Leak Site](https://socradar.io/blog/clop-hack-shinyhunters-hijacks-data-leak-site/) — SOCRadar, 2026-09-21
- [Dark Reading: ShinyHunters Hacked Cl0p. Now What About Cl0p's Victims?](https://www.darkreading.com/cyberattacks-data-breaches/shinyhunters-hacked-clop-what-about-clops-victims) — Dark Reading, 2026-09-21
- [Cynet: September 2026 Cyberthreat Intel Report: ShinyHunters Hacked Clop, Then Went After the FBI](https://www.cynet.com/blog/september-2026-cyberthreat-intel-report-shinyhunters-hacked-clop-then-went-after-the-fbi/) — Cynet, 2026-10-12
- [Google Threat Intelligence Group: Oracle E-Business Suite Zero-Day Exploited in Widespread Extortion Campaign](https://cloud.google.com/blog/topics/threat-intelligence/oracle-ebusiness-suite-zero-day-exploitation) — Google Threat Intelligence Group, 2025-10-09
- [NL Times: Russian hackers publish stolen Shell, Philips data on dark web](https://nltimes.nl/2026/10/08/russian-hackers-publish-stolen-shell-philips-data-dark-web) — NL Times, 2026-10-08
