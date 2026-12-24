---
name: "INC Ransom"
aliases:
  - "INC"
  - "INC Ransomware"
  - "GOLD IONIC"
  - "Tarnished Scorpius"
affiliation: "Cybercriminal (ransomware-as-a-service)"
motivation: "Financial / Extortion"
status: active
country: "Unknown"
firstSeen: "2023"
lastSeen: "2026"
targetSectors:
  - "Healthcare"
  - "Manufacturing"
  - "Legal"
  - "Education"
  - "Government"
  - "Technology"
  - "Construction"
  - "Professional Services"
  - "Retail"
targetGeographies:
  - "United States"
  - "Canada"
  - "Germany"
  - "United Kingdom"
  - "Australia"
  - "New Zealand"
  - "Tonga"
tools:
  - "INC Windows encryptor"
  - "INC Linux/ESXi encryptor"
  - "data leak site"
  - "PsExec"
  - "AnyDesk"
  - "ScreenConnect"
  - "TeamViewer"
  - "Cobalt Strike"
  - "AdFind"
  - "NetScan"
  - "Advanced IP Scanner"
  - "7-Zip"
  - "WinRAR"
  - "Rclone"
  - "MegaSync"
  - "modified Veeam-Get-Creds script"
  - "Supper"
mitreMappings:
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE and Acronis report exploitation of Citrix NetScaler and other internet-facing flaws, and Rapid7 tied SonicWall SMA exploitation to INC."
  - techniqueId: "T1133"
    techniqueName: "External Remote Services"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The Australian, New Zealand, and Tongan advisory reports VPN logins without multifactor authentication."
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The Australian, New Zealand, and Tongan advisory reports use of compromised credentials, including some bought from access brokers."
  - techniqueId: "T1566"
    techniqueName: "Phishing"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE reports phishing for initial access, and the regional advisory lists spearphishing campaigns."
  - techniqueId: "T1650"
    techniqueName: "Acquire Access"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The FBI and U.S. Secret Service say access brokers supplied network access to INC/Lynx affiliates."
  - techniqueId: "T1136"
    techniqueName: "Create Account"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The Australian, New Zealand, and Tongan advisory reports new administrator accounts created to keep privileged access."
  - techniqueId: "T1068"
    techniqueName: "Exploitation for Privilege Escalation"
    tactic: "Privilege Escalation"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The Australian, New Zealand, and Tongan advisory reports legitimate but vulnerable drivers used to gain privileges."
  - techniqueId: "T1685"
    techniqueName: "Disable or Modify Tools"
    tactic: "Defense Impairment"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE reports Windows Defender being disabled, and Acronis describes a tool that loads vulnerable drivers to kill security processes."
  - techniqueId: "T1003"
    techniqueName: "OS Credential Dumping"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The Australian, New Zealand, and Tongan advisory reports extraction of cached credentials and NTLM hashes."
  - techniqueId: "T1046"
    techniqueName: "Network Service Discovery"
    tactic: "Discovery"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE and the regional advisory report NetScan used for internal reconnaissance."
  - techniqueId: "T1021.001"
    techniqueName: "Remote Desktop Protocol"
    tactic: "Lateral Movement"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE, Microsoft, and Acronis report lateral movement over RDP."
  - techniqueId: "T1570"
    techniqueName: "Lateral Tool Transfer"
    tactic: "Lateral Movement"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE reports the encryptor being copied quickly to many endpoints."
  - techniqueId: "T1560.001"
    techniqueName: "Archive via Utility"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE reports 7-Zip and WinRAR used to archive data before theft."
  - techniqueId: "T1219"
    techniqueName: "Remote Access Tools"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE reports AnyDesk and PuTTY on compromised systems."
  - techniqueId: "T1537"
    techniqueName: "Transfer Data to Cloud Account"
    tactic: "Exfiltration"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE reports MegaSync used to move stolen data to cloud storage."
  - techniqueId: "T1486"
    techniqueName: "Data Encrypted for Impact"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE and Acronis report encryption on Windows, Linux, and VMware ESXi systems."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE reports theft and encryption of victim data to extort payment."
