---
name: "QTFY"
aliases:
  - "QT"
  - "QTCYBER"
affiliation: "Nanjing Xinjiuwei Network Technology Co. (China state-sponsored, per US government)"
motivation: "Espionage / Hacking Services"
status: active
country: "China"
firstSeen: "2018"
lastSeen: "2026"
targetSectors:
  - "Government"
  - "Defense Industrial Base"
  - "Energy"
  - "Telecommunications"
  - "Healthcare"
  - "Financial Services"
  - "Higher Education"
  - "Water"
  - "Election Systems"
targetGeographies:
  - "United States"
  - "Taiwan"
  - "Global"
tools:
  - "QScan"
  - "QTRouter"
  - "QTBotnet"
  - "Proxy Platform Management"
  - "Proxy Pool Management System"
mitreMappings:
  - techniqueId: "T1595.002"
    techniqueName: "Vulnerability Scanning"
    tactic: "Reconnaissance"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory maps this technique and describes QScan checking whether targets match a configuration known to be vulnerable."
  - techniqueId: "T1583.003"
    techniqueName: "Virtual Private Server"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory maps this technique to the group's purchase of virtual private servers from cloud providers."
  - techniqueId: "T1584.005"
    techniqueName: "Botnet"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory describes three platforms that manage compromised devices, including QTBotnet, and the Justice Department says QScan infected thousands of IoT devices."
  - techniqueId: "T1587"
    techniqueName: "Develop Capabilities"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory maps this technique to tools the group builds in house."
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory lists exploitation of VPN gateways, remote support, file transfer, and web software from 2019 to 2026."
  - techniqueId: "T1505.003"
    techniqueName: "Web Shell"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory maps this technique to small scripts placed on a target that expose backdoor access."
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory says the group takes legitimate credentials from compromised systems to keep its access."
  - techniqueId: "T1090"
    techniqueName: "Proxy"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory says the group reaches victim networks through QTRouter, a chain of commercial proxies, cloud addresses, and compromised IoT devices."
attributionConfidence: A1
attributionRationale: "The FBI, NSA, and Cyber National Mission Force attribute QTFY to Nanjing Xinjiuwei Network Technology Co. in a joint advisory of 2026-08-26, and the US Justice Department calls the group PRC state-sponsored. The court filings are allegations; no charges against individuals were announced, and China rejects the accusations."
reviewStatus: "draft_ai"
generatedBy: "new-threat-intel"
generatedDate: 2026-12-23
tags:
  - "china"
  - "espionage"
  - "qtfy"
  - "qscan"
  - "qtrouter"
  - "botnet"
  - "proxy-infrastructure"
  - "iot"
  - "edge-devices"
  - "hack-for-hire"
sources:
  - url: "https://www.ic3.gov/CSA/2026/260826.pdf"
    publisher: "FBI"
    publisherType: government
    reliability: R1
    publicationDate: "2026-08-26"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/opa/pr/justice-department-and-fbi-seize-platforms-operated-and-used-china-state-sponsored-hackers"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2026-08-26"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.lumen.com/blog/en-us/the-infrastructure-quartermaster-inside-a-china-nexus-state-enablement-model"
    publisher: "Lumen Black Lotus Labs"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-08-26"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.aljazeera.com/news/2026/8/29/us-revises-statements-suggesting-chinese-hackers-attacked-agencies"
    publisher: "Al Jazeera"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-29"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://bleepingcomputer.com/news/security/fbi-disrupts-proxy-network-enabling-chinese-espionage-operations"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-26"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.malaymail.com/news/world/2026/08/27/us-china-cyber-spat-heats-up-as-beijing-hits-back-at-hacking-claims/232922"
    publisher: "Malay Mail"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-27"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.csoonline.com/article/4217274/how-china-industrialized-the-infrastructure-behind-state-hacking.html"
    publisher: "CSO Online"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-02"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.lawfaremedia.org/article/china's-private-sector-botnets-are-worth-disrupting"
    publisher: "Lawfare"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-04"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

