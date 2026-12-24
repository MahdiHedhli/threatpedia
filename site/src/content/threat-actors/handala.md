---
name: "Handala"
aliases:
  - "Handala Hack"
  - "Handala Hack Team"
  - "Handala Team"
affiliation: "Iranian Ministry of Intelligence and Security (hacktivist persona)"
motivation: "Disruption, Intimidation, and Psychological Operations"
status: active
country: "Iran"
firstSeen: "2023"
lastSeen: "2026"
targetSectors:
  - "Government"
  - "Technology"
  - "Healthcare"
  - "Civil Society"
  - "Media"
  - "Corrections"
targetGeographies:
  - "Israel"
  - "United States"
tools:
  - "Handala Wiper"
  - "HEAVYGRAM"
  - "NetBird"
  - "ADRecon"
  - "VeraCrypt"
mitreMappings:
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Check Point describes entry through compromised VPN accounts."
  - techniqueId: "T1110"
    techniqueName: "Brute Force"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Check Point describes password-guessing attempts against VPN systems."
  - techniqueId: "T1199"
    techniqueName: "Trusted Relationship"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Check Point says the group targets IT and service providers."
  - techniqueId: "T1204.002"
    techniqueName: "Malicious File"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Trellix described a wiper disguised as a CrowdStrike fix that victims had to run."
  - techniqueId: "T1021.001"
    techniqueName: "Remote Desktop Protocol"
    tactic: "Lateral Movement"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Check Point calls RDP the group's main way of moving between systems."
  - techniqueId: "T1003.001"
    techniqueName: "LSASS Memory"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Check Point describes LSASS memory dumped with built-in Windows tools."
  - techniqueId: "T1572"
    techniqueName: "Protocol Tunneling"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Check Point describes NetBird installed to reach internal computers from outside."
  - techniqueId: "T1485"
    techniqueName: "Data Destruction"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Trellix and Check Point describe wipers that overwrite or delete files, and Check Point also saw files deleted by hand."
  - techniqueId: "T1561.002"
    techniqueName: "Disk Structure Wipe"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Check Point says the Handala Wiper also attacks the master boot record."
attributionConfidence: A1
attributionRationale: "The U.S. Justice Department said in March 2026 that Handala's websites were run by Iran's Ministry of Intelligence and Security. Check Point and MITRE ATT&CK describe Handala Hack as a persona of Void Manticore, a group they tie to the same ministry."
reviewStatus: "under_review"
generatedBy: "penfold-bot"
generatedDate: 2026-04-16
tags:
  - "hacktivist-persona"
  - "iran"
  - "mois"
  - "void-manticore"
  - "wiper"
  - "hack-and-leak"
  - "israel"
sources:
  - url: "https://www.justice.gov/opa/pr/justice-department-disrupts-iranian-cyber-enabled-psychological-operations"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2026-03-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://attack.mitre.org/groups/G1055/"
    publisher: "MITRE ATT&CK"
    publisherType: research
    reliability: R1
    publicationDate: "2026-07-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://research.checkpoint.com/2026/handala-hack-unveiling-groups-modus-operandi/"
    publisher: "Check Point"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-03-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://research.checkpoint.com/2024/bad-karma-no-justice-void-manticore-destructive-activities-in-israel/"
    publisher: "Check Point"
    publisherType: vendor
    reliability: R1
    publicationDate: "2024-05-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://learn.microsoft.com/en-us/defender-xdr/microsoft-threat-actor-naming"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.group-ib.com/blog/heavygram-handala-hack-telegram-c2/"
    publisher: "Group-IB"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-09-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://trellix.com/blogs/research/handalas-wiper-targets-israel/"
    publisher: "Trellix"
    publisherType: vendor
    reliability: R1
    publicationDate: "2024-07-26"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.jpost.com/international/article-917117"
    publisher: "The Jerusalem Post"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-04"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.cbsnews.com/news/fbi-director-kash-patel-email-hackers-lran/"
    publisher: "CBS News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-03-27"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://techcrunch.com/2026/03/17/stryker-says-its-restoring-systems-after-pro-iran-hackers-wiped-thousands-of-employee-devices/"
    publisher: "TechCrunch"
    publisherType: media
    reliability: R2
    publicationDate: "2026-03-17"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

