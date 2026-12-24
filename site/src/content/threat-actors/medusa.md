---
name: "Medusa"
aliases:
  - "Medusa Ransomware Gang"
affiliation: "Cybercriminal (ransomware-as-a-service)"
motivation: "Financial"
status: unknown
country: "Unknown"
firstSeen: "2021"
lastSeen: "2026"
targetSectors:
  - "Healthcare"
  - "Education"
  - "Government"
  - "Technology"
  - "Manufacturing"
  - "Financial Services"
  - "Legal"
targetGeographies:
  - "Global"
  - "United States"
  - "United Kingdom"
  - "Australia"
tools:
  - "Medusa ransomware (gaze.exe)"
  - "Mimikatz"
  - "PsExec"
  - "PDQ Deploy"
  - "Rclone"
  - "Advanced IP Scanner"
  - "SoftPerfect Network Scanner"
  - "Ligolo"
  - "Cloudflared"
  - "AnyDesk"
  - "SimpleHelp"
mitreMappings:
  - techniqueId: "T1486"
    techniqueName: "Data Encrypted for Impact"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The FBI, CISA and MS-ISAC say the gaze.exe encryptor uses AES-256 and adds the .medusa extension."
  - techniqueId: "T1490"
    techniqueName: "Inhibit System Recovery"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory records deletion of shadow copies with vssadmin."
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory lists CVE-2024-1709 and CVE-2023-48788; Microsoft says Storm-1175 exploited more than 16 vulnerabilities to deploy Medusa."
  - techniqueId: "T1219"
    techniqueName: "Remote Access Tools"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory lists AnyDesk, Atera, SimpleHelp, Splashtop and other remote access software."
  - techniqueId: "T1003"
    techniqueName: "OS Credential Dumping"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory and Microsoft record the use of Mimikatz."
  - techniqueId: "T1072"
    techniqueName: "Software Deployment Tools"
    tactic: "Lateral Movement"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory and Microsoft record PDQ Deploy used to spread the ransomware."
attributionConfidence: A2
attributionRationale: "The FBI, CISA and HHS describe Medusa as a ransomware-as-a-service operation run by developers and used by affiliates. Its operators have not been publicly identified. Microsoft and Symantec have tied some attacks to particular users of the ransomware, including North Korean state-backed hackers."
reviewStatus: "under_review"
generatedBy: "penfold-bot"
generatedDate: 2026-04-16
tags:
  - "ransomware"
  - "raas"
  - "medusa"
  - "double-extortion"
  - "education"
  - "healthcare"
sources:
  - url: "https://ic3.gov/CSA/2025/250312.pdf"
    publisher: "FBI"
    publisherType: "government"
    reliability: "R1"
    publicationDate: "2025-03-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.ic3.gov/CSA/2026/260818.pdf"
    publisher: "FBI, CISA and HHS"
    publisherType: "government"
    reliability: "R1"
    publicationDate: "2026-08-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://therecord.media/more-than-200-medusa-ransomware-victims-in-last-year-cisa"
    publisher: "The Record"
    publisherType: "media"
    reliability: "R2"
    publicationDate: "2026-08-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.microsoft.com/en-us/security/blog/2026/04/06/storm-1175-focuses-gaze-on-vulnerable-web-facing-assets-in-high-tempo-medusa-ransomware-operations/"
    publisher: "Microsoft"
    publisherType: "vendor"
    reliability: "R1"
    publicationDate: "2026-04-06"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://unit42.paloaltonetworks.com/medusa-ransomware-escalation-new-leak-site/"
    publisher: "Palo Alto Networks Unit 42"
    publisherType: "vendor"
    reliability: "R1"
    publicationDate: "2024-01-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.theregister.com/security/2026/02/24/lazarus-group-targets-healthcare-orgs-with-medusa-ransomware/4589498"
    publisher: "The Register"
    publisherType: "media"
    reliability: "R2"
    publicationDate: "2026-02-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://therecord.media/minneapolis-schools-say-data-breach-affected-100000/"
    publisher: "The Record"
    publisherType: "media"
    reliability: "R2"
    publicationDate: "2023-09-06"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://dysruptionhub.com/incidents/threat-actors/medusa/"
    publisher: "DysruptionHub"
    publisherType: "research"
    reliability: "R3"
    publicationDate: "2026-11-10"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

Medusa is a ransomware-as-a-service operation first identified in June 2021. It steals data, encrypts systems and threatens to publish the data on a leak site called Medusa Blog. It is unrelated to MedusaLocker, an older ransomware with a similar name.

In August 2026 the FBI, CISA and the U.S. Department of Health and Human Services said Medusa had affected more than 500 victims in critical infrastructure sectors as of April 2026, up from more than 300 as of February 2025. This is a government count, not the group's own claims.

No report of a shutdown or an arrest was found as of December 24, 2026. The group listed several U.S. organizations in March 2026. The Record reported in August that its leak site had shown no new victims since April, and DysruptionHub's profile, updated on November 10, 2026, records no claim after March. Whether the operation is still running is therefore unclear, although the agencies' August warning treats it as a current threat.

## Notable Campaigns

### February 2023: Minneapolis Public Schools

The breach began on February 6, 2023. Medusa claimed it on March 7, demanded $1 million and leaked data about ten days later. The district did not pay, The Record reported. It later told authorities that 105,617 people were affected. The leaked files appeared to include highly sensitive student records.

