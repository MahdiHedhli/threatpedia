---
name: "Cl0p"
aliases:
  - "CLOP"
  - "Cl0p Gang"
affiliation: "Cybercriminal (Russian-speaking)"
motivation: "Financial"
status: active
country: "Russia"
firstSeen: "2019"
lastSeen: "2026"
targetSectors:
  - "Financial Services"
  - "Healthcare"
  - "Government"
  - "Education"
  - "Technology"
  - "Manufacturing"
  - "Energy"
targetGeographies:
  - "Global"
  - "United States"
  - "Europe"
tools:
  - "Cl0p ransomware"
  - "DEWMODE"
  - "LEMURLOOT"
  - "GOLDVEIN.JAVA"
  - "Custom Windchill JSP web shell"
  - "TrueBot"
  - "FlawedAmmyy"
  - "SDBot"
  - "Cobalt Strike"
mitreMappings:
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The FBI and CISA describe zero-day exploitation of Accellion FTA, GoAnywhere MFT, and MOVEit Transfer; Google and Ransom-ISAC describe later attacks on Oracle E-Business Suite and PTC Windchill."
  - techniqueId: "T1566"
    techniqueName: "Phishing"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The FBI and CISA describe large spear-phishing campaigns in the group's early operations."
  - techniqueId: "T1505.003"
    techniqueName: "Web Shell"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "DEWMODE was installed on Accellion FTA servers, LEMURLOOT on MOVEit Transfer servers, and a custom JSP web shell on Windchill servers."
  - techniqueId: "T1555"
    techniqueName: "Credentials from Password Stores"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: probable
    evidence: "ReliaQuest found that the 2026 Windchill implant decrypts credentials held in the application's keystore."
  - techniqueId: "T1041"
    techniqueName: "Exfiltration Over C2 Channel"
    tactic: "Exfiltration"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The FBI and CISA map the group's data theft to this technique."
  - techniqueId: "T1586.002"
    techniqueName: "Email Accounts"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Google saw Oracle extortion emails sent from hundreds or more compromised third-party accounts, and Ransom-ISAC reports the same method in the Windchill campaign."
  - techniqueId: "T1486"
    techniqueName: "Data Encrypted for Impact"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The group deployed Cl0p ransomware in its earlier double-extortion operations. Since 2021 it has mostly stolen data without encrypting systems."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Victims are pressed to pay under threat of publication on the group's leak site."
attributionConfidence: A2
attributionRationale: "The FBI and CISA attribute the 2023 MOVEit attacks to the CL0P gang, which their advisory also calls TA505. Mandiant tied that activity to FIN11. Google warns that the brand and leak site have not been used only by FIN11, so the name alone does not identify the operators. Ukrainian police charged six suspects in 2021, but Intel 471 believed no core members were caught."
reviewStatus: "under_review"
generatedBy: "penfold-bot"
generatedDate: 2026-04-16
tags:
  - "ransomware"
  - "cl0p"
  - "zero-day"
  - "file-transfer"
  - "mass-exploitation"
  - "double-extortion"
  - "data-extortion"
  - "oracle-ebs"
  - "ptc-windchill"
sources:
  - url: "https://ic3.gov/CSA/2023/230607.pdf"
    publisher: "FBI and CISA"
    publisherType: government
    reliability: R1
    publicationDate: "2023-06-16"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-158a"
    publisher: "CISA"
    publisherType: government
    reliability: R1
    publicationDate: "2023-06-07"
    accessDate: "2026-04-16"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/zero-day-moveit-data-theft"
    publisher: "Mandiant"
    publisherType: vendor
    reliability: R1
    publicationDate: "2023-06-02"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/oracle-ebusiness-suite-zero-day-exploitation"
    publisher: "Google Threat Intelligence Group"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-10-09"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://ransom-isac.org/blog/clop-windchill-flexplm-exploitation/"
    publisher: "Ransom-ISAC"
    publisherType: research
    reliability: R2
    publicationDate: "2026-08-19"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://reliaquest.com/blog/clop-returns-with-custom-implant-in-mass-extortion-campaign/"
    publisher: "ReliaQuest"
    publisherType: research
    reliability: R2
    publicationDate: "2026-08-18"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.dragos.com/blog/dragos-industrial-ransomware-analysis-q3-2026"
    publisher: "Dragos"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-11-16"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.zerofox.com/intelligence/flash-report-cl0p-shifts-from-personal-data-to-intellectual-property-theft/"
    publisher: "ZeroFox"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-08-21"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.securityweek.com/cl0p-ransomware-group-names-over-40-victims-of-ptc-windchill-campaign/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-19"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://cyberscoop.com/clop-zero-day-attacks-ptc-windchill-flexplm/"
    publisher: "CyberScoop"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-19"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://nltimes.nl/2026/10/08/russian-hackers-publish-stolen-shell-philips-data-dark-web"
    publisher: "NL Times"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-08"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/shinyhunters-hacked-clop-leak-site-using-grav-cms-path-traversal-flaw/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-25"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.malwarebytes.com/blog/news/2026/09/shinyhunters-hacks-rival-extortion-gang-and-takes-over-its-dark-web-site"
    publisher: "Malwarebytes"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-09-21"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/clop-ransomware-is-now-extorting-66-cleo-data-theft-victims/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2024-12-24"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/clop-ransomware-targets-gladinet-centrestack-servers-for-extortion/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2025-12-18"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/philips-and-ge-investigating-clop-ransomware-data-theft-claims/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-17"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://techcrunch.com/2023/06/16/us-confirms-federal-agencies-hit-by-moveit-breach-as-hackers-list-more-victims"
    publisher: "TechCrunch"
    publisherType: media
    reliability: R2
    publicationDate: "2023-06-16"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://krebsonsecurity.com/2021/06/ukrainian-police-nab-six-tied-to-clop-ransomware/"
    publisher: "KrebsOnSecurity"
    publisherType: media
    reliability: R2
    publicationDate: "2021-06-16"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.bitdefender.com/en-us/blog/hotforsecurity/us-offers-10-million-bounty-for-info-on-clop-ransomware-gang"
    publisher: "Bitdefender"
    publisherType: vendor
    reliability: R2
    publicationDate: "2023-06-19"
    accessDate: "2026-12-23"
    archived: false
