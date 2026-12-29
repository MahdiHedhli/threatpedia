---
eventId: "TP-2026-0524"
title: "Attacks on Polish Wind, Solar, and Heat-and-Power Sites, December 2025"
date: 2025-12-29
attackType: "Destructive Attack on Energy Infrastructure"
severity: critical
sector: "Energy & Utilities"
geography: "Poland"
threatActor: "Dragonfly (FSB Center 16)"
attributionConfidence: A1
reviewStatus: draft_ai
confidenceGrade: A
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "fsb-center-16-router-energy-sector-campaign-2026"
  - "dragonfly-energetic-bear"
  - "sandworm"
  - "orlen-tauron-cyberattacks-2026"
tags:
  - "poland"
  - "energy-sector"
  - "wind-power"
  - "solar-power"
  - "combined-heat-and-power"
  - "operational-technology"
  - "dynowiper"
  - "lazywiper"
  - "wiper"
  - "private-apn"
  - "fortigate"
  - "static-tundra"
  - "critical-infrastructure"
sources:
  - url: "https://cert.pl/uploads/docs/CERT_Polska_Energy_Sector_Incident_Report_2025.pdf"
    publisher: "CERT Polska"
    publisherType: government
    reliability: R1
    publicationDate: "2026-01-30"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://cert.pl/en/posts/2026/08/incident-follow-up-report-energy-sector-2025/"
    publisher: "CERT Polska"
    publisherType: government
    reliability: R1
    publicationDate: "2026-08-08"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://cert.pl/en/uploads/docs/CERT_Polska_Energy_Sector_Incident_Follow_up_Report_2025.pdf"
    publisher: "CERT Polska"
    publisherType: government
    reliability: R1
    publicationDate: "2026-08-08"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.gov.pl/web/primeminister/poland-stops-cyberattacks-on-energy-infrastructure"
    publisher: "Chancellery of the Prime Minister of Poland"
    publisherType: government
    reliability: R1
    publicationDate: "2026-01-15"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.gov.pl/web/diplomacy/mfa-statement-on-russias-hostile-cyber-activity"
    publisher: "Polish Ministry of Foreign Affairs"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-14"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.gov.uk/government/news/uk-and-eu-strike-russian-cyber-networks-with-new-sanctions"
    publisher: "UK Government"
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-13"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.eset.com/blog/en/research/dynowiper-update-technical-analysis-attribution/"
    publisher: "ESET Research"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-01-30"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://dragos.com/blog/poland-power-grid-attack-electrum-targets-distributed-energy-2025"
    publisher: "Dragos"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-01-28"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://thehackernews.com/2026/01/poland-attributes-december-cyber.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R3
    publicationDate: "2026-01-31"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.securityweek.com/novel-private-apn-pivot-let-hackers-sabotage-second-polish-energy-facility/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-10"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1133"
    techniqueName: "External Remote Services"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "CERT Polska maps this technique. The farms and the large plant were entered through FortiGate VPN services that did not require multifactor authentication."
  - techniqueId: "T1078.001"
    techniqueName: "Default Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "CERT Polska describes default credentials being used on grid controllers, protection relays, operator computers, serial device servers, and the WAGO controller at the smaller plant."
  - techniqueId: "T1046"
    techniqueName: "Network Service Discovery"
    tactic: "Discovery"
    attack-version: "v19"
    confidence: confirmed
    evidence: "CERT Polska's follow-up report describes scans of the private cellular network and the smaller plant's internal subnets from December 18, 2025."
  - techniqueId: "T1003"
    techniqueName: "OS Credential Dumping"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "CERT Polska maps this technique to credential theft from LSASS, NTDS, and the SAM and SYSTEM stores."
  - techniqueId: "T1572"
    techniqueName: "Protocol Tunneling"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "CERT Polska's follow-up report describes SSH tunnels through a wind farm's cellular router and a WAGO controller."
  - techniqueId: "T1484.001"
    techniqueName: "Group Policy Modification"
    tactic: "Defense Impairment"
    attack-version: "v19"
    confidence: confirmed
    evidence: "CERT Polska maps this technique to distribution of the wiper through the Default Domain Policy."
  - techniqueId: "T1485"
    techniqueName: "Data Destruction"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "CERT Polska maps this technique to file corruption by the wiper."
  - techniqueId: "T1495"
    techniqueName: "Firmware Corruption"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "CERT Polska says corrupted firmware was loaded onto Hitachi controllers, which then restarted in a loop."
  - techniqueId: "T1531"
    techniqueName: "Account Access Removal"
    tactic: "Impact"
    attack-version: "v19"
    confidence: probable
    evidence: "CERT Polska says attackers set new passwords on Siemens controllers and Moxa devices, which locked out operators."