attributionConfidence: A4
attributionRationale: "INC Ransom is well documented by governments and vendors as a ransomware service. The United States has charged one alleged affiliate, a Kazakh national, but no conviction was found as of 2026-12-24 and the core operators have not been publicly identified. The absence of victims in former Soviet states is circumstantial, and the exact relationship with Lynx is disputed."
reviewStatus: "draft_ai"
generatedBy: "new-threat-intel"
generatedDate: 2026-12-24
tags:
  - "inc-ransom"
  - "lynx"
  - "gold-ionic"
  - "ransomware"
  - "raas"
  - "double-extortion"
  - "healthcare"
sources:
  - url: "https://www.justice.gov/opa/pr/alleged-member-8-digits-team-ransomware-group-extradited-italy-role-major-data-extortion"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2026-11-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/usao-edtn/pr/alleged-member-8-digits-team-ransomware-group-extradited-italy-role-major-data"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2026-11-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.ic3.gov/CSA/2026/261006.pdf"
    publisher: "FBI and U.S. Secret Service"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-06"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.ncsc.govt.nz/assets/guidance/Documents/INC-Ransom-Affiliate-Model-Enabling-Targeting-of-Critical-Networks.pdf"
    publisher: "New Zealand National Cyber Security Centre"
    publisherType: government
    reliability: R1
    publicationDate: "2026-03-06"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://attack.mitre.org/groups/G1032"
    publisher: "MITRE ATT&CK"
    publisherType: research
    reliability: R1
    publicationDate: "2026-07-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.acronis.com/en/tru/posts/from-emerging-threat-to-top-tier-ransomware-as-a-service-the-evolution-of-inc-ransomware/"
    publisher: "Acronis"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-06-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://unit42.paloaltonetworks.com/inc-ransomware-rebrand-to-lynx/"
    publisher: "Palo Alto Networks Unit 42"
    publisherType: vendor
    reliability: R1
    publicationDate: "2024-10-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://unit42.paloaltonetworks.com/active-exploitation-of-pan-os-cve-2026-0257/"
    publisher: "Palo Alto Networks Unit 42"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-26"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.sophos.com/en-us/blog/gold-ionic-deploys-inc-ransomware"
    publisher: "Sophos"
    publisherType: vendor
    reliability: R1
    publicationDate: "2024-04-15"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://socradar.io/blog/fortibleed-inc-lynx-ransomware-link/"
    publisher: "SOCRadar"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-07-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.breachsense.com/ransomware-groups/inc-ransom/"
    publisher: "Breachsense"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-12-23"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.breachsense.com/ransomware-groups/lynx/"
    publisher: "Breachsense"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-12-23"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.breachsense.com/ransomware-reports/november-2026/"
    publisher: "Breachsense"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-12-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://thereader.com/2026/12/23/ransomware-group-takes-credit-for-cyberattack-on-omaha-city-county-systems/"
    publisher: "The Reader"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-23"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://bleepingcomputer.com/news/security/alleged-inc-lynx-ransomware-affiliate-extradited-to-us-faces-27-years-in-prison"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://therecord.media/kazakh-suspected-extradited-charges-8-digits-team-inc-lynx"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://thehackernews.com/2026/06/inc-ransomware-claims-830-victims-since.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-06-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.darkreading.com/vulnerabilities-threats/inc-ransomware-exploits-sonicwall-sma-zero-days"
    publisher: "Dark Reading"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/pennsylvania-attorney-general-confirms-data-breach-after-ransomware-attack/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2025-11-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.grocerydive.com/news/ahold-delhaize-confirms-data-stolen-cybersecurity-threat-group/745727/"
    publisher: "Grocery Dive"
    publisherType: media
    reliability: R2
    publicationDate: "2025-04-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.computerweekly.com/news/366616832/Shared-digital-gateway-was-source-of-three-NHS-ransomware-attacks"
    publisher: "Computer Weekly"
    publisherType: media
    reliability: R2
    publicationDate: "2024-12-04"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/microsoft-us-healthcare-sector-targeted-by-inc-ransomware-affiliate/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2024-09-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.computerweekly.com/news/366575658/Ransomware-gang-leaks-data-stolen-from-Scottish-NHS-board"
    publisher: "Computer Weekly"
    publisherType: media
    reliability: R2
    publicationDate: "2024-03-27"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.infosecurity-magazine.com/news-features/unmasking-safepay-ransomware-group"
    publisher: "Infosecurity Magazine"
    publisherType: media
    reliability: R2
    publicationDate: "2025-07-10"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

