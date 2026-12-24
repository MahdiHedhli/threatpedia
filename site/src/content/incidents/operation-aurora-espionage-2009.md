---
eventId: "TP-2009-0001"
title: "Operation Aurora Cyber Espionage"
date: 2009-12-15
attackType: "Espionage"
severity: critical
sector: "Technology"
geography: "Global"
threatActor: "Elderwood"
attributionConfidence: A3
attributionRationale: "Google said the attack came from China. Symantec linked the malware to a group it calls Elderwood without naming a state, and MITRE ATT&CK describes Elderwood as a suspected Chinese espionage group."
reviewStatus: "draft_human"
confidenceGrade: B
generatedBy: "kernel-k"
generatedDate: 2026-04-17
cves:
  - "CVE-2010-0249"
relatedSlugs:
  - "operation-aurora-espionage-campaign-2009"
tags:
  - "operation-aurora"
  - "china"
  - "google"
  - "adobe"
  - "espionage"
  - "ie-zero-day"
  - "hydraq"
sources:
  - url: "https://googleblog.blogspot.com/2010/01/new-approach-to-china.html"
    publisher: "Google"
    publisherType: vendor
    reliability: R1
    publicationDate: "2010-01-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://threatpost.com/adobe-confirms-coordinated-sophisticated-cyber-attack-011210"
    publisher: "Threatpost"
    publisherType: media
    reliability: R2
    publicationDate: "2010-01-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.mcafee.com/blogs/other-blogs/mcafee-labs/more-details-on-operation-aurora/"
    publisher: "McAfee"
    publisherType: vendor
    reliability: R1
    publicationDate: "2010-01-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://learn.microsoft.com/en-us/security-updates/securitybulletins/2010/ms10-002"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2010-01-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://msrc.microsoft.com/blog/2010/01/bulletin-ms10-002-released"
    publisher: "Microsoft Security Response Center"
    publisherType: vendor
    reliability: R1
    publicationDate: "2010-01-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2010-0249"
    publisher: "National Vulnerability Database"
    publisherType: government
    reliability: R1
    publicationDate: "2026-06-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://content.govdelivery.com/accounts/USDHSCISA/bulletins/4182ffb"
    publisher: "CISA"
    publisherType: government
    reliability: R1
    publicationDate: "2026-05-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.infoworld.com/article/2301253/source-code-management-targeted-in-aurora-attacks.html"
    publisher: "InfoWorld"
    publisherType: media
    reliability: R2
    publicationDate: "2010-03-04"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.darkreading.com/perimeter/damballa-releases-analysis-of-operation-aurora-command-and-control-activity"
    publisher: "Dark Reading"
    publisherType: media
    reliability: R2
    publicationDate: "2010-03-03"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.computerworld.com/article/2514402/internet/leaked-u-s--document-links-china-to-google-attack.html"
    publisher: "Computerworld"
    publisherType: media
    reliability: R2
    publicationDate: "2010-11-28"
    accessDate: "2026-12-24"
    archived: false
  - url: "http://users.umiacs.umd.edu/~tudor/courses/ENEE759D/Fall13/papers/the-elderwood-project.pdf"
    publisher: "Symantec"
    publisherType: vendor
    reliability: R1
    publicationDate: "2012-09-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.cio.com/article/2386547/government/-aurora--cyber-attackers-were-really-running-counter-intelligence.html"
    publisher: "CIO"
    publisherType: media
    reliability: R2
    publicationDate: "2013-04-22"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.darkreading.com/attacks-and-breaches/google-aurora-hack-was-chinese-counterespionage-operation/d/d-id/1110060"
    publisher: "Dark Reading"
    publisherType: media
    reliability: R2
    publicationDate: "2013-05-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://attack.mitre.org/groups/G0066/"
    publisher: "MITRE ATT&CK"
    publisherType: research
    reliability: R1
    publicationDate: "2026-07-31"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1189"
    techniqueName: "Drive-by Compromise"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "McAfee says visiting a malicious web page with a vulnerable browser triggered the exploit."
  - techniqueId: "T1203"
    techniqueName: "Exploitation for Client Execution"
    tactic: "Execution"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "McAfee says JavaScript on the page exploited CVE-2010-0249 in Internet Explorer, then downloaded and ran a program."
  - techniqueId: "T1213.003"
    techniqueName: "Code Repositories"
    tactic: "Collection"
    attack-version: "v19"
    confidence: "probable"
    evidence: "McAfee's chief technology officer told reporters that source code management systems were accessed in some attacks and code was downloaded outside company firewalls."
