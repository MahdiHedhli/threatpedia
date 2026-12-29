---
name: "Akira"
aliases:
  - "Akira ransomware"
  - "GOLD SAHARA"
  - "PUNK SPIDER"
  - "Howling Scorpius"
  - "Storm-1567"
affiliation: "Cybercriminal"
motivation: "Financial"
status: active
country: "Russia"
firstSeen: "2023"
lastSeen: "2026"
targetSectors:
  - "Manufacturing"
  - "Education"
  - "Information Technology"
  - "Healthcare"
  - "Financial Services"
  - "Government"
targetGeographies:
  - "North America"
  - "Europe"
  - "Asia"
  - "Australia"
tools:
  - "Akira"
  - "Akira_v2"
  - "Megazord"
  - "Rclone"
  - "AnyDesk"
  - "LogMeIn"
  - "PuTTY"
  - "AdFind"
  - "LaZagne"
  - "Mimikatz"
  - "PsExec"
  - "Ngrok"
  - "SystemBC"
  - "POORTRY"
  - "STONESTOP"
  - "SharpDomainSpray"
mitreMappings:
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The FBI, CISA, and MITRE describe Akira use of valid credentials, including VPN accounts, for initial access."
  - techniqueId: "T1133"
    techniqueName: "External Remote Services"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory and MITRE describe entry through VPN services, and the advisory names SonicWall products."
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory lists known vulnerabilities used by Akira, including flaws in Cisco and SonicWall products and in backup and virtualization software."
  - techniqueId: "T1110.003"
    techniqueName: "Password Spraying"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory lists SharpDomainSpray as a password spraying tool used by Akira actors."
  - techniqueId: "T1059.001"
    techniqueName: "PowerShell"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE reports PowerShell scripts used for credential harvesting and privilege escalation."
  - techniqueId: "T1685"
    techniqueName: "Disable or Modify Tools"
    tactic: "Defense Impairment"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory describes POORTRY and its loader STONESTOP, used to load a vulnerable driver; MITRE maps the disabling of security tools."
  - techniqueId: "T1021.001"
    techniqueName: "Remote Desktop Protocol"
    tactic: "Lateral Movement"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory and MITRE report RDP use for lateral movement."
  - techniqueId: "T1560.001"
    techniqueName: "Archive via Utility"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE reports use of WinRAR to archive data before exfiltration."
  - techniqueId: "T1572"
    techniqueName: "Protocol Tunneling"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory reports encrypted tunnels made with Ngrok for command and control and exfiltration."
  - techniqueId: "T1219"
    techniqueName: "Remote Access Tools"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE and the joint advisory report use of AnyDesk, and the advisory adds LogMeIn."
  - techniqueId: "T1567.002"
    techniqueName: "Exfiltration to Cloud Storage"
    tactic: "Exfiltration"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE reports exfiltration with Rclone."
  - techniqueId: "T1486"
    techniqueName: "Data Encrypted for Impact"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Akira variants encrypt Windows, Linux, VMware ESXi, and Nutanix AHV systems."
  - techniqueId: "T1490"
    techniqueName: "Inhibit System Recovery"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory reports that the actors delete Volume Shadow Copies on Windows systems."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE and the joint advisory describe double extortion, with stolen data used as added pressure to pay."
attributionConfidence: A1
attributionRationale: "The U.S. Justice Department says court filings describe a Russia-based group led by former Conti leaders, and an FBI affidavit ties many of the people behind Akira to the earlier Karakurt brand. The grade covers that criminal lineage. No source reviewed claims state direction, and the suspect arrested in Romania in December 2026 has not been convicted."
reviewStatus: "draft_ai"
generatedBy: "kernel-k"
generatedDate: 2026-05-06
tags:
  - "ransomware"
  - "akira"
  - "extortion"
  - "vpn"
  - "ransomware-as-a-service"
  - "conti-lineage"
  - "operation-dystopia"
  - "law-enforcement-action"
