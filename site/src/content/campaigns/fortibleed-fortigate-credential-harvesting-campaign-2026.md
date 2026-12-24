---
campaignId: "TP-CAMP-2026-0399"
title: "FortiBleed FortiGate Credential Harvesting Campaign, 2026"
startDate: 2026-02-01
ongoing: true
attackType: "Credential Harvesting and Access Brokering"
severity: critical
sector: "Multiple Sectors"
geography: "Global"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: new-threat-intel
generatedDate: 2026-12-23
cves: []
relatedIncidents: []
tags:
  - "fortibleed"
  - "fortinet"
  - "fortigate"
  - "ssl-vpn"
  - "credential-theft"
  - "password-cracking"
  - "initial-access-broker"
  - "inc-ransom"
  - "lynx-ransomware"
  - "payload-ransomware"
sources:
  - url: "https://www.ic3.gov/CSA/2026/261006.pdf"
    publisher: "FBI and U.S. Secret Service"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-06"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://cyber.gc.ca/en/alerts-advisories/al26-014-fortibleed-leak-thousands-compromised-credentials-impacting-fortinet-devices"
    publisher: "Canadian Centre for Cyber Security"
    publisherType: government
    reliability: R1
    publicationDate: "2026-06-18"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.fortinet.com/blog/psirt-blogs/analysis-of-reported-credential-compromise-of-fortigate-devices"
    publisher: "Fortinet"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-06-19"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://socradar.io/blog/fortibleed-fortinet-firewalls-compromised/"
    publisher: "SOCRadar"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-06-16"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://socradar.io/wp-content/uploads/2026/06/Dismantling-FortiBleed.pdf"
    publisher: "SOCRadar"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-06-22"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://socradar.io/blog/fortibleed-inc-lynx-ransomware-link/"
    publisher: "SOCRadar"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-07-01"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://socradar.io/research/fortibleed-still-active-locking-organizations-out/"
    publisher: "SOCRadar"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-10-07"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.sophos.com/en-us/security-advisories/fortinet-fortibleed-credential-exposure-and-sophos-vpn-bruteforcing-campaign"
    publisher: "Sophos"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-06-20"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.recordedfuture.com/blog/critical-fortibleed-campaign"
    publisher: "Recorded Future"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-06-24"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.securityweek.com/fortinet-responds-to-fortibleed-campaign/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-06-22"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/fortibleed-leak-exposes-fortinet-vpn-credentials-for-73-000-devices/amp/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-06-18"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/fortibleed-credential-theft-campaign-linked-to-lynx-ransomware/amp/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-01"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://darkreading.com/threat-intelligence/fortibleed-actors-inc-lynx-ransomware-gangs"
    publisher: "Dark Reading"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-02"
    accessDate: "2026-12-23"
    archived: false
mitreMappings:
  - techniqueId: "T1595"
    techniqueName: "Active Scanning"
    tactic: "Reconnaissance"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The FBI and Secret Service say the attackers scanned for internet-facing FortiGate SSL VPN portals."
  - techniqueId: "T1583"
    techniqueName: "Acquire Infrastructure"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory says the actors rented GPU infrastructure for large-scale hash cracking."
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory describes the use of verified credentials to enter victim environments."
  - techniqueId: "T1133"
    techniqueName: "External Remote Services"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The campaign targets internet-facing FortiGate SSL VPN gateways and administrative interfaces, according to the joint advisory."
  - techniqueId: "T1110.003"
    techniqueName: "Password Spraying"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory says the actors tried common passwords across many accounts."
  - techniqueId: "T1110.004"
    techniqueName: "Credential Stuffing"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory says breached credentials were reused against FortiGate and VPN portals."
  - techniqueId: "T1110.002"
    techniqueName: "Password Cracking"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory and SOCRadar describe offline cracking of captured hashes with Hashcat, managed through Hashtopolis."
  - techniqueId: "T1003"
    techniqueName: "OS Credential Dumping"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory says the actors extracted FortiOS user databases and session tokens."
  - techniqueId: "T1040"
    techniqueName: "Network Sniffing"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "SOCRadar documented FortigateSniffer, a Go tool that uses a built-in FortiOS diagnostic command to capture authentication traffic."
  - techniqueId: "T1136.001"
    techniqueName: "Local Account"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory says the actors created new administrative accounts on FortiGate devices."
  - techniqueId: "T1087"
    techniqueName: "Account Discovery"
    tactic: "Discovery"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory says the actors enumerated Active Directory accounts and privileges."
  - techniqueId: "T1039"
    techniqueName: "Data from Network Shared Drive"
    tactic: "Collection"
    attack-version: "v19"
    confidence: probable
    evidence: "SOCRadar describes scripts used for targeted transfer of data over SMB, including DFS backup data from one defense contractor."
  - techniqueId: "T1041"
    techniqueName: "Exfiltration Over C2 Channel"
    tactic: "Exfiltration"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory says harvested credentials were sent to attacker servers."
  - techniqueId: "T1531"
    techniqueName: "Account Access Removal"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory says accounts were locked, disabled, or altered to block legitimate administrators."
  - techniqueId: "T1486"
    techniqueName: "Data Encrypted for Impact"
    tactic: "Impact"
    attack-version: "v19"
    confidence: probable
    evidence: "SOCRadar reports at least 12 ransomware deployments stemming from FortiBleed access; the encryption is attributed to downstream ransomware activity."