INC Ransom is a ransomware service that has operated since mid-2023. Its developers supply the malware, payment portal, and leak site. Affiliates break into networks, steal data, and encrypt systems, and the two sides split the proceeds. Hospitals and other health care providers are frequent victims.

Lynx, a ransomware brand that appeared in July 2024, shares much of INC's code. Researchers disagree on whether it is a rebrand or the work of buyers of the INC source code. U.S. agencies have named the two together.

Activity rose late in the year. Breachsense counted 66 victims posted in November, its highest monthly count of 2026 to that point, and 1,081 in total as of 2026-12-23. These are names on a leak site, so they reflect the group's claims. In November 2026 the United States announced the extradition from Italy of a man accused of working with INC and Lynx to extort hospitals and schools. The core operators have not been publicly identified.

## Notable Campaigns

### 2023 to 2024: Hospitals and Health Services

In March 2024 INC claimed to hold 3 TB of data from NHS Scotland. NHS Dumfries and Galloway, which had disclosed an attack on March 15, confirmed that clinical data on a small number of patients had been published. In September 2024 Microsoft said an affiliate it tracks as Vanilla Tempest was using INC against U.S. health care, after receiving access from a separate actor's Gootloader infections. That affiliate had earlier used BlackCat and [Rhysida](/threat-actors/rhysida/), among others. The Record also cites a 2024 attack on McLaren Health Care that INC claimed.

In November 2024 INC claimed an intrusion at Alder Hey Children's Hospital in Liverpool. The trust confirmed that criminals reached data through a digital gateway service shared with another Liverpool hospital. It said front-line services were running as usual.

### 2025: Retail, Government, and Tonga

- **Ahold Delhaize.** INC listed the supermarket company in April 2025 and claimed up to 6 TB of data. The company confirmed that files from its U.S. business were stolen in a November 2024 attack.
- **Tonga's Ministry of Health.** Ransomware hit the ministry on 2025-06-15 and disrupted national health services. INC claimed the attack on June 26. The incident appears in a joint advisory by Australia, New Zealand, and Tonga.
- **Pennsylvania Office of Attorney General.** An August 2025 attack disrupted the office's website, email, and phones for about three weeks. The office confirmed ransomware and possible access to Social Security numbers and medical details, and said it paid no ransom. INC claimed 5.7 TB.

### 2026: Bought Access and Edge Device Flaws

- **FortiBleed.** On 2026-10-06 the FBI and U.S. Secret Service said access brokers behind the [FortiBleed campaign](/campaigns/fortibleed-fortigate-credential-harvesting-campaign-2026/) had supplied ransomware affiliates, including INC/Lynx. SOCRadar earlier found one operator logged into the negotiation panels of both brands.
- **SonicWall SMA 1000.** In July 2026 Rapid7 linked INC to intrusions that exploited [CVE-2026-15409](/zero-days/sonicwall-sma1000-cve-2026-15409/) and CVE-2026-15410. It said ransomware was deployed in one active case, according to Dark Reading. The linked page covers earlier use by an actor not tied to any known group.
- **Palo Alto Networks PAN-OS.** In October 2026 Unit 42 reported attempts by INC and [Qilin](/threat-actors/qilin/) to exploit [CVE-2026-0257](/zero-days/palo-alto-networks-pan-os-cve-2026-0257/). It attributed no specific later activity to INC.

### December 2026: Douglas County, Nebraska