---

## Summary

On December 29, 2025, attackers tried to disable energy facilities across Poland in the middle of a cold spell. They hit at least 30 wind and solar farms, a large combined heat and power (CHP) plant, and a manufacturing company. In August 2026, CERT Polska disclosed a further victim: a smaller CHP plant that heats the homes of about 50,000 people.

Equipment was damaged, but customers did not lose power or heat. The farms kept generating electricity after grid operators lost contact with them. At the smaller plant, a steam turbine and a water treatment system stopped for a short time.

The smaller plant was reached in an unusual way. The attackers broke into a wind farm, then crossed a private cellular network run by a grid operator. CERT Polska says this is the first time that route into industrial systems has been observed in a real attack.

Poland, the UK, and EU member states officially attribute the attack to Center 16 of Russia's Federal Security Service (FSB), known to researchers as [Dragonfly](/threat-actors/dragonfly-energetic-bear/) or Static Tundra. Not all researchers agreed. In January 2026, before those statements, ESET linked the wiper to [Sandworm](/threat-actors/sandworm/), a group tied to Russian military intelligence, with medium confidence. Dragos named an overlapping group with moderate confidence.

## Technical Analysis

### Wind and solar farms

Each affected site had a FortiGate device whose VPN service was open to the internet and did not require multifactor authentication. CERT Polska notes that operators in this industry often reuse accounts and passwords across sites. Once inside, the attackers went after the equipment that lets a grid operator monitor and control a site:

- **Hitachi grid controllers** received corrupted firmware and then restarted in a loop.
- **Mikronika controllers** had their files deleted.
- **Hitachi protection relays** had files deleted in two cases.
- **Moxa serial device servers** were reset, given new passwords, and assigned unusable network addresses.
- **Mikronika operator computers** running Windows were wiped with malware called DynoWiper.

Default credentials opened many of these devices. Where an operator computer did not use the default administrator password, the attackers failed to guess it and the computer survived.

### The large heat and power plant

This plant supplies heat to nearly half a million customers. Intruders were active there from between March and May 2025, and in the second half of July they copied the domain's credential database. More activity followed late in the year. CERT Polska could not fully confirm that one actor was behind both periods.

On December 29, the attackers used Windows Group Policy to spread DynoWiper. Endpoint protection halted it after it had started overwriting data on more than 100 machines. A second attempt with a slightly changed version also failed.

### The smaller heat and power plant

CERT Polska's follow-up report says that this case took more than three months to analyze, which is why it was missing from the January report. The path into the plant ran through several devices:

1. A FortiGate device at a wind farm, where VPN accounts lacked multifactor authentication.
2. The wind farm's Teltonika cellular router, which held a SIM card for the grid operator's private network, known as a private APN.
3. A WAGO controller at the plant, reachable over that network and still using a default password.
4. The plant's own industrial network.

The third step should not have been possible. A misconfiguration let any device on the private network connect to any other. CERT Polska surveyed organizations with similar setups and found the configuration common in Poland. It thinks the same is likely elsewhere.

On December 29, the attackers switched Siemens S7-300, S7-1200, and S7-1500 controllers to stop mode and locked them with a password. They also disabled seven Moxa serial servers and three network switches, and left the WAGO controller unable to start. Staff at first suspected a mistake by a contractor's engineers.

### The wipers

DynoWiper overwrites parts of files and then deletes them. CERT Polska found no command-and-control function and no attempt to stay on the machine. ESET says that the samples it studied affect only ordinary IT systems, not industrial ones.

The manufacturing company was attacked with a different, PowerShell-based wiper called LazyWiper. CERT Polska regards that company as an opportunistic target.