---

## Executive Summary

FortiBleed is a credential-theft campaign against internet-facing Fortinet FortiGate firewalls and SSL VPN gateways. SOCRadar says it has run since at least February 2026; no exact start date has been published. It became public in mid-June, when researcher Volodymyr "Bob" Diachenko reported a server the operators had left exposed. On October 6, the FBI and U.S. Secret Service said the attackers were still scanning and logging in with previously obtained credentials, amid reports of victims locked out of their own firewalls. No later official update was found as of December 23, 2026.

The operators reuse leaked passwords, spray common ones, and harvest more from the firewalls they enter. Fortinet says this is not a new vulnerability, and no CVE is assigned to the campaign.

The access is passed on. According to the joint advisory, initial access brokers using this attack chain have supplied ransomware affiliates, including those of INC/Lynx and Payload. SOCRadar counted at least 12 resulting ransomware deployments by July 1.

## Technical Analysis

### Getting in

The joint advisory describes credential stuffing and password spraying based on earlier Fortinet leaks and infostealer logs. SOCRadar documented automated checkers that test passwords against FortiGate SSH, administration, and SSL VPN interfaces.

Fortinet attributes the activity to brute-force attempts against devices with weak passwords and no multi-factor authentication (MFA), and to credentials reused from earlier incidents. SecurityWeek ties those incidents to three FortiCloud single sign-on bypass flaws that already have patches: CVE-2025-59718, CVE-2025-59719, and CVE-2026-24858.

### Harvesting from the firewall

On compromised firewalls, the operators ran FortigateSniffer, a custom Go tool that uses a packet-capture command built into FortiOS. According to SOCRadar, it watched 24 protocols and collected NTLM, Kerberos, RADIUS, and cleartext credentials passing through the device. One breached firewall can therefore expose many other accounts.

### Cracking stored passwords

Hashes were cracked on rented graphics processors running Hashcat, with Hashtopolis distributing the work. Fortinet introduced PBKDF2 hashing for administrator passwords in FortiOS 7.2.11, 7.4.8, and 7.6.1, but SOCRadar notes that a password stays in the older SHA-256 format until that administrator next logs in.

### Reading the numbers

These figures count different things and should not be added or compared.

| Figure | What it counts | Origin |
|---|---|---|
| 73,932 | Firewall URLs in the exposed dataset, across 194 countries | Hudson Rock |
| 86,644 | Devices with working credentials, across 194 countries; later described as compromised devices by SOCRadar and the joint advisory | SOCRadar |
| 320,777 | FortiGate targets of about 1.16 billion login attempts | Diachenko; not independently verified |
| 430,000+ | FortiGate firewalls targeted | SOCRadar |
| 110 million+ | Credentials identified in the operation, not limited to Fortinet accounts | SOCRadar |
| 409 / 354 | Targets with confirmed administrator access / those taken as far as domain administrator | SOCRadar |

### Other vendors' products

SOCRadar found the same operation testing credentials against Microsoft SQL Server systems. Sophos said on June 23 that its firewalls had also been targeted, that successful compromise was "very limited", and that it occurred only where VPN portals or SSH were exposed without MFA. Sophos found no evidence that a flaw in its devices was exploited.

### Who is behind it

Neither government source cited here names the operators, and other assessments differ:

- **Role:** SOCRadar describes an initial access broker of roughly 20 people, separate from the ransomware groups. In a July 6 white paper, as reported by Dark Reading, it also assessed with high confidence that INC and Lynx affiliates run the campaign. The joint advisory speaks of initial access brokers supplying affiliates.
- **Evidence for the ransomware link:** SOCRadar found an operator logged into the negotiation panels of both INC and Lynx, and victims that matched data in a separate INC-linked directory. The sources reviewed contain no independent confirmation from another vendor.
- **Origin:** SOCRadar considers a Russian origin possible because of Cyrillic comments in the tooling. Diachenko described a Russian-speaking group. The joint advisory names no country.

SOCRadar also says the operators exploited an undisclosed Nextcloud flaw. No technical details were found, and Nextcloud told Dark Reading it had received no report of the issue.

