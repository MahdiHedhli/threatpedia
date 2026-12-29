---
name: "Hafnium"
aliases:
  - "HAFNIUM"
  - "Silk Typhoon"
  - "Murky Panda"
  - "Operation Exchange Marauder"
affiliation: "China (Ministry of State Security, per the U.S. government)"
motivation: "Espionage"
status: active
country: "China"
firstSeen: "2020"
lastSeen: "2025"
targetSectors:
  - "Government"
  - "Law"
  - "Higher Education"
  - "Healthcare"
  - "Infectious Disease Research"
  - "Defense Contractors"
  - "Non-Governmental Organizations"
  - "Policy and Think Tanks"
  - "IT Services"
  - "Energy"
targetGeographies:
  - "United States"
  - "North America"
tools:
  - "China Chopper"
  - "ASPXSpy"
  - "Covenant"
  - "PowerCat"
  - "Nishang"
  - "Impacket"
  - "Tarrask"
mitreMappings:
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft described zero-day attacks on Exchange Server in 2021 and on Ivanti VPN devices in January 2025."
  - techniqueId: "T1199"
    techniqueName: "Trusted Relationship"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft described stolen API keys from IT and cloud suppliers used to reach those suppliers' customers."
  - techniqueId: "T1110.003"
    techniqueName: "Password Spraying"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "CrowdStrike reported password spraying against more than 340 organizations, most of them in the United States."
  - techniqueId: "T1505.003"
    techniqueName: "Web Shell"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft described ASP web shells installed on compromised Exchange servers."
  - techniqueId: "T1003.001"
    techniqueName: "LSASS Memory"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft described Procdump used to copy LSASS process memory."
  - techniqueId: "T1059.001"
    techniqueName: "PowerShell"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft described Exchange PowerShell tools, Nishang, and PowerCat in the 2021 attacks."
  - techniqueId: "T1114.002"
    techniqueName: "Remote Email Collection"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft described email taken through Microsoft Graph and Exchange Web Services."
  - techniqueId: "T1560.001"
    techniqueName: "Archive via Utility"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft described stolen data packed with 7-Zip."
  - techniqueId: "T1567.002"
    techniqueName: "Exfiltration to Cloud Storage"
    tactic: "Exfiltration"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft said data was typically sent to file-sharing sites such as MEGA."
attributionConfidence: A1
attributionRationale: "In July 2021 the U.S. government attributed the Exchange Server attacks to actors affiliated with China's Ministry of State Security. A U.S. indictment unsealed in July 2025 alleges that officers of the ministry's Shanghai bureau directed one of the hackers. Microsoft assesses that the group is state-sponsored and operates from China."
reviewStatus: "draft_ai"
generatedBy: "dangermouse-bot"
generatedDate: 2026-05-12
tags:
  - "china"
  - "espionage"
  - "exchange-server"
  - "proxylogon"
  - "silk-typhoon"
  - "supply-chain"
  - "web-shell"
sources:
  - url: "https://attack.mitre.org/groups/G0125/"
    publisher: "MITRE ATT&CK"
    publisherType: research
    reliability: R1
    publicationDate: "2026-07-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://learn.microsoft.com/en-us/defender-xdr/microsoft-threat-actor-naming"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.microsoft.com/en-us/security/blog/2025/03/05/silk-typhoon-targeting-it-supply-chain/"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-03-05"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.microsoft.com/en-us/security/blog/2021/03/02/hafnium-targeting-exchange-servers/"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2021-03-02"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.cisa.gov/news-events/cybersecurity-advisories/aa21-062a"
    publisher: "CISA"
    publisherType: government
    reliability: R1
    publicationDate: "2021-03-03"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/opa/pr/prolific-chinese-state-sponsored-contract-hacker-extradited-italy"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2026-04-27"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://justice.gov/opa/pr/justice-department-announces-arrest-prolific-chinese-state-sponsored-contract-hacker"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2025-07-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/opa/pr/justice-department-charges-12-chinese-contract-hackers-and-law-enforcement-officers-global"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2025-03-05"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.crowdstrike.com/en-us/blog/crowdstrike-2026-technology-threat-landscape-report/"
    publisher: "CrowdStrike"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-06-09"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.crowdstrike.com/en-us/blog/crowdstrike-2026-legal-threat-landscape-report/"
    publisher: "CrowdStrike"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-28"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cyberscoop.com/crowdstrike-silk-typhoon-murky-panda-china-espionage/"
    publisher: "CyberScoop"
    publisherType: media
    reliability: R2
    publicationDate: "2025-08-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/brickstorm-espionage-campaign"
    publisher: "Google"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-09-24"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