## Attack Chain

### Stage 1: Early access

Intruders were present at the large CHP plant from between March and May 2025. CERT Polska also describes theft of email and files from an unnamed organization's Microsoft cloud services, with a focus on industrial control projects.

### Stage 2: Entry and scanning

Attackers logged in through VPN services on FortiGate devices. Scanning of the private cellular network began on December 18. At sites with Mikronika equipment, scanning and login attempts were logged on December 25.

### Stage 3: Movement into industrial systems

Default credentials gave access to controllers, relays, and operator computers. At the smaller plant, the attackers tunneled through the WAGO controller and connected to three Siemens controllers on December 25.

### Stage 4: Destruction

On December 29, the attackers damaged or locked industrial devices and launched wipers.

### Stage 5: Covering tracks

FortiGate devices were reset to factory settings, which erased their logs. The wind farm router used to reach the smaller plant was reset about 30 minutes after the last activity in the plant.

## Impact Assessment

**Electricity:** The farms lost communication with grid operators, so they could not be controlled remotely, but generation continued. CERT Polska says the stability of the power system was not affected, and would not have been even if all 30 sites had stopped producing.

**Heat:** Neither plant's customers lost heat. CERT Polska states this for the smaller plant. For the large plant, The Hacker News reported that the attack failed to interrupt supply.

**Equipment:** Some controllers were left unusable. At the smaller plant, staff recovered the Siemens controllers by restoring factory settings and loading backups. That shortened the outage but erased the controllers' logs.

**What might have happened:** The UK government said the attack could have left 500,000 people without electricity. CERT Polska's finding on grid stability is more cautious. The two statements address different questions: one concerns people losing supply, the other the balance of the national system.

## Attribution

Governments attribute the attack to FSB Center 16. Two security companies had earlier pointed to a group linked to a different Russian service, the GRU.

| Source | Date | Assessment |
| --- | --- | --- |
| Prime Minister Donald Tusk | January 15, 2026 | Groups directly linked to the Russian services |
| Dragos | January 28, 2026 | ELECTRUM, moderate confidence |
| CERT Polska | January 30, 2026 | Infrastructure overlaps with Static Tundra |
| ESET | January 30, 2026 | Sandworm, medium confidence, for the wiper only |
| UK with EU member states | July 13, 2026 | FSB Center 16 |
| Polish foreign ministry | December 14, 2026 | FSB Center 16, "very high degree of confidence" |

**The case for Center 16.** CERT Polska concluded that one actor carried out the attacks in its January report. It found that the servers and other infrastructure overlapped with those of Static Tundra, and called this the first publicly described destructive activity by that cluster. The foreign ministry later named the FSB unit outright.

**The case for Sandworm.** ESET cites the use of wipers, the way they were deployed through Group Policy, and Sandworm's interest in energy companies. It had no view of how the intruders got in and said another group may have prepared the ground. Dragos's name ELECTRUM refers to a group that overlaps with Sandworm, which is linked to the GRU, not the FSB.

**Where they conflict.** CERT Polska saw some similarity between DynoWiper and older Sandworm tools but considered it too weak for attribution. It could not determine whether Sandworm took part. The ESET and Dragos assessments came before the government statements, and no later revision by either company was found as of December 25, 2026.

**The smaller plant.** CERT Polska's August report does not name an actor. It describes the intrusion as starting from a wind farm entry point like those used in the wider attack.

The [attacks on Orlen and Tauron](/incidents/orlen-tauron-cyberattacks-2026/) in December 2026 are separate events. Authorities had not linked them to this one.

## Timeline

### 2025-03 — First known intrusion at the large plant

CERT Polska dates the earliest activity to between March and May 2025. The credential database was copied in the second half of July.

### 2025-12-18 — Private network scanned

Attackers begin scanning the grid operator's private cellular network.

### 2025-12-25 — Controllers reached at the smaller plant

Attackers connect to three Siemens controllers. Scanning and login attempts are logged at farms with Mikronika equipment.

### 2025-12-29 — Destructive attack

