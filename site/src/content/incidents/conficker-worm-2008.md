---
eventId: TP-2008-0001
title: Conficker Worm
date: 2008-11-21
attackType: Network Worm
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
  - CVE-2008-4250
relatedSlugs:
  - sql-slammer-worm-2003
tags:
  - conficker
  - downadup
  - windows
  - ms08-067
  - cve-2008-4250
  - worm
  - botnet
  - removable-media
  - weak-passwords
  - domain-generation-algorithm
  - conficker-working-group
sources:
  - url: https://learn.microsoft.com/en-us/security-updates/securitybulletins/2008/ms08-067
    publisher: Microsoft
    publisherType: vendor
    reliability: R1
    publicationDate: "2008-10-23"
    accessDate: "2026-12-24"
    archived: false
  - url: https://nvd.nist.gov/vuln/detail/CVE-2008-4250
    publisher: National Vulnerability Database
    publisherType: government
    reliability: R1
    publicationDate: "2026-06-16"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.cisa.gov/news-events/alerts/2009/03/29/conficker-worm-targets-microsoft-windows-systems
    publisher: CISA
    publisherType: government
    reliability: R1
    publicationDate: "2009-03-29"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.icann.org/en/system/files/files/conficker-summary-review-07may10-en.pdf
    publisher: ICANN
    publisherType: research
    reliability: R1
    publicationDate: "2010-05-07"
    accessDate: "2026-12-24"
    archived: false
  - url: https://support.microsoft.com/en-us/kb/962007
    publisher: Microsoft
    publisherType: vendor
    reliability: R1
    publicationDate: "2024-08-02"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.microsoft.com/en-us/wdsi/threats/malware-encyclopedia-description?Name=Win32%2FConficker
    publisher: Microsoft
    publisherType: vendor
    reliability: R1
    publicationDate: "2017-09-15"
    accessDate: "2026-12-24"
    archived: false
  - url: https://news.microsoft.com/source/2009/02/12/microsoft-collaborates-with-industry-to-disrupt-conficker-worm/
    publisher: Microsoft
    publisherType: vendor
    reliability: R1
    publicationDate: "2009-02-12"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.computerworld.com/article/1513488/dhs-studying-global-response-to-conficker-botnet.html
    publisher: Computerworld
    publisherType: media
    reliability: R2
    publicationDate: "2010-04-02"
    accessDate: "2026-12-24"
    archived: false
  - url: https://krebsonsecurity.com/2011/06/72m-scareware-ring-used-conficker-worm/
    publisher: Krebs on Security
    publisherType: media
    reliability: R2
    publicationDate: "2011-06-23"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: T1210
    techniqueName: Exploitation of Remote Services
    tactic: Lateral Movement
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft states that Conficker exploits the vulnerability fixed in MS08-067."
    notes: The flaw is in the Windows Server service, reached over RPC.
  - techniqueId: T1091
    techniqueName: Replication Through Removable Media
    tactic: Lateral Movement
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft and CISA report infection from removable drives, helped by AutoPlay and AutoRun."
    notes: Used by some variants only.
  - techniqueId: T1110
    techniqueName: Brute Force
    tactic: Credential Access
    attack-version: "v19"
    confidence: probable
    evidence: "Microsoft says some variants spread by using common passwords and that infections trigger account lockouts."
    notes: Applies to variants that spread through network shares.
  - techniqueId: T1053.005
    techniqueName: "Scheduled Task"
    tactic: Persistence
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft reports that the malware can create scheduled tasks that reinfect a system."
    notes: The tasks need to be removed during cleanup.
  - techniqueId: T1568.002
    techniqueName: "Domain Generation Algorithms"
    tactic: Command and Control
    attack-version: "v19"
    confidence: confirmed
    evidence: "ICANN describes 250 generated domains a day for early variants and over 50,000 candidates a day for a 2009 variant."
    notes: Infected machines checked generated domains for updates.
---

## Summary

Conficker, also called Downadup, is a Windows worm that was first detected in November 2008. It spread through a flaw in the Windows Server service that Microsoft had patched on October 23, 2008 (MS08-067, CVE-2008-4250), and later variants also used network shares, common passwords, and removable drives.

The worm infected millions of computers. ICANN's review cites a count of about seven million in October 2009. Each infected machine contacted a daily list of generated domain names to look for updates, so security companies, domain registries, and ICANN worked together to block those names. That disrupted the operators' control but did not remove the infections.

The authors have not been publicly identified, although Microsoft offered a $250,000 reward in 2009. CVE-2008-4250 remains relevant to defenders: CISA added it to its Known Exploited Vulnerabilities catalog on May 20, 2026.

## Technical Analysis

CVE-2008-4250 lets an attacker run code on a Windows computer by sending a crafted request to the Server service. Microsoft rated it Critical for Windows 2000, XP, and Server 2003, where no login was needed, and Important for Vista and Server 2008, where the attacker had to be authenticated. When the patch came out, Microsoft already knew of limited, targeted attacks, and the bulletin warned that the flaw could be used in a worm. The National Vulnerability Database links the attacks of October 2008 to another program, Gimmiv.A.

Conficker spread in several ways, according to Microsoft and CISA:

- directly over the network to computers without the MS08-067 patch;
- through network shares, using the logged-on user's own access or common passwords; and
- through removable drives, helped by the AutoPlay feature.

Not every variant used every method. Microsoft says Conficker.D did not spread through drives or shares and was instead installed by earlier variants.

On an infected computer, the worm turned off Automatic Updates, the update download service, Windows Defender, and error reporting. It blocked access to many security websites and stopped some security tools from running. It could also create scheduled tasks that infected the computer again after cleaning.