sources:
  - url: "https://www.justice.gov/opa/pr/us-and-foreign-partners-disrupt-one-worlds-largest-ransomware-networks"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/sites/default/files/2026-12/akira_interserver_warrant.pdf"
    publisher: "U.S. District Court for the District of Idaho"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.eurojust.europa.eu/news/targeted-action-against-akira-global-ransomware-threat"
    publisher: "Eurojust"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.europol.europa.eu/media-press/newsroom/news/ransomware-group-akira-targeted-in-global-operation"
    publisher: "Europol"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/opa/pr/member-prolific-russian-ransomware-group-sentenced-prison"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2026-05-04"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.ic3.gov/CSA/2025/251113.pdf"
    publisher: "FBI and CISA"
    publisherType: government
    reliability: R1
    publicationDate: "2025-11-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.cisa.gov/news-events/cybersecurity-advisories/aa24-109a"
    publisher: "CISA"
    publisherType: government
    reliability: R1
    publicationDate: "2024-04-18"
    accessDate: "2026-05-06"
    archived: false
  - url: "https://attack.mitre.org/groups/G1024/"
    publisher: "MITRE ATT&CK"
    publisherType: research
    reliability: R1
    publicationDate: "2026-07-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://arcticwolf.com/resources/blog/smash-and-grab-aggressive-akira-campaign-targets-sonicwall-vpns/"
    publisher: "Arctic Wolf"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-09-26"
    accessDate: "2026-05-06"
    archived: false
  - url: "https://www.sentinelone.com/anthology/akira/"
    publisher: "SentinelOne"
    publisherType: vendor
    reliability: R2
    publicationDate: "2025-09-17"
    accessDate: "2026-05-06"
    archived: false
  - url: "https://www.cyfirma.com/research/ransom-watch-tracking-ransomware-november-2026/"
    publisher: "CYFIRMA"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-12-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.dexpose.io/weekly-threat-report-w50/"
    publisher: "DeXpose"
    publisherType: vendor
    reliability: R3
    publicationDate: "2026-12-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/akira-ransomware-disrupted-bulletproof-hosting-provider-arrested/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-15"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/akira-ransomware-disrupted-in-global-takedown-of-300-servers-domains/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://agerpres.ro/justitie/2026/12/14/lider-al-gruparii-akira-specializata-in-atacuri-ransomware-la-nivel-mondial-prins-in-romania--1622261"
    publisher: "AGERPRES"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://spotmedia.ro/stiri/eveniment/ancheta-la-nivel-global-pentru-destructurarea-gruparii-cibernetice-akira-un-suspect-ucrainean-a-fost-arestat-in-romania"
    publisher: "SpotMedia"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-14"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

Akira is a financially motivated ransomware operation active since March or April 2023. Its operators steal data, encrypt systems, and threaten to publish what they took. The FBI had confirmed about 1,830 attacks in the United States as of December 2026 and estimates that U.S. victims paid roughly $400 million.

On December 9, 2026, authorities in Europe, North America, and Asia moved against the group's infrastructure in an effort the FBI calls Operation Dystopia. They seized or disrupted more than 300 servers and domains and arrested one suspect in Romania. The results were announced on December 14. The action did not shut the group down: BleepingComputer and SecurityWeek reported on December 14 and 15 that its leak site was still running, and DeXpose recorded new victim listings on December 14 and 15.

The U.S. Justice Department says court filings describe a Russia-based organization led by former leaders of [Conti](/threat-actors/conti/).

## Notable Campaigns

### 2023: Emergence

MITRE dates Akira activity from March 2023, and U.S. court documents from about April 2023. The U.S. investigation began when a company in Idaho reported an attack in April 2023. Early payloads targeted Windows and added the `.akira` extension to encrypted files. Versions for Linux and VMware ESXi followed, including Megazord and Akira_v2.

### 2024: Joint Government Advisory

