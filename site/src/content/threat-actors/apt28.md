---
name: "APT28"
aliases:
  - "Fancy Bear"
  - "Forest Blizzard"
  - "STRONTIUM"
  - "BlueDelta"
  - "Sofacy"
  - "Pawn Storm"
  - "Sednit"
  - "Swallowtail"
  - "IRON TWILIGHT"
  - "Group 74"
  - "FROZENLAKE"
affiliation: "Russia (GRU Unit 26165)"
motivation: "Espionage"
status: active
country: "Russia"
firstSeen: "2004"
lastSeen: "2026"
targetSectors:
  - "Government"
  - "Military"
  - "Defense"
  - "Transportation and Logistics"
  - "Technology"
  - "Political Organizations"
  - "Energy"
targetGeographies:
  - "Ukraine"
  - "Europe"
  - "NATO Member States"
  - "United States"
tools:
  - "CHOPSTICK (X-Agent)"
  - "Drovorub"
  - "LoJax"
  - "Jaguar Tooth"
  - "HEADLACE"
  - "HOOKEDGE"
  - "LAMEHUG"
  - "COVENANT"
mitreMappings:
  - techniqueId: "T1566.001"
    techniqueName: "Spearphishing Attachment"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Symantec describes macro-enabled Word documents opened from Outlook at a shipbuilder in July 2026, and MITRE ATT&CK records Office and RAR attachments."
  - techniqueId: "T1110.003"
    techniqueName: "Password Spraying"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "The May 2025 joint advisory lists password spraying, and MITRE ATT&CK records it."
  - techniqueId: "T1187"
    techniqueName: "Forced Authentication"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Microsoft says crafted Outlook messages made Windows send Net-NTLMv2 hashes to a server the attackers controlled (CVE-2023-23397)."
  - techniqueId: "T1557"
    techniqueName: "Adversary-in-the-Middle"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "The Justice Department says fake DNS answers let the attackers sit between victims and services such as Outlook Web Access."
  - techniqueId: "T1584.008"
    techniqueName: "Network Devices"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "The Justice Department says the group compromised thousands of TP-Link routers."
  - techniqueId: "T1669"
    techniqueName: "Wi-Fi Networks"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records first access through open and company Wi-Fi networks."
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records use of stolen accounts and default device passwords."
  - techniqueId: "T1505.003"
    techniqueName: "Web Shell"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records a modified reGeorg web shell on Outlook Web Access servers."
  - techniqueId: "T1014"
    techniqueName: "Rootkit"
    tactic: "Stealth"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records LoJax, a rootkit that lives in UEFI firmware."
  - techniqueId: "T1114.002"
    techniqueName: "Remote Email Collection"
    tactic: "Collection"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records email collected from Exchange servers."
  - techniqueId: "T1572"
    techniqueName: "Protocol Tunneling"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Symantec describes an SSH tunnel from a victim machine to the attackers' server."
  - techniqueId: "T1071.001"
    techniqueName: "Web Protocols"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records HTTP and HTTPS control traffic in tools such as CHOPSTICK."
attributionConfidence: A1
attributionRationale: "In April 2026 the U.S. Justice Department identified GRU Military Unit 26165 with the names APT28, Sofacy Group, Forest Blizzard, Pawn Storm, Fancy Bear, and Sednit. Agencies from the United States and partner countries made the same link in May 2025, and the European Union did so when it sanctioned the unit in October 2020."
reviewStatus: "under_review"
generatedBy: "penfold-bot"
generatedDate: 2026-04-16
tags:
  - "nation-state"
  - "russia"
  - "gru"
  - "espionage"
  - "apt28"
  - "fancy-bear"
sources:
  - url: "https://attack.mitre.org/groups/G0007/"
    publisher: "MITRE ATT&CK"
    publisherType: research
    reliability: R1
    publicationDate: "2026-07-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://attack.mitre.org/software/S0023/"
    publisher: "MITRE ATT&CK"
    publisherType: research
    reliability: R1
    publicationDate: "2024-11-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/opa/pr/justice-department-conducts-court-authorized-disruption-dns-hijacking-network-controlled"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2026-04-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4193749/nsa-and-others-publish-advisory-warning-of-russian-state-sponsored-cyber-campai/"
    publisher: "National Security Agency"
    publisherType: government
    reliability: R1
    publicationDate: "2025-05-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://ic3.gov/CSA/2023/230418.pdf"
    publisher: "UK NCSC"
    publisherType: government
    reliability: R1
    publicationDate: "2023-04-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://eur-lex.europa.eu/eli/dec/2020/1537/oj/eng/pdf"
    publisher: "Council of the European Union"
    publisherType: government
    reliability: R1
    publicationDate: "2020-10-22"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.auswaertiges-amt.de/en/newsroom/news/hacker-attack-bundestag/2345580"
    publisher: "German Federal Foreign Office"
    publisherType: government
    reliability: R1
    publicationDate: "2020-05-28"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/opa/pr/us-charges-russian-gru-officers-international-hacking-and-related-influence-and"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2018-10-04"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/archives/opa/pr/grand-jury-indicts-12-russian-intelligence-officers-hacking-offenses-related-2016-election"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2018-07-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.security.com/threat-intelligence/swallowtail-russia-nato-targets"
    publisher: "Symantec"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://microsoft.com/en-us/security/blog/2023/03/24/guidance-for-investigating-attacks-using-cve-2023-23397/"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2023-03-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://thehackernews.com/2026/02/apt28-uses-microsoft-office-cve-2026.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-02-03"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://thehackernews.com/2026/10/russian-apt28-breaches-nato-naval.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-20"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

