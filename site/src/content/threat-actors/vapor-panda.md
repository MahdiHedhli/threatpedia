---
name: "VAPOR PANDA"
aliases:
  - "VexatiousTemper"
affiliation: "China-nexus (sponsor not publicly identified)"
motivation: "Espionage / Intellectual Property Theft"
status: active
country: "China"
firstSeen: "2021-02"
lastSeen: "2026-12"
targetSectors:
  - "Government"
  - "Think Tanks"
  - "Telecommunications"
  - "Energy"
  - "Mining"
  - "Semiconductors"
  - "Pharmaceuticals"
  - "Defense"
  - "Nuclear"
  - "Financial Services"
targetGeographies:
  - "United States"
  - "Canada"
  - "United Kingdom"
  - "Europe"
  - "Middle East"
  - "Latin America"
  - "Asia"
  - "Australia"
tools:
  - "BLOODALCHEMY"
  - "Pressgang"
  - "Graphode"
  - "ARTEX"
  - "Cobalt Strike"
  - "Chisel"
  - "SoftEther"
attributionConfidence: A3
attributionRationale: "CrowdStrike describes VAPOR PANDA as a China-based targeted intrusion adversary and linked the 2026 ARTEX campaign to its infrastructure. No other company or government was found to attribute that campaign to the group. Okta reports a similar cluster but does not say it is the same actor."
reviewStatus: draft_ai
generatedBy: new-threat-intel
generatedDate: 2026-12-24
tags:
  - "china"
  - "espionage"
  - "artex"
  - "agentic-ai"
  - "bloodalchemy"
  - "foreign-ministries"
  - "think-tanks"
  - "telecommunications"
sources:
  - url: "https://www.crowdstrike.com/en-us/blog/new-details-vapor-panda-global-artex-campaign/"
    publisher: "CrowdStrike"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.crowdstrike.com/en-us/blog/vapor-panda-uses-artex-to-scale-global-campaign/"
    publisher: "CrowdStrike"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-29"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.crowdstrike.com/en-us/adversaries/vapor-panda/"
    publisher: "CrowdStrike"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.crowdstrike.com/en-us/adversaries/operator-panda/"
    publisher: "CrowdStrike"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-09-25"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.ic3.gov/PSA/2026/PSA261205"
    publisher: "FBI Internet Crime Complaint Center"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-05"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.okta.com/blog/threat-intelligence/state-aligned-artex-operator-targets-chipmakers-and-newsmakers/"
    publisher: "Okta"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.trendaisecurity.com/en-us/resources-insights/trendai-security-blog/earth-estries"
    publisher: "Trend Micro"
    publisherType: vendor
    reliability: R1
    publicationDate: "2024-11-25"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.elastic.co/de/security-labs/disclosing-the-bloodalchemy-backdoor"
    publisher: "Elastic Security Labs"
    publisherType: vendor
    reliability: R1
    publicationDate: "2023-10-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://thehackernews.com/2024/05/japanese-experts-warn-of-bloodalchemy.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2024-05-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.helpnetsecurity.com/2026/12/21/vapor-panda-artex-ai-attacks/"
    publisher: "Help Net Security"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-21"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1588.007"
    techniqueName: "Artificial Intelligence"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: confirmed
    evidence: "CrowdStrike maps this technique and describes use of the ARTEX agent framework with commercial language models."
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "CrowdStrike says access in the 2026 campaign came mainly through internet-facing applications, and that the group used the ProxyLogon flaws in 2021."
  - techniqueId: "T1566"
    techniqueName: "Phishing"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: probable
    evidence: "CrowdStrike says the group made two phishing pages aimed at a North American government entity in late November 2026; their use is not described."
  - techniqueId: "T1505.003"
    techniqueName: "Web Shell"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "CrowdStrike maps this technique and reports more than 100 custom web shells."
  - techniqueId: "T1574.001"
    techniqueName: "DLL"
    tactic: "Stealth"
    attack-version: "v19"
    confidence: confirmed
    evidence: "CrowdStrike maps this technique; BLOODALCHEMY was loaded through a renamed legitimate program."
  - techniqueId: "T1110.003"
    techniqueName: "Password Spraying"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "CrowdStrike reports password spraying, including more than 3 million password attempts in one task."
  - techniqueId: "T1558.001"
    techniqueName: "Golden Ticket"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "CrowdStrike says the group forged a golden ticket at a telecommunications provider after obtaining the krbtgt hash and used it to reach a likely domain controller."
  - techniqueId: "T1114.002"
    techniqueName: "Remote Email Collection"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "CrowdStrike maps this technique in its October 2026 analysis."
  - techniqueId: "T1572"
    techniqueName: "Protocol Tunneling"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "CrowdStrike maps this technique and lists Chisel, SoftEther, and reverse SSH tunnels."
---

## Executive Summary

VAPOR PANDA is CrowdStrike's name for an espionage group that it describes as based in China. CrowdStrike first identified the group in February 2021 and originally tracked it as VexatiousTemper. It has mainly pursued governments, think tanks, energy companies, and extractive industries.

