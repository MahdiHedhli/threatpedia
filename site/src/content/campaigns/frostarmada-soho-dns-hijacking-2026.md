---
campaignId: "TP-CAMP-2025-0001"
title: "FrostArmada SOHO Router DNS Hijacking Campaign"
startDate: 2024-01-01
endDate: 2026-04-07
ongoing: false
attackType: "DNS Hijacking / Adversary-in-the-Middle Espionage"
severity: high
sector: "Government / IT / Telecom / Energy"
geography: "Global"
threatActor: "APT28"
attributionConfidence: A1
reviewStatus: "draft_ai"
confidenceGrade: C
generatedBy: "dangermouse-bot"
generatedDate: 2026-04-18
cves:
  - "CVE-2023-50224"
relatedIncidents: []
tags:
  - "frostarmada"
  - "apt28"
  - "forest-blizzard"
  - "dns-hijacking"
  - "aitm"
  - "soho-router"
  - "tp-link"
  - "mikrotik"
  - "oauth-token-theft"
sources:
  - url: "https://www.justice.gov/opa/pr/justice-department-conducts-court-authorized-disruption-dns-hijacking-network-controlled"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2026-04-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.ic3.gov/PSA/2026/PSA260407"
    publisher: "FBI"
    publisherType: government
    reliability: R1
    publicationDate: "2026-04-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.ncsc.gov.uk/news/apt28-exploit-routers-to-enable-dns-hijacking-operations"
    publisher: "UK NCSC"
    publisherType: government
    reliability: R1
    publicationDate: "2026-04-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.ncsc.gov.uk/news/uk-exposes-russian-military-intelligence-hijacking-vulnerable-routers-for-cyber-attacks"
    publisher: "UK NCSC"
    publisherType: government
    reliability: R1
    publicationDate: "2026-04-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.microsoft.com/en-us/security/blog/2026/04/07/soho-router-compromise-leads-to-dns-hijacking-and-adversary-in-the-middle-attacks/"
    publisher: "Microsoft Threat Intelligence"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-04-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.lumen.com/blog/en-us/frostarmada-forest-blizzard-dns-hijacking"
    publisher: "Lumen Black Lotus Labs"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-04-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2023-50224"
    publisher: "National Vulnerability Database"
    publisherType: government
    reliability: R1
    publicationDate: "2026-09-03"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.ncsc.gov.uk/news/uk-call-out-russian-military-intelligence-use-espionage-tool"
    publisher: "UK NCSC"
    publisherType: government
    reliability: R1
    publicationDate: "2025-07-18"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "The UK NCSC maps the router attacks to this technique and says CVE-2023-50224 was likely used."
  - techniqueId: "T1584.008"
    techniqueName: "Network Devices"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "The UK NCSC maps the hijacked routers to this technique."
  - techniqueId: "T1583.003"
    techniqueName: "Virtual Private Server"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "The UK NCSC says the group ran its DNS servers on virtual private servers."
  - techniqueId: "T1557"
    techniqueName: "Adversary-in-the-Middle"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "The UK NCSC, Microsoft, Lumen, and the Justice Department all describe sign-in traffic being intercepted."
  - techniqueId: "T1528"
    techniqueName: "Steal Application Access Token"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Lumen describes OAuth tokens captured after victims completed multifactor authentication."
---

## Executive Summary

FrostArmada is Lumen's name for a Russian spying campaign that ran through hijacked home and small-office routers. The attackers changed the routers' DNS settings, which decide where a web address leads. They could then send chosen users to fake servers and capture passwords, login tokens, and email.

The United States and the United Kingdom attribute the campaign to [APT28](/threat-actors/apt28/), also called Forest Blizzard, which is Unit 26165 of Russia's military intelligence agency, the GRU. The Justice Department says it began in 2024 or earlier.

On April 7, 2026, the department announced that the FBI had removed the attackers' settings from hijacked routers in the United States. Lumen said the attackers' servers had been taken offline. Routers elsewhere, and any still running old firmware, need to be checked by their owners.

## Technical Analysis

**The routers.** U.S. officials describe thousands of hacked TP-Link routers worldwide. The UK's National Cyber Security Centre (NCSC) says the group likely used CVE-2023-50224 on the TP-Link WR841N, and the FBI also names that flaw. It lets someone who is not logged in read stored passwords from the router's web interface. The NCSC lists other targeted TP-Link models, including the MR6400, Archer C5, Archer C7, WDR3600, and WR740N, and says the list is probably incomplete. MikroTik routers were hijacked too. Lumen also saw attacks on Nethesis firewalls and older Fortinet models.

**Is there a fix?** The NVD record lists V11_211209 and V12_230317 as unaffected firmware for the matching WR841N hardware versions. Many other affected models are listed. CISA added the flaw to its catalog of exploited vulnerabilities on September 3, 2025.

**The DNS trick.** Computers and phones behind the router took their DNS settings from it, so their lookups went to servers run by the attackers. Most answers were normal. For selected services, mainly Outlook addresses, the servers sent back a false address.

**The interception.** The victim then reached a server in the middle that showed an invalid certificate. Anyone who clicked past the warning exposed the traffic. Lumen says the attackers captured OAuth tokens after the victim had completed multifactor authentication, so that step did not protect them.

**Scale.** The figures measure different things:

