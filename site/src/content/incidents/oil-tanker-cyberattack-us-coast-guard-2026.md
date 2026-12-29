---
eventId: "TP-2026-0462"
title: "US-Bound Tankers Hacked and Boarded by Coast Guard and FBI"
date: 2026-08-21
attackType: "Network Intrusion"
severity: high
sector: "Transportation"
geography: "United States"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: "draft_ai"
confidenceGrade: C
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "fortibleed-fortigate-credential-harvesting-campaign-2026"
tags:
  - "maritime"
  - "shipping"
  - "oil-tanker"
  - "vl-prosperity"
  - "operational-technology"
  - "coast-guard"
  - "fbi"
  - "critical-infrastructure"
  - "fortigate"
sources:
  - url: "https://www.uscg.mil/Portals/0/Images/cyber/Maritime%20Cyber%20Alert%2002-26%20%28joint%20with%20FBI%29_TLP%20CLEAR.pdf"
    publisher: "US Coast Guard Cyber Command"
    publisherType: government
    reliability: R1
    publicationDate: "2026-09-04"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://therecord.media/oil-tanker-cyberattack-coast-guard-fbi"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-16"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.govinfosecurity.com/us-boarded-2-oil-tankers-to-investigate-cyberattacks-a-32846"
    publisher: "GovInfoSecurity"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-16"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.cbsnews.com/news/coast-guard-fbi-board-oil-tanker-texas/"
    publisher: "CBS News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-16"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.cbsnews.com/news/coast-guard-fbi-boarded-energy-tankers-cyberattacks-amy-grable-iran/"
    publisher: "CBS News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-16"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bairdmaritime.com/security/non-naval-security/hackers-infiltrate-systems-of-two-us-bound-ships-officials-say"
    publisher: "Reuters"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-17"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://gcaptain.com/us-coast-guard-and-fbi-conduct-cyberattack-probes-on-tankers/"
    publisher: "gCaptain"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-16"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://abc7news.com/story/coast-guard-fbi-investigating-2-oil-tankers-bound-us-hit-cyberattacks-sources/19838934/"
    publisher: "ABC News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-16"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.securityweek.com/cyberattacks-on-two-oil-tankers-prompt-coast-guard-fbi-to-board-vessels/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-17"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.marinelink.com/news/us-bound-tankers-hacked-says-uscg-543079"
    publisher: "MarineLink"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-18"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.dragos.com/blog/vl-prosperity-mtsa-maritime-cybersecurity"
    publisher: "Dragos"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-09-24"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.govinfosecurity.com/coast-guard-boardings-hacked-vessels-new-details-a-33027"
    publisher: "GovInfoSecurity"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-06"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.yahoo.com/news/us/articles/coast-guard-boards-2-foreign-030721274.html"
    publisher: "Fox News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-24"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.israelhayom.com/2026/11/24/us-iran-cyberattacks-tankers-probe/"
    publisher: "Israel Hayom"
    publisherType: media
    reliability: R3
    publicationDate: "2026-11-24"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: possible
    evidence: "An unnamed federal official told GovInfoSecurity that both intrusions exploited known vulnerabilities in onboard systems. The systems were not identified, and neither agency has confirmed the method."
---

## Summary

In August 2026, the US Coast Guard and the FBI boarded two foreign-flagged tankers in the Gulf of Mexico because there were signs that hackers had broken into the ships' networks. The boardings took place on August 21 and August 24. Both ships were heading for the United States.

The agencies confirmed the operation in mid-September. They reported no disruption to operations, no loss of stability, no danger to the crews, and no harm to the environment. The Coast Guard blamed "foreign cyber actors" but named no country or group.

The agencies did not name the ships. Several news organizations identified the first as the *VL Prosperity*, a Liberian-flagged supertanker bound for Galveston, Texas. Its manager, HMM Ocean Service, confirmed the boarding to CBS News. gCaptain reported the company as saying that the Coast Guard had cleared the ship for normal operations.

Much of what has been written about the attack goes further than the official record. The sections below keep the two apart.

## Technical Analysis

### What Officials Have Confirmed

- There were indications that the networks of both ships had been compromised.
- The team that boarded the first ship included Coast Guard law enforcement officers, a vessel inspector, a Coast Guard Cyber Protection Team, and the FBI's Cyber Action Team.
- They examined the ship's information technology and its operational technology, which is the equipment that runs machinery and cargo systems.
- The captain, crew, and company staff on shore helped to remove the threat.

Rear Adm. Amy Grable, who leads Coast Guard Cyber Command, told CBS News that the review found evidence of a malicious cyber actor. She said nothing found suggested the ship was unsafe to operate. SecurityWeek, citing the CBS interview, reported that the team spent four days on board, and that Coast Guard teams had done an estimated 40 to 50 similar boardings in the past year.

The agencies have not said which specific systems were entered, how, or for how long.

### What Has Been Reported but Not Confirmed

