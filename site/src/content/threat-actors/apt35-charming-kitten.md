---
name: "APT35 / Charming Kitten"
aliases:
  - "APT35"
  - "Charming Kitten"
  - "Magic Hound"
  - "Phosphorus"
  - "Newscaster"
  - "TA453"
  - "Mint Sandstorm"
  - "COBALT ILLUSION"
  - "ITG18"
affiliation: "Iran (IRGC-linked)"
motivation: "Espionage"
status: active
country: "Iran"
firstSeen: "2013"
lastSeen: "2026"
targetSectors:
  - "Government"
  - "Defense"
  - "Media"
  - "Academia"
  - "Civil Society"
  - "Critical Infrastructure"
targetGeographies:
  - "United States"
  - "Israel"
  - "Middle East"
  - "Europe"
tools:
  - "HYPERSCRAPE"
  - "POWERSTAR (CharmPower)"
  - "PowerLess"
  - "NICECURL"
  - "TAMECAT"
mitreMappings:
  - techniqueId: "T1583.001"
    techniqueName: "Domains"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records fraudulent domains registered to phish targets, and Check Point found more than 100 phishing domains in 2025."
  - techniqueId: "T1585.001"
    techniqueName: "Social Media Accounts"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records fake LinkedIn and other social media accounts used to contact targets."
  - techniqueId: "T1566.002"
    techniqueName: "Spearphishing Link"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records malicious links sent to victims by email."
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records exploitation of Log4j, on-premises Microsoft Exchange, and Fortinet SSL VPN flaws."
  - techniqueId: "T1078.004"
    techniqueName: "Cloud Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Mandiant describes stolen logins used to enter victims' Microsoft 365 environments."
  - techniqueId: "T1059.001"
    techniqueName: "PowerShell"
    tactic: "Execution"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records PowerShell use, and Volexity describes POWERSTAR as a PowerShell backdoor."
  - techniqueId: "T1114.002"
    techniqueName: "Remote Email Collection"
    tactic: "Collection"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records mailboxes exported from Exchange servers, and Google describes HYPERSCRAPE downloading webmail."
  - techniqueId: "T1071.001"
    techniqueName: "Web Protocols"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records HTTP used for command and control."
  - techniqueId: "T1486"
    techniqueName: "Data Encrypted for Impact"
    tactic: "Impact"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records BitLocker and DiskCryptor used to encrypt workstations."
attributionConfidence: A2
attributionRationale: "The U.S. Treasury sanctioned IRGC-affiliated actors in September 2022 and said some of their activity is partly attributable to sets named APT 35 and Charming Kitten. Microsoft ties Mint Sandstorm to an intelligence arm of the IRGC, and Mandiant assesses that the overlapping group APT42 works for the IRGC Intelligence Organization. Vendor names overlap but do not match one to one."
reviewStatus: "draft_ai"
generatedBy: "dangermouse-bot"
generatedDate: 2026-05-13
tags:
  - "nation-state"
  - "iran"
  - "irgc"
  - "espionage"
  - "apt35"
  - "charming-kitten"
  - "credential-phishing"
  - "government"
  - "media"
sources:
  - url: "https://attack.mitre.org/groups/G0059/"
    publisher: "MITRE ATT&CK"
    publisherType: research
    reliability: R1
    publicationDate: "2026-07-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://home.treasury.gov/news/press-releases/jy0948"
    publisher: "U.S. Department of the Treasury"
    publisherType: government
    reliability: R1
    publicationDate: "2022-09-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://learn.microsoft.com/unified-secops/microsoft-threat-actor-naming"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.microsoft.com/en-us/security/blog/2023/04/18/nation-state-threat-actor-mint-sandstorm-refines-tradecraft-to-attack-high-value-targets/"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2023-04-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://blogs.microsoft.com/on-the-issues/2019/03/27/new-steps-to-protect-customers-from-hacking/"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2019-03-27"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://blog.google/threat-analysis-group/how-were-tackling-evolving-online-threats/"
    publisher: "Google"
    publisherType: vendor
    reliability: R1
    publicationDate: "2020-10-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://blog.google/threat-analysis-group/new-iranian-apt-data-extraction-tool/"
    publisher: "Google"
    publisherType: vendor
    reliability: R1
    publicationDate: "2022-08-23"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/untangling-iran-apt42-operations"
    publisher: "Mandiant"
    publisherType: vendor
    reliability: R1
    publicationDate: "2024-05-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.volexity.com/blog/2023/06/28/charming-kitten-updates-powerstar-with-an-interplanetary-twist/"
    publisher: "Volexity"
    publisherType: vendor
    reliability: R1
    publicationDate: "2023-06-28"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://blog.checkpoint.com/security/educated-manticore-reemerges-iranian-spear-phishing-campaign-targeting-high-profile-figures/"
    publisher: "Check Point"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-06-25"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://dti.domaintools.com/threat-intelligence-report-apt35-internal-leak-of-hacking-campaigns-against-lebanon-kuwait-turkey-saudi-arabia-korea-and-domestic-iranian-targets/"
    publisher: "DomainTools"
    publisherType: vendor
    reliability: R2
    publicationDate: "2025-11-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.proofpoint.com/us/blog/threat-insight/iran-conflict-drives-heightened-espionage-activity-against-middle-east-targets"
    publisher: "Proofpoint"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-03-11"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