---

## Summary

In mid-December 2009, Google detected an attack on its corporate network that it said came from China and led to the theft of intellectual property. It disclosed the attack on January 12, 2010, and said at least twenty other large companies had been targeted. Adobe also confirmed an attack on its network.

McAfee named the attacks Operation Aurora. It found that they used CVE-2010-0249, a flaw in Internet Explorer that had no patch at the time. Microsoft released a fix on January 21, 2010.

Google said it had evidence that a primary goal was access to the Gmail accounts of Chinese human rights activists. Later reporting described two other interests: source code, and Google's records of accounts under U.S. surveillance orders.

## Technical Analysis

CVE-2010-0249 is a use-after-free flaw in Internet Explorer 6, 7, and 8. It lets a web page run code on the visitor's computer. The National Vulnerability Database rates it 8.8 out of 10.

McAfee describes the attack as follows. A user opened a malicious web page in a vulnerable browser. JavaScript on the page exploited the flaw, then downloaded and ran a program. That program installed a remote access trojan that loaded at startup and contacted a remote server. The attacker could then view, create, and change data on the computer. Symantec calls the trojan Hydraq, or Aurora.

McAfee said the attack was highly targeted. It said the one exploit it knew of could be blocked by Data Execution Prevention, which was on by default in Internet Explorer 8 and optional in version 7.

Microsoft said the attacks were first brought to its attention on January 11, 2010. It also said the flaw was the same as one that had been privately reported to it and confirmed in early September.

## Attack Chain

### Stage 1: Malicious Web Page

A user at a targeted company opened a malicious page. The company reports cited here do not say how each user was led to it.

### Stage 2: Browser Exploit

The page used CVE-2010-0249 to run code through Internet Explorer.

### Stage 3: Remote Access Trojan

The exploit downloaded a program that installed the trojan and gave the attacker remote control.

### Stage 4: Access to Internal Systems

McAfee's chief technology officer, George Kurtz, said the attackers targeted systems that manage source code, and that code was downloaded outside company firewalls in some of the attacks. Alex Stamos of the security firm iSEC Partners said the attackers had reached engineers' computers, which could in turn open those systems.

## Impact Assessment

Google confirmed the theft of intellectual property but did not say what was taken. It said only two Gmail accounts appeared to have been accessed. The attackers saw account details, such as the creation date, and subject lines, not the content of messages.

Google also found that third parties had routinely accessed the accounts of dozens of Gmail users in the United States, China, and Europe who supported human rights in China. It treated this as a separate matter, probably caused by phishing or malware on the users' own computers.

Google said the other targets included internet, finance, technology, media, and chemical companies. Adobe said it became aware of an incident on January 2, 2010, and at that time had no evidence that sensitive information had been compromised. Its statement did not mention Google.

Former U.S. officials told The Washington Post in 2013 that the attackers had also reached a Google database of accounts under court-ordered surveillance. Dark Reading reported their account. Google's 2010 post does not mention such a database. A Microsoft manager was also quoted in 2013 as saying that attackers had looked for similar records at Microsoft. He then told CIO that his words were imprecise and did not reflect any Microsoft finding.

As a result of the attack and other concerns, Google said it would stop censoring search results on Google.cn, even if that meant closing the site.

## Attribution

Google said the attack originated from China. It did not name a group or say in that post that the government was responsible.

In 2012, Symantec linked the Hydraq attack to a later series of attacks by one group, which it called Elderwood. It said the group's resources pointed to a large criminal organization, a state-backed group, or a state, but it named no country. MITRE ATT&CK lists Elderwood as a suspected Chinese espionage group that was reportedly responsible for the 2009 attack on Google.

Other accounts differ. Damballa, a security company, concluded in March 2010 that the operators were amateurs and criminals, not a state-backed team. A U.S. diplomatic cable leaked in November 2010 quoted an unnamed Chinese contact who said China's Politburo had directed the attack on Google. Computerworld called that sourcing thin.

The start of the operation is less certain than its discovery. Damballa traced related command-and-control activity to July 2009, when it believed the operators were testing.

## Timeline

### 2009-07 — Earliest Activity Claimed

