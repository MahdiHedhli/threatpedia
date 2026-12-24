---
eventId: "TP-2026-0060"
title: "First VPN Cybercrime Infrastructure Disrupted in Multinational Takedown"
date: 2026-05-21
attackType: "Law Enforcement Disruption"
severity: high
sector: "Cybercrime Infrastructure"
geography: "Global"
threatActor: "First VPN Service"
attributionConfidence: A1
reviewStatus: "draft_ai"
confidenceGrade: B
generatedBy: "dangermouse-bot"
generatedDate: 2026-05-28
cves: []
relatedSlugs: []
tags:
  - "vpn"
  - "ransomware"
  - "infrastructure-seizure"
  - "law-enforcement"
  - "europol"
  - "eurojust"
  - "ofac"
  - "sanctions"
  - "operation-saffron"
sources:
  - url: "https://www.europol.europa.eu/media-press/newsroom/news/cybercriminal-vpn-used-ransomware-actors-dismantled-in-global-crackdown"
    publisher: "European Union Agency for Law Enforcement Cooperation"
    publisherType: government
    reliability: R1
    publicationDate: "2026-05-21"
    accessDate: "2026-05-28"
    archived: false
  - url: "https://www.eurojust.europa.eu/news/eurojust-coordinated-investigation-shuts-down-criminal-vpn-network"
    publisher: "European Union Agency for Criminal Justice Cooperation"
    publisherType: government
    reliability: R1
    publicationDate: "2026-05-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.ic3.gov/CSA/2026/260521.pdf"
    publisher: "Federal Bureau of Investigation"
    publisherType: government
    reliability: R1
    publicationDate: "2026-05-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://home.treasury.gov/news/press-releases/sb0559"
    publisher: "U.S. Department of the Treasury"
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.govinfo.gov/content/pkg/FR-2026-07-15/html/2026-14247.htm"
    publisher: "Federal Register"
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-15"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.trmlabs.com/resources/blog/ofac-sanctions-firstvpn-and-ransomware-enablers-behind-attacks-on-americans"
    publisher: "TRM Labs"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-07-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bitdefender.com/en-us/blog/businessinsights/operation-saffron-bitdefender-joins-first-vpn-takedown"
    publisher: "Bitdefender"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-05-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://helpnetsecurity.com/2026/05/21/operation-saffron-first-vpn-takedown"
    publisher: "Help Net Security"
    publisherType: media
    reliability: R2
    publicationDate: "2026-05-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/police-seize-first-vpn-service-used-in-ransomware-data-theft-attacks/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-05-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://assets.publishing.service.gov.uk/media/6a548b38a6586e258d371cf2/Sanctions_Notice__Cyber__13_July_2026.pdf"
    publisher: "UK Foreign, Commonwealth & Development Office"
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cyberscoop.com/europol-take-down-first-vpn-cybercrime/"
    publisher: "CyberScoop"
    publisherType: media
    reliability: R2
    publicationDate: "2026-05-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cyberscoop.com/us-sanctions-first-vpn-ransomware/"
    publisher: "CyberScoop"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-14"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1090"
    techniqueName: "Proxy"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The FBI maps First VPN Service to T1090 and says that at least 25 ransomware groups used its infrastructure for reconnaissance and intrusions."
---

## Summary

On 2026-05-19 and 2026-05-20, authorities led by France and the Netherlands, with support from Europol and Eurojust, shut down First VPN Service (also called 1VPNS), a VPN provider marketed to cybercriminals. The action, named Operation Saffron, dismantled at least 33 servers and seized the domains `1vpns.com`, `1vpns.net`, and `1vpns.org` and associated onion sites. Officers also searched a property in Ukraine and interviewed a suspect.

The FBI says at least 25 ransomware groups used the service for reconnaissance and intrusions. Europol shared information on 506 users with partner countries.

On 2026-07-13, the U.S. Treasury's Office of Foreign Assets Control (OFAC) sanctioned First VPN Service and Dmytro Rashevskyi, a Ukrainian national it identifies as the service's administrator. OFAC also sanctioned Yevgeniy Vladimirovich Silayev, a Belarusian national accused of selling tools that hide malware from security products. Sanctions are administrative measures, not criminal convictions.

## Technical Analysis