For control, Conficker.A and Conficker.B each generated 250 domain names a day, in five and eight top-level domains respectively. After defenders began to block those names, a new variant in early 2009 widened the pool to more than 50,000 candidates a day in 110 top-level domains and added a peer-to-peer channel. Naming differs: ICANN's review calls this variant Conficker.C, as the research institute SRI did, and says others call it Conficker.D. Conficker.E, dated April 1, 2009, was programmed to remove most of itself on May 3, 2009.

## Attack Chain

### Stage 1: Entry

The worm reached a computer through the unpatched Server service, a network share, or an infected drive.

### Stage 2: Protecting Itself

It disabled updates and security services, blocked security websites, and in some variants created scheduled tasks.

### Stage 3: Spread

It attacked other computers on the network and copied itself to shares and removable drives.

### Stage 4: Updates

It looked for new code at generated domains and, in later variants, through other infected computers. CISA reported on April 9, 2009 that a new variant was updating earlier infections in this way and might also download the Waledac spam program.

## Impact Assessment

There is no exact count of infections. ICANN's review, published in May 2010, says all estimates exceeded millions of computers and cites a Shadowserver count of about seven million infected with variants A, B, and C in October 2009. Computerworld reported an estimate of four to seven million still infected in April 2010.

The large botnet was used little. Computerworld described its use as brief, in April 2009. The main cost to organizations was cleanup, made harder because the worm locked accounts, disabled updates, and blocked the sites that offered removal tools.

ICANN concluded that the domain blocking disrupted communications and forced the authors to change their methods, but was temporary and did not eradicate the worm or dismantle the botnet.

## Attribution

Nobody has been publicly identified as the author. On February 12, 2009, Microsoft called the worm a criminal attack and offered $250,000 for information leading to the arrest and conviction of those responsible.

In June 2011, Ukraine's security service, the SBU, said it had acted against a group suspected of using Conficker to spread fake antivirus software and steal banking details. An FBI spokesperson told Krebs on Security that there were indications that a Conficker variant was one of the delivery methods in that case. The report did not say that the group had written the worm, and it noted that the worm's share in the scheme was unclear.

## Timeline

### 2008-10-23 — Patch Published

Microsoft released MS08-067, saying that limited, targeted attacks had already used the flaw.

### 2008-11-21 — Conficker.A

ICANN lists this as the date the first variant was detected.

### 2008-12-29 — Conficker.B

The second variant was detected.

### 2009-02-12 — Industry Coalition and Reward

Microsoft announced the joint effort with ICANN, registries, and security companies, and the $250,000 reward.

### 2009-02-20 — Conficker.C, Also Called Conficker.D

ICANN gives this date for the variant that greatly expanded the list of generated domains.

### 2009-04 — Conficker.E

ICANN dates the variant to April 1. On April 9, CISA warned that a new variant was updating infected machines by peer-to-peer.

### 2010-05-07 — ICANN Review

ICANN published its account of the containment effort.

### 2011-06 — Action in Ukraine

The SBU and FBI described a fake antivirus case in which Conficker was a suspected delivery method.

### 2026-05-20 — CVE-2008-4250 Added to CISA's Catalog

U.S. federal agencies were given until June 3, 2026 to apply the fix or stop using affected products.

## Remediation & Mitigation

- **Patch or retire.** MS08-067 fixes the flaw. The affected Windows versions are out of support, so remaining systems should be replaced or isolated.
- **Limit exposure.** Microsoft's bulletin advises blocking TCP ports 139 and 445 at the firewall. Old industrial or medical systems that cannot be patched should not accept these connections from the rest of the network.
- **Disable AutoPlay and AutoRun** and control the use of removable drives.
- **Use strong, unique administrator passwords.** Microsoft also warns against logging on to an infected machine with a domain administrator account, because the worm uses the logged-on user's rights to spread.
- **Clean fully.** Current antivirus software removes the worm. Check for leftover scheduled tasks, turn disabled services back on, and clean all machines on a network segment before reconnecting them.

## Sources & References

- [Microsoft: Microsoft Security Bulletin MS08-067 - Critical](https://learn.microsoft.com/en-us/security-updates/securitybulletins/2008/ms08-067) — Microsoft, 2008-10-23
- [National Vulnerability Database: CVE-2008-4250](https://nvd.nist.gov/vuln/detail/CVE-2008-4250) — National Vulnerability Database, 2026-06-16
- [CISA: Conficker Worm Targets Microsoft Windows Systems](https://www.cisa.gov/news-events/alerts/2009/03/29/conficker-worm-targets-microsoft-windows-systems) — CISA, 2009-03-29
- [ICANN: Conficker Summary and Review](https://www.icann.org/en/system/files/files/conficker-summary-review-07may10-en.pdf) — ICANN, 2010-05-07
- [Microsoft: Virus alert about the Win32/Conficker worm](https://support.microsoft.com/en-us/kb/962007) — Microsoft, 2024-08-02
- [Microsoft: Win32/Conficker threat description - Microsoft Security Intelligence](https://www.microsoft.com/en-us/wdsi/threats/malware-encyclopedia-description?Name=Win32%2FConficker) — Microsoft, 2017-09-15
- [Microsoft: Microsoft Collaborates With Industry to Disrupt Conficker Worm](https://news.microsoft.com/source/2009/02/12/microsoft-collaborates-with-industry-to-disrupt-conficker-worm/) — Microsoft, 2009-02-12
- [Computerworld: DHS studying global response to Conficker botnet](https://www.computerworld.com/article/1513488/dhs-studying-global-response-to-conficker-botnet.html) — Computerworld, 2010-04-02
- [Krebs on Security: $72M Scareware Ring Used Conficker Worm](https://krebsonsecurity.com/2011/06/72m-scareware-ring-used-conficker-worm/) — Krebs on Security, 2011-06-23