Damballa dates the first testing of the attackers' network to this month.

### 2009-12 — Google Detects the Attack

Google finds the intrusion in the middle of the month.

### 2010-01-02 — Adobe Learns of Its Incident

Adobe becomes aware of an attack on its corporate network.

### 2010-01-12 — Google Goes Public

Google discloses the attack and its new position on China. Adobe confirms that it was attacked too.

### 2010-01-14 — Browser Flaw Identified

McAfee publishes details of the Internet Explorer flaw and refers to Microsoft's advisory on it.

### 2010-01-21 — Patch Released

Microsoft publishes bulletin MS10-002.

### 2026-05-20 — Added to the Exploited List

CISA adds CVE-2010-0249 to its Known Exploited Vulnerabilities catalog, with a deadline of June 3, 2026 for U.S. federal agencies.

## Remediation & Mitigation

MS10-002 fixes the flaw in every version of Internet Explorer that it affected. CISA's instruction is to apply the vendor's mitigations, or stop using the product if none are available. Any system that still runs an unpatched Internet Explorer 6, 7, or 8 should be updated, replaced, or cut off from the internet.

General steps against this kind of attack:

- Keep browsers current, and keep exploit protections such as Data Execution Prevention turned on.
- Restrict and log access to source code systems, and alert on large downloads.
- Separate engineers' everyday browsing from the systems that hold source code.
- Give extra protection to systems that store legal and surveillance requests.

## Sources & References

- [Google: A new approach to China](https://googleblog.blogspot.com/2010/01/new-approach-to-china.html) — Google, 2010-01-12
- [Threatpost: Adobe Confirms 'Coordinated, Sophisticated' Cyber Attack](https://threatpost.com/adobe-confirms-coordinated-sophisticated-cyber-attack-011210) — Threatpost, 2010-01-13
- [McAfee: More Details on "Operation Aurora"](https://www.mcafee.com/blogs/other-blogs/mcafee-labs/more-details-on-operation-aurora/) — McAfee, 2010-01-14
- [Microsoft: Microsoft Security Bulletin MS10-002 - Critical](https://learn.microsoft.com/en-us/security-updates/securitybulletins/2010/ms10-002) — Microsoft, 2010-01-21
- [Microsoft Security Response Center: Bulletin MS10-002 Released](https://msrc.microsoft.com/blog/2010/01/bulletin-ms10-002-released) — Microsoft Security Response Center, 2010-01-21
- [National Vulnerability Database: CVE-2010-0249](https://nvd.nist.gov/vuln/detail/CVE-2010-0249) — National Vulnerability Database, 2026-06-16
- [CISA: CISA Adds Seven Known Exploited Vulnerabilities to Catalog](https://content.govdelivery.com/accounts/USDHSCISA/bulletins/4182ffb) — CISA, 2026-05-20
- [InfoWorld: Source code management targeted in Aurora attacks](https://www.infoworld.com/article/2301253/source-code-management-targeted-in-aurora-attacks.html) — InfoWorld, 2010-03-04
- [Dark Reading: Damballa Releases Analysis Of 'Operation Aurora' Command-And-Control Activity](https://www.darkreading.com/perimeter/damballa-releases-analysis-of-operation-aurora-command-and-control-activity) — Dark Reading, 2010-03-03
- [Computerworld: Leaked U.S. document links China to Google attack](https://www.computerworld.com/article/2514402/internet/leaked-u-s--document-links-china-to-google-attack.html) — Computerworld, 2010-11-28
- [Symantec: The Elderwood Project](http://users.umiacs.umd.edu/~tudor/courses/ENEE759D/Fall13/papers/the-elderwood-project.pdf) — Symantec, 2012-09-07
- [CIO: 'Aurora' Cyber Attackers Were Really Running Counter-Intelligence](https://www.cio.com/article/2386547/government/-aurora--cyber-attackers-were-really-running-counter-intelligence.html) — CIO, 2013-04-22
- [Dark Reading: Google Aurora Hack Was Chinese Counterespionage Operation](https://www.darkreading.com/attacks-and-breaches/google-aurora-hack-was-chinese-counterespionage-operation/d/d-id/1110060) — Dark Reading, 2013-05-21
- [MITRE ATT&CK: Elderwood](https://attack.mitre.org/groups/G0066/) — MITRE ATT&CK, 2026-07-31