**The service.** The FBI says First VPN had been active since about 2014 and, as of April 2026, ran about 32 exit servers in 27 countries, three of them in the United States. It offered several connection protocols, including OpenConnect, WireGuard, Outline, and a VLESS option that can make VPN traffic look like ordinary HTTPS. Some plans let customers route traffic through as many as four nodes. Subscriptions lasted from one day to one year and were paid in cryptocurrency.

**The market.** The FBI describes advertising almost entirely on criminal forums. Treasury says the service promised to keep no logs and to refuse cooperation with law enforcement. It also says Rashevskyi used false identities to rent infrastructure from companies that might have turned him away after abuse complaints.

**The police operation.** According to BleepingComputer, investigators got inside the infrastructure before the shutdown, obtained the user database, and identified connections used in attacks. Dutch police said they had access to users' traffic before the service went offline. Europol circulated 83 intelligence packages. Help Net Security reports more than 5,000 accounts since 2014.

**Payments.** TRM Labs, a blockchain analysis company, traced small payments to First VPN that it attributes to three ransomware groups: $715 from Anubis (December 2025 and March 2026), $120 from [Qilin](/threat-actors/qilin/) (January 2026), and $58 from Sinobi (February 2026). These are one company's tracing results.

## Attack Chain

This record covers a law enforcement action. The stages describe how the service was used and how it was shut down.

### Stage 1: Service Operation

First VPN rented servers in many countries and sold access to customers who wanted to hide their location and identity.

### Stage 2: Criminal Use

Ransomware actors used the exit servers for network reconnaissance and intrusions. The FBI also links the addresses to scanning, botnets, denial-of-service attacks, scams, and hacking.

### Stage 3: Investigation and Infiltration

French and Dutch investigators worked through a joint investigation team, gained access to the infrastructure, and collected user data.

### Stage 4: Shutdown

Servers and domains were seized on 2026-05-19 and 2026-05-20. Users received a message saying that the service was offline and that they had been identified.

### Stage 5: Sanctions

OFAC added the service, its alleged administrator, and a separate malware-tool seller to its sanctions list in July.

## Impact Assessment

The shutdown removed infrastructure that Treasury ties to attacks on U.S. businesses, financial services companies, hospitals, and municipal governments. Treasury does not name victims or give a loss figure for First VPN alone. Its estimate of billions of dollars in losses covers ransomware groups that used the services of any of the sanctioned parties.

The user data may matter longer than the servers. Bitdefender, which supported the investigation, repeats Europol's figures of 83 intelligence packages and 506 users, and CyberScoop reported in May that the material was supporting 21 other investigations. No arrests or charges of First VPN customers were found in public sources as of 2026-12-24.

OFAC's action generally bars U.S. persons from dealing with the designated parties and blocks their property under U.S. jurisdiction. The Federal Register notice lists cryptocurrency addresses tied to the service and to Rashevskyi, which exchanges and compliance teams can screen against.

## Attribution

The threat actor listed for this record is the disrupted service, not the police who acted against it or the customers who used it. The attribution rests on U.S. government action.

OFAC designated First VPN Service, Rashevskyi, and Silayev under Executive Order 13694, as amended, for supporting cyber-enabled activity involving ransomware. The notice places the service and Rashevskyi in Dnipro, Ukraine, and gives October 2014 as the date the service was established. Treasury does not say that Silayev worked for First VPN; it describes him as a seller of "cryptors" to ransomware operators.

Accounts of what happened to the administrator in May differ. Eurojust reports a search and an interview of a suspect in Ukraine, and Help Net Security says the operator was interviewed. CyberScoop, BleepingComputer, and Bitdefender reported an arrest. Neither Europol nor Eurojust named the person, and CyberScoop notes that Treasury did not say whether Rashevskyi is the same individual. No public criminal charge against Rashevskyi was found.

Treasury coordinated the timing with the United Kingdom, which sanctioned other cyber actors that day. The British notice does not list First VPN, Rashevskyi, or Silayev.

The FBI names only one of the 25 or more ransomware groups, Avaddon. Use of the service by a group does not mean that the group ran it.

## Timeline

### 2014 — Service Begins

OFAC gives October 2014 as the date First VPN Service was established.

### 2021-12 — Investigation Opens

The criminal investigation began, according to Europol.

### 2022-05 — Eurojust Case

Eurojust opened a case at the request of French authorities. It later hosted 16 coordination meetings.

### 2023-11 — Joint Investigation Team

France and the Netherlands set up a joint investigation team through Eurojust.

### 2026-05-19 — Action Days