In April 2024 the FBI, CISA, Europol's European Cybercrime Centre, and the Dutch NCSC published a joint advisory on Akira. It described entry through VPN services without multifactor authentication, known Cisco vulnerabilities, phishing, and valid accounts.

### 2025: SonicWall VPNs and Nutanix

Arctic Wolf reported a surge of Akira intrusions through SonicWall SSL VPN access in 2025, some of which reached ransomware deployment within an hour. It assessed that some of the logins may have used credentials exposed earlier through CVE-2024-40766.

The joint advisory was updated on November 13, 2025. It added that Akira had encrypted Nutanix AHV virtual machine disks for the first time in a June 2025 incident, and that in some cases data left the network just over two hours after the first access. It put the proceeds claimed by the group at about $244.17 million as of late September 2025.

### 2026: Activity Before the Takedown

CYFIRMA counted 34 victims attributed to Akira in October 2026 and 32 in November, 21 of the latter in the United States. The group fell from fourth to ninth place in its monthly ranking.

### December 2026: Operation Dystopia

Eurojust says the case was opened there about three years earlier at Sweden's initiative. The Justice Department and Eurojust list these results:

- More than 300 servers and domains seized or disrupted, and more than 750 servers imaged.
- More than 600 abuse notices sent to internet providers.
- More than 1,650 victims notified, over 1,000 of them in the United States. The Justice Department says dozens of U.S. victims avoided encryption as a result of notices that began in November 2025.
- Cryptocurrency and cash seized. Eurojust gives more than EUR 3 million in total, and the Justice Department about $3 million in the stablecoin USDT.
- One arrest in Romania.

The Justice Department describes the arrested person as a suspected provider of bulletproof hosting, meaning servers rented out with little regard for abuse complaints. A statement by Romanian organized crime prosecutors (DIICOT), as carried by SpotMedia and the news agency AGERPRES, describes a 25-year-old Ukrainian citizen who allegedly joined in August 2025, kept the group's infrastructure running, and received about $15,000 a month. SecurityWeek gives the same age, nationality, and payment. The person was held on a Swiss warrant, and on December 10 the Bucharest Court of Appeal ordered provisional arrest pending extradition. The statements and reports reviewed do not name the suspect, and the claims have not been tested in court.

Published totals do not line up:

| Measure | Figure | Source |
|---|---|---|
| Attacks confirmed in the United States | About 1,830 | FBI, December 2026 |
| Victims worldwide | More than 12,000 | Eurojust |
| Ransom paid by U.S. victims | About $400 million | FBI, December 2026 |
| Losses worldwide | More than EUR 355 million | Eurojust |
| Ransom since September 2025 | More than EUR 224 million | Eurojust |

BleepingComputer reports the EUR 355 million (about $387 million) as ransom payments, and SpotMedia's account of the Romanian statement uses the same dollar figure for ransom, while Eurojust calls the amount losses. The FBI estimate leaves out attacks attributed to earlier brands. No source reviewed reconciles the worldwide figure with the higher U.S. estimate. The number of countries also differs: Eurojust says 12, while the U.S. list adds Singapore, which makes 13.

## Technical Capabilities

**Initial access.** The joint advisory describes stolen VPN credentials, password guessing and spraying against VPN and SSH services, and known vulnerabilities. Those include CVE-2020-3259 and CVE-2023-20269 in Cisco products, CVE-2024-40766 in SonicWall products, CVE-2023-27532 and CVE-2024-40711 in Veeam Backup & Replication, and CVE-2024-37085 in VMware ESXi. In some incidents the actors came in over SSH by exploiting a router's IP address.

**Inside the network.** Reported tools include AdFind for directory discovery, Mimikatz and LaZagne for credentials, and PsExec and RDP for moving between systems. AnyDesk and LogMeIn provide remote access, SystemBC works as a remote access trojan and proxy, and Ngrok provides tunnels. The actors have used POORTRY, installed by a loader named STONESTOP, to abuse a vulnerable driver against security software. MITRE also records the deletion of administrator accounts before encryption.

