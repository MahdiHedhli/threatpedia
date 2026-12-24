---
campaignId: "TP-CAMP-2026-0404"
title: "FSB Center 16 Router Exploitation and Energy-Sector Attacks on Poland and the UK"
startDate: 2015-01-01
ongoing: true
attackType: "State-Sponsored Sabotage and Network Device Exploitation"
severity: critical
sector: "Energy, Government, Communications, Defense, Financial Services, and Healthcare"
geography: "Poland, United Kingdom, and Global"
threatActor: "Dragonfly (FSB Center 16)"
attributionConfidence: A1
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: new-threat-intel
generatedDate: 2026-12-24
cves:
  - "CVE-2018-0171"
  - "CVE-2008-4128"
relatedIncidents: []
tags:
  - "russia"
  - "fsb"
  - "center-16"
  - "static-tundra"
  - "berserk-bear"
  - "energy-sector"
  - "ics"
  - "routers"
  - "snmp"
  - "cisco-smart-install"
  - "dynowiper"
  - "poland"
  - "united-kingdom"
  - "sanctions"
sources:
  - url: "https://www.ic3.gov/CSA/2026/260713.pdf"
    publisher: "NSA, CISA, and partner agencies"
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.gov.uk/government/news/uk-sanctions-russian-spies-behind-cyber-attack-on-britain"
    publisher: "UK Government"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://questions-statements.parliament.uk/written-statements/detail/2026-12-15/hcws586"
    publisher: "UK Parliament"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-15"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.gov.pl/web/diplomacy/mfa-statement-on-russias-hostile-cyber-activity"
    publisher: "Polish Ministry of Foreign Affairs"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.gov.uk/government/news/uk-and-eu-strike-russian-cyber-networks-with-new-sanctions"
    publisher: "UK Government"
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cert.pl/uploads/docs/CERT_Polska_Energy_Sector_Incident_Report_2025.pdf"
    publisher: "CERT Polska"
    publisherType: government
    reliability: R1
    publicationDate: "2026-01-30"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cert.pl/en/posts/2026/08/incident-follow-up-report-energy-sector-2025/"
    publisher: "CERT Polska"
    publisherType: government
    reliability: R1
    publicationDate: "2026-08-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cert.pl/en/uploads/docs/CERT_Polska_Energy_Sector_Incident_Follow_up_Report_2025.pdf"
    publisher: "CERT Polska"
    publisherType: government
    reliability: R1
    publicationDate: "2026-08-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.ic3.gov/PSA/2025/PSA250820"
    publisher: "Federal Bureau of Investigation"
    publisherType: government
    reliability: R1
    publicationDate: "2025-08-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2008-4128"
    publisher: "National Vulnerability Database"
    publisherType: government
    reliability: R1
    publicationDate: "2026-09-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://blog.talosintelligence.com/static-tundra/"
    publisher: "Cisco Talos"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-08-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.eset.com/blog/en/research/dynowiper-update-technical-analysis-attribution/"
    publisher: "ESET Research"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-01-30"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://therecord.media/uk-blames-fsb-for-energy-cyberattack"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.helpnetsecurity.com/2026/07/13/eu-uk-russia-cyber-activity-sanctions/"
    publisher: "Help Net Security"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-13"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1595.001"
    techniqueName: "Scanning IP Blocks"
    tactic: "Reconnaissance"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The July 2026 advisory maps this technique and describes scanning internet address ranges for devices with weak SNMP settings."
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The July 2026 advisory maps this technique and cites CVE-2018-0171 and CVE-2008-4128 in Cisco devices."
  - techniqueId: "T1133"
    techniqueName: "External Remote Services"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "CERT Polska maps this technique; the Polish farms and heat plant were entered through internet-facing FortiGate VPN services without multifactor authentication."
  - techniqueId: "T1078.001"
    techniqueName: "Default Accounts"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "CERT Polska says attackers used default credentials on controllers, protection relays, and operator computers in Poland."
  - techniqueId: "T1484.001"
    techniqueName: "Group Policy Modification"
    tactic: "Defense Impairment"
    attack-version: "v19"
    confidence: confirmed
    evidence: "CERT Polska maps this technique; a new domain policy distributed the wiper at the large heat and power plant."
  - techniqueId: "T1602.002"
    techniqueName: "Network Device Configuration Dump"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The July 2026 advisory maps this technique and describes SNMP requests that make devices copy out their configuration."
  - techniqueId: "T1048"
    techniqueName: "Exfiltration Over Alternative Protocol"
    tactic: "Exfiltration"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The July 2026 advisory maps this technique; stolen configurations typically left over TFTP."
  - techniqueId: "T1485"
    techniqueName: "Data Destruction"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "CERT Polska maps this technique to the December 2025 attack, where files on controllers and computers were deleted or overwritten."