Handala presents itself as a pro-Palestinian hacktivist group. The U.S. government says it is a front for Iran's Ministry of Intelligence and Security (MOIS). In March 2026 the Justice Department seized two Handala websites and said the ministry used them to claim hacks, publish stolen data, and call for killings.

The name, taken from a well-known Palestinian cartoon character, has been in use since late 2023. Check Point and MITRE ATT&CK describe it as a persona of an Iranian group called Void Manticore, which also ran the personas Homeland Justice and Karma.

Handala wipes computers, leaks stolen data, and threatens people. In March 2026 it claimed the destructive attack on the medical technology company Stryker. It was still active in November 2026, when it claimed a breach that put bomb threats on tablets in U.S. jails.

Claims posted by Handala are often unverified. Treat its figures and victim lists as claims until the organization or an independent source confirms them.

## Notable Campaigns

### 2023-2024 — Wipers Against Israel

In July 2024, just after the CrowdStrike outage, emails to Israeli organizations offered a fake fix that was really a wiper. Trellix said it blocked hundreds of these emails in one week. It attributed the campaign to Handala with high confidence, partly because the code overlapped with an earlier Handala wiper.

### March 2026 — Stryker

Handala claimed the March 11 attack that [wiped employee devices at Stryker](/incidents/stryker-handala-wiper-2026/), calling it retaliation for a U.S. strike on a school in Iran. The Justice Department says the claim, made against a U.S. medical technologies firm it does not name, was posted on a website run by MOIS. Stryker has not named the attacker.

### March 2026 — Threats, Data Leaks, and Seized Domains

The Justice Department said a Handala email account sent death threats to two people on about March 1, with an offer of $250,000 for their murder. It said the group also published personal data of about 190 people linked to the Israeli military or government.

On March 19 the department announced the seizure of four domains used by MOIS: two of Handala's, one of Homeland Justice's, and one called Karmabelow80. It did not announce charges.

### March 2026 — FBI Director's Personal Email

On March 27 the group claimed it had broken into a personal email account of FBI Director Kash Patel. The FBI confirmed that his personal email information had been targeted. It said the material was old and included no government information. The State Department has offered up to $10 million for information that helps identify members of the group.

### November-December 2026 — U.S. Jails

Reuters reported on December 4 that bomb threats had appeared on inmate tablets. Officials at jails in Texas, Oklahoma, and Iowa confirmed them. Handala claimed responsibility and sent Reuters about 130 gigabytes of inmate data. Reuters verified parts of the sample but not all of it.

Officials in Iowa and Oklahoma said a supplier, Prodigy Solutions, told them of a security incident on November 16. The company neither confirmed nor denied a breach. A second company named by Handala, Tech Friends, said it had not been targeted. The FBI declined to comment.

## Technical Capabilities

**Getting in.** Check Point describes stolen VPN logins, password guessing against VPN systems, and attacks on IT suppliers that lead to their customers. In one case, the group had access months before it destroyed anything.

**Moving around.** Operators work by hand, mostly over Remote Desktop. They map Active Directory with ADRecon, dump passwords from memory, and install NetBird, a legitimate networking tool, to reach internal computers.

**Destroying data.** The Handala Wiper overwrites files and attacks the master boot record. A PowerShell script deletes files in user folders. The attackers also deleted files by hand and tried to encrypt drives with VeraCrypt.

**Spying on people.** Group-IB ties HEAVYGRAM, a backdoor controlled through Telegram, to Handala with moderate confidence. It has been used against journalists and Iranian dissidents, who were contacted by people posing as acquaintances or technical support. It can run commands, take screenshots, and copy Telegram session files.

