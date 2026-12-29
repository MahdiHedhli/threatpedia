---
campaignId: "TP-CAMP-2020-0001"
title: "SolarWinds Supply Chain Espionage Campaign"
startDate: 2019-08-01
endDate: 2021-01-31
ongoing: false
attackType: "Supply Chain Compromise / Espionage"
severity: critical
sector: "Government"
geography: "Global"
threatActor: "APT29"
attributionConfidence: A1
reviewStatus: "draft_ai"
confidenceGrade: A
generatedBy: "dangermouse-bot"
generatedDate: 2026-05-07
cves: []
relatedIncidents:
  - "solarwinds-orion-supply-chain-compromise-2020"
  - "fireeye-red-team-tools-breach-2020"
tags:
  - "solarwinds"
  - "supply-chain"
  - "apt29"
  - "sunburst"
  - "svr"
  - "espionage"
sources:
  - url: "https://www.cisa.gov/news-events/directives/ed-21-01-mitigate-solarwinds-orion-code-compromise"
    publisher: "CISA"
    publisherType: government
    reliability: R1
    publicationDate: "2020-12-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.cisa.gov/news/2021/01/05/joint-statement-federal-bureau-investigation-fbi-cybersecurity-and-infrastructure"
    publisher: "CISA"
    publisherType: government
    reliability: R1
    publicationDate: "2021-01-05"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://bidenwhitehouse.archives.gov/briefing-room/statements-releases/2021/04/15/fact-sheet-imposing-costs-for-harmful-foreign-activities-by-the-russian-government"
    publisher: "The White House"
    publisherType: government
    reliability: R1
    publicationDate: "2021-04-15"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.ncsc.gov.uk/news/uk-and-us-call-out-russia-for-solarwinds-compromise"
    publisher: "UK NCSC"
    publisherType: government
    reliability: R1
    publicationDate: "2021-04-15"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.solarwinds.com/blog/new-findings-from-our-investigation-of-sunburst"
    publisher: "SolarWinds"
    publisherType: vendor
    reliability: R1
    publicationDate: "2021-01-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.solarwinds.com/blog/an-investigative-update-of-the-cyberattack"
    publisher: "SolarWinds"
    publisherType: vendor
    reliability: R1
    publicationDate: "2021-05-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/evasive-attacker-leverages-solarwinds-supply-chain-compromises-with-sunburst-backdoor"
    publisher: "Mandiant"
    publisherType: research
    reliability: R1
    publicationDate: "2020-12-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/unauthorized-access-of-fireeye-red-team-tools"
    publisher: "Mandiant"
    publisherType: research
    reliability: R1
    publicationDate: "2020-12-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.microsoft.com/msrc/blog/2020/12/customer-guidance-on-recent-nation-state-cyber-attacks"
    publisher: "Microsoft Security Response Center"
    publisherType: vendor
    reliability: R1
    publicationDate: "2020-12-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.crowdstrike.com/blog/sunspot-malware-technical-analysis/"
    publisher: "CrowdStrike"
    publisherType: research
    reliability: R1
    publicationDate: "2021-01-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.volexity.com/blog/2020/12/14/dark-halo-leverages-solarwinds-compromise-to-breach-organizations/"
    publisher: "Volexity"
    publisherType: research
    reliability: R1
    publicationDate: "2020-12-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.security.com/solarwinds/solarwinds-raindrop-malware-0"
    publisher: "Symantec"
    publisherType: research
    reliability: R1
    publicationDate: "2021-01-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://attack.mitre.org/campaigns/C0024/"
    publisher: "MITRE ATT&CK"
    publisherType: research
    reliability: R1
    publicationDate: "2026-07-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.darkreading.com/attacks-breaches/white-house-says-100-private-sector-orgs-hit-in-solarwinds-campaign/d/d-id/1340186"
    publisher: "Dark Reading"
    publisherType: media
    reliability: R2
    publicationDate: "2021-02-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.channele2e.com/news/solarwinds-orion-breach-hacking-incident-timeline-and-updated-details"
    publisher: "ChannelE2E"
    publisherType: media
    reliability: R2
    publicationDate: "2021-10-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://thehackernews.com/2026/01/cisa-retires-10-emergency-cybersecurity.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-01-09"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1195.002"
    techniqueName: "Compromise Software Supply Chain"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Mandiant describes trojanized SolarWinds Orion updates, signed with SolarWinds' certificate, that delivered the SUNBURST backdoor."
  - techniqueId: "T1071.001"
    techniqueName: "Web Protocols"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Mandiant says SUNBURST disguised its web traffic as the Orion Improvement Program protocol."
  - techniqueId: "T1606.002"
    techniqueName: "SAML Tokens"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft says the actor used stolen signing certificates to forge SAML tokens and impersonate users."
  - techniqueId: "T1098.001"
    techniqueName: "Additional Cloud Credentials"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft saw the actor add keys or passwords to legitimate OAuth applications and service principals."
  - techniqueId: "T1484.002"
    techniqueName: "Trust Modification"
    tactic: "Defense Impairment"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE ATT&CK records that the actor changed domain federation trust settings so that the domain accepted tokens signed with the actor's own certificate."
  - techniqueId: "T1114.002"
    techniqueName: "Remote Email Collection"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Volexity describes mailbox exports at a U.S. think tank, and Microsoft describes mail read through applications with added credentials."