---

## Executive Summary

Center 16 is a cyber unit of Russia's Federal Security Service (FSB), known to researchers as Berserk Bear, Energetic Bear, [Dragonfly](/threat-actors/dragonfly-energetic-bear/), or Static Tundra. During 2026, governments tied it to two kinds of activity: the long-running theft of router configurations around the world, and destructive attacks on energy organizations in Poland and the United Kingdom. The router activity dates back to at least 2015, though its exact beginning is not public. The known attacks on energy organizations began in December 2025.

The attack on Poland came on December 29, 2025. It hit at least 30 wind and solar farms and two combined heat and power plants. Equipment was damaged, but electricity and heat kept flowing. The UK and EU member states attributed it to Center 16 on July 13, 2026. On the same day, 19 agencies from the United States and partner countries warned that the unit was still exploiting poorly configured routers.

On December 14, 2026, the UK said Center 16 had "almost certainly" carried out an offensive cyberattack on a British energy-sector target in June. It described this as the first known attack of its kind on the country by the Russian state, and sanctioned the unit. The target was small, the impact was limited, and neither the victim nor the method has been made public.

None of the sources reviewed says that stolen router configurations were used in the Polish or British attacks. The link between the activities is the unit to which governments attribute them.

## Technical Analysis

### Router and switch compromises

The July 2026 advisory describes opportunistic scanning for network devices that answer to default or common SNMP community strings, which work like shared passwords. Requests sent through proxies, with spoofed source addresses, then tell a device to write its configuration to a file and send it to a server controlled by the attackers. The transfer usually runs over TFTP. The files can expose credentials, because older Cisco password formats offer little or no protection.

The advisory says the actors sometimes exploit software flaws as well, and cites two in Cisco products:

- **CVE-2018-0171** affects the Smart Install feature in Cisco IOS and IOS XE. Cisco Talos says Static Tundra has exploited it since at least 2021.
- **CVE-2008-4128** is a set of cross-site request forgery flaws in the web administration interface of Cisco IOS 12.4. An attack works only if an administrator is tricked into some action, such as opening a malicious link. The advisory says it applies only to end-of-life devices. CISA added it to its Known Exploited Vulnerabilities catalog on July 13, 2026, with a three-day deadline for federal agencies.

This activity is much older than the energy attacks. Talos first observed Static Tundra in 2015 and links it to SYNful Knock, a malicious Cisco firmware implant reported that year. The FBI said in August 2025 that the unit had compromised network devices for more than a decade, and that in the previous year it had collected configuration files from thousands of devices tied to US critical infrastructure. The bureau also saw reconnaissance that showed an interest in industrial control system protocols. Talos reports long-term access for espionage, with traffic redirected through GRE tunnels in some cases.

### The attack on Poland

CERT Polska published its main findings in January 2026. Each affected wind or solar farm had a FortiGate device whose VPN service was exposed to the internet and accepted logins without multifactor authentication. Attackers then used default credentials on industrial equipment. They loaded corrupted firmware onto some controllers, deleted files on others, reset serial device servers, and ran a wiper called DynoWiper on operator computers. Grid operators lost communication with the farms, which continued to generate power.

At a large plant that supplies heat to nearly half a million customers, the same wiper was distributed through Windows Group Policy. Endpoint protection stopped it, though it had begun overwriting data on more than 100 machines. Intruders had first been active there between March and May 2025. CERT Polska could not fully confirm that one actor was responsible for all of the 2025 activity at the plant.

A manufacturing company was attacked on the same day with a different, PowerShell-based wiper, LazyWiper. CERT Polska considered it an opportunistic target, unconnected to the other victims.

In August 2026, CERT Polska disclosed a second, smaller plant that heats the homes of 50,000 people. The attackers had come through a private cellular network (APN) used by a grid operator, after first compromising a FortiGate device at a wind farm and then using the farm's cellular router. A misconfiguration let devices on that network reach one another. A steam turbine and a water treatment system shut down briefly, but customers did not lose heat. CERT Polska believes this route had not been seen in a real attack before.

### The attack on the UK