---

## Executive Summary

Cl0p is a Russian-speaking cybercriminal group known for stealing data from many organizations at once through flaws in widely used enterprise software. It appeared in February 2019 as a ransomware operation that grew out of the CryptoMix family. Since 2021 it has mostly stolen data and threatened to publish it, without encrypting systems.

The group's best-known campaigns hit file transfer products: Accellion FTA, Fortra GoAnywhere MFT, Progress MOVEit Transfer, and Cleo. In 2025 it moved to business applications with a zero-day attack on Oracle E-Business Suite. In 2026 it targeted PTC Windchill and FlexPLM, which hold product designs, and listed more than 40 alleged victims.

Cl0p was still active in the autumn of 2026. Its leak site was hijacked by the rival group ShinyHunters in September, and data attributed to Shell and Philips was reported online in October. The U.S. State Department offers up to $10 million for information that links the group to a foreign government.

## Notable Campaigns

### 2026 -- PTC Windchill and FlexPLM Data Theft

Researchers link Cl0p to exploitation of [CVE-2026-12569](/zero-days/ptc-windchill-and-flexplm-cve-2026-12569/), a deserialization flaw in PTC's product design platforms. Ransom-ISAC assesses that actors affiliated with Cl0p most likely used it as a zero-day in early June 2026. That is not confirmed, and PTC has published no first-exploitation date. Extortion emails were seen from July 20, and Cl0p began to publish full company names on August 12.

The list passed 40 names, including Shell, Philips, GE, and Fiserv. These are the group's claims: as of August 19 none of those four companies had confirmed a significant breach, although Philips acknowledged a contained attempt against one server. Dragos counted 35 industrial organizations on the list. The victims' statements and later data releases are covered in the [Windchill data theft entry](/incidents/ptc-windchill-flexplm-clop-mass-exploitation-2026/).

### 2026 -- Leak Site Hijacked by ShinyHunters

Around September 18, 2026, [ShinyHunters](/threat-actors/shinyhunters/) defaced Cl0p's leak site and demanded the proceeds of the Oracle campaign. It threatened to reveal which companies had paid Cl0p. BleepingComputer reported that the attackers used CVE-2026-42608, a path traversal flaw in the Grav content management system. ShinyHunters claimed to have taken source code, server logs, and the private keys for the site's Tor address. Cl0p admitted that its Grav software was not fully updated, said the server held only content, and announced a new address.

### 2025 -- Gladinet CentreStack

In December 2025 incident responders in the Curated Intelligence community reported that Cl0p was breaching internet-facing CentreStack file servers and leaving ransom notes. The flaw used was not identified. More than 200 addresses appeared to run the software, but that is a count of possible targets, not victims.

### 2025 -- Oracle E-Business Suite Zero-Day

Attackers using the Cl0p brand exploited CVE-2025-61882 in Oracle E-Business Suite from as early as August 9, 2025, weeks before Oracle's patch of October 4. Google also saw suspicious activity from July 10 that it could not confirm as exploitation. Extortion emails to executives began on September 29. Organizations reported as affected include Harvard University, The Washington Post, Logitech, and Envoy Air. Google did not formally attribute the campaign to a tracked group, but noted overlaps with suspected FIN11 activity.

### 2024 -- Cleo File Transfer Products