APT28 is a Russian military hacking group, also known as Fancy Bear, Forest Blizzard, and BlueDelta. The United States and its partners identify it as Unit 26165 of the GRU, Russia's military intelligence agency. The unit's formal name is the 85th Main Special Service Center. MITRE ATT&CK dates its activity to at least 2004.

The group mostly spies on governments, militaries, and defense companies. It has also stolen and published private material, most famously from the U.S. Democratic Party in 2016.

It remains active. In April 2026, the U.S. Justice Department broke up part of a network of hijacked home and small-office routers that the unit used to steal passwords and email. In October 2026, Symantec reported intrusions at defense companies in two NATO countries, with activity seen as late as September 24.

## Notable Campaigns

### 2015: German Parliament

In April and May 2015, attackers broke into the network of the German parliament, the Bundestag. The European Union says the attack disrupted the network for several days, that a large amount of data was stolen, and that it affected the email accounts of several members and of Chancellor Angela Merkel. A German judge issued an arrest warrant for Dmitriy Badin on April 29, 2020. In October 2020, the EU sanctioned Badin, the head of the GRU, and the unit itself.

### 2016: U.S. Democratic Party

Attackers broke into the Democratic National Committee and the Democratic Congressional Campaign Committee. Stolen emails and documents appeared on a website called DCLeaks and through an invented persona, Guccifer 2.0. See [the 2016 breach](/incidents/dnc-election-hack-and-leak-2016/).

### 2014-2018: Sports Bodies, Westinghouse, and the OPCW

A U.S. indictment of October 2018 describes attacks on the World Anti-Doping Agency, the U.S. Anti-Doping Agency, and the nuclear company Westinghouse. It also describes an April 2018 trip to The Hague to attack the network of the chemical weapons watchdog, the OPCW. Dutch intelligence stopped that operation.

### 2021: Cisco Routers

The group used an old Cisco flaw, CVE-2017-6742, to reach routers in Europe, at U.S. government institutions, and at about 250 victims in Ukraine. On some it installed malware called Jaguar Tooth, which collected device details and allowed access without a password.

### 2022-2025: Outlook Flaw and Supply Lines to Ukraine

Microsoft found signs that the Outlook flaw CVE-2023-23397 was used as early as April 2022. It later named Forest Blizzard as a user of the flaw. A crafted message was enough to leak a password hash, with no click needed.

In May 2025, agencies from several countries said the unit had been targeting logistics and technology companies since at least February 2022. Companies that support Ukraine were a particular focus. The unit also went after internet-connected cameras in Ukraine and nearby countries, probably to watch shipments.

### 2024-2026: Router Hijacking

The Justice Department says that since at least 2024 the unit broke into thousands of TP-Link routers and changed their settings so that the GRU answered their DNS lookups. For chosen targets, it returned false addresses for services such as Outlook Web Access and captured passwords, login tokens, and email. On April 7, 2026, the department announced that the FBI had removed the GRU settings from U.S. routers under a court order. See [the router campaign](/campaigns/frostarmada-soho-dns-hijacking-2026/).

### 2026: Office Flaw and Defense Companies

In late January 2026, three days after Microsoft disclosed the Office flaw CVE-2026-21509, Zscaler saw the group use it against targets in Ukraine, Slovakia, and Romania.

In July 2026, according to Symantec, a booby-trapped Word document gave the group access to a naval shipbuilder in a NATO country. A police agency and a maker of military aircraft engines were also targeted. Symantec linked the attacks to HOOKEDGE, a backdoor that Recorded Future had described in August. It is not known whether data was taken.

## Technical Capabilities

- **Passwords first.** The group sends phishing email, guesses common passwords across many accounts, and steals password hashes. It then logs in with real accounts.
- **Other people's equipment.** It works through hijacked home and office routers. MITRE ATT&CK also records break-ins through nearby Wi-Fi networks.
- **Its own malware.** CHOPSTICK, also called X-Agent, records keystrokes and takes screenshots on Windows and Linux. Other tools include Drovorub, LoJax, and HEADLACE.
- **Ordinary tools.** In 2026 it ran commands through a hidden Edge browser window, passed them through the public service webhook.site, and opened a tunnel into the network with standard SSH software.