**Theft and encryption.** Data is packed with WinRAR and sent out with tools such as Rclone. Encrypted files receive the `.akira` or `.powerranges` extension, and Akira_v2 can also use `.akiranew` or `.aki`. The advisory says Megazord has probably been out of use since 2024.

**Negotiation and infrastructure.** An FBI affidavit from December 2026 says victims are directed to a chat room on the Tor network and usually pay in Bitcoin. It describes many servers, each with its own purpose, some kept only briefly and often paid for with ransom money. Investigators traced such payments to server providers. Eurojust adds that the group presses victims through emails, phone calls, and pressure on employees.

## Attribution

U.S. officials now describe Akira as a new brand for an older organization. The Justice Department says earlier names in its ransom notes include Conti, Karakurt, Royal, TommyLeaks, and SchoolBoys Ransomware. Filings in a related case describe a hierarchy with specialized teams, companies in Russia, Europe, and the United States used as cover, and members who had been Russian law enforcement officers. The FBI affidavit is more careful about individuals. It says many of the people behind Akira worked under the Karakurt brand and have been associated with Conti, Royal, and LockBit in various ways. The joint advisory of November 2025 said only that Akira may have connections to Conti.

One person with ties to the organization has been convicted. Deniss Zolotarjovs, a Latvian national who lived in Moscow, negotiated for the group under the Karakurt brand. In a case prosecuted in the Southern District of Ohio, he pleaded guilty to conspiracy to commit money laundering and wire fraud and was sentenced on May 4, 2026 to 102 months in prison. His active role ran from about June 2021 to August 2023, and the Justice Department lists Akira among the brands the organization has used.

Royal also appears in official accounts of the [BlackSuit](/threat-actors/blacksuit-royal-lineage/) line, which was the subject of the German-led Operation Checkmate. The sources do not explain how the two relate.

U.S. filings allege that leaders paid bribes to exempt members from military service and avoided Russian taxes. None of the sources says that the Russian state directs the group.

## MITRE ATT&CK Profile

T1078 - Valid Accounts: The FBI, CISA, and MITRE describe Akira use of valid credentials, including VPN accounts, for initial access.

T1133 - External Remote Services: The joint advisory and MITRE describe entry through VPN services, and the advisory names SonicWall products.

T1190 - Exploit Public-Facing Application: The joint advisory lists known vulnerabilities used by Akira, including flaws in Cisco and SonicWall products and in backup and virtualization software.

T1110.003 - Password Spraying: The joint advisory lists SharpDomainSpray as a password spraying tool used by Akira actors.

T1059.001 - PowerShell: MITRE reports PowerShell scripts used for credential harvesting and privilege escalation.

T1685 - Disable or Modify Tools: The joint advisory describes POORTRY and its loader STONESTOP, used to load a vulnerable driver; MITRE maps the disabling of security tools.

T1021.001 - Remote Desktop Protocol: The joint advisory and MITRE report RDP use for lateral movement.

T1560.001 - Archive via Utility: MITRE reports use of WinRAR to archive data before exfiltration.

T1572 - Protocol Tunneling: The joint advisory reports encrypted tunnels made with Ngrok for command and control and exfiltration.

T1219 - Remote Access Tools: MITRE and the joint advisory report use of AnyDesk, and the advisory adds LogMeIn.

T1567.002 - Exfiltration to Cloud Storage: MITRE reports exfiltration with Rclone.

T1486 - Data Encrypted for Impact: Akira variants encrypt Windows, Linux, VMware ESXi, and Nutanix AHV systems.

T1490 - Inhibit System Recovery: The joint advisory reports that the actors delete Volume Shadow Copies on Windows systems.

T1657 - Financial Theft: MITRE and the joint advisory describe double extortion, with stolen data used as added pressure to pay.

## Sources & References