- Microsoft counted more than 200 organizations and 5,000 consumer devices affected by the malicious DNS servers.
- Lumen saw more than 18,000 IP addresses in at least 120 countries contact the attackers' servers at the peak in December 2025.
- The Justice Department said affected U.S. routers were in more than 23 states.

**The targets.** The NCSC says the group cast a wide net and then narrowed in on people of interest. Microsoft names government, information technology, telecommunications, and energy. It also saw interception aimed at servers of at least three government organizations in Africa. A small number of MikroTik routers, often in Ukraine, got hands-on attention.

## Attack Chain

### Stage 1: Router Takeover

The attackers used known flaws to get the router's password or access to its settings.

### Stage 2: New DNS Settings

They pointed the router, and so every device behind it, to their own DNS servers.

### Stage 3: Selection

Most lookups were answered correctly. Chosen sign-in and mail addresses were not.

### Stage 4: Interception

Victims who ignored the certificate warning gave up passwords, tokens, or email.

## MITRE ATT&CK Mapping

**T1190 - Exploit Public-Facing Application (Initial Access)**: The UK NCSC maps the router attacks to this technique and says CVE-2023-50224 was likely used.

**T1584.008 - Network Devices (Resource Development)**: The UK NCSC maps the hijacked routers to this technique.

**T1583.003 - Virtual Private Server (Resource Development)**: The UK NCSC says the group ran its DNS servers on virtual private servers.

**T1557 - Adversary-in-the-Middle (Credential Access)**: The UK NCSC, Microsoft, Lumen, and the Justice Department all describe sign-in traffic being intercepted.

**T1528 - Steal Application Access Token (Credential Access)**: Lumen describes OAuth tokens captured after victims completed multifactor authentication.

## Timeline

### 2024 — Activity Begins

The Justice Department and the NCSC date the activity to 2024. The month is not public.

### 2025-05-19 — First Interception Server Seen

Lumen dates the first DNS requests to an interception server to this day.

### 2025-08-06 — Wider Attacks

Lumen saw broad router attacks start the day after the NCSC published a report on AUTHENTIC ANTICS, a separate APT28 tool that steals Microsoft logins. The UK had blamed the GRU for that tool on July 18.

### 2025-12 — Peak

Lumen recorded the largest number of addresses contacting the servers.

### 2026-04-07 — Disclosure and Disruption

The Justice Department, the FBI, the NCSC, Microsoft, and Lumen published their findings on the same day.

## Remediation & Mitigation

For anyone who runs a home or small-office router:

- Replace it if the maker no longer supports it. Otherwise install the latest firmware.
- Check that the DNS servers in its settings belong to your internet provider or a service you chose.
- Turn off management from the internet, and change the default user name and password.
- Never click past a certificate warning on a mail or sign-in page.

For organizations:

- Avoid home-grade routers in company networks, and use trusted DNS settings on Windows computers.
- Keep detailed DNS logs, and block known malicious domains.
- Require multifactor authentication, with passkeys where possible, and set rules that react to risky sign-ins.
- If a user was behind a hijacked router, reset the password and also revoke active sessions and tokens, because stolen tokens can work without the password.

On December 24, 2026, the campaign's start was moved from May 2025 to 2024, and a claim that Microsoft described stolen session cookies was removed. Microsoft's post does not mention them.

## Sources & References

- [U.S. Department of Justice: Justice Department Conducts Court-Authorized Disruption of DNS Hijacking Network Controlled by a Russian Military Intelligence Unit](https://www.justice.gov/opa/pr/justice-department-conducts-court-authorized-disruption-dns-hijacking-network-controlled) — U.S. Department of Justice, 2026-04-07
- [FBI: Russian GRU Exploiting Vulnerable Routers to Steal Sensitive Information](https://www.ic3.gov/PSA/2026/PSA260407) — FBI, 2026-04-07
- [UK NCSC: APT28 exploit routers to enable DNS hijacking operations](https://www.ncsc.gov.uk/news/apt28-exploit-routers-to-enable-dns-hijacking-operations) — UK NCSC, 2026-04-07
- [UK NCSC: UK exposes Russian military intelligence hijacking vulnerable routers for cyber attacks](https://www.ncsc.gov.uk/news/uk-exposes-russian-military-intelligence-hijacking-vulnerable-routers-for-cyber-attacks) — UK NCSC, 2026-04-07
- [Microsoft Threat Intelligence: SOHO router compromise leads to DNS hijacking and adversary-in-the-middle attacks](https://www.microsoft.com/en-us/security/blog/2026/04/07/soho-router-compromise-leads-to-dns-hijacking-and-adversary-in-the-middle-attacks/) — Microsoft Threat Intelligence, 2026-04-07
- [Lumen Black Lotus Labs: FrostArmada: All thriller, no (malware) filler](https://www.lumen.com/blog/en-us/frostarmada-forest-blizzard-dns-hijacking) — Lumen Black Lotus Labs, 2026-04-07
- [National Vulnerability Database: CVE-2023-50224 Detail](https://nvd.nist.gov/vuln/detail/CVE-2023-50224) — National Vulnerability Database, 2026-09-03
- [UK NCSC: UK calls out Russian military intelligence for use of espionage tool](https://www.ncsc.gov.uk/news/uk-call-out-russian-military-intelligence-use-espionage-tool) — UK NCSC, 2025-07-18
