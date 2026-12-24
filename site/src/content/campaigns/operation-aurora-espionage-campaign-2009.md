---
campaignId: "TP-CAMP-2009-0001"
title: "Operation Aurora Espionage Campaign"
startDate: 2009-07-01
endDate: 2010-01-12
ongoing: false
attackType: "Espionage"
severity: critical
sector: "Technology"
geography: "Global"
threatActor: "Elderwood"
attributionConfidence: A3
reviewStatus: "draft_ai"
confidenceGrade: B
generatedBy: "kernel-k"
generatedDate: 2026-05-01
cves:
  - "CVE-2010-0249"
relatedIncidents:
  - "operation-aurora-espionage-2009"
tags:
  - "operation-aurora"
  - "espionage"
  - "china"
  - "google"
  - "adobe"
  - "internet-explorer"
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

## Executive Summary

Operation Aurora is McAfee's name for a series of attacks on large companies in late 2009 and early 2010. Google made them public on January 12, 2010. It said an attack from China had stolen some of its intellectual property and had targeted at least twenty other large companies in the internet, finance, technology, media, and chemical sectors.

The attackers used CVE-2010-0249, a flaw in Internet Explorer that Microsoft had not yet patched. The fix came on January 21, 2010.

Google said a primary goal was to reach the Gmail accounts of Chinese human rights activists, and that it believed the attackers had failed to do so. McAfee later said systems that hold source code were targeted as well. Symantec and MITRE ATT&CK link the attacks to a group called Elderwood. The effects on Google and Adobe are covered in more detail under [Operation Aurora Cyber Espionage](/incidents/operation-aurora-espionage-2009/).

## Technical Analysis

CVE-2010-0249 is a use-after-free flaw in Internet Explorer 6, 7, and 8. It lets a web page run code on a visitor's computer. The National Vulnerability Database rates it 8.8 out of 10.

McAfee found that the exploit downloaded and ran a program, which installed a remote access trojan. The trojan loaded at startup and contacted a remote server. It let the attacker view, create, and change data on the computer. Symantec calls it Hydraq, or Aurora.

Damballa, a security company, studied the servers behind the attacks. It said the operators relied heavily on dynamic DNS services and used a simple command structure. It counted affected systems in at least seven countries when Google noticed the attack in December 2009, and in more than 22 by the time of Google's announcement.

### Attribution

Google said the attack came from China but did not name a group. In 2012, Symantec linked Hydraq to later attacks by a group it called Elderwood, partly because the malware shared a way of hiding its code. Symantec named no country as responsible. MITRE ATT&CK describes Elderwood as a suspected Chinese espionage group that was reportedly behind the attack on Google.

Damballa had reached a different view in March 2010. It described the operators as criminals and more amateur than average. A leaked U.S. diplomatic cable quoted an unnamed contact who said China's Politburo had directed the attack on Google, but Computerworld called the sourcing thin.

## Attack Chain

### Stage 1: Malicious Web Page

A user opened a malicious page in a vulnerable browser. The sources cited here do not say how each target was led to it.

### Stage 2: Browser Exploit

JavaScript on the page used CVE-2010-0249 to run code.

### Stage 3: Remote Access

A downloaded program installed the trojan, which gave the attacker control of the computer.

### Stage 4: Source Code and Accounts

McAfee's chief technology officer said code was downloaded outside company firewalls in some of the attacks. Alex Stamos of iSEC Partners said the attackers got there through engineers' computers. At Google, two Gmail accounts appeared to have been accessed. The attackers saw account details and subject lines, not the content of messages.

## MITRE ATT&CK Mapping

### Initial Access

T1189 - Drive-by Compromise: a malicious web page triggered the exploit.

### Execution

T1203 - Exploitation for Client Execution: the page exploited CVE-2010-0249 in Internet Explorer.

### Collection

T1213.003 - Code Repositories: source code management systems were accessed in some of the attacks.

## Timeline

### 2009-07 — Earliest Activity Claimed

Damballa dates the operators' first tests to this month.

### 2009-12 — Google Detects the Attack

Google finds the intrusion in the middle of the month.

### 2010-01-02 — Adobe Learns of Its Incident

Adobe becomes aware of an attack on its corporate network.

### 2010-01-12 — Google Goes Public

Google discloses the attack. The sources cited here do not say when the campaign ended.

### 2010-01-14 — Browser Flaw Described

McAfee publishes details of the flaw and the trojan.

### 2010-01-21 — Patch Released

Microsoft publishes bulletin MS10-002 outside its normal schedule. It says the flaw had already been reported to it privately and confirmed in early September 2009.

### 2012-09 — Elderwood Named

Symantec links the attacks to the Elderwood group.

### 2026-05-20 — Added to the Exploited List

CISA adds CVE-2010-0249 to its Known Exploited Vulnerabilities catalog. The deadline for U.S. federal agencies was June 3, 2026.

## Remediation & Mitigation

Install MS10-002 on any system that still runs Internet Explorer 6, 7, or 8, or take the system out of use. CISA's instruction is to apply the vendor's mitigations, or stop using the product if none are available. McAfee said Data Execution Prevention blocked the one exploit it knew of.

General steps against this kind of attack:

- Keep browsers current and exploit protections turned on.
- Restrict and log access to source code systems, and alert on large downloads.
- Separate engineers' everyday browsing from the systems that hold source code.

A correction made on 2026-12-24 removed statements that victims were sent targeted links, because the sources do not say how they were led to the page.

## Sources & References

- [Google: A new approach to China](https://googleblog.blogspot.com/2010/01/new-approach-to-china.html) — Google, 2010-01-12
- [Threatpost: Adobe Confirms 'Coordinated, Sophisticated' Cyber Attack](https://threatpost.com/adobe-confirms-coordinated-sophisticated-cyber-attack-011210) — Threatpost, 2010-01-13
- [McAfee: More Details on "Operation Aurora"](https://www.mcafee.com/blogs/other-blogs/mcafee-labs/more-details-on-operation-aurora/) — McAfee, 2010-01-14
- [Microsoft Security Response Center: Bulletin MS10-002 Released](https://msrc.microsoft.com/blog/2010/01/bulletin-ms10-002-released) — Microsoft Security Response Center, 2010-01-21
- [National Vulnerability Database: CVE-2010-0249](https://nvd.nist.gov/vuln/detail/CVE-2010-0249) — National Vulnerability Database, 2026-06-16
- [CISA: CISA Adds Seven Known Exploited Vulnerabilities to Catalog](https://content.govdelivery.com/accounts/USDHSCISA/bulletins/4182ffb) — CISA, 2026-05-20
- [InfoWorld: Source code management targeted in Aurora attacks](https://www.infoworld.com/article/2301253/source-code-management-targeted-in-aurora-attacks.html) — InfoWorld, 2010-03-04
- [Dark Reading: Damballa Releases Analysis Of 'Operation Aurora' Command-And-Control Activity](https://www.darkreading.com/perimeter/damballa-releases-analysis-of-operation-aurora-command-and-control-activity) — Dark Reading, 2010-03-03
- [Computerworld: Leaked U.S. document links China to Google attack](https://www.computerworld.com/article/2514402/internet/leaked-u-s--document-links-china-to-google-attack.html) — Computerworld, 2010-11-28
- [Symantec: The Elderwood Project](http://users.umiacs.umd.edu/~tudor/courses/ENEE759D/Fall13/papers/the-elderwood-project.pdf) — Symantec, 2012-09-07
- [MITRE ATT&CK: Elderwood](https://attack.mitre.org/groups/G0066/) — MITRE ATT&CK, 2026-07-31