Over two days, authorities from France, the Netherlands, Luxembourg, Romania, Switzerland, Ukraine, and the United Kingdom took part in the joint action. A wider Europol task force included investigators from 16 countries.

### 2026-05-21 — Public Announcement

Europol and Eurojust announced the operation. The FBI issued FLASH-20260521-001 with the service's current and past addresses.

### 2026-07-13 — U.S. Sanctions

OFAC sanctioned First VPN Service, Rashevskyi, and Silayev.

### 2026-07-15 — Federal Register Notice

The designations were published at 91 FR 43452.

## Remediation & Mitigation

**Search past logs.** The FBI's notice lists current and historical First VPN addresses. Compare them with VPN, firewall, and login records from before the shutdown. The FBI warns that addresses may since have been reassigned, so a match needs supporting evidence, and that the list applies only to this service and not to others with similar names.

**Reduce the value of anonymous access:**
- Require multi-factor authentication for all remote access.
- Limit SSH and other management interfaces to trusted ranges.
- Apply conditional access rules to logins from VPN, hosting, and proxy networks.
- Watch for impossible travel, simultaneous sessions from distant places, and changed device fingerprints.
- Do not rely on address blocking alone, because customers can move to another provider.

**Check sanctions exposure.** Organizations that handle cryptocurrency or ransom payments should screen against the names and addresses in the OFAC notice and take legal advice before any payment that could reach a listed party.

## Sources & References

- [European Union Agency for Law Enforcement Cooperation: Cybercriminal VPN used by ransomware actors dismantled in global crackdown](https://www.europol.europa.eu/media-press/newsroom/news/cybercriminal-vpn-used-ransomware-actors-dismantled-in-global-crackdown) — European Union Agency for Law Enforcement Cooperation, 2026-05-21
- [European Union Agency for Criminal Justice Cooperation: Eurojust coordinated investigation shuts down criminal VPN network](https://www.eurojust.europa.eu/news/eurojust-coordinated-investigation-shuts-down-criminal-vpn-network) — European Union Agency for Criminal Justice Cooperation, 2026-05-21
- [Federal Bureau of Investigation: “First VPN Service” Used by Ransomware Actors to Compromise Systems](https://www.ic3.gov/CSA/2026/260521.pdf) — Federal Bureau of Investigation, 2026-05-21
- [U.S. Department of the Treasury: Treasury Sanctions Malware and Infrastructure Providers Supporting Ransomware Attacks Against Americans](https://home.treasury.gov/news/press-releases/sb0559) — U.S. Department of the Treasury, 2026-07-13
- [Federal Register: Notice of OFAC Sanctions Action](https://www.govinfo.gov/content/pkg/FR-2026-07-15/html/2026-14247.htm) — Federal Register, 2026-07-15
- [TRM Labs: OFAC Sanctions FirstVPN and Ransomware Enablers Behind Attacks on Americans](https://www.trmlabs.com/resources/blog/ofac-sanctions-firstvpn-and-ransomware-enablers-behind-attacks-on-americans) — TRM Labs, 2026-07-13
- [Bitdefender: Operation Saffron: Bitdefender Joins “First VPN” Takedown](https://www.bitdefender.com/en-us/blog/businessinsights/operation-saffron-bitdefender-joins-first-vpn-takedown) — Bitdefender, 2026-05-21
- [Help Net Security: Authorities dismantle First VPN, used by ransomware actors](https://helpnetsecurity.com/2026/05/21/operation-saffron-first-vpn-takedown) — Help Net Security, 2026-05-21
- [BleepingComputer: Police seize “First VPN” service used in ransomware, data theft attacks](https://www.bleepingcomputer.com/news/security/police-seize-first-vpn-service-used-in-ransomware-data-theft-attacks/) — BleepingComputer, 2026-05-21
- [UK Foreign, Commonwealth & Development Office: Sanctions Notice: 13 July 2026](https://assets.publishing.service.gov.uk/media/6a548b38a6586e258d371cf2/Sanctions_Notice__Cyber__13_July_2026.pdf) — UK Foreign, Commonwealth & Development Office, 2026-07-13
- [CyberScoop: European authorities take down prolific cybercrime VPN service](https://cyberscoop.com/europol-take-down-first-vpn-cybercrime/) — CyberScoop, 2026-05-21
- [CyberScoop: Treasury sanctions First VPN Service, others for abetting ransomware gangs](https://cyberscoop.com/us-sanctions-first-vpn-ransomware/) — CyberScoop, 2026-07-14