Attackers are active in the smaller plant's network from about 5:30 a.m. to 10:10 a.m. The plant notices trouble at about 7:00 a.m. and starts recovery at about 7:30 a.m. The wind and solar farms, the large plant, and the manufacturer are attacked the same day.

### 2026-01-15 — Government discloses the attacks

Tusk blames groups linked to Russian services. He refers to two CHP plants and gives the dates as December 29 and 30.

### 2026-01-30 — CERT Polska publishes its report

ESET publishes its attribution of DynoWiper on the same day.

### 2026-07-13 — UK and EU states blame the FSB

The UK announces the joint attribution to Center 16.

### 2026-08-08 — Second plant disclosed in detail

CERT Polska publishes the follow-up report on the smaller plant and the private network route.

### 2026-12-14 — Poland names Center 16

The foreign ministry attributes the attacks to the unit. The UK imposes sanctions on it the same day.

## Remediation & Mitigation

CERT Polska's August recommendations concern private cellular networks:

- Treat a private APN as an untrusted network, and separate it from industrial systems.
- Turn on client isolation so that devices on the network cannot reach each other.
- Allow only the traffic that the process needs between the APN gateway and the plant, and watch for deviations.
- Do not expose web administration, SSH, or Telnet on interfaces that face the APN.
- Change default passwords on every connected device.
- Send gateway logs to a central system, and include the APN in penetration tests.

The findings of the January report point to further steps:

- Require multifactor authentication on every VPN account, and do not reuse credentials between sites.
- Change default accounts on controllers, relays, serial servers, and operator computers, and disable those not needed.
- Turn on firmware signature checks where the device supports them.
- Keep offline backups of controller programs and configurations. They shortened the outage at the smaller plant.
- Forward firewall and router logs off the device, since attackers erased local copies.
- Investigate unexplained process stops as possible intrusions as well as engineering errors.

## Sources & References

- [CERT Polska: Energy Sector Incident Report – 29 December](https://cert.pl/uploads/docs/CERT_Polska_Energy_Sector_Incident_Report_2025.pdf) — CERT Polska, 2026-01-30
- [CERT Polska: Follow-Up Report of the December 2025 Energy Sector Incident](https://cert.pl/en/posts/2026/08/incident-follow-up-report-energy-sector-2025/) — CERT Polska, 2026-08-08
- [CERT Polska: Energy Sector Incident Follow-up Report 2025 (PDF)](https://cert.pl/en/uploads/docs/CERT_Polska_Energy_Sector_Incident_Follow_up_Report_2025.pdf) — CERT Polska, 2026-08-08
- [Chancellery of the Prime Minister of Poland: Poland Stops Cyberattacks on Energy Infrastructure](https://www.gov.pl/web/primeminister/poland-stops-cyberattacks-on-energy-infrastructure) — Chancellery of the Prime Minister of Poland, 2026-01-15
- [Polish Ministry of Foreign Affairs: MFA Statement on Russia's hostile cyber activity](https://www.gov.pl/web/diplomacy/mfa-statement-on-russias-hostile-cyber-activity) — Polish Ministry of Foreign Affairs, 2026-12-14
- [UK Government: UK and EU strike Russian cyber networks with new sanctions](https://www.gov.uk/government/news/uk-and-eu-strike-russian-cyber-networks-with-new-sanctions) — UK Government, 2026-07-13
- [ESET Research: DynoWiper update: Technical analysis and attribution](https://www.eset.com/blog/en/research/dynowiper-update-technical-analysis-attribution/) — ESET Research, 2026-01-30
- [Dragos: Poland Power Grid Attack Targets Distributed Energy Facilities](https://dragos.com/blog/poland-power-grid-attack-electrum-targets-distributed-energy-2025) — Dragos, 2026-01-28
- [The Hacker News: CERT Polska Details Coordinated Cyber Attacks on 30+ Wind and Solar Farms](https://thehackernews.com/2026/01/poland-attributes-december-cyber.html) — The Hacker News, 2026-01-31
- [SecurityWeek: Novel Private APN Pivot Let Hackers Sabotage Second Polish Energy Facility](https://www.securityweek.com/novel-private-apn-pivot-let-hackers-sabotage-second-polish-energy-facility/) — SecurityWeek, 2026-08-10