---

## Executive Summary

The SolarWinds campaign was an espionage operation that used a trusted software update to reach government and business networks. The attackers got into SolarWinds, hid a backdoor named SUNBURST in its Orion network monitoring product, and let the company's own signed updates deliver it. FireEye, whose incident response business is now Mandiant, disclosed the operation on December 13, 2020.

Far more organizations received the backdoor than were broken into. U.S. agencies counted about 18,000 affected Orion customers. In February 2021 the White House said that nine federal agencies and 100 private companies had been compromised. In May 2021 SolarWinds estimated that fewer than 100 customers had been hacked through SUNBURST itself.

On April 15, 2021, the United States formally named Russia's Foreign Intelligence Service, the SVR, also known as APT29 or Cozy Bear. The United Kingdom said the same day that the SVR was highly likely responsible.

This page covers the wider operation. The [Orion compromise page](/incidents/solarwinds-orion-supply-chain-compromise-2020/) has the affected versions, indicators, and later legal events.

## Technical Analysis

SolarWinds said the attackers had been in its environment for at least nine months before a test run in October 2019. In that test they changed an Orion build to see whether they could insert code. The working backdoor followed in 2020. CrowdStrike found that a tool named SUNSPOT watched the build server for `MsBuild.exe` and, while Orion was being compiled, replaced one source file with a version that contained SUNBURST. The result was a malicious `SolarWinds.Orion.Core.BusinessLayer.dll` that carried SolarWinds' digital signature.

SUNBURST was built to avoid notice. Mandiant says it waited up to two weeks before acting and disguised its traffic as the Orion Improvement Program. Wide distribution and hands-on intrusion were separate steps, and the attackers went further only on selected networks.

There they used few malicious tools and relied on valid credentials. Mandiant saw TEARDROP, a memory-only dropper, load a customized Cobalt Strike Beacon in at least one case. Symantec described Raindrop, a similar loader that appears to have been used to spread within networks where SUNBURST was already present.

The attackers then turned to identity systems and cloud email. Microsoft described three methods:

- They used stolen signing certificates to forge SAML tokens and impersonate existing users, including highly privileged ones.
- They added their own keys or passwords to legitimate applications, often ones that already had permission to read mail.
- They added federation trusts or changed existing ones, so that tokens signed with their own certificates were accepted.

## Attack Chain

### Stage 1: Access to SolarWinds

SolarWinds could not establish how the attackers got in. It named three leading possibilities: a zero-day flaw in a third-party product, a brute-force attack such as password spraying, or social engineering.

### Stage 2: Build Tampering

SUNSPOT inserted the backdoor during compilation, so the source code repository was not changed.

### Stage 3: Distribution Through Signed Updates

Customers received the trojanized updates from SolarWinds' own update site.

### Stage 4: Target Selection