### Published indicators

The joint advisory warns that these addresses are historical and may since have been reassigned, so check them against current telemetry before blocking.

- Command and control: `45.154.12[.]132`
- Proxy nodes: `154.202.59[.]169`, `103.27.186[.]156`
- Beacon relay: `45.155.250[.]158`
- Attack infrastructure: `193.8.187[.]2`, `193.8.187[.]42`, `85.11.187[.]8`
- Beaconing ports: 4332 and 4432
- Login sources, selected, each seen over several weeks between June 18 and July 23: `45.227.254[.]210`, `87.251.64[.]13`, `87.251.64[.]16`, `87.251.64[.]17`, `193.8.186[.]33`
- Account names, selected: `forticloud-tech`, `forticloud-sync`, `forti_support2`, `support_fortinet`, `fortiAdmin`, `fgtsecure`, `adminsslvpn`, `system_config`, `adminin`, `roadmin`

The advisory lists further addresses and account names. Some, such as `admin` and `itadmin`, are common in legitimate use.

## Attack Chain

### Stage 1: Target and credential collection

The operators scan for exposed portals and gather leaked passwords. SOCRadar says they rank targets by revenue.

### Stage 2: Login to the firewall

Automated tools test the credentials, sort working logins, and filter out honeypots.

### Stage 3: Harvesting, cracking, and reuse

The operators sniff authentication traffic and extract FortiOS user databases and session tokens. Cracked passwords are fed back into the credential-testing tools.

### Stage 4: Persistence and lockout

New administrator accounts are created. In some cases existing accounts are deleted or their passwords changed, which shuts out the owner.

### Stage 5: Movement into the network

The operators enumerate Active Directory and spray passwords internally. SOCRadar describes a path from VPN access to the domain controller and then to domain administrator rights. It also documented theft of backup data from a NATO-aligned defense contractor on June 15.

### Stage 6: Handover and ransomware

Access is packaged and sold. SOCRadar reported hundreds of encrypted endpoints across the ransomware deployments it confirmed.

## MITRE ATT&CK Mapping

The evidence comes from the joint advisory unless SOCRadar is named.

### Reconnaissance

- T1595 - Active Scanning: scanning for exposed FortiGate SSL VPN portals.

### Resource Development

- T1583 - Acquire Infrastructure: rented GPU capacity for hash cracking.

### Initial Access

- T1078 - Valid Accounts: verified credentials used to enter victim networks.
- T1133 - External Remote Services: entry through SSL VPN gateways and administration interfaces.

### Credential Access

- T1110.003 - Password Spraying: common passwords tried across many accounts.
- T1110.004 - Credential Stuffing: breached credentials reused against FortiGate and VPN portals.
- T1110.002 - Password Cracking: offline cracking with Hashcat and Hashtopolis.
- T1003 - OS Credential Dumping: extraction of FortiOS user databases and session tokens.
- T1040 - Network Sniffing: FortigateSniffer, documented by SOCRadar.

### Persistence

- T1136.001 - Local Account: new administrator accounts on FortiGate devices.

### Discovery

- T1087 - Account Discovery: enumeration of Active Directory accounts and privileges.

### Collection

- T1039 - Data from Network Shared Drive: SMB transfer of DFS backup data, documented by SOCRadar.

### Exfiltration

- T1041 - Exfiltration Over C2 Channel: harvested credentials sent to attacker servers.

### Impact

- T1531 - Account Access Removal: accounts locked, disabled, or altered to block administrators.
- T1486 - Data Encrypted for Impact: downstream ransomware deployments reported by SOCRadar.

The joint advisory also lists T1190 (Exploit Public-Facing Application). It is left out here because the sources describe credential abuse, not a specific exploited flaw, as the main route in.

## Timeline

### 2026-02 - Earliest reported activity

SOCRadar dates the campaign to at least February, without giving a day. The earliest dated artifact in its report, from February 28, is a scan of Sophos SSL VPN systems that may belong to a prior campaign.

### 2026-06-02 - First sighting by Sophos

Sophos's managed detection team saw a FortiGate configuration file exported to an external address, its earliest confirmed sighting of related abuse.

### 2026-06-13 - Exposed dataset discovered

Recorded Future and Sophos give this date for Diachenko's discovery. SOCRadar published its first findings on June 16.

### 2026-06-18 - National alert from Canada

The Canadian Centre for Cyber Security advised organizations to remove suspicious accounts, end active sessions, reset passwords, and check that patches for CVE-2024-55591, CVE-2025-59718, and CVE-2025-59719 were installed.

### 2026-06-19 - Fortinet responds

Fortinet said no new vulnerability was involved, published hardening steps, and said it was contacting affected customers.

### 2026-07-01 - Link to INC and Lynx reported

