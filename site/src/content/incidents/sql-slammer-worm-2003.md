---
eventId: TP-2003-0001
title: SQL Slammer Worm Outbreak
date: 2003-01-25
attackType: Network Worm
severity: critical
sector: Cross-Sector
geography: Global
threatActor: Unknown
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: A
generatedBy: kernel-k
generatedDate: 2026-04-30
cves:
  - CVE-2002-0649
relatedSlugs:
  - code-red-nimda-worm-outbreaks-2001
tags:
  - sql-slammer
  - sapphire
  - sql-server
  - msde
  - udp-1434
  - worm
  - random-scanning
  - network-congestion
sources:
  - url: https://www.caida.org/catalog/papers/2003_sapphire2/sapphire
    publisher: CAIDA
    publisherType: research
    reliability: R1
    publicationDate: "2003-07-01"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.sdsc.edu/news/2003/PR020403.html
    publisher: San Diego Supercomputer Center
    publisherType: research
    reliability: R1
    publicationDate: "2003-02-03"
    accessDate: "2026-12-24"
    archived: false
  - url: https://learn.microsoft.com/en-us/security-updates/securitybulletins/2002/ms02-039
    publisher: Microsoft
    publisherType: vendor
    reliability: R1
    publicationDate: "2002-07-24"
    accessDate: "2026-12-24"
    archived: false
  - url: https://news.microsoft.com/2003/01/25/microsoft-statement-on-the-slammer-worm-attack/
    publisher: Microsoft
    publisherType: vendor
    reliability: R1
    publicationDate: "2003-01-25"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.nrc.gov/docs/ML0324/ML032410430.pdf
    publisher: U.S. Nuclear Regulatory Commission
    publisherType: government
    reliability: R1
    publicationDate: "2003-08-29"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.govinfo.gov/content/pkg/GAOREPORTS-GAO-04-140T/html/GAOREPORTS-GAO-04-140T.htm
    publisher: U.S. Government Accountability Office
    publisherType: government
    reliability: R1
    publicationDate: "2003-10-01"
    accessDate: "2026-12-24"
    archived: false
  - url: https://blog.checkpoint.com/research/sql-slammer-comeback/
    publisher: Check Point
    publisherType: vendor
    reliability: R2
    publicationDate: "2017-02-02"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: T1190
    techniqueName: "Exploit Public-Facing Application"
    tactic: Initial Access
    attack-version: "v19"
    confidence: confirmed
    evidence: "CAIDA and Microsoft describe exploitation of the SQL Server Resolution Service over UDP port 1434."
    notes: Applies to servers that could be reached from the Internet.
  - techniqueId: T1210
    techniqueName: "Exploitation of Remote Services"
    tactic: Lateral Movement
    attack-version: "v19"
    confidence: confirmed
    evidence: "The NRC describes the worm entering a utility's corporate network behind the firewall and disrupting plant computers."
    notes: The same single packet worked against servers inside a network.
  - techniqueId: T1498
    techniqueName: "Network Denial of Service"
    tactic: Impact
    attack-version: "v19"
    confidence: confirmed
    evidence: "CAIDA reports that the worm's scanning saturated links and caused network outages."
    notes: The denial of service was a side effect of scanning and was not aimed at a chosen target.
---

## Summary

SQL Slammer, also called Sapphire, was a network worm that attacked Microsoft SQL Server 2000 and the Microsoft Desktop Engine (MSDE) 2000. It appeared shortly before 05:30 UTC on Saturday, January 25, 2003, and infected more than 90 percent of the vulnerable computers on the Internet within 10 minutes, according to researchers at the Cooperative Association for Internet Data Analysis (CAIDA) and partner institutions.

They counted at least 75,000 infected hosts. The worm carried no code to damage data. The harm came from its traffic, which overloaded networks and led to canceled flights, failed bank machines, and interference with elections. At the Davis-Besse nuclear power plant in Ohio, it made a safety display unavailable for almost five hours.

Microsoft had patched the flaw six months earlier, on July 24, 2002. The author has never been publicly identified.

## Technical Analysis

SQL Server 2000 lets several copies of the database run on one machine. A helper, the SQL Server Resolution Service, listens on UDP port 1434 and tells clients how to reach each copy. That service contained buffer overruns (CVE-2002-0649) that allowed a single crafted packet to run code with the rights of the SQL Server service. David Litchfield of Next Generation Security Software reported them to Microsoft, which published the fix in bulletin MS02-039. SQL Server versions before 2000 do not have the service and were not affected.

The whole worm was 376 bytes long and fitted in one 404-byte packet. Because UDP needs no reply, an infected machine could send copies to random addresses as fast as its connection allowed. Code Red, in 2001, had to wait for each target to answer. CAIDA put Code Red's doubling time at about 37 minutes; Slammer's was 8.5 seconds in its first minute. Within about three minutes it was sending more than 55 million scans per second across the Internet.