SUNBURST lay dormant, collected details about the system, and contacted servers run by the attackers. They chose which networks to pursue.

### Stage 5: Follow-On Access

On chosen networks the attackers moved between systems with stolen credentials and, in some cases, deployed TEARDROP or Raindrop. Mandiant noted that the credentials used to move around were always different from those used for remote access.

### Stage 6: Collection

At one U.S. think tank, Volexity worked on three intrusions by this actor. The third, in June and July 2020, came through Orion. The attackers wanted the mail of selected executives, policy experts, and IT staff, and exported mailboxes to get it.

Email was not the only target. MITRE ATT&CK also records access to victims' internal wikis, downloads of source code, and files taken from compromised networks.

## MITRE ATT&CK Mapping

T1195.002 - Compromise Software Supply Chain: SUNBURST was inserted into signed Orion releases.

T1071.001 - Web Protocols: SUNBURST disguised its web traffic as Orion telemetry.

T1606.002 - SAML Tokens: The attackers forged tokens with stolen signing certificates.

T1098.001 - Additional Cloud Credentials: The attackers added credentials to existing cloud applications and service principals.

T1484.002 - Trust Modification: The attackers changed federation trust settings to accept tokens they had signed.

T1114.002 - Remote Email Collection: Mailboxes were exported, or read through applications with mail permissions.

## Timeline

The start and end dates on this page follow MITRE ATT&CK, which gives August 2019 as first seen and January 2021 as last seen. SolarWinds' account puts the first access earlier, at least nine months before October 2019.

### 2019-10 — Test Run

The attackers test their ability to insert code into Orion builds.

### 2020-02-20 — SUNBURST Insertion Begins

SolarWinds dates the updated code injection to this day. It is also the build date of the SUNSPOT file that CrowdStrike analyzed.

### 2020-03-24 — Backdoored Library Signed

Mandiant dates the signature on the analyzed malicious library to March 24. It found trojanized updates signed from March to May 2020.

### 2020-03-26 — Backdoored Hotfix Available

SolarWinds' timeline, as reproduced by ChannelE2E, gives this as the day the Hotfix 5 library reached customers.

### 2020-06 — Backdoor Code Removed

The attackers remove the SUNBURST code from SolarWinds' environment.

### 2020-12-08 — FireEye Discloses Its Breach

FireEye reports that a state-sponsored attacker stole its Red Team tools.

### 2020-12-13 — Supply Chain Attack Disclosed

FireEye publishes its analysis of SUNBURST, and CISA issues Emergency Directive 21-01.

### 2021-01-05 — Joint Agency Statement

The FBI, CISA, the Office of the Director of National Intelligence, and the National Security Agency call the actor likely Russian in origin. They describe the operation as an intelligence-gathering effort.

### 2021-04-15 — SVR Named

The White House attributes the campaign to the SVR, expels 10 people from the Russian diplomatic mission, and designates six Russian technology companies. The measures also cite other Russian activity. The UK National Cyber Security Centre (NCSC) publishes its own assessment.

### 2026-01 — Emergency Directive Closed

CISA retires Emergency Directive 21-01 along with nine others, The Hacker News reports on January 9.

## Remediation & Mitigation

CISA told federal agencies to disconnect affected Orion servers, remove accounts and persistence that the attackers had set up, treat every host monitored by Orion as compromised, rebuild those hosts from trusted sources, and reset the credentials Orion used.

Removing Orion alone was not enough where the attackers had reached identity systems. Microsoft's advice still applies to any organization that uses federated sign-in:

1. Protect SAML token signing keys, preferably in hardware.
2. Reduce the number of accounts in highly privileged directory roles.
3. Remove unused applications and service principals, and limit the permissions of the rest, especially permission to read mail.
4. Use strong secrets, such as certificates, for service accounts and service principals with administrative rights.

As general practice, also alert on new credentials added to applications, changes to federation trusts, and mailbox exports. Software makers should restrict access to build servers and check that finished builds match their source code.

