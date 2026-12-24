---
name: "Flax Typhoon"
aliases:
  - "Ethereal Panda"
  - "RedJuliett"
affiliation: "China (state-sponsored); linked by the US government to Integrity Technology Group"
motivation: "Espionage"
status: active
country: "China"
firstSeen: "2021"
lastSeen: "2026"
targetSectors:
  - "Government"
  - "Higher Education"
  - "Critical Manufacturing"
  - "Information Technology"
  - "Healthcare"
  - "Law Enforcement"
  - "Religious Organizations"
  - "Energy"
targetGeographies:
  - "Taiwan"
  - "United States"
  - "Southeast Asia"
  - "Africa"
  - "Europe"
tools:
  - "MicroScan"
  - "FishHub"
  - "Raptor Train"
  - "Nosedive"
  - "SoftEther VPN"
  - "China Chopper"
  - "Juicy Potato"
  - "Mimikatz"
  - "EBurst"
  - "Curlc4"
  - "office-cli"
mitreMappings:
  - techniqueId: "T1595.002"
    techniqueName: "Vulnerability Scanning"
    tactic: "Reconnaissance"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The October 2026 joint advisory maps this technique and describes MicroScan, a scanner with more than 1,300 penetration-testing scripts."
  - techniqueId: "T1584.005"
    techniqueName: "Botnet"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The US Justice Department says Integrity Technology Group developed and controlled a botnet of more than 200,000 consumer devices."
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft says the group exploits known vulnerabilities in public-facing VPN, web, Java, and SQL services."
  - techniqueId: "T1566"
    techniqueName: "Phishing"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The US Justice Department alleges that FishHub facilitated intrusions through spear phishing."
  - techniqueId: "T1505.003"
    techniqueName: "Web Shell"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft reports web shells such as China Chopper on compromised servers, and the joint advisory lists six web shell files."
  - techniqueId: "T1133"
    techniqueName: "External Remote Services"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory maps this technique to VPN clients, such as SoftEther, that the actors install and set to reconnect at startup."
  - techniqueId: "T1546.008"
    techniqueName: "Accessibility Features"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft describes a registry change that turns the Sticky Keys shortcut at the Windows sign-in screen into a way to open Task Manager with system rights."
  - techniqueId: "T1036.003"
    techniqueName: "Rename Legitimate Utilities"
    tactic: "Stealth"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft and the joint advisory both say SoftEther programs were renamed conhost.exe or dllhost.exe."
  - techniqueId: "T1003.006"
    techniqueName: "DCSync"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory maps this technique to DC.exe, a tool that copies Active Directory data from a domain controller."
  - techniqueId: "T1110.003"
    techniqueName: "Password Spraying"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory maps this technique to EBurst, used against Microsoft Exchange and Office 365 accounts."
  - techniqueId: "T1114.002"
    techniqueName: "Remote Email Collection"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory maps this technique and describes Curlc4 and office-cli collecting mail from Exchange and Outlook 365 accounts."
attributionConfidence: A1
attributionRationale: "The US Treasury calls Flax Typhoon a Chinese state-sponsored group, and the FBI assesses that Integrity Technology Group is responsible for intrusions attributed to it. In October 2026 ten agencies from seven countries said actors enabled by the company behave consistently with the group, but warned that vendor names may not map exactly to their own findings. China rejects the accusations; the 2026 seizure release mentions no charges."
reviewStatus: "draft_ai"
generatedBy: "new-threat-intel"
generatedDate: 2026-12-24
tags:
  - "china"
  - "espionage"
  - "flax-typhoon"
  - "integrity-technology-group"
  - "raptor-train"
  - "microscan"
  - "fishhub"
  - "botnet"
  - "softether"
  - "taiwan"
  - "living-off-the-land"