Little has been disclosed. The written statement to Parliament on December 15 describes a small-scale target below the threshold of critical national infrastructure. The government worked with the affected organization to restore services, which it says were quickly brought back online, and energy supply was never at risk. The Record reported that officials did not answer its questions about the attack and that the government has not said how long the intrusion lasted.

### How firm the attributions are

| Attack | Who attributes it | Stated confidence |
| --- | --- | --- |
| Poland, December 2025 | UK with EU member states, July 13, 2026 | None given in the UK announcement |
| Poland, December 2025 | Polish foreign ministry, December 14, 2026 | "very high degree of confidence" |
| UK, June 2026 | UK government, December 14, 2026 | "almost certainly" |
| UK, June 2026 | Polish foreign ministry, December 14, 2026 | "high degree of confidence" |

Researchers have not all agreed on the Polish case. CERT Polska found that the attack infrastructure overlapped heavily with that of Static Tundra. ESET attributed DynoWiper to [Sandworm](/threat-actors/sandworm/), a group linked to Russian military intelligence, with medium confidence. ESET limited that judgment to the wiping stage and said another group may have prepared the access. CERT Polska found the wiper's similarity to earlier Sandworm tools too weak for attribution, and could not determine whether Sandworm took part. Those assessments date from January 2026, before the government statements.

Russia's embassy in London called the British allegations groundless, according to The Record.

### How serious the Polish attack could have been

UK statements differ on the possible effect. The July and December announcements say the attack could have left 500,000 people without electricity, while the statement to Parliament refers to about half a million homes. CERT Polska's report says that the stability of the Polish power system was not affected.

## Attack Chain

The router activity and the Polish attack followed different paths. No stages have been published for the UK attack.

### Stage 1: Reconnaissance

The unit scans internet address ranges for devices with weak SNMP settings. In Poland, scanning of the cellular network used to reach the smaller plant began on December 18. Network scanning and login attempts were logged on December 25 at every site that used one make of controller, Mikronika.

### Stage 2: Initial access

Routers are reached through weak SNMP settings or old Cisco flaws. In Poland, entry came through VPN services without multifactor authentication and, at the smaller plant, a private cellular network.

### Stage 3: Collection

Router configurations are copied to attacker-controlled servers. At the large Polish plant, the domain controller's credential database was stolen months before the attack. CERT Polska also describes the theft of email and files from cloud services, with a focus on industrial control system projects.

### Stage 4: Destruction (Poland)

On December 29, 2025, attackers damaged controllers, wiped computers, and reset network devices to factory settings.

## MITRE ATT&CK Mapping

### Reconnaissance

T1595.001 - Scanning IP Blocks: Address ranges are scanned for devices with weak SNMP settings.

### Initial Access

T1190 - Exploit Public-Facing Application: Two Cisco flaws are cited in the July 2026 advisory.

T1133 - External Remote Services: Polish facilities were entered through exposed VPN services.

### Persistence

T1078.001 - Default Accounts: Default credentials gave access to industrial devices in Poland.

### Defense Impairment

T1484.001 - Group Policy Modification: A new domain policy spread the wiper at the large Polish plant.

### Collection

T1602.002 - Network Device Configuration Dump: Devices are instructed to copy out their configuration.

### Exfiltration

T1048 - Exfiltration Over Alternative Protocol: Configuration files typically leave over TFTP.

### Impact

T1485 - Data Destruction: Files on controllers and computers were deleted or overwritten in Poland.

## Timeline

### 2015 — Earliest reported router activity

Talos dates its first observation of Static Tundra to this year. The SYNful Knock implant is also made public.

### 2025-03 — First known intrusion at the large Polish plant

CERT Polska dates the earliest activity to between March and May. It could not confirm that the same actor was behind the later attack.

### 2025-08-20 — FBI warns about Center 16 and network devices

Cisco Talos publishes its Static Tundra research on the same day.

### 2025-12-29 — Coordinated attacks on Polish energy facilities

Wind and solar farms and two heat and power plants are hit, along with a manufacturer.

### 2026-01-30 — CERT Polska and ESET publish their analyses

CERT Polska points to Static Tundra. ESET links the wiper to Sandworm.

### 2026-06 — Attack on a UK energy-sector target

The attack is not made public until December.

### 2026-07-13 — Joint attribution and router advisory

The UK and EU member states attribute the Polish attack to Center 16 and announce sanctions. The Record notes that neither sanctioned Center 16 itself at that point. Nineteen agencies publish the router advisory.

### 2026-08-08 — Second Polish plant disclosed