On 2026-12-22 INC listed Douglas County on its leak site with a seven-day countdown. The same day, the county and the City of Omaha confirmed ransomware and data theft. Officials did not name a group, and The Reader found no published samples as of December 23. The [NemesIIS page](/campaigns/nemesiis-iis-aspnet-mass-exploitation-2026/) covers the attack and how the intruders got in.

## Technical Capabilities

**Getting in.** The March 2026 advisory lists stolen or purchased credentials, unpatched internet-facing devices, VPN logins without multifactor authentication, and spearphishing. Acronis names these exploited flaws:

- Citrix NetScaler: CVE-2023-3519 and CVE-2025-5777
- Fortinet FortiClient EMS: CVE-2023-48788
- SimpleHelp: CVE-2024-57727

**Inside the network.** Affiliates use RDP, PsExec, network scanners, and remote access programs such as AnyDesk and ScreenConnect. Acronis found a modified script that extracts credentials from Veeam backup servers, and a tool that loads vulnerable drivers to shut down security software.

**Data theft.** Files are packed with 7-Zip or WinRAR and copied out with Rclone or MegaSync. In one case Sophos studied, more than 70 GB left the network before the encryptor ran on over 500 systems.

**Encryption.** There are versions for Windows and for Linux and VMware ESXi. Acronis says both have been rewritten in Rust. The malware uses multithreading and partial encryption for speed, and the Linux version can shut down virtual machines first. Files receive an .INC extension. The Windows version leaves notes named INC-README, changes the wallpaper, and prints the demand on network printers.

### Who gets listed

As of 2026-12-23 Breachsense had recorded 499 INC victims in the previous 12 months, 102 of them in the last 30 days. Manufacturing, health care, and legal services were the most common sectors, and the United States the most common country. Trackers differ: The Hacker News cited 830 from ransomware.live in June 2026, when Acronis said more than 800. Between July 2024 and December 2025, 11 INC incidents were reported to Australian authorities, a count that rests on reports and not on leak site posts.

### Defensive priorities

- Require phishing-resistant multifactor authentication on VPNs and administrator accounts.
- Patch NetScaler, FortiClient EMS, SonicWall, PAN-OS, and remote support systems first. After a compromise, end active sessions and reset credentials as well.
- Limit remote access and remote management tools to approved ones, and alert on any others.
- Isolate Veeam and other backup servers, protect their credentials, and test offline or immutable copies.
- Watch for internal scanning, new drivers, mass file copying, and Rclone or MegaSync traffic.

## Attribution

### The 8-Digits Team case

On 2026-11-16 the U.S. Department of Justice announced that Roman Khlynovskiy, a 43-year-old Kazakh national, had been extradited from Italy and had appeared in federal court in Knoxville, Tennessee. BleepingComputer reports an arrest in Italy in July 2025. The indictment alleges membership in the "8-Digits Team," a group affiliated with INC and Lynx that targeted victims in at least six states, including hospitals and schools.

The charges are conspiracy to commit computer fraud and identity theft, wire fraud conspiracy, extortion involving computers, money laundering conspiracy, and threats to disclose intimate images. The department says the alleged conspiracy led to more than $500 million in ransom demands, and that its members claimed to hold more than 70 million health records. The announcement gives no figure for payments. Trial is set for 2027-01-19, according to the U.S. attorney's office in Knoxville. These are allegations, and the defendant is presumed innocent.

### INC and Lynx

A forum user called "salfetka" offered INC's source code for $300,000 in 2024. Acronis dates the listing to May, while Unit 42 says the code was for sale as early as March. Lynx appeared that July. Unit 42 found that about 48% of the functions in an INC sample also appear in a Lynx sample, or 70.8% when only functions common to both families are counted, and called Lynx a rebrand. Acronis links both Lynx and a later family, Sinobi, to INC through code overlap.

INC did not disappear, however. Breachsense still counts the two leak sites separately. Its most recent Lynx victim dates from 2026-08-31, with none in the 30 days before December 23, while INC's numbers climbed. The sources reviewed do not explain the difference.