sources:
  - url: "https://www.ic3.gov/CSA/2026/261008.pdf"
    publisher: "FBI"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/opa/pr/justice-department-and-fbi-seize-vulnerability-scanning-and-spear-phishing-tools-operated"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.ncsc.gov.uk/news/china-linked-actors-called-out-by-uk-and-international-partners-for-targeting-sensitive-data"
    publisher: "UK NCSC"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://justice.gov/opa/pr/court-authorized-operation-disrupts-worldwide-botnet-used-peoples-republic-china-state"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2024-09-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://home.treasury.gov/news/press-releases/jy2769"
    publisher: "U.S. Department of the Treasury"
    publisherType: government
    reliability: R1
    publicationDate: "2025-01-03"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.gov.uk/government/news/uk-clamps-down-on-china-based-companies-for-reckless-and-irresponsible-activity-in-cyberspace"
    publisher: "UK Government"
    publisherType: government
    reliability: R1
    publicationDate: "2025-12-09"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.microsoft.com/en-us/security/blog/2023/08/24/flax-typhoon-using-legitimate-software-to-quietly-access-taiwanese-organizations/"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2023-08-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://recordedfuture.com/redjuliett-intensifies-taiwanese-cyber-espionage-via-network-perimeter"
    publisher: "Recorded Future"
    publisherType: vendor
    reliability: R1
    publicationDate: "2024-06-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.lumen.com/blog/en-us/derailing-raptor-train"
    publisher: "Lumen Black Lotus Labs"
    publisherType: vendor
    reliability: R1
    publicationDate: "2024-09-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://reliaquest.com/blog/threat-spotlight-inside-flax-typhoons-arcgis-compromise/"
    publisher: "ReliaQuest"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-10-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/fbi-disrupts-chinese-hacking-tools-used-to-breach-critical-infrastructure/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://ny1.com/nyc/all-boroughs/ap-top-news/2026/10/08/the-fbi-has-seized-tools-used-by-chinese-hackers-for-cyber-operations-officials-say"
    publisher: "Associated Press"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-09"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/europe-sanctions-chinese-and-iranian-firms-for-cyberattacks/?web_view=true"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-03-17"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

Flax Typhoon is Microsoft's name for a Chinese espionage group that breaks into servers through known flaws and then stays hidden behind ordinary software, above all the SoftEther VPN client. Taiwan is its main focus. Victims have also been found in the United States, Southeast Asia, Africa, and Europe.

US authorities tie the group to a private company, Integrity Technology Group of Beijing. The Justice Department says the company built a botnet of more than 200,000 hijacked consumer devices, which it disrupted in September 2024. The United States, the United Kingdom, and the European Union have since sanctioned the company.

On October 8, 2026, ten agencies from seven countries described how hackers enabled by the company break into networks and steal email. On the same day, the Justice Department announced the seizure of domains behind two tools that it says the company ran: MicroScan, a vulnerability scanner, and FishHub, used for phishing and malware delivery. BleepingComputer reports that the MicroScan domain was still online in September 2026.

## Notable Campaigns

### Quiet access to Taiwanese organizations, 2021 to 2023

Microsoft published the first account under this name in August 2023. It had seen the group active since mid-2021 against government agencies, education, critical manufacturing, and IT organizations in Taiwan, with some victims elsewhere in Southeast Asia, North America, and Africa. Microsoft saw the intruders set up long-term access but did not see them take data in that campaign.

The US Treasury describes later cases. Between summer 2022 and fall 2023 the group reached several hosts linked to US and European entities, and in summer 2023 it compromised servers and workstations at an organization in California.

### RedJuliett, November 2023 to April 2024

Recorded Future tracks a closely overlapping cluster as RedJuliett. It counted 24 compromised organizations over six months, including government bodies in Taiwan, Laos, Kenya, and Rwanda. The cluster also tried to exploit more than 70 academic, government, think tank, and technology organizations in Taiwan, along with several de facto embassies there.

### The Raptor Train botnet, 2020 to 2024

Lumen's Black Lotus Labs traced this network of hijacked routers, cameras, video recorders, and storage devices back to May 2020. It peaked in June 2023 at more than 60,000 active devices. In December 2023 its operators scanned US military, government, IT, and defense industry targets at length.

In September 2024 the FBI took over the botnet's infrastructure under a court order and sent commands that disabled the malware on infected devices. The Justice Department says the company also sold access: customers could log in to an application labeled "KRLab" and control infected devices.