### 2025 to 2026: Storm-1175

Microsoft calls one Medusa affiliate Storm-1175. It says the group has exploited more than 16 vulnerabilities since 2023 and has gone from entry to ransomware within 24 hours in some cases. At least three were exploited before they were publicly known, including CVE-2025-10035 in GoAnywhere MFT and CVE-2026-23760 in SmarterMail. Healthcare was hit hard, along with education, professional services and finance in Australia, the United Kingdom and the United States.

### Late 2025 to early 2026: North Korean use

In February 2026 Symantec and Carbon Black said North Korean state-backed hackers of the Lazarus Group had used Medusa against a Middle Eastern organization and tried to use it against a U.S. healthcare organization. The U.S. attempt failed. The researchers could not say whether other healthcare victims on the leak site were attacked by the same people.

### February and March 2026: Mississippi and New Jersey

Medusa claimed attacks on the [University of Mississippi Medical Center](/incidents/ummc-medusa-ransomware-2026/) and [Passaic County, New Jersey](/incidents/passaic-county-medusa-ransomware-2026/), asking $800,000 from each. Neither organization has publicly named Medusa as the attacker.

## Technical Capabilities

**Getting in.** Medusa's developers recruit initial access brokers, offering between $100 and $1 million. The 2025 advisory names two exploited flaws, CVE-2024-1709 in ConnectWise ScreenConnect and CVE-2023-48788 in Fortinet EMS. The 2026 update adds that affiliates start using some newly announced exploits within 24 hours, and lists flaws in Fortra GoAnywhere (CVE-2025-10035) and BeyondTrust (CVE-2026-1731).

**Inside the network.** The advisory lists Advanced IP Scanner and SoftPerfect Network Scanner for mapping, Mimikatz for credentials, Ligolo and Cloudflared for tunnels, and a range of legitimate remote access tools. PsExec, PDQ Deploy and BigFix spread the ransomware. Rclone copies data out. Unit 42 saw kernel drivers used to stop security software.

**Encryption and extortion.** The encryptor, gaze.exe, stops backup and security services, deletes shadow copies, encrypts files with AES-256 and adds the .medusa extension. The note gives victims 48 hours to make contact. The leak site sells a one-day extension for $10,000. One victim who had paid was later contacted by a second person who asked for more, which the agencies called a possible triple extortion scheme.

**What the agencies recommend.** Patch internet-facing systems quickly, segment networks, and block untrusted sources from reaching remote services. They discourage paying.

## Attribution

Medusa began as a closed group and moved to an affiliate model, while its developers kept control of ransom negotiations. The people who run it have not been publicly identified. Because several separate actors use the ransomware, an attack with Medusa does not show who carried it out.

Unit 42 counted about 74 organizations named on the leak site during 2023. Figures like this rest on the group's own claims.

## MITRE ATT&CK Profile

- **T1190, Exploit Public-Facing Application:** Newly disclosed and some undisclosed flaws in internet-facing software.
- **T1003, OS Credential Dumping:** Mimikatz.
- **T1219, Remote Access Tools:** Legitimate remote support and management software.
- **T1072, Software Deployment Tools:** PDQ Deploy used to push the ransomware.
- **T1490, Inhibit System Recovery:** Shadow copies deleted.
- **T1486, Data Encrypted for Impact:** AES-256 encryption with the .medusa extension.

## Sources & References

- [FBI: #StopRansomware: Medusa Ransomware (joint advisory AA25-071A)](https://ic3.gov/CSA/2025/250312.pdf) — FBI, 2025-03-12
- [FBI, CISA and HHS: #StopRansomware: Medusa Ransomware (updated advisory AA25-071A)](https://www.ic3.gov/CSA/2026/260818.pdf) — FBI, CISA and HHS, 2026-08-18
- [The Record: More than 200 victims of Medusa ransomware identified over the last year, CISA says](https://therecord.media/more-than-200-medusa-ransomware-victims-in-last-year-cisa) — The Record, 2026-08-18
- [Microsoft: Storm-1175 focuses gaze on vulnerable web-facing assets in high-tempo Medusa ransomware operations](https://www.microsoft.com/en-us/security/blog/2026/04/06/storm-1175-focuses-gaze-on-vulnerable-web-facing-assets-in-high-tempo-medusa-ransomware-operations/) — Microsoft, 2026-04-06
- [Palo Alto Networks Unit 42: Medusa Ransomware Turning Your Files into Stone](https://unit42.paloaltonetworks.com/medusa-ransomware-escalation-new-leak-site/) — Palo Alto Networks Unit 42, 2024-01-11
- [The Register: North Korea's Lazarus Group targets healthcare orgs with Medusa ransomware](https://www.theregister.com/security/2026/02/24/lazarus-group-targets-healthcare-orgs-with-medusa-ransomware/4589498) — The Register, 2026-02-24
- [The Record: Minneapolis school district says data breach affected more than 100,000 people](https://therecord.media/minneapolis-schools-say-data-breach-affected-100000/) — The Record, 2023-09-06
- [DysruptionHub: Medusa — Threat Actor Profile](https://dysruptionhub.com/incidents/threat-actors/medusa/) — DysruptionHub, 2026-11-10