Hafnium is the Chinese state-linked espionage group behind the first wave of attacks on Microsoft Exchange servers in early 2021. Microsoft now calls it Silk Typhoon, and CrowdStrike calls it Murky Panda. The newest dated activity found in public reports is from 2025.

The group has moved well beyond Exchange. Microsoft reported in March 2025 that it was breaking into IT suppliers and using their access to reach customers. CrowdStrike reported in June 2026 that it had sprayed passwords against more than 340 organizations, most of them in the United States.

The U.S. government attributed the Exchange attacks to actors tied to China's Ministry of State Security (MSS). One alleged participant, Xu Zewei, was arrested in Italy in July 2025 and brought to the United States in April 2026. He is charged, not convicted.

## Notable Campaigns

### 2020-2021 — COVID-19 Research

U.S. prosecutors allege that Xu and a co-defendant, Zhang Yu, broke into American universities from February 2020 to steal research on COVID-19. They say an officer of the MSS's Shanghai bureau told Xu which researchers' mailboxes to target.

### 2021 — Exchange Server Zero-Days

On March 2, 2021, Microsoft disclosed that the group was using four unpatched flaws in on-premises Exchange Server: CVE-2021-26855, CVE-2021-26857, CVE-2021-26858, and CVE-2021-27065. Targets included law firms, universities, defense contractors, think tanks, nongovernmental organizations, and infectious disease researchers.

Other groups soon attacked the same flaws, so a server compromised in 2021 was not necessarily a Hafnium victim. The [2021 Exchange campaign](/campaigns/hafnium-exchange-server-exploitation-campaign-2021/) is described separately.

### 2024-2025 — IT Suppliers and Their Customers

From late 2024, Microsoft saw the group steal API keys and passwords from companies that manage privileged access, cloud applications, and cloud data. It then used them to enter customers' systems. In January 2025 it exploited CVE-2025-0282, a zero-day flaw in Ivanti Connect Secure VPN devices.

### 2025 — Password Spraying and Cloud Access

CrowdStrike said in August 2025 that activity had risen since late spring, with government, technology, legal, and professional services targets in North America. The intruders abused the rights that cloud service providers hold over their customers' accounts. CrowdStrike later described a password-spraying campaign against more than 340 organizations and said the legal sector was hit hardest. It gives no exact dates, but the periods its reports cover point to the months before September 2025.

## Technical Capabilities

**Internet-facing flaws.** Besides Exchange and Ivanti, Microsoft lists CVE-2024-3400 in Palo Alto Networks firewalls and CVE-2023-3519 in Citrix NetScaler.

**Exchange attacks.** The first flaw let an attacker act as the Exchange server. The others allowed code execution or file writes. The attackers installed web shells, copied passwords from memory with Procdump, exported mailboxes, packed data with 7-Zip, and usually sent it to file-sharing sites such as MEGA.

**Cloud accounts.** More recently, the group has added its own passwords to applications that a victim already trusts, or created new ones with ordinary-sounding names. It uses them to copy email, OneDrive, and SharePoint data.

**Hiding.** The group routes traffic through compromised Cyberoam, Zyxel, and QNAP devices.

**Defense.** Microsoft advises patching internet-facing devices and then ending active sessions, because a patch does not remove an intruder. It also recommends reviewing service principals and application permissions, removing unneeded Exchange Web Services rights, enforcing multifactor authentication, and keeping on-premises service accounts out of cloud administration.

## Attribution

Microsoft assessed with high confidence in 2021 that the group was state-sponsored and operated from China. On July 19, 2021, the U.S. government attributed the Exchange activity to actors affiliated with the MSS.

**Xu Zewei.** A nine-count indictment in the Southern District of Texas was unsealed in July 2025. It alleges that Xu worked for Shanghai Powerock Network and was directed by the MSS's Shanghai State Security Bureau. Xu first appeared in federal court in Houston on April 27, 2026. No trial result or plea was found as of December 24, 2026. **Zhang Yu** was still at large at the time of the April 2026 announcement. Both are presumed innocent unless proven guilty.