APT35, also called Charming Kitten, is an Iranian espionage group best known for patient phishing. Its operators pose as journalists, researchers, or conference hosts, build trust first, and then steal the target's email login. Targets include academics, journalists, activists, policy experts, and government and defense staff. MITRE ATT&CK lists the group as Magic Hound (G0059), and Microsoft calls it Mint Sandstorm.

Phishing is only part of the picture. Microsoft and the U.S. Treasury also describe related teams that break into unpatched servers, and some of that activity ended with files locked for ransom.

The U.S. Treasury and Microsoft link the group to Iran's Islamic Revolutionary Guard Corps (IRGC). It was still active in 2026: Proofpoint reported a phishing attempt against a U.S. think tank in March.

## Notable Campaigns

### 2019 — Microsoft Seizes 99 Websites

In March 2019, Microsoft used a court order to take control of 99 websites that the group used for hacking. Microsoft said it had tracked the group since 2013.

### 2020 — U.S. Presidential Campaign

Google said in October 2020 that APT35 had sent credential phishing to the personal email accounts of Trump campaign staff. Google saw no evidence that the attempts worked.

### 2021-2022 — Server Break-ins and Critical Infrastructure

Microsoft said one subgroup moved in late 2021 to direct targeting of U.S. seaports, energy companies, and transit systems, and continued until mid-2022.

In September 2022, the Treasury sanctioned a set of IRGC-affiliated people and two companies, Najee Technology and Afkar System. It said they had used Fortinet and Microsoft Exchange flaws and had locked victims' computers with BitLocker for ransom. The Treasury also said they reached control systems tied to a U.S. children's hospital and the network of a rural electric utility. It said the sanctioned people do not match one named group, but that some of their activity is partly attributable to sets that security companies call APT 35, Charming Kitten, Nemesis Kitten, Phosphorus, and Tunnel Vision.

### 2025 — Israeli Academics and Security Researchers

Check Point reported in June 2025 that the group had approached Israeli computer scientists, security researchers, and journalists by email and WhatsApp. Fake Google sign-in pages and meeting invitations captured passwords and two-factor codes. Check Point found more than 100 phishing domains.

### October 2025 — Leaked Internal Files

Files said to be the group's internal records appeared on GitHub in October 2025. DomainTools assessed that they came from part of the IRGC Intelligence Organization and showed operations against organizations in Lebanon, Kuwait, Türkiye, Saudi Arabia, South Korea, and Iran itself. It inferred the unit structure from the files and rated that part at medium to high confidence.

### February-March 2026 — U.S. Think Tank

Proofpoint said the group, posing as a researcher at a British think tank, invited a U.S. think tank expert to a roundtable on Middle East air defense. The first messages were harmless. A later one led to a fake OneDrive login page.

## Technical Capabilities

**Login theft.** Mandiant describes lookalike domains, fake Google, Microsoft, and Yahoo pages, fake Duo pages, and push prompts that victims approved. In at least one case, the intruders created a Microsoft app password to keep their access.

**HYPERSCRAPE**, found by Google in December 2021, runs on the attacker's own computer. It needs a stolen session or password. It downloads mail from Gmail, Yahoo, and Outlook accounts, marks messages unread again, and deletes Google security alerts. Google knew of fewer than two dozen affected accounts, all in Iran.

**POWERSTAR**, also called CharmPower, is a PowerShell backdoor. In the 2023 case that Volexity described, it arrived as a shortcut file in a password-protected archive. **NICECURL** and **TAMECAT** are backdoors that Mandiant ties to the overlapping group APT42.

**Server flaws.** MITRE ATT&CK records exploitation of Log4j (CVE-2021-44228), Exchange (ProxyShell), and Fortinet SSL VPN (CVE-2018-13379). Microsoft saw a subgroup exploit Zoho ManageEngine (CVE-2022-47966) on the day exploit code became public in January 2023.