### The ArcGIS backdoor, 2025

In October 2025, ReliaQuest described an intruder who kept access to a victim's ArcGIS mapping server for about a year. A legitimate add-on for the server had been turned into a web shell that answered only to a hardcoded key. Because the altered add-on was also in the backups, restoring the system brought the backdoor back. ReliaQuest attributes the case to Chinese state-linked actors with high confidence, and to Flax Typhoon with moderate confidence.

### MicroScan, FishHub, and email theft, disclosed October 2026

The October 2026 advisory says the actors had been getting into victim networks since at least mid-January 2021. It lists US targets in government, critical manufacturing, healthcare, IT, law enforcement, education, and religious organizations. Stolen email came from government, law enforcement, healthcare, and religious institutions in Southeast Asia. A custom web application let third parties read the stolen mail. In some cases, only internet addresses in Xiamen, China, could reach the data.

The Justice Department says MicroScan was pointed at a power company in South Carolina, airports in Japan and Poland, gas and power companies in Taiwan, two Taiwanese universities, and an international non-governmental organization. These are scanning targets, not confirmed victims. According to BleepingComputer's reading of the FBI affidavit, the two universities were later breached, while the FBI did not say whether the power companies and airports were.

For FishHub, the department counts about 20 Taiwanese universities as confirmed victims. BleepingComputer, citing the affidavit, reports a different measure: data from more than 20 organizations, six of them Taiwanese universities, on one server linked to FishHub.

The seized domains include c0cc[.]cc, used to reach MicroScan, and five that delivered FishHub malware: 98aicai[.]com, 98aicode[.]com, outlook3650[.]com, youtubecard[.]com, and linkedinns[.]net. BleepingComputer lists a seventh, 98aiblog[.]com, tied to SoftEther. AP reports that the operation left both tools inoperable.

## Technical Capabilities

**Getting in.** The group mostly uses published exploits against VPN, web, Java, and SQL servers. The 2026 advisory names eight flaws, most of them old:

| CVE | Product |
|---|---|
| CVE-2014-6278 | GNU Bash |
| CVE-2015-3306 | ProFTPD |
| CVE-2015-5477 | ISC BIND |
| CVE-2016-3081 | Apache Struts |
| CVE-2019-11510 | Pulse Connect Secure |
| CVE-2021-3199 | ONLYOFFICE Document Server |
| CVE-2021-22205 | GitLab |
| CVE-2023-22894 | Strapi |

Five of them (CVE-2015-3306, CVE-2015-5477, CVE-2016-3081, CVE-2021-3199, and CVE-2023-22894) entered CISA's Known Exploited Vulnerabilities catalog with the advisory.

**Scanning.** MicroScan is a web application written in Python with more than 1,300 test scripts. The advisory says the actors used it as early as 2017. The Justice Department says a botnet of devices infected with a Mirai variant carried part of its scanning. The actors also use public tools such as masscan, Nmap, and Fscan.

**Phishing and stolen logins.** FishHub delivers malware that gives remote access or searches for files and sends them out. The advisory describes a separate method: script injected into web pages shows a fake login form and then offers a password-protected archive containing malware. EBurst, an open-source tool, tries passwords against Exchange and Office 365 accounts.

**Staying in.** SoftEther is the constant from 2023 to 2026. The client is renamed after Windows system files, commonly conhost.exe or dllhost.exe, and set to reconnect at startup. Microsoft saw it tunnel over HTTPS. It also saw the group weaken Remote Desktop settings and change the Sticky Keys shortcut so that Task Manager opens with system rights at the sign-in screen.

**Taking credentials and mail.** Microsoft reports theft of credentials from Windows memory and the registry, often with Mimikatz. The advisory adds DC.exe, which copies Active Directory data from a domain controller. Two tools then collect mail repeatedly: Curlc4, a PHP script that uses the Exchange web service, and office-cli, a Linux program that reads Outlook 365 mailboxes with stored application credentials.