Cl0p told BleepingComputer in December 2024 that it was behind attacks on Cleo Harmony, VLTrader, and LexiCom through CVE-2024-50623. On December 24 it listed partial names of 66 companies that had not responded and gave them 48 hours.

### 2023 -- MOVEit Transfer Mass Exploitation

From May 27, 2023, Cl0p exploited CVE-2023-34362, a SQL injection zero-day in Progress [MOVEit Transfer](/incidents/moveit-transfer-clop-mass-exploitation-2023/). It installed the LEMURLOOT web shell, and in some cases took data within minutes. The U.S. Department of Energy confirmed that records from two of its entities were compromised. Counts of affected organizations differ by source and date: ZeroFox gives 2,618 as of November 2023, with more than 77 million people affected, while BleepingComputer cites more than 2,770.

### 2023 -- Fortra GoAnywhere MFT Exploitation

Cl0p exploited CVE-2023-0669 as a zero-day in late January 2023 and claimed to have taken data from about 130 victims over 10 days. The FBI and CISA found no sign that the attackers moved from the GoAnywhere platform into victims' wider networks.

### 2020-2021 -- Accellion FTA Exploitation

The group used several zero-days in the Accellion File Transfer Appliance to install the DEWMODE web shell and steal data. KrebsOnSecurity names Kroger, Jones Day, Qualys, and Singtel among the victims. The campaign set the pattern for the later attacks on file transfer products.

## Technical Capabilities

**Exploitation at scale.** Cl0p finds or obtains flaws in software that holds large amounts of data for many organizations, then attacks exposed servers in a short period. The Accellion, GoAnywhere, MOVEit, and Oracle attacks all began before a patch was available. CyberScoop, citing ReliaQuest, reports that the group goes quiet between campaigns while it prepares for the next one.

**Tools built for the target.** The group or its partners have used web shells made for one product: DEWMODE for Accellion, LEMURLOOT for MOVEit, and in 2026 an implant that calls Windchill's own code. The Windchill implant decrypts stored credentials, maps the file vault, and transfers files. In the Oracle campaign Google found GOLDVEIN.JAVA, a downloader, and a chain of Java loaders that run in memory.

**Earlier intrusion tools.** The FBI and CISA list FlawedAmmyy, SDBot, TrueBot, and Cobalt Strike from the period when the group relied more on phishing and network-wide ransomware.

**Extortion.** Demands usually arrive weeks after the theft. In the Oracle and Windchill campaigns they were emailed from compromised third-party accounts. Organizations that do not negotiate are named on a Tor leak site, at first sometimes only in part, and their data may then be released.

## Attribution

In June 2023 the FBI and CISA attributed the MOVEit exploitation to Cl0p in joint advisory AA23-158A. The advisory estimated that the group had compromised more than 3,000 organizations in the United States and 8,000 worldwide.

**Relationship to other names.** Sources do not agree on how the labels fit together. The joint advisory treats CL0P and [TA505](/threat-actors/ta505/) as the same group. Mandiant merged the MOVEit activity into [FIN11](/threat-actors/fin11/). Google attributes most Cl0p-branded data theft extortion to FIN11 and suspected FIN11 clusters, but says that the brand and leak site have not been used by FIN11 alone. Ransom-ISAC lists FIN11, Graceful Spider, Chubby Scorpius, and Lace Tempest as other names for Cl0p. These overlaps matter, but they do not make TA505 or FIN11 exact aliases of the group.

**Law enforcement.** In June 2021 Ukrainian police charged six people linked to the operation and searched 21 locations in the Kyiv region. The security firm Intel 471 believed the raids reached only the part of the business that laundered money and that no core members were caught, since they probably live in Russia. The group kept operating.

**Reward.** In June 2023 the State Department's Rewards for Justice program offered up to $10 million for information linking Cl0p to a foreign government. The offer was still being reported in August 2026. No public evidence reviewed establishes such a link.

## MITRE ATT&CK Profile

### Resource Development

T1586.002 - Compromise Accounts: Email Accounts: Extortion emails are sent from compromised third-party mailboxes.

### Initial Access

T1190 - Exploit Public-Facing Application: Exploitation of internet-facing file transfer and business software is the group's defining method.

T1566 - Phishing: Early operations relied on large spear-phishing campaigns.

### Persistence

T1505.003 - Server Software Component: Web Shell: Web shells made for the targeted product give access to its files and database.

### Credential Access

T1555 - Credentials from Password Stores: The Windchill implant decrypts secrets in the application's keystore.

### Exfiltration

T1041 - Exfiltration Over C2 Channel: Data is taken directly from compromised servers.

### Impact

T1486 - Data Encrypted for Impact: Cl0p ransomware was used in earlier operations; since 2021 the group has mostly relied on data theft.

T1657 - Financial Theft: Victims are threatened with publication of stolen data.