Correction, 2026-12-24: until this date the page dated the start of the campaign to October 1, 2019. The start date now follows MITRE ATT&CK, because no source cited here gives that day. The page also said that the attackers collected policy documents and other cloud-hosted content. That wording was replaced with what MITRE ATT&CK records.

## Sources & References

- [CISA: ED 21-01: Mitigate SolarWinds Orion Code Compromise](https://www.cisa.gov/news-events/directives/ed-21-01-mitigate-solarwinds-orion-code-compromise) — CISA, 2020-12-13
- [CISA: Joint Statement by the FBI, CISA, ODNI, and NSA](https://www.cisa.gov/news/2021/01/05/joint-statement-federal-bureau-investigation-fbi-cybersecurity-and-infrastructure) — CISA, 2021-01-05
- [The White House: FACT SHEET: Imposing Costs for Harmful Foreign Activities by the Russian Government](https://bidenwhitehouse.archives.gov/briefing-room/statements-releases/2021/04/15/fact-sheet-imposing-costs-for-harmful-foreign-activities-by-the-russian-government) — The White House, 2021-04-15
- [UK NCSC: UK and US call out Russia for SolarWinds compromise](https://www.ncsc.gov.uk/news/uk-and-us-call-out-russia-for-solarwinds-compromise) — UK NCSC, 2021-04-15
- [SolarWinds: New Findings From Our Investigation of SUNBURST](https://www.solarwinds.com/blog/new-findings-from-our-investigation-of-sunburst) — SolarWinds, 2021-01-11
- [SolarWinds: An Investigative Update of the Cyberattack](https://www.solarwinds.com/blog/an-investigative-update-of-the-cyberattack) — SolarWinds, 2021-05-07
- [Mandiant: Highly Evasive Attacker Leverages SolarWinds Supply Chain to Compromise Multiple Global Victims With SUNBURST Backdoor](https://cloud.google.com/blog/topics/threat-intelligence/evasive-attacker-leverages-solarwinds-supply-chain-compromises-with-sunburst-backdoor) — Mandiant, 2020-12-13
- [Mandiant: Unauthorized Access of FireEye Red Team Tools](https://cloud.google.com/blog/topics/threat-intelligence/unauthorized-access-of-fireeye-red-team-tools) — Mandiant, 2020-12-08
- [Microsoft Security Response Center: Customer Guidance on Recent Nation-State Cyber Attacks](https://www.microsoft.com/msrc/blog/2020/12/customer-guidance-on-recent-nation-state-cyber-attacks) — Microsoft Security Response Center, 2020-12-13
- [CrowdStrike: SUNSPOT: An Implant in the Build Process](https://www.crowdstrike.com/blog/sunspot-malware-technical-analysis/) — CrowdStrike, 2021-01-11
- [Volexity: Dark Halo Leverages SolarWinds Compromise to Breach Organizations](https://www.volexity.com/blog/2020/12/14/dark-halo-leverages-solarwinds-compromise-to-breach-organizations/) — Volexity, 2020-12-14
- [Symantec: Raindrop: New Malware Discovered in SolarWinds Investigation](https://www.security.com/solarwinds/solarwinds-raindrop-malware-0) — Symantec, 2021-01-18
- [MITRE ATT&CK: SolarWinds Compromise (C0024)](https://attack.mitre.org/campaigns/C0024/) — MITRE ATT&CK, 2026-07-31
- [Dark Reading: White House Says 100 Private Sector Orgs Hit in SolarWinds Campaign](https://www.darkreading.com/attacks-breaches/white-house-says-100-private-sector-orgs-hit-in-solarwinds-campaign/d/d-id/1340186) — Dark Reading, 2021-02-18
- [ChannelE2E: SolarWinds Orion Security Breach: Cyberattack Timeline and Hacking Incident Details](https://www.channele2e.com/news/solarwinds-orion-breach-hacking-incident-timeline-and-updated-details) — ChannelE2E, 2021-10-07
- [The Hacker News: CISA Retires 10 Emergency Cybersecurity Directives Issued Between 2019 and 2024](https://thehackernews.com/2026/01/cisa-retires-10-emergency-cybersecurity.html) — The Hacker News, 2026-01-09