### Structure and location

In 2024 Sophos, which tracks INC as GOLD IONIC, judged it to be a closed group without affiliates. Later evidence points the other way: Microsoft described an affiliate that September, and the Australian, New Zealand, and Tongan agencies call it ransomware-as-a-service.

Sophos and Acronis both note an absence of victims in former Soviet states. Both read this as a sign that the operators are based in that region, which is an inference and not proof. The March 2026 advisory says a Russia-based cybercriminal controlled the servers used for data theft in the Tonga case, but it does not say where INC's own operators are. A researcher quoted by Infosecurity Magazine suggested that INC, Lynx, and [SafePay](/threat-actors/safepay/) could be working as a trio; no government source reviewed supports this. The country field stays at Unknown.

## MITRE ATT&CK Profile

### Resource Development and Initial Access

T1650 (Acquire Access), T1190 (Exploit Public-Facing Application), T1133 (External Remote Services), T1078 (Valid Accounts), and T1566 (Phishing) reflect the range of routes that affiliates use or buy.

### Persistence, Privilege Escalation, and Defense Impairment

T1136 (Create Account), T1068 (Exploitation for Privilege Escalation), and T1685 (Disable or Modify Tools): vulnerable drivers provide privileges and help stop security software.

### Credential Access, Discovery, and Lateral Movement

T1003 (OS Credential Dumping), T1046 (Network Service Discovery), T1021.001 (Remote Desktop Protocol), and T1570 (Lateral Tool Transfer) cover the spread through a network.

### Collection, Command and Control, and Exfiltration

T1560.001 (Archive via Utility), T1219 (Remote Access Tools), and T1537 (Transfer Data to Cloud Account): data is archived and sent to cloud storage.

### Impact

T1486 (Data Encrypted for Impact) and T1657 (Financial Theft): systems are encrypted and victims pressed to pay.

## Sources & References