**Names that may not match.** MITRE ATT&CK also lists Operation Exchange Marauder, which refers to the 2021 Exchange attacks. In March 2025 the Justice Department listed Silk Typhoon and UNC5221 among the names for [APT27](/threat-actors/apt27/) when it announced charges against two other men, Yin Kecheng and Zhou Shuai. Microsoft's naming guide lists only Hafnium, Murky Panda, and "timmy" under Silk Typhoon. Google said in September 2025 that it does not consider UNC5221 and Silk Typhoon to be the same.

**Correction, December 24, 2026.** Earlier versions of this page said the group had no known activity after 2021 and did not mention the name Silk Typhoon or the U.S. criminal case. They also said the Exchange offline address book was used to pack up stolen data. Microsoft says only that the attackers downloaded it.

## MITRE ATT&CK Profile

**Initial Access**: Flaws in internet-facing systems (T1190) and access held by suppliers (T1199).

**Execution**: PowerShell (T1059.001).

**Persistence**: Web shells (T1505.003).

**Credential Access**: Password spraying (T1110.003) and LSASS memory dumps (T1003.001).

**Collection**: Email taken from servers and cloud accounts (T1114.002), packed with 7-Zip (T1560.001).

**Exfiltration**: File-sharing sites (T1567.002).

## Sources & References

- [MITRE ATT&CK: HAFNIUM](https://attack.mitre.org/groups/G0125/) — MITRE ATT&CK, 2026-07-31
- [Microsoft: How Microsoft names threat actors](https://learn.microsoft.com/en-us/defender-xdr/microsoft-threat-actor-naming) — Microsoft, 2026-11-12
- [Microsoft: Silk Typhoon targeting IT supply chain](https://www.microsoft.com/en-us/security/blog/2025/03/05/silk-typhoon-targeting-it-supply-chain/) — Microsoft, 2025-03-05
- [Microsoft: HAFNIUM targeting Exchange Servers with 0-day exploits](https://www.microsoft.com/en-us/security/blog/2021/03/02/hafnium-targeting-exchange-servers/) — Microsoft, 2021-03-02
- [CISA: Mitigate Microsoft Exchange Server Vulnerabilities](https://www.cisa.gov/news-events/cybersecurity-advisories/aa21-062a) — CISA, 2021-03-03
- [U.S. Department of Justice: Prolific Chinese State-Sponsored Contract Hacker Extradited from Italy](https://www.justice.gov/opa/pr/prolific-chinese-state-sponsored-contract-hacker-extradited-italy) — U.S. Department of Justice, 2026-04-27
- [U.S. Department of Justice: Justice Department Announces Arrest of Prolific Chinese State-Sponsored Contract Hacker](https://justice.gov/opa/pr/justice-department-announces-arrest-prolific-chinese-state-sponsored-contract-hacker) — U.S. Department of Justice, 2025-07-08
- [U.S. Department of Justice: Justice Department Charges 12 Chinese Contract Hackers and Law Enforcement Officers in Global Computer Intrusion Campaigns](https://www.justice.gov/opa/pr/justice-department-charges-12-chinese-contract-hackers-and-law-enforcement-officers-global) — U.S. Department of Justice, 2025-03-05
- [CrowdStrike: CrowdStrike 2026 Technology Threat Landscape Report: China's Ambitions Fuel Attacks](https://www.crowdstrike.com/en-us/blog/crowdstrike-2026-technology-threat-landscape-report/) — CrowdStrike, 2026-06-09
- [CrowdStrike: CrowdStrike 2026 Legal Threat Landscape Report: eCrime Leads Attacks, China Activity Intensifies](https://www.crowdstrike.com/en-us/blog/crowdstrike-2026-legal-threat-landscape-report/) — CrowdStrike, 2026-10-28
- [CyberScoop: CrowdStrike warns of uptick in Silk Typhoon attacks this summer](https://cyberscoop.com/crowdstrike-silk-typhoon-murky-panda-china-espionage/) — CyberScoop, 2025-08-21
- [Google: Another BRICKSTORM: Stealthy Backdoor Enabling Espionage into Tech and Legal Sectors](https://cloud.google.com/blog/topics/threat-intelligence/brickstorm-espionage-campaign) — Google, 2025-09-24