## Attribution

The attribution to GRU Unit 26165 is official. The U.S. Justice Department, U.S. and allied security agencies, and the European Union all equate the unit with APT28.

Two U.S. indictments name members of the unit. The first, of July 13, 2018, charged 12 GRU officers from Units 26165 and 74455 over the 2016 election hacking. The second, of October 4, 2018, charged seven GRU officers over the attacks on sports bodies, Westinghouse, and the OPCW. Three of them, Ivan Yermakov, Artem Malyshev, and Dmitriy Badin, are named in both. The charges are allegations, and all of the defendants are presumed innocent unless proven guilty.

Unit 74455 is a different part of the GRU, tracked as [Sandworm](/threat-actors/sandworm/). [APT29](/threat-actors/apt29/) belongs to another agency, the SVR.

## MITRE ATT&CK Profile

- **Getting in:** phishing attachments (T1566.001), Wi-Fi networks (T1669), password spraying (T1110.003), and forced logins that leak hashes (T1187).
- **Infrastructure:** hijacked routers (T1584.008) used to intercept traffic (T1557).
- **Staying in:** stolen accounts (T1078), web shells (T1505.003), and a firmware rootkit (T1014).
- **Collection and control:** mail taken from Exchange servers (T1114.002), web traffic for control (T1071.001), and SSH tunnels (T1572).

The Justice Department advises router owners to replace devices that no longer get updates, install the latest firmware, check that the DNS servers in the settings are legitimate, and keep remote management off the internet.

## Sources & References

- [MITRE ATT&CK: APT28 (G0007)](https://attack.mitre.org/groups/G0007/) — MITRE ATT&CK, 2026-07-31
- [MITRE ATT&CK: CHOPSTICK (S0023)](https://attack.mitre.org/software/S0023/) — MITRE ATT&CK, 2024-11-17
- [U.S. Department of Justice: Justice Department Conducts Court-Authorized Disruption of DNS Hijacking Network Controlled by a Russian Military Intelligence Unit](https://www.justice.gov/opa/pr/justice-department-conducts-court-authorized-disruption-dns-hijacking-network-controlled) — U.S. Department of Justice, 2026-04-07
- [National Security Agency: NSA and Others Publish Advisory Warning of Russian State-sponsored Cyber Campaign Targeting Western Logistics and Technology Entities](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4193749/nsa-and-others-publish-advisory-warning-of-russian-state-sponsored-cyber-campai/) — National Security Agency, 2025-05-21
- [UK NCSC: APT28 Exploits Known Vulnerability to Carry Out Reconnaissance and Deploy Malware on Cisco Routers](https://ic3.gov/CSA/2023/230418.pdf) — UK NCSC, 2023-04-18
- [Council of the European Union: Council Decision (CFSP) 2020/1537](https://eur-lex.europa.eu/eli/dec/2020/1537/oj/eng/pdf) — Council of the European Union, 2020-10-22
- [German Federal Foreign Office: Federal Foreign Office on the Hacker Attack on the German Bundestag](https://www.auswaertiges-amt.de/en/newsroom/news/hacker-attack-bundestag/2345580) — German Federal Foreign Office, 2020-05-28
- [U.S. Department of Justice: U.S. Charges Russian GRU Officers with International Hacking and Related Influence and Disinformation Operations](https://www.justice.gov/opa/pr/us-charges-russian-gru-officers-international-hacking-and-related-influence-and) — U.S. Department of Justice, 2018-10-04
- [U.S. Department of Justice: Grand Jury Indicts 12 Russian Intelligence Officers for Hacking Offenses Related to the 2016 Election](https://www.justice.gov/archives/opa/pr/grand-jury-indicts-12-russian-intelligence-officers-hacking-offenses-related-2016-election) — U.S. Department of Justice, 2018-07-13
- [Symantec: Swallowtail: Russian Espionage Group Targets Defense Firms in Two NATO Countries](https://www.security.com/threat-intelligence/swallowtail-russia-nato-targets) — Symantec, 2026-10-20
- [Microsoft: Guidance for Investigating Attacks Using CVE-2023-23397](https://microsoft.com/en-us/security/blog/2023/03/24/guidance-for-investigating-attacks-using-cve-2023-23397/) — Microsoft, 2023-03-24
- [The Hacker News: APT28 Uses Microsoft Office CVE-2026-21509 in Espionage-Focused Malware Attacks](https://thehackernews.com/2026/02/apt28-uses-microsoft-office-cve-2026.html) — The Hacker News, 2026-02-03
- [The Hacker News: Russian APT28 Breaches NATO Naval Shipbuilder in NATO Country, Deploys New Reflective Loader](https://thehackernews.com/2026/10/russian-apt28-breaches-nato-naval.html) — The Hacker News, 2026-10-20