| Report | Who carried it | Status |
|---|---|---|
| The first ship lost communications for more than 30 hours near the Strait of Gibraltar | ABC News, citing unnamed sources; the Iranian state media agency Mehr, citing an unnamed crew member | Not confirmed by either agency |
| Both intrusions used known vulnerabilities that had not been patched | GovInfoSecurity, citing one unnamed federal official | Not confirmed; no vulnerability named |

Iranian state media also made claims about the ship's machinery. CBS News and Reuters attributed them to those outlets without confirming them. Dragos said they were unconfirmed and that it had not verified the reported compromise. Mehr's account rests on one unnamed crew member.

### The Coast Guard and FBI Alert

On September 4, before the boardings became public, Coast Guard Cyber Command and the FBI warned the maritime industry about attacks on Fortinet FortiGate devices, which act as firewalls and remote access gateways. The alert says nation-state actors were exploiting them at port facilities and on vessels. It names CVE-2026-24858 and CVE-2025-25252, and it points to a leak of credentials for about 74,000 Fortinet devices known as [FortiBleed](/campaigns/fortibleed-fortigate-credential-harvesting-campaign-2026/).

The alert names no ship and does not mention the August boardings. The Wall Street Journal later reported that attackers had used Fortinet equipment to reach ships, according to Fox News. Neither agency has said that this is how the two tankers were breached.

## Attack Chain

The agencies have not published a sequence of events. This outline shows what is known at each point.

### Stage 1: Entry

Unknown. One unnamed official blamed known vulnerabilities in onboard systems.

### Stage 2: Activity on the Ship's Network

Officials confirm malicious activity on the first ship's IT systems. They have not said whether it reached the equipment that runs the ship.

### Stage 3: Effects

ABC News, citing unnamed sources, and Mehr, an Iranian state media agency, describe a loss of communications. The agencies report no disruption to operations.

### Stage 4: Response

The Coast Guard and FBI teams boarded the ships at sea, examined their systems, and worked with the crews to remove the threat. GovInfoSecurity says both ships were then allowed to continue to their destinations.

## Impact Assessment

**Confirmed effects are limited.** No injury, spill, or operational failure was reported. The *VL Prosperity* was at anchor near Galveston in mid-September, according to ship-tracking data cited by Reuters. Its manager said then that it was waiting for the investigators' final report.

**The possible effects explain the response.** The *VL Prosperity* is 333 meters long and can carry about 2.3 million barrels of oil. Losing control of such a ship near a port could be serious. Rear Adm. Grable told CBS News that her main concern is the connection between office systems and the systems that control propulsion and navigation. She was describing a general risk, not a finding about this ship.

**The second ship is less clear.** The joint statement was reported as covering two oil tankers. A Bloomberg report carried by gCaptain called the second a liquefied natural gas carrier. Dragos named it as the *Kohaku*, which GovInfoSecurity describes as a Marshall Islands-flagged carrier of liquefied petroleum gas.

**Other ships may be involved.** The Wall Street Journal reported in November that as many as 50 ships may have been targeted, according to Fox News and Israel Hayom. This is a press figure from unnamed officials, not a published count, and it does not mean that 50 ships were breached.

## Attribution

Nobody has been publicly identified, and no group is reported to have claimed the attack. The strongest official wording is the Coast Guard's "foreign cyber actors." According to Israel Hayom, The Wall Street Journal reported that the *VL Prosperity*'s captain received a ransom note, and that it could not determine who sent it.

ABC News reported that investigators were looking at whether Iran, or someone taking advantage of its conflict with the United States, was responsible. The Wall Street Journal described Iran as the main suspect in the wider set of attacks, with Russia also considered, according to Israel Hayom. The same article quotes an unnamed Trump administration official who said the United States had found no evidence of Iranian involvement.

Early coverage by Iranian media shows that they knew of the incident. It does not show who was behind it. SecurityWeek reported in September that investigators had not determined whether the two cases were connected.

## Timeline

### 2026-08-07 — Reported Date of the Attack

Mehr, an Iranian state media agency, later says the *VL Prosperity* was attacked on this day near the Strait of Gibraltar. US agencies have not confirmed the date.

### 2026-08-20 — Iranian Media Report the Attack

The Iranian state media agency Mehr publishes its account, citing an unnamed crew member.

### 2026-08-21 — First Boarding

Coast Guard and FBI specialists board the first ship in the Gulf of Mexico.

### 2026-08-24 — Second Boarding

A joint team boards a second ship.

### 2026-09-04 — Maritime Cyber Alert

Coast Guard Cyber Command and the FBI warn about attacks on FortiGate devices in the maritime sector.

### 2026-09-16 — Agencies Confirm the Boardings

The FBI and Coast Guard issue a joint statement after press reports about the first ship.

### 2026-10-06 — Known Vulnerabilities Blamed

GovInfoSecurity reports an unnamed federal official's view that both incidents were preventable and used known, unpatched vulnerabilities.

### 2026-11-23 — Coast Guard Repeats Its Statement