QTFY is a Chinese hacking group that the US government ties to a private company, Nanjing Xinjiuwei Network Technology Co. The FBI, the National Security Agency (NSA), and the Cyber National Mission Force (CNMF) named it in a joint advisory on 2026-08-26. The US Justice Department calls it a state-sponsored group that sells hacking services to customers including China's Ministry of State Security (MSS) and the People's Liberation Army (PLA).

The group builds and runs its own attack platforms. QScan searches the internet for weak systems and can exploit them. QTRouter hides where an intrusion comes from by passing traffic through proxies and compromised devices. Three further systems, among them QTBotnet, manage hijacked equipment.

US agencies list activity from May 2018 to June 2026. On the same day as the advisory, the Justice Department announced that it had seized domains both main platforms depended on. Two days later it corrected its announcement: the federal agencies it had called victims were targets, and only some were compromised.

## Notable Campaigns

The joint advisory gives a dated list of operations, many of them failed scans. The entries below are the ones with the most detail.

### VPN and web server exploitation, 2019 to 2021

In August 2019 the group used an exploit for the Pulse Secure VPN flaw CVE-2019-11510 against the Justice Department, the Federal Reserve, and NASA. The advisory does not state the outcome. The FBI affidavit, as reported by Reuters, says the NASA attempt failed because the agency had already patched the software.

In 2021 the group installed remote access trojans on energy sector systems in Taiwan. In July and August of that year it used exploits against F5 BIG-IP devices at a US state government and a large US retailer, and against a Kentico web system at a US telecommunications company. The advisory does not say whether these attempts succeeded.

### Data theft from more than 300 organizations, May 2024

The advisory says QTFY took data from over 300 organizations in the United States and elsewhere, including US defense contractors, financial institutions, and universities. In the same month it used QScan with an exploit for the Check Point gateway flaw CVE-2024-24919 to scan US power and telecommunications companies. The advisory does not say which flaw led to the data theft.

### Ivanti zero-days, September 2024

The group used zero-day exploits for three flaws in Ivanti Cloud Services Appliance: CVE-2024-8190, CVE-2024-8963, and CVE-2024-9380. The advisory lists three Department of Energy laboratories, the National Institutes of Health, the Health Resources and Services Administration, and a US maker of security devices. Reuters reports that the FBI affidavit describes these as actual intrusions and calls the organizations victims.

### Recent activity, 2025 and 2026

- **April 2025:** exploitation of the CrushFTP flaw CVE-2025-31161 at a US biotechnology company.
- **February 2026:** use of QScan to exploit the BeyondTrust Remote Support flaw CVE-2026-1731 against a US state government. A US water district was also targeted. This is not the later BeyondTrust flaw [CVE-2026-102764](/zero-days/beyondtrust-remote-support-cve-2026-102764/).
- **March 2026:** unsuccessful scanning of the US Senate and a US hospital system.
- **June 2026:** unsuccessful scanning of a US election system.

### Domain seizure, August 2026

The Justice Department seized the domains through court orders in the Southern District of California. BleepingComputer lists three: qtproxy[.]xyz, qt-proxy[.]org, and qt-team[.]com. The advisory's indicator tables include the same names. The domains were hard-coded into QScan and QTRouter and handled communication and authentication, so the department says the seizure left both platforms unable to work. Lumen's Black Lotus Labs, which had shared intelligence with the government, also blocked traffic to known infrastructure on its own network.

No arrests or charges were announced. The sources reviewed contain no confirmed report of the platforms returning, but an expert at Lumen told CSO Online it would be naive to expect that no other company would fill the role.

## Technical Capabilities

**QScan.** A central queue hands out jobs to worker machines, mostly leased servers outside China. Jobs include collecting web pages and TLS certificates, listing subdomains, and testing for flaws with a library of more than 200 exploits written in Python. The advisory says QScan handled over two million scanning and testing tasks on one day in 2024. The Justice Department says it also infected thousands of internet-connected devices automatically.