- [U.S. Department of Justice: U.S. and Foreign Partners Disrupt One of the World's Largest Ransomware Networks](https://www.justice.gov/opa/pr/us-and-foreign-partners-disrupt-one-worlds-largest-ransomware-networks) — U.S. Department of Justice, 2026-12-14
- [U.S. District Court for the District of Idaho: Affidavit in Support of an Application for a Search Warrant, Case No. 1:23-mj-00265-DKG](https://www.justice.gov/sites/default/files/2026-12/akira_interserver_warrant.pdf) — U.S. District Court for the District of Idaho, 2026-12-07
- [Eurojust: Targeted action against Akira: a global ransomware threat](https://www.eurojust.europa.eu/news/targeted-action-against-akira-global-ransomware-threat) — Eurojust, 2026-12-14
- [Europol: Ransomware group 'Akira' targeted in global operation](https://www.europol.europa.eu/media-press/newsroom/news/ransomware-group-akira-targeted-in-global-operation) — Europol, 2026-12-14
- [U.S. Department of Justice: Member of Prolific Russian Ransomware Group Sentenced to Prison](https://www.justice.gov/opa/pr/member-prolific-russian-ransomware-group-sentenced-prison) — U.S. Department of Justice, 2026-05-04
- [FBI and CISA: #StopRansomware: Akira Ransomware (updated November 13, 2025)](https://www.ic3.gov/CSA/2025/251113.pdf) — FBI and CISA, 2025-11-13
- [CISA: #StopRansomware: Akira Ransomware](https://www.cisa.gov/news-events/cybersecurity-advisories/aa24-109a) — CISA, 2024-04-18
- [MITRE ATT&CK: Akira, GOLD SAHARA, PUNK SPIDER, Howling Scorpius, Group G1024](https://attack.mitre.org/groups/G1024/) — MITRE ATT&CK, 2026-07-31
- [Arctic Wolf: Smash and Grab: Aggressive Akira Campaign Targets SonicWall VPNs, Deploys Ransomware in an Hour or Less](https://arcticwolf.com/resources/blog/smash-and-grab-aggressive-akira-campaign-targets-sonicwall-vpns/) — Arctic Wolf, 2025-09-26
- [SentinelOne: Akira Ransomware: In-Depth Analysis, Detection, and Mitigation](https://www.sentinelone.com/anthology/akira/) — SentinelOne, 2025-09-17
- [CYFIRMA: RANSOM WATCH : TRACKING RANSOMWARE, November 2026](https://www.cyfirma.com/research/ransom-watch-tracking-ransomware-november-2026/) — CYFIRMA, 2026-12-10
- [DeXpose: Weekly Threat Report | W50: Breaches, Vulnerabilities, Malware and APT (12 to 18 Dec 2026)](https://www.dexpose.io/weekly-threat-report-w50/) — DeXpose, 2026-12-19
- [SecurityWeek: Akira Ransomware Disrupted, Bulletproof Hosting Provider Arrested](https://www.securityweek.com/akira-ransomware-disrupted-bulletproof-hosting-provider-arrested/) — SecurityWeek, 2026-12-15
- [BleepingComputer: Akira ransomware disrupted in global takedown of 300 servers, domains](https://www.bleepingcomputer.com/news/security/akira-ransomware-disrupted-in-global-takedown-of-300-servers-domains/) — BleepingComputer, 2026-12-14
- [AGERPRES: Lider al grupării Akira, specializată în atacuri ransomware la nivel mondial, prins în România](https://agerpres.ro/justitie/2026/12/14/lider-al-gruparii-akira-specializata-in-atacuri-ransomware-la-nivel-mondial-prins-in-romania--1622261) — AGERPRES, 2026-12-14
- [SpotMedia: Anchetă la nivel global pentru destructurarea grupării cibernetice „Akira”. Un suspect ucrainean a fost arestat în România](https://spotmedia.ro/stiri/eveniment/ancheta-la-nivel-global-pentru-destructurarea-gruparii-cibernetice-akira-un-suspect-ucrainean-a-fost-arestat-in-romania) — SpotMedia, 2026-12-14