Following The Wall Street Journal's report on a wider set of attacks, the Coast Guard again describes the two boardings and "foreign cyber actors." No later official finding was located as of December 25, 2026.

## Remediation & Mitigation

The first six points follow the Coast Guard and FBI alert. They apply to any ship or port that uses FortiGate devices.

- Install fixes for known FortiGate vulnerabilities, starting with devices that can be reached from the internet.
- Keep firewall and remote access logs, and review them for unusual activity.
- Confirm that business networks and operational technology are separated. Check firewall rules and look for accounts nobody recognizes.
- Reset any password that may have been exposed, starting with administrator accounts.
- Require multi-factor authentication for every remote access user and administrator portal.
- Replace devices that the manufacturer no longer supports.
- Keep an inventory of connected systems on board, including those that suppliers manage. Dragos recommends this as the first step.
- Practice running propulsion, steering, and cargo systems by hand, so that the crew can work without the network.

**Reporting.** Under Coast Guard rules, a cyber incident can count as a hazardous condition that a ship must report before it arrives in the United States. Dragos says foreign-flagged vessels do so through their notice of arrival. The Coast Guard and FBI alert asks for maritime cyber incidents to be reported to the National Response Center at 1-800-424-8802, and gives a 24-hour Coast Guard Cyber Command line, 202-372-2904, for immediate help.

## Sources & References

- [US Coast Guard Cyber Command: Maritime Cyber Alert: Fortinet FortiGate Vulnerabilities (joint with FBI)](https://www.uscg.mil/Portals/0/Images/cyber/Maritime%20Cyber%20Alert%2002-26%20%28joint%20with%20FBI%29_TLP%20CLEAR.pdf) — US Coast Guard Cyber Command, 2026-09-04
- [The Record: Coast Guard, FBI boarded tanker after attack by 'foreign cyber actors'](https://therecord.media/oil-tanker-cyberattack-coast-guard-fbi) — The Record, 2026-09-16
- [GovInfoSecurity: US Boarded 2 Oil Tankers to Investigate Cyberattacks](https://www.govinfosecurity.com/us-boarded-2-oil-tankers-to-investigate-cyberattacks-a-32846) — GovInfoSecurity, 2026-09-16
- [CBS News: Coast Guard, FBI boarded Texas-bound oil tanker after ship's network was potentially breached](https://www.cbsnews.com/news/coast-guard-fbi-board-oil-tanker-texas/) — CBS News, 2026-09-16
- [CBS News: Coast Guard and FBI boarded 2 energy tankers due to cyberattacks. How big is the risk?](https://www.cbsnews.com/news/coast-guard-fbi-boarded-energy-tankers-cyberattacks-amy-grable-iran/) — CBS News, 2026-09-16
- [Reuters: Hackers infiltrate systems of two US-bound ships, officials say](https://www.bairdmaritime.com/security/non-naval-security/hackers-infiltrate-systems-of-two-us-bound-ships-officials-say) — Reuters, 2026-09-17
- [gCaptain: US Coast Guard and FBI Conduct Cyberattack Probes on Tankers](https://gcaptain.com/us-coast-guard-and-fbi-conduct-cyberattack-probes-on-tankers/) — gCaptain, 2026-09-16
- [ABC News: Coast Guard, FBI investigating after 2 oil tankers bound for US hit with cyberattacks: Sources](https://abc7news.com/story/coast-guard-fbi-investigating-2-oil-tankers-bound-us-hit-cyberattacks-sources/19838934/) — ABC News, 2026-09-16
- [SecurityWeek: Cyberattacks on Two Oil Tankers Prompt Coast Guard, FBI to Board Vessels](https://www.securityweek.com/cyberattacks-on-two-oil-tankers-prompt-coast-guard-fbi-to-board-vessels/) — SecurityWeek, 2026-09-17
- [MarineLink: U.S. Bound Tankers Hacked, Says USCG](https://www.marinelink.com/news/us-bound-tankers-hacked-says-uscg-543079) — MarineLink, 2026-09-18
- [Dragos: VL Prosperity: What MTSA Cybersecurity Already Requires](https://www.dragos.com/blog/vl-prosperity-mtsa-maritime-cybersecurity) — Dragos, 2026-09-24
- [GovInfoSecurity: Coast Guard Boardings of Hacked Vessels: New Details](https://www.govinfosecurity.com/coast-guard-boardings-hacked-vessels-new-details-a-33027) — GovInfoSecurity, 2026-10-06
- [Fox News: Coast Guard boards 2 foreign ships bound for US amid reports of Iranian hacking probe](https://www.yahoo.com/news/us/articles/coast-guard-boards-2-foreign-030721274.html) — Fox News, 2026-11-24
- [Israel Hayom: Iran suspected in cyberattacks on dozens of energy tankers](https://www.israelhayom.com/2026/11/24/us-iran-cyberattacks-tankers-probe/) — Israel Hayom, 2026-11-24