**The botnet.** Lumen describes at least three tiers, with hijacked devices at the bottom and management servers at the top. The implant, which it calls Nosedive, is a custom version of Mirai.

### Defensive priorities

- Patch or retire internet-facing servers. Every flaw in the table above has been public for years.
- Look for SoftEther where it has no business use, including copies named after Windows system files outside their normal context.
- Alert on changes to Sticky Keys and Remote Desktop authentication settings, and on directory replication requests that do not come from a domain controller.
- Require multi-factor authentication for webmail, VPNs, and critical systems.
- Review cloud applications that can read mailboxes, and remove unused application credentials.
- Check server add-ons and backups for tampering before restoring a compromised system.
- Vet the advisory's indicators before blocking. Some date back to 2016.

## Attribution

Governments and vendors agree on China, and their statements differ in how closely they equate the group with the company:

- **US Justice Department (2024):** the FBI assesses that Integrity Technology Group is responsible for intrusions attributed to Flax Typhoon.
- **US Treasury (2025):** Flax Typhoon is a Chinese state-sponsored group that regularly exchanged data with the company's infrastructure during its intrusions.
- **Joint advisory (2026):** the company has links to the Chinese government and enables China-linked actors. The observed methods are consistent with Flax Typhoon, Ethereal Panda, and Red Juliett. The authors warn that vendor names may not match their own findings one to one, and that these actors may also do work unrelated to the company.

AP reports that the FBI regards the company as Flax Typhoon's true identity, and the Justice Department says it holds contracts with the Chinese government. The company also has clients. The Justice Department says it supplied China-linked actors with scanning tools and that clients gained remote access through FishHub, and the UK's National Cyber Security Centre says its staff develop tools for use and sale. Activity on its systems may therefore not always be the work of Flax Typhoon.

Among vendors, Microsoft says Flax Typhoon overlaps with Ethereal Panda. Recorded Future places RedJuliett probably in Fuzhou, and calls it likely state-sponsored. Lumen linked Raptor Train to Flax Typhoon with moderate confidence.

**Sanctions.** The US Treasury designated the company on January 3, 2025. The United Kingdom followed on December 9, 2025, saying that it ran a covert cyber network and that targets included UK public sector IT systems. The European Union listed it on March 16, 2026. According to BleepingComputer, the EU says the company's support in 2022 and 2023 led to the hacking of more than 65,000 devices in six member states.

**China's response.** Asked about the October 2026 seizures, foreign ministry spokesperson Mao Ning said China fights hacking under its laws and urged Washington to end its "double standards and political manipulation," AP reports. The Justice Department's October 2026 release mentions no arrests or charges. Its account of the tools rests on allegations in court documents.

Flax Typhoon is separate from [Volt Typhoon](/threat-actors/volt-typhoon/), which used a different botnet, and from [QTFY](/threat-actors/qtfy/), a group tied to another Chinese company. All three fit the wider use of [covert proxy networks by China-linked actors](/campaigns/china-nexus-covert-proxy-networks-2026/).

## MITRE ATT&CK Profile

The October 2026 advisory maps T1595.002, T1133, T1036.003, T1003.006, T1110.003, and T1114.002. The other entries are drawn from Microsoft's report and the Justice Department releases.

### Reconnaissance

T1595.002 - Active Scanning: Vulnerability Scanning: MicroScan and public tools search target networks for known weaknesses.

### Resource Development

T1584.005 - Compromise Infrastructure: Botnet: Hijacked routers, cameras, and storage devices carry scanning and other traffic.

### Initial Access

T1190 - Exploit Public-Facing Application: Known flaws in VPN, web, and database servers give entry.

T1566 - Phishing: FishHub supports spear phishing and delivers follow-on malware.

### Persistence

T1505.003 - Server Software Component: Web Shell: Web shells on public servers run commands and load further tools.

T1133 - External Remote Services: SoftEther clients keep a tunnel open to infrastructure the attackers control.

T1546.008 - Event Triggered Execution: Accessibility Features: A changed Sticky Keys setting gives system access from the sign-in screen.

### Stealth