The group drew wide attention in late 2026 for its use of ARTEX, an open-source penetration-testing framework in which language-model agents carry out tasks for an operator. CrowdStrike says the group used it to target approximately 290 organizations in almost 60 countries and territories. That figure counts targets, not breaches. In its first report, covering activity that began on October 17, CrowdStrike confirmed post-exploitation activity at nine organizations. It has not published an updated total of compromised organizations.

The attribution rests on CrowdStrike alone. The FBI's December notice on ARTEX does not name VAPOR PANDA or any country. Okta described a similar set of activity in December but did not say it was the same actor.

## Notable Campaigns

### 2021 — ProxyLogon

CrowdStrike's profile says the group used the ProxyLogon chain of Microsoft Exchange Server flaws when it was first identified: CVE-2021-26855, CVE-2021-26857, CVE-2021-26858, and CVE-2021-27065. Many groups exploited these flaws in 2021; see [the Exchange Server exploitation campaign](/campaigns/hafnium-exchange-server-exploitation-campaign-2021/).

### 2021–2026 — Long-Term Government and Energy Targeting

Since 2021, according to CrowdStrike, the group has sought lasting access to government, think tank, energy, and extractive organizations in Europe, North America, and Oceania. Few details of individual intrusions in this period are public.

### October 2026 — First ARTEX Reports

CrowdStrike reported on October 29 that VAPOR PANDA had used ARTEX against more than 200 organizations in at least 14 countries over 11 days, beginning on October 17. Its findings included:

- Post-exploitation activity at nine organizations, where the group deployed the BLOODALCHEMY backdoor and carried out further credential attacks and reconnaissance.
- Password spraying or credential scanning against at least 12 more, including US think tanks and European government entities.
- The compromise of an interior ministry in the Middle East.
- New interest in pharmaceutical, semiconductor, nuclear, and defense organizations.

CrowdStrike said the campaign was separate from the ARTEX activity attributed to Storm-0940, which is covered in [the ConnectWise compromise](/incidents/connectwise-cloud-backup-storm-0940-compromise-2026/).

### October to December 2026 — Expanded ARTEX Campaign

CrowdStrike's December 10 update raised the count to approximately 290 targeted organizations. They included foreign ministries in Europe, Asia, South America, and the Middle East, about 100 US think tanks and policy organizations, telecommunications providers, and critical-minerals companies.

The group's ARTEX instances made at least 357,953 model calls in 9,068 agent sessions. About 200 short prompts in Chinese drove that work, and CrowdStrike considers it likely that one person directed the campaign. It put the model cost at between $1,400 and $2,800; Help Net Security reports that this covered nine days on one host.

At one telecommunications provider, the intruders collected login tokens from debug logs on identity servers, obtained the domain's krbtgt hash, and forged a golden ticket that they used to reach what was probably a domain controller. They also prepared a second forged ticket for the provider's Microsoft Entra ID environment; CrowdStrike does not know whether that one was used. At a second provider, they extracted data from a test environment. In late November, the group created two phishing pages aimed at a North American government entity.

The wider use of the framework by other actors is described in [ARTEX agent framework intrusion wave](/campaigns/artex-agentic-framework-intrusion-wave-2026/).

## Technical Capabilities

**Agent-assisted intrusion.** A human operator supplied targets, credentials, and guidance, and made decisions at key points. The agents used DeepSeek models and a second commercial model that CrowdStrike could not identify. CrowdStrike calls the approach noisy. In one password-spraying run, 129 of an organization's 135 accounts were locked within 11 minutes.

**Initial access.** Most entry came through internet-facing applications. The group also uses stolen credentials and phishing, including pages that abuse Microsoft 365's device code sign-in.

**Malware.** CrowdStrike links these families to the group:

- **BLOODALCHEMY:** a Windows backdoor first documented by Elastic Security Labs in October 2023. ITOCHU Cyber & Intelligence considers it an updated version of Deed RAT, which it regards as a successor to ShadowPad. Earlier reporting tied BLOODALCHEMY to attacks on government organizations in South and Southeast Asia.
- **Pressgang:** a Linux implant that poses as a system process.
- **Graphode:** a Windows backdoor that communicates through Microsoft OneDrive.

BLOODALCHEMY should not be treated as proof of VAPOR PANDA. Tool sharing is common among Chinese groups, and the FBI lists the malware in its December notice without naming a user.

**Supporting tools.** The October report describes JSP and PHP web shells, the Chisel and SoftEther tunneling tools, Tor, and proxies. CrowdStrike saw Cobalt Strike staged on group infrastructure but did not observe it being deployed.

**Avoiding defenses.** The group checked which hosts lacked CrowdStrike's own sensor and focused later activity on them.

**Defensive priorities.** The reported methods point to several general measures:

1. Reduce the number of internet-facing applications and patch the rest quickly.
2. Require phishing-resistant multifactor authentication, and restrict device code sign-in where it is not needed.
3. Keep authentication tokens out of debug logs, and limit access to identity servers.
4. Alert on mass account lockouts, new files in web directories, and hosts that lack endpoint protection.
5. Reset the krbtgt account password twice if a domain compromise is suspected.