**Defense.** The reported methods suggest these priorities: require multifactor authentication on VPNs, limit and log Remote Desktop, alert on unexpected NetBird or VeraCrypt installs, review the access that IT suppliers hold, require a second approval for mass-wipe actions in device management tools, and keep offline backups.

## Attribution

The Justice Department says MOIS controlled the Handala domains. It says the FBI linked the sites to each other through shared leak sites, Iranian IP address ranges, and common methods.

Check Point says Handala Hack is operated by Void Manticore and probably replaced the Karma persona. It lists Red Sandstorm and Banished Kitten as other names for the group, and Microsoft's naming guide agrees. These are names for the operator, not for the Handala persona alone. Check Point reported in 2024 that another MOIS-linked group, Scarred Manticore, had handed victims over to Void Manticore.

**Correction, December 24, 2026.** Earlier versions of this page described Handala as a hacktivist group of unknown origin and said its ties to the Iranian state were unproven. The March 2026 Justice Department statement supersedes that. References to denial-of-service attacks, website defacement, custom phishing kits, and thefts from Israeli security companies were removed because the sources cited did not support them. One of those sources could not be opened.

## MITRE ATT&CK Profile

**Initial Access**: Stolen VPN accounts (T1078) and IT suppliers (T1199).

**Execution**: Malicious files opened by the victim (T1204.002).

**Credential Access**: Password guessing (T1110) and LSASS memory dumps (T1003.001).

**Lateral Movement**: Remote Desktop (T1021.001).

**Command and Control**: NetBird tunnels (T1572).

**Impact**: File destruction (T1485) and boot record wiping (T1561.002).

## Sources & References

- [U.S. Department of Justice: Justice Department Disrupts Iranian Cyber Enabled Psychological Operations](https://www.justice.gov/opa/pr/justice-department-disrupts-iranian-cyber-enabled-psychological-operations) — U.S. Department of Justice, 2026-03-19
- [MITRE ATT&CK: VOID MANTICORE](https://attack.mitre.org/groups/G1055/) — MITRE ATT&CK, 2026-07-31
- [Check Point: "Handala Hack" – Unveiling Group's Modus Operandi](https://research.checkpoint.com/2026/handala-hack-unveiling-groups-modus-operandi/) — Check Point, 2026-03-12
- [Check Point: Bad Karma, No Justice: Void Manticore Destructive Activities in Israel](https://research.checkpoint.com/2024/bad-karma-no-justice-void-manticore-destructive-activities-in-israel/) — Check Point, 2024-05-20
- [Microsoft: How Microsoft names threat actors](https://learn.microsoft.com/en-us/defender-xdr/microsoft-threat-actor-naming) — Microsoft, 2026-11-12
- [Group-IB: HEAVYGRAM: A Telegram-based Surveillance Backdoor Linked to Handala Hack](https://www.group-ib.com/blog/heavygram-handala-hack-telegram-c2/) — Group-IB, 2026-09-17
- [Trellix: Handala's Wiper Targets Israel](https://trellix.com/blogs/research/handalas-wiper-targets-israel/) — Trellix, 2024-07-26
- [The Jerusalem Post: Handala hackers steal US inmate data, send bomb threats across multiple states](https://www.jpost.com/international/article-917117) — The Jerusalem Post, 2026-12-04
- [CBS News: FBI Director Kash Patel's personal email breached by hackers linked to Iran, sources say](https://www.cbsnews.com/news/fbi-director-kash-patel-email-hackers-lran/) — CBS News, 2026-03-27
- [TechCrunch: Stryker says it's restoring systems after pro-Iran hackers wiped thousands of employee devices](https://techcrunch.com/2026/03/17/stryker-says-its-restoring-systems-after-pro-iran-hackers-wiped-thousands-of-employee-devices/) — TechCrunch, 2026-03-17