CERT Polska describes the attack through the private cellular network.

### 2026-12-14 — UK attributes the June attack and sanctions Center 16

Poland issues its own attribution of both attacks.

### 2026-12-15 — Statement to Parliament

Ministers describe the target as small in scale.

## Remediation & Mitigation

1. Disable Cisco Smart Install on every device. The July 2026 advisory asks for this without exceptions.
2. Replace SNMP versions 1 and 2 with version 3, using authentication and encryption. Remove default community strings and limit which SNMP objects can be read or written.
3. Block TFTP, Smart Install, and SNMP at the network edge, and restrict management interfaces with access lists.
4. Replace end-of-life routers and switches. Patch the rest, starting with CVE-2018-0171.
5. Use strong, unique local passwords and Cisco type 8 hashing. Change any credentials stored on a device whose configuration may have been copied.
6. Require multifactor authentication on VPN gateways at energy sites, and remove default passwords from controllers, relays, and serial device servers.
7. Audit private cellular networks used for remote sites. CERT Polska recommends isolating devices from one another and treating the network as untrusted.
8. Watch for unexpected SNMP write requests, outbound TFTP traffic, new Group Policy objects, and firmware changes on controllers.
9. Keep offline copies of controller firmware and configurations so that damaged devices can be rebuilt.

## Sources & References

- [NSA, CISA, and partner agencies: Improve Router Hygiene to Protect Against Russian State-Sponsored Targeting](https://www.ic3.gov/CSA/2026/260713.pdf) — NSA, CISA, and partner agencies, 2026-07-13
- [UK Government: UK sanctions Russian spies behind cyber-attack on Britain](https://www.gov.uk/government/news/uk-sanctions-russian-spies-behind-cyber-attack-on-britain) — UK Government, 2026-12-14
- [UK Parliament: Attribution of first known offensive cyber-attack by the Russian state against the UK and response](https://questions-statements.parliament.uk/written-statements/detail/2026-12-15/hcws586) — UK Parliament, 2026-12-15
- [Polish Ministry of Foreign Affairs: MFA Statement on Russia's hostile cyber activity](https://www.gov.pl/web/diplomacy/mfa-statement-on-russias-hostile-cyber-activity) — Polish Ministry of Foreign Affairs, 2026-12-14
- [UK Government: UK and EU strike Russian cyber networks with new sanctions](https://www.gov.uk/government/news/uk-and-eu-strike-russian-cyber-networks-with-new-sanctions) — UK Government, 2026-07-13
- [CERT Polska: Energy Sector Incident Report – 29 December](https://cert.pl/uploads/docs/CERT_Polska_Energy_Sector_Incident_Report_2025.pdf) — CERT Polska, 2026-01-30
- [CERT Polska: Follow-Up Report of the December 2025 Energy Sector Incident](https://cert.pl/en/posts/2026/08/incident-follow-up-report-energy-sector-2025/) — CERT Polska, 2026-08-08
- [CERT Polska: Follow-Up Analysis of the 29 December 2025 Energy Sector Incident](https://cert.pl/en/uploads/docs/CERT_Polska_Energy_Sector_Incident_Follow_up_Report_2025.pdf) — CERT Polska, 2026-08-08
- [Federal Bureau of Investigation: Russian Government Cyber Actors Targeting Networking Devices, Critical Infrastructure](https://www.ic3.gov/PSA/2025/PSA250820) — Federal Bureau of Investigation, 2025-08-20
- [National Vulnerability Database: CVE-2008-4128 Detail](https://nvd.nist.gov/vuln/detail/CVE-2008-4128) — National Vulnerability Database, 2026-09-24
- [Cisco Talos: Russian state-sponsored espionage group Static Tundra compromises unpatched end-of-life network devices](https://blog.talosintelligence.com/static-tundra/) — Cisco Talos, 2025-08-20
- [ESET Research: DynoWiper update: Technical analysis and attribution](https://www.eset.com/blog/en/research/dynowiper-update-technical-analysis-attribution/) — ESET Research, 2026-01-30
- [The Record: UK blames Russia's FSB for cyberattack on energy sector, sanctions spy unit](https://therecord.media/uk-blames-fsb-for-energy-cyberattack) — The Record, 2026-12-14
- [Help Net Security: EU and UK blacklist Russia's cyber operators over efforts to destabilize Europe](https://www.helpnetsecurity.com/2026/07/13/eu-uk-russia-cyber-activity-sanctions/) — Help Net Security, 2026-07-13