SOCRadar reported the negotiation-panel evidence and at least 12 ransomware deployments. Its follow-up white paper appeared on July 6.

### 2026-10-06 - FBI and Secret Service advisory

Advisory JCSA-20261006-01 described continuing activity, firewall lockouts, and access supplied to INC/Lynx and Payload affiliates.

## Remediation & Mitigation

1. Remove administrative interfaces from the internet, or limit them with trusted hosts or a local-in policy.
2. End all active administrator and SSL VPN sessions, then reset every administrator and VPN password. If the firewall is integrated with LDAP or Active Directory, treat that account as compromised.
3. Require MFA, preferably phishing-resistant, for all VPN and administrator accounts.
4. Upgrade to the latest FortiOS 7.4, 7.6, or 8.0 release, as Fortinet advises. Have every administrator log in again so that stored passwords are converted to PBKDF2, then remove legacy hashes.
5. Compare the configuration with a known-good baseline. Look for unfamiliar administrator accounts, including names that imitate Fortinet services, and for unknown REST API keys. SOCRadar warns that a rogue key survives a password reset.
6. Review firewall, VPN, and domain controller logs for logins from unknown addresses and signs of lateral movement.
7. If a firewall was compromised, treat credentials that passed through it as exposed. Preserve logs and configurations before rebuilding it, and extend the investigation to the internal network.
8. Keep a tested out-of-band way to recover firewall access in case administrator accounts are deleted.

The joint advisory cautions that patching and password resets alone may not be enough.

## Sources & References

- [FBI and U.S. Secret Service: FortiBleed Operations Continue Targeting Exposed Systems Leading to Reports of Lockouts (JCSA-20261006-01)](https://www.ic3.gov/CSA/2026/261006.pdf) — FBI and U.S. Secret Service, 2026-10-06
- [Canadian Centre for Cyber Security: AL26-014 - FortiBleed leak of thousands of compromised credentials impacting Fortinet devices](https://cyber.gc.ca/en/alerts-advisories/al26-014-fortibleed-leak-thousands-compromised-credentials-impacting-fortinet-devices) — Canadian Centre for Cyber Security, 2026-06-18
- [Fortinet: Analysis of Reported Credential Compromise of FortiGate Devices](https://www.fortinet.com/blog/psirt-blogs/analysis-of-reported-credential-compromise-of-fortigate-devices) — Fortinet, 2026-06-19
- [SOCRadar: FortiBleed: SOCRadar's Investigation into 86,644 Compromised Fortinet Firewalls](https://socradar.io/blog/fortibleed-fortinet-firewalls-compromised/) — SOCRadar, 2026-06-16
- [SOCRadar: Dismantling FortiBleed](https://socradar.io/wp-content/uploads/2026/06/Dismantling-FortiBleed.pdf) — SOCRadar, 2026-06-22
- [SOCRadar: SOCRadar Links FortiBleed Campaign to INC and Lynx Ransomware Operations](https://socradar.io/blog/fortibleed-inc-lynx-ransomware-link/) — SOCRadar, 2026-07-01
- [SOCRadar: FortiBleed Is Still Active, Locking Organizations Out](https://socradar.io/research/fortibleed-still-active-locking-organizations-out/) — SOCRadar, 2026-10-07
- [Sophos: Advisory: Fortinet "FortiBleed" Credential Exposure and Sophos VPN Bruteforcing Campaign](https://www.sophos.com/en-us/security-advisories/fortinet-fortibleed-credential-exposure-and-sophos-vpn-bruteforcing-campaign) — Sophos, 2026-06-20
- [Recorded Future: FortiBleed Campaign Exposes Credentials for 73,932 FortiGate Systems](https://www.recordedfuture.com/blog/critical-fortibleed-campaign) — Recorded Future, 2026-06-24
- [SecurityWeek: Fortinet Responds to FortiBleed Campaign](https://www.securityweek.com/fortinet-responds-to-fortibleed-campaign/) — SecurityWeek, 2026-06-22
- [BleepingComputer: FortiBleed leak exposes Fortinet VPN credentials for 73,000 devices](https://www.bleepingcomputer.com/news/security/fortibleed-leak-exposes-fortinet-vpn-credentials-for-73-000-devices/amp/) — BleepingComputer, 2026-06-18
- [BleepingComputer: FortiBleed credential theft campaign linked to Lynx ransomware](https://www.bleepingcomputer.com/news/security/fortibleed-credential-theft-campaign-linked-to-lynx-ransomware/amp/) — BleepingComputer, 2026-07-01
- [Dark Reading: FortiBleed Actors Collaborating With Inc, Lynx Ransomware Gangs](https://darkreading.com/threat-intelligence/fortibleed-actors-inc-lynx-ransomware-gangs) — Dark Reading, 2026-07-02