## Attack Chain

### Stage 1: Entry

One packet to UDP port 1434 overran a buffer in the Resolution Service and ran the worm's code.

### Stage 2: Spread

The infected server at once began to send the same packet to random addresses.

### Stage 3: Congestion

The scanning filled network links. Servers and networks with no vulnerable software lost service because their connections were overloaded.

## Impact Assessment

CAIDA's paper reports canceled airline flights, interference with elections, and ATM failures. About 43 percent of infected hosts were in the United States and 12 percent in South Korea. Microsoft described a dramatic increase in network traffic worldwide and said it had found no corruption of customers' data.

The U.S. Nuclear Regulatory Commission described the Davis-Besse case in an information notice of August 29, 2003. The worm entered the operator's corporate network through a line used by a consultant. That line bypassed the firewall, which was blocking port 1434. The safety parameter display system was unavailable for 4 hours and 50 minutes, and the plant process computer for 6 hours and 9 minutes. The commission did not consider the event significant for safety because the plant's control and protection functions were not affected.

The U.S. General Accounting Office (GAO, now the Government Accountability Office) told Congress in October 2003 that Slammer had reportedly also blocked control system traffic at other electricity organizations.

The worm did not disappear. Check Point recorded a spike in Slammer attack attempts between November 28 and December 4, 2016, aimed at networks in 172 countries.

## Attribution

The CAIDA paper says its authors found very few clues to the identity, location, or motive of the worm's author. Microsoft called the release of the worm a criminal act and said it was working with law enforcement. No arrest or claim of responsibility was found in the sources consulted here.

## Timeline

### 2002-07-24 — Patch Published

Microsoft released MS02-039 for SQL Server 2000 and MSDE 2000.

### 2002-10 — Later Cumulative Patch

Microsoft included the fix in further cumulative patches, the most recent in October 2002.

### 2003-01-25 — Outbreak

The worm appeared shortly before 05:30 UTC, which was the evening of January 24 at Microsoft's headquarters. Many networks began to block UDP port 1434 within an hour.

### 2003-08-29 — NRC Notice on Davis-Besse

The Nuclear Regulatory Commission described how the worm had reached the plant's network.

### 2016-12 — New Burst of Activity

Check Point reported a rise in Slammer traffic, 13 years after the outbreak.

## Remediation & Mitigation

Microsoft's advice was to install the patch. MS02-039 has since been replaced by MS02-061, and SQL Server 2000 itself is long out of support, so any remaining installation should be retired or isolated. The bulletin also advised blocking UDP port 1434 at the firewall. CAIDA found that filtering after the outbreak saved bandwidth but came too late to stop the spread, since almost all vulnerable machines were already infected.

General lessons that still apply:

- Do not expose database services to the Internet.
- Look for database engines bundled with other software, as MSDE was.
- Treat suppliers' and consultants' connections as part of the network edge, and filter them in the same way.
- Keep control system networks separate from corporate networks.

An earlier version also listed CVE-2002-0650. It was removed on 2026-12-24 because that entry covers a separate denial-of-service flaw fixed in the same bulletin, not the one the worm used.

## Sources & References

- [CAIDA: Inside the Slammer Worm](https://www.caida.org/catalog/papers/2003_sapphire2/sapphire) — CAIDA, 2003-07-01
- [San Diego Supercomputer Center: Sapphire/Slammer Worm Shatters Previous Speed Records for Spreading through the Internet, California Computer Experts Report](https://www.sdsc.edu/news/2003/PR020403.html) — San Diego Supercomputer Center, 2003-02-03
- [Microsoft: Microsoft Security Bulletin MS02-039 - Critical](https://learn.microsoft.com/en-us/security-updates/securitybulletins/2002/ms02-039) — Microsoft, 2002-07-24
- [Microsoft: Microsoft Statement on the "Slammer" Worm Attack](https://news.microsoft.com/2003/01/25/microsoft-statement-on-the-slammer-worm-attack/) — Microsoft, 2003-01-25
- [U.S. Nuclear Regulatory Commission: NRC Information Notice 2003-14: Potential Vulnerability of Plant Computer Network to Worm Infection](https://www.nrc.gov/docs/ML0324/ML032410430.pdf) — U.S. Nuclear Regulatory Commission, 2003-08-29
- [U.S. Government Accountability Office: Critical Infrastructure Protection: Challenges in Securing Control Systems](https://www.govinfo.gov/content/pkg/GAOREPORTS-GAO-04-140T/html/GAOREPORTS-GAO-04-140T.htm) — U.S. Government Accountability Office, 2003-10-01
- [Check Point: SQL Slammer Comeback](https://blog.checkpoint.com/research/sql-slammer-comeback/) — Check Point, 2017-02-02