**QTRouter.** This network runs on equipment that includes routers with modified OpenWrt software. Operators can link several relays in a chain. Relays include addresses from Fastlink, a commercial proxy service, Alibaba Cloud addresses, and compromised IoT devices. Using a compromised device close to the victim helps the traffic pass as that of a normal user.

**Botnet platforms.** The advisory describes three:

| Platform | Role |
|---|---|
| Proxy Platform Management | Controls compromised devices and sets up proxy software on them |
| Proxy Pool Management System | Collects compromised IoT devices and stores exploits and server fingerprints |
| QTBotnet | Directs devices through second-level control servers; can run commands and launch denial-of-service attacks |

The advisory gives no size for any of them. An FBI official quoted by CSO Online said that traffic was routed through devices in more than 130 countries.

**Exploited software.** The group relies mainly on known flaws in systems that face the internet. Besides those above, the advisory lists use of flaws in Citrix ADC and Gateway (CVE-2019-19781), Microsoft Exchange (CVE-2021-26855), F5 BIG-IP (CVE-2020-5902), Kentico (CVE-2019-10068), [Log4j](/zero-days/log4shell-apache-log4j-cve-2021-44228/) (CVE-2021-44228), and Atlassian Confluence (CVE-2023-22515), and an attempt against Fortinet FortiOS (CVE-2018-13379).

**Staying in.** After gaining access, the group uses remote access trojans, web shells, and legitimate credentials taken from compromised systems. The advisory does not describe how it moves inside a network.

### How the outside view differs

Black Lotus Labs describes a "quartermaster": a supplier of scanning and concealment that other Chinese actors use. Its post does not use the name QTFY and says only that the operator may be based in Nanjing. The Justice Department release identifies the post as a description of QTFY. Its name for the relay network is Fast Labyrinth, and it treats QTRouter as a preconfigured physical device that connects users to it. Lumen says the operator bought commercial proxy subscriptions instead of spending effort on compromising thousands of IoT devices. The US government puts more weight on compromised devices, though both accounts include commercial proxies.

Lumen saw most of the high-value sectors that QScan examined later receive connections from the relay network. It lists universities, government, defense, healthcare, energy, and finance, with activity concentrated in the United States, the United Kingdom, and the Asia-Pacific region, and also mentions European infrastructure. It does not name the customers.

### Defensive priorities

- Patch internet-facing gateways, file transfer servers, and remote support tools quickly, and replace devices that no longer receive updates.
- Separate critical systems from edge devices with network segmentation.
- Look for web shells and for logins that use valid accounts from unusual residential or IoT addresses. A local source address is not proof of a legitimate user.
- Check logs against the indicators published with the advisory. Use the version revised on 2026-09-02, which corrected the tables of QScan addresses and malware file hashes. Many addresses are historical, and the agencies advise vetting them before blocking.
- Remove keys, tokens, and configuration details from public web pages and applications.

## Attribution

The joint advisory attributes QTFY to Nanjing Xinjiuwei, founded in 2018. It calls the group China-linked; the term state-sponsored comes from the Justice Department. The advisory says the group calls itself and its tools QTFY, QT, and QTCYBER. It describes business ties with MSS units and other Chinese security companies, and says some members formerly served in the PLA. Members have also bought and sold exploits and network access through freelance brokers in China. Browser identifiers indicated to the agencies that Chinese government staff, as well as QTFY's own, used QTRouter from Jiangsu, Qingdao, Jilin, and Sichuan.

BleepingComputer reports that the court documents describe MSS payments to the company and conclude that it conducts malicious activity on behalf of the Chinese government. These are allegations in a seizure case and have not been tested at trial.

China rejects them. The foreign ministry called the allegations "false information" on 2026-08-27, and spokesman Lin Jian accused the United States of smearing China.

Three points need care:

- **Targets and victims.** The first Justice Department release called NASA, the Federal Reserve, the Senate, and other agencies victims. The version edited on 2026-08-28 says they were among QTFY's targets. Coverage based on the first version overstates the known breaches.
- **Salt Typhoon.** The advisory links [Salt Typhoon](/threat-actors/salt-typhoon/) to a different company, Sichuan Zhixin Ruijie, which had dealings with an MSS unit that also did business with Nanjing Xinjiuwei. It does not say QTFY is part of Salt Typhoon.
- **Supplier or intruder.** The US government describes QTFY as carrying out intrusions itself and also selling services. Traffic from its infrastructure may therefore belong to a customer.

The operation fits a wider pattern of [China-linked covert proxy networks](/campaigns/china-nexus-covert-proxy-networks-2026/). Lawfare counts it as the third such botnet disrupted since December 2023, after those used by Volt Typhoon and Flax Typhoon.

## MITRE ATT&CK Profile

The advisory itself maps T1595.002, T1583.003, T1587, T1190, and T1505.003. The other entries are drawn from its text and from the Justice Department release.

### Reconnaissance

T1595.002 - Active Scanning: Vulnerability Scanning: QScan checks large numbers of internet systems for known weaknesses.

### Resource Development

T1583.003 - Acquire Infrastructure: Virtual Private Server: Leased servers, mostly outside China, run the scanning jobs.

T1584.005 - Compromise Infrastructure: Botnet: Hijacked IoT devices are collected and managed for use as relays.

T1587 - Develop Capabilities: The group writes its own scanning, proxy, and botnet software.

### Initial Access

T1190 - Exploit Public-Facing Application: Flaws in VPN gateways, web software, file transfer servers, and remote support tools give entry.

### Persistence

T1505.003 - Server Software Component: Web Shell: Small scripts on a compromised server provide continued access.

T1078 - Valid Accounts: Credentials taken from compromised systems are reused.

### Command and Control

T1090 - Proxy: QTRouter chains relays to hide who is behind the traffic.

## Sources & References

- [FBI: China-Linked Hacking Group QTFY Targets Military and Critical Infrastructure with Malicious Distributed Systems](https://www.ic3.gov/CSA/2026/260826.pdf) — FBI, 2026-08-26
- [U.S. Department of Justice: Justice Department and FBI Seize Platforms Operated and Used by China State-Sponsored Hackers to Target U.S. Critical Infrastructure](https://www.justice.gov/opa/pr/justice-department-and-fbi-seize-platforms-operated-and-used-china-state-sponsored-hackers) — U.S. Department of Justice, 2026-08-26
- [Lumen Black Lotus Labs: The infrastructure quartermaster: inside a China-nexus state enablement model](https://www.lumen.com/blog/en-us/the-infrastructure-quartermaster-inside-a-china-nexus-state-enablement-model) — Lumen Black Lotus Labs, 2026-08-26
- [Al Jazeera: US revises statements suggesting Chinese hackers attacked agencies](https://www.aljazeera.com/news/2026/8/29/us-revises-statements-suggesting-chinese-hackers-attacked-agencies) — Al Jazeera, 2026-08-29
- [BleepingComputer: FBI disrupts proxy network enabling Chinese espionage operations](https://bleepingcomputer.com/news/security/fbi-disrupts-proxy-network-enabling-chinese-espionage-operations) — BleepingComputer, 2026-08-26
- [Malay Mail: US-China cyber spat heats up as Beijing hits back at hacking claims](https://www.malaymail.com/news/world/2026/08/27/us-china-cyber-spat-heats-up-as-beijing-hits-back-at-hacking-claims/232922) — Malay Mail, 2026-08-27
- [CSO Online: How China industrialized the infrastructure behind state hacking](https://www.csoonline.com/article/4217274/how-china-industrialized-the-infrastructure-behind-state-hacking.html) — CSO Online, 2026-09-02
- [Lawfare: China's Private-Sector Botnets Are Worth Disrupting](https://www.lawfaremedia.org/article/china's-private-sector-botnets-are-worth-disrupting) — Lawfare, 2026-09-04