**Defense.** Microsoft advises patching any flaw with public exploit code, however old, hardening internet-facing systems, and keeping macros blocked in files from the internet. People at risk should confirm unexpected interview or event invitations through a separate channel. Phishing-resistant sign-in, such as a hardware security key, protects against pages that collect passwords and codes.

## Attribution

The Treasury's 2022 sanctions name the IRGC. Microsoft assesses that Mint Sandstorm is associated with an intelligence arm of the IRGC and says the name covers several subgroups. Mandiant assesses that APT42 works for the IRGC Intelligence Organization.

The names overlap without matching exactly. Microsoft says Mint Sandstorm overlaps with APT35, APT42, Charming Kitten, and TA453. Mandiant says APT42 overlaps with Charming Kitten, Mint Sandstorm, TA453, Yellow Garuda, and ITG18.

**Correction, December 24, 2026.** Earlier versions of this page listed DEV-0343 as an alias and credited this group with a 2021 password-spraying campaign against defense and maritime companies. Microsoft tracks DEV-0343 as a separate Iranian actor, Gray Sandstorm. The alias, the campaign, and the password-spraying entry were removed.

## MITRE ATT&CK Profile

**Resource Development**: Lookalike domains (T1583.001) and fake social media profiles (T1585.001).

**Initial Access**: Phishing links (T1566.002), flaws in internet-facing servers (T1190), and stolen cloud logins (T1078.004).

**Execution**: PowerShell backdoors and scripts (T1059.001).

**Collection**: Mail taken from webmail accounts and Exchange servers (T1114.002).

**Command and Control**: HTTP (T1071.001).

**Impact**: Workstations encrypted with BitLocker and DiskCryptor (T1486).

## Sources & References

- [MITRE ATT&CK: Magic Hound](https://attack.mitre.org/groups/G0059/) — MITRE ATT&CK, 2026-07-31
- [U.S. Department of the Treasury: Treasury Sanctions IRGC-Affiliated Cyber Actors for Roles in Ransomware Activity](https://home.treasury.gov/news/press-releases/jy0948) — U.S. Department of the Treasury, 2022-09-14
- [Microsoft: How Microsoft names threat actors](https://learn.microsoft.com/unified-secops/microsoft-threat-actor-naming) — Microsoft, 2026-11-12
- [Microsoft: Nation-state threat actor Mint Sandstorm refines tradecraft to attack high-value targets](https://www.microsoft.com/en-us/security/blog/2023/04/18/nation-state-threat-actor-mint-sandstorm-refines-tradecraft-to-attack-high-value-targets/) — Microsoft, 2023-04-18
- [Microsoft: New steps to protect customers from hacking](https://blogs.microsoft.com/on-the-issues/2019/03/27/new-steps-to-protect-customers-from-hacking/) — Microsoft, 2019-03-27
- [Google: How we're tackling evolving online threats](https://blog.google/threat-analysis-group/how-were-tackling-evolving-online-threats/) — Google, 2020-10-16
- [Google: New Iranian APT data extraction tool](https://blog.google/threat-analysis-group/new-iranian-apt-data-extraction-tool/) — Google, 2022-08-23
- [Mandiant: Uncharmed: Untangling Iran's APT42 Operations](https://cloud.google.com/blog/topics/threat-intelligence/untangling-iran-apt42-operations) — Mandiant, 2024-05-01
- [Volexity: Charming Kitten Updates POWERSTAR with an InterPlanetary Twist](https://www.volexity.com/blog/2023/06/28/charming-kitten-updates-powerstar-with-an-interplanetary-twist/) — Volexity, 2023-06-28
- [Check Point: Educated Manticore Reemerges: Iranian Spear-Phishing Campaign Targeting High-Profile Figures](https://blog.checkpoint.com/security/educated-manticore-reemerges-iranian-spear-phishing-campaign-targeting-high-profile-figures/) — Check Point, 2025-06-25
- [DomainTools: Threat Intelligence Report: APT35 Internal Leak of Hacking Campaigns Against Lebanon, Kuwait, Turkey, Saudi Arabia, Korea, and Domestic Iranian Targets](https://dti.domaintools.com/threat-intelligence-report-apt35-internal-leak-of-hacking-campaigns-against-lebanon-kuwait-turkey-saudi-arabia-korea-and-domestic-iranian-targets/) — DomainTools, 2025-11-21
- [Proofpoint: Iran conflict drives heightened espionage activity against Middle East targets](https://www.proofpoint.com/us/blog/threat-insight/iran-conflict-drives-heightened-espionage-activity-against-middle-east-targets) — Proofpoint, 2026-03-11