## Sources & References

- [FBI and CISA: #StopRansomware: CL0P Ransomware Gang Exploits CVE-2023-34362 MOVEit Vulnerability](https://ic3.gov/CSA/2023/230607.pdf) — FBI and CISA, 2023-06-16
- [CISA: #StopRansomware: CL0P Ransomware Gang Exploits CVE-2023-34362 MOVEit Vulnerability](https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-158a) — CISA, 2023-06-07
- [Mandiant: Zero-Day Vulnerability in MOVEit Transfer Exploited for Data Theft](https://cloud.google.com/blog/topics/threat-intelligence/zero-day-moveit-data-theft) — Mandiant, 2023-06-02
- [Google Threat Intelligence Group: Oracle E-Business Suite Zero-Day Exploited in Widespread Extortion Campaign](https://cloud.google.com/blog/topics/threat-intelligence/oracle-ebusiness-suite-zero-day-exploitation) — Google Threat Intelligence Group, 2025-10-09
- [Ransom-ISAC: Cl0p Exploitation of PTC Windchill & FlexPLM (CVE-2026-12569)](https://ransom-isac.org/blog/clop-windchill-flexplm-exploitation/) — Ransom-ISAC, 2026-08-19
- [ReliaQuest: Clop Returns with Custom Implant in Mass-Extortion Campaign](https://reliaquest.com/blog/clop-returns-with-custom-implant-in-mass-extortion-campaign/) — ReliaQuest, 2026-08-18
- [Dragos: Industrial Ransomware Analysis for Q3 2026](https://www.dragos.com/blog/dragos-industrial-ransomware-analysis-q3-2026) — Dragos, 2026-11-16
- [ZeroFox: Flash Report: Cl0p Shifts from Personal Data to Intellectual Property Theft](https://www.zerofox.com/intelligence/flash-report-cl0p-shifts-from-personal-data-to-intellectual-property-theft/) — ZeroFox, 2026-08-21
- [SecurityWeek: Cl0p Ransomware Group Names Over 40 Victims of PTC Windchill Campaign](https://www.securityweek.com/cl0p-ransomware-group-names-over-40-victims-of-ptc-windchill-campaign/) — SecurityWeek, 2026-08-19
- [CyberScoop: The long tail of Clop's PTC hack is just beginning to emerge](https://cyberscoop.com/clop-zero-day-attacks-ptc-windchill-flexplm/) — CyberScoop, 2026-08-19
- [NL Times: Russian hackers publish stolen Shell, Philips data on dark web](https://nltimes.nl/2026/10/08/russian-hackers-publish-stolen-shell-philips-data-dark-web) — NL Times, 2026-10-08
- [BleepingComputer: ShinyHunters hacked Clop leak site using Grav CMS path traversal flaw](https://www.bleepingcomputer.com/news/security/shinyhunters-hacked-clop-leak-site-using-grav-cms-path-traversal-flaw/) — BleepingComputer, 2026-09-25
- [Malwarebytes: ShinyHunters hacks rival extortion gang and takes over its dark web site](https://www.malwarebytes.com/blog/news/2026/09/shinyhunters-hacks-rival-extortion-gang-and-takes-over-its-dark-web-site) — Malwarebytes, 2026-09-21
- [BleepingComputer: Clop ransomware is now extorting 66 Cleo data-theft victims](https://www.bleepingcomputer.com/news/security/clop-ransomware-is-now-extorting-66-cleo-data-theft-victims/) — BleepingComputer, 2024-12-24
- [BleepingComputer: Clop ransomware targets Gladinet CentreStack in data theft attacks](https://www.bleepingcomputer.com/news/security/clop-ransomware-targets-gladinet-centrestack-servers-for-extortion/) — BleepingComputer, 2025-12-18
- [BleepingComputer: Philips and GE investigating Clop ransomware data theft claims](https://www.bleepingcomputer.com/news/security/philips-and-ge-investigating-clop-ransomware-data-theft-claims/) — BleepingComputer, 2026-08-17
- [TechCrunch: US confirms federal agencies hit by MOVEit breach, as hackers list more victims](https://techcrunch.com/2023/06/16/us-confirms-federal-agencies-hit-by-moveit-breach-as-hackers-list-more-victims) — TechCrunch, 2023-06-16
- [KrebsOnSecurity: Ukrainian Police Nab Six Tied to CLOP Ransomware](https://krebsonsecurity.com/2021/06/ukrainian-police-nab-six-tied-to-clop-ransomware/) — KrebsOnSecurity, 2021-06-16
- [Bitdefender: US Offers $10 Million Bounty for Info on Clop Ransomware Gang](https://www.bitdefender.com/en-us/blog/hotforsecurity/us-offers-10-million-bounty-for-info-on-clop-ransomware-gang) — Bitdefender, 2023-06-19