CrowdStrike's October report lists indicators of compromise.

## Attribution

**CrowdStrike's assessment.** The company calls VAPOR PANDA a China-based targeted intrusion adversary whose aims are intelligence gathering and theft of intellectual property. It connected the ARTEX campaign to the group through a control server linked to known VAPOR PANDA infrastructure. The public reports do not name a sponsoring agency or company, and the October report states no confidence level for the link.

**Governments.** No government statement naming VAPOR PANDA was found in searches through December 24, 2026. The FBI's December 5 notice says that campaigns using ARTEX and similar tools have targeted several critical infrastructure sectors, including government and law enforcement, and does not say who is responsible.

**Okta's O-UNC-103.** Okta reported on December 17 that a cluster it calls O-UNC-103 used ARTEX against semiconductor and media organizations, mostly in the United States. It considers the cluster likely aligned with the interests of the People's Republic of China. Okta says that some techniques and infrastructure resemble CrowdStrike's reporting on VAPOR PANDA, but that it cannot attribute the activity to a specific entity.

**Relation to Salt Typhoon.** CrowdStrike tracks the two as separate groups. Its name for [Salt Typhoon](/threat-actors/salt-typhoon/) is OPERATOR PANDA, and that profile also lists GhostEmperor, RedMike, and UNC5807. Its VAPOR PANDA profile instead lists Earth Estries, a Trend Micro name. The confusion comes from Trend Micro's November 2024 report, which gave Salt Typhoon, FamousSparrow, GhostEmperor, and UNC2286 as other names for Earth Estries. The same report said that only a partial overlap in methods could be confirmed with FamousSparrow and GhostEmperor, and that there was not enough evidence to link Earth Estries to the Salt Typhoon intrusions then in the news. Earth Estries reporting may therefore overlap with VAPOR PANDA, but Salt Typhoon's telecommunications intrusions should not be attributed to the group on the basis of these names.

## MITRE ATT&CK Profile

**Resource Development**: The group used an agent framework with commercial language models (`T1588.007`).

**Initial Access**: It exploits internet-facing applications (`T1190`) and has prepared phishing pages (`T1566`).

**Persistence**: Custom web shells provide continued access (`T1505.003`).

**Stealth**: BLOODALCHEMY is loaded through a legitimate program that has been renamed (`T1574.001`).

**Credential Access**: The group sprays passwords at high volume (`T1110.003`) and forged a Kerberos golden ticket at one provider (`T1558.001`).

**Collection**: CrowdStrike lists remote email collection (`T1114.002`).

**Command and Control**: Traffic is tunneled through tools such as Chisel and SoftEther (`T1572`).

## Sources & References

- [CrowdStrike: New Details Emerge on VAPOR PANDA's Ongoing Global ARTEX Campaign](https://www.crowdstrike.com/en-us/blog/new-details-vapor-panda-global-artex-campaign/) — CrowdStrike, 2026-12-10
- [CrowdStrike: VAPOR PANDA Uses AI-Driven ARTEX to Scale a Global Espionage Campaign](https://www.crowdstrike.com/en-us/blog/vapor-panda-uses-artex-to-scale-global-campaign/) — CrowdStrike, 2026-10-29
- [CrowdStrike: Vapor Panda Adversary Profile](https://www.crowdstrike.com/en-us/adversaries/vapor-panda/) — CrowdStrike, 2026-12-11
- [CrowdStrike: Operator Panda Adversary Profile](https://www.crowdstrike.com/en-us/adversaries/operator-panda/) — CrowdStrike, 2026-09-25
- [FBI Internet Crime Complaint Center: Cyber Actors Use Super Intelligence to Automate Attacks Against US Government and Private Sector](https://www.ic3.gov/PSA/2026/PSA261205) — FBI Internet Crime Complaint Center, 2026-12-05
- [Okta: State-aligned ARTEX operator targets chipmakers and newsmakers](https://www.okta.com/blog/threat-intelligence/state-aligned-artex-operator-targets-chipmakers-and-newsmakers/) — Okta, 2026-12-17
- [Trend Micro: Game of Emperor: Unveiling Long Term Earth Estries Cyber Intrusions](https://www.trendaisecurity.com/en-us/resources-insights/trendai-security-blog/earth-estries) — Trend Micro, 2024-11-25
- [Elastic Security Labs: Disclosing the BLOODALCHEMY backdoor](https://www.elastic.co/de/security-labs/disclosing-the-bloodalchemy-backdoor) — Elastic Security Labs, 2023-10-13
- [The Hacker News: Stealthy BLOODALCHEMY Malware Targeting ASEAN Government Networks](https://thehackernews.com/2024/05/japanese-experts-warn-of-bloodalchemy.html) — The Hacker News, 2024-05-24
- [Help Net Security: China-linked attackers used AI agents to target nearly 300 organizations](https://www.helpnetsecurity.com/2026/12/21/vapor-panda-artex-ai-attacks/) — Help Net Security, 2026-12-21