- [U.S. Department of Justice: Alleged Member of “8-Digits Team” Ransomware Group Extradited from Italy for Role in Major Data Extortion Campaign Against U.S. Hospitals, Healthcare Entities, and Schools](https://www.justice.gov/opa/pr/alleged-member-8-digits-team-ransomware-group-extradited-italy-role-major-data-extortion) — U.S. Department of Justice, 2026-11-16
- [U.S. Department of Justice: Alleged Member of “8-Digits Team” Ransomware Group Extradited from Italy (Eastern District of Tennessee)](https://www.justice.gov/usao-edtn/pr/alleged-member-8-digits-team-ransomware-group-extradited-italy-role-major-data) — U.S. Department of Justice, 2026-11-16
- [FBI and U.S. Secret Service: FortiBleed Operations Continue Targeting Exposed Systems Leading to Reports of Lockouts](https://www.ic3.gov/CSA/2026/261006.pdf) — FBI and U.S. Secret Service, 2026-10-06
- [New Zealand National Cyber Security Centre: INC Ransom Affiliate Model Enabling Targeting of Critical Networks](https://www.ncsc.govt.nz/assets/guidance/Documents/INC-Ransom-Affiliate-Model-Enabling-Targeting-of-Critical-Networks.pdf) — New Zealand National Cyber Security Centre, 2026-03-06
- [MITRE ATT&CK: INC Ransom, GOLD IONIC, Group G1032](https://attack.mitre.org/groups/G1032) — MITRE ATT&CK, 2026-07-31
- [Acronis: From emerging threat to top-tier ransomware-as-a-service: The evolution of INC ransomware](https://www.acronis.com/en/tru/posts/from-emerging-threat-to-top-tier-ransomware-as-a-service-the-evolution-of-inc-ransomware/) — Acronis, 2026-06-17
- [Palo Alto Networks Unit 42: Lynx Ransomware: A Rebranding of INC Ransomware](https://unit42.paloaltonetworks.com/inc-ransomware-rebrand-to-lynx/) — Palo Alto Networks Unit 42, 2024-10-10
- [Palo Alto Networks Unit 42: Active Exploitation of May 2026 PAN-OS CVE-2026-0257 (Updated October 20)](https://unit42.paloaltonetworks.com/active-exploitation-of-pan-os-cve-2026-0257/) — Palo Alto Networks Unit 42, 2026-10-26
- [Sophos: GOLD IONIC Deploys INC Ransomware](https://www.sophos.com/en-us/blog/gold-ionic-deploys-inc-ransomware) — Sophos, 2024-04-15
- [SOCRadar: SOCRadar Links FortiBleed Campaign to INC and Lynx Ransomware Operations](https://socradar.io/blog/fortibleed-inc-lynx-ransomware-link/) — SOCRadar, 2026-07-01
- [Breachsense: INC Ransom Ransomware: Victims and Activity](https://www.breachsense.com/ransomware-groups/inc-ransom/) — Breachsense, 2026-12-23
- [Breachsense: Lynx Ransomware: Victims and Activity](https://www.breachsense.com/ransomware-groups/lynx/) — Breachsense, 2026-12-23
- [Breachsense: November 2026 Ransomware Report: 977 Victims, 78 Groups](https://www.breachsense.com/ransomware-reports/november-2026/) — Breachsense, 2026-12-01
- [The Reader: Ransomware group takes credit for cyberattack on Omaha city, county systems](https://thereader.com/2026/12/23/ransomware-group-takes-credit-for-cyberattack-on-omaha-city-county-systems/) — The Reader, 2026-12-23
- [BleepingComputer: Ransomware affiliate suspect extradited to US, faces 27 years in prison](https://bleepingcomputer.com/news/security/alleged-inc-lynx-ransomware-affiliate-extradited-to-us-faces-27-years-in-prison) — BleepingComputer, 2026-11-17
- [The Record: Kazakh ransomware hacking suspect extradited from Italy](https://therecord.media/kazakh-suspected-extradited-charges-8-digits-team-inc-lynx) — The Record, 2026-11-17
- [The Hacker News: INC Ransomware Emerges as Major RaaS Threat in 2026 with 830+ Victims Since 2023](https://thehackernews.com/2026/06/inc-ransomware-claims-830-victims-since.html) — The Hacker News, 2026-06-18
- [Dark Reading: Inc Ransomware Exploits SonicWall SMA Zero-Days](https://www.darkreading.com/vulnerabilities-threats/inc-ransomware-exploits-sonicwall-sma-zero-days) — Dark Reading, 2026-07-17
- [SecurityWeek: Pennsylvania Attorney General Confirms Data Breach After Ransomware Attack](https://www.securityweek.com/pennsylvania-attorney-general-confirms-data-breach-after-ransomware-attack/) — SecurityWeek, 2025-11-18
- [Grocery Dive: Ahold Delhaize confirms data stolen after threat group claims credit for November attack](https://www.grocerydive.com/news/ahold-delhaize-confirms-data-stolen-cybersecurity-threat-group/745727/) — Grocery Dive, 2025-04-17
- [Computer Weekly: Shared digital gateway was source of three NHS ransomware attacks](https://www.computerweekly.com/news/366616832/Shared-digital-gateway-was-source-of-three-NHS-ransomware-attacks) — Computer Weekly, 2024-12-04
- [SecurityWeek: Microsoft: US Healthcare Sector Targeted by INC Ransomware Affiliate](https://www.securityweek.com/microsoft-us-healthcare-sector-targeted-by-inc-ransomware-affiliate/) — SecurityWeek, 2024-09-19
- [Computer Weekly: Ransomware gang leaks data stolen from Scottish NHS board](https://www.computerweekly.com/news/366575658/Ransomware-gang-leaks-data-stolen-from-Scottish-NHS-board) — Computer Weekly, 2024-03-27
- [Infosecurity Magazine: Unmasking the SafePay Ransomware Group](https://www.infosecurity-magazine.com/news-features/unmasking-safepay-ransomware-group) — Infosecurity Magazine, 2025-07-10