T1036.003 - Masquerading: Rename Legitimate Utilities: The VPN client carries the name of a Windows system file.

### Credential Access

T1003.006 - OS Credential Dumping: DCSync: DC.exe copies account data from a domain controller.

T1110.003 - Brute Force: Password Spraying: EBurst tries common passwords against mail accounts.

### Collection

T1114.002 - Email Collection: Remote Email Collection: Scripts pull mail from Exchange and Outlook 365 on a continuing basis.

## Sources & References

- [FBI: Chinese Government-linked Cyber Threat Actors Combine Automated and Hands-on Hacking Tools to Steal Sensitive Data](https://www.ic3.gov/CSA/2026/261008.pdf) — FBI, 2026-10-08
- [U.S. Department of Justice: Justice Department and FBI Seize Vulnerability Scanning and Spear Phishing Tools Operated and Used by China-State Sponsored Hackers](https://www.justice.gov/opa/pr/justice-department-and-fbi-seize-vulnerability-scanning-and-spear-phishing-tools-operated) — U.S. Department of Justice, 2026-10-08
- [UK NCSC: China-linked malicious actors called out by UK and international partners for targeting sensitive data globally](https://www.ncsc.gov.uk/news/china-linked-actors-called-out-by-uk-and-international-partners-for-targeting-sensitive-data) — UK NCSC, 2026-10-08
- [U.S. Department of Justice: Court-Authorized Operation Disrupts Worldwide Botnet Used by People's Republic of China State-Sponsored Hackers](https://justice.gov/opa/pr/court-authorized-operation-disrupts-worldwide-botnet-used-peoples-republic-china-state) — U.S. Department of Justice, 2024-09-18
- [U.S. Department of the Treasury: Treasury Sanctions Technology Company for Support to Malicious Cyber Group](https://home.treasury.gov/news/press-releases/jy2769) — U.S. Department of the Treasury, 2025-01-03
- [UK Government: UK clamps down on China-based companies for reckless and irresponsible activity in cyberspace](https://www.gov.uk/government/news/uk-clamps-down-on-china-based-companies-for-reckless-and-irresponsible-activity-in-cyberspace) — UK Government, 2025-12-09
- [Microsoft: Flax Typhoon using legitimate software to quietly access Taiwanese organizations](https://www.microsoft.com/en-us/security/blog/2023/08/24/flax-typhoon-using-legitimate-software-to-quietly-access-taiwanese-organizations/) — Microsoft, 2023-08-24
- [Recorded Future: Chinese State-Sponsored RedJuliett Intensifies Taiwanese Cyber Espionage via Network Perimeter Exploitation](https://recordedfuture.com/redjuliett-intensifies-taiwanese-cyber-espionage-via-network-perimeter) — Recorded Future, 2024-06-24
- [Lumen Black Lotus Labs: Derailing the Raptor Train](https://www.lumen.com/blog/en-us/derailing-raptor-train) — Lumen Black Lotus Labs, 2024-09-18
- [ReliaQuest: SOE-phisticated Persistence: Inside Flax Typhoon's ArcGIS Compromise](https://reliaquest.com/blog/threat-spotlight-inside-flax-typhoons-arcgis-compromise/) — ReliaQuest, 2025-10-14
- [BleepingComputer: FBI disrupts Chinese hacking tools used to breach critical infrastructure](https://www.bleepingcomputer.com/news/security/fbi-disrupts-chinese-hacking-tools-used-to-breach-critical-infrastructure/) — BleepingComputer, 2026-10-08
- [Associated Press: The FBI has seized tools used by Chinese hackers for cyber operations, officials say](https://ny1.com/nyc/all-boroughs/ap-top-news/2026/10/08/the-fbi-has-seized-tools-used-by-chinese-hackers-for-cyber-operations-officials-say) — Associated Press, 2026-10-09
- [BleepingComputer: Europe sanctions Chinese and Iranian firms for cyberattacks](https://www.bleepingcomputer.com/news/security/europe-sanctions-chinese-and-iranian-firms-for-cyberattacks/?web_view=true) — BleepingComputer, 2026-03-17
