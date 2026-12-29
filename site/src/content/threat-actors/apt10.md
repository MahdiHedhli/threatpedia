---
name: "APT10"
aliases:
  - "MenuPass"
  - "Stone Panda"
  - "Red Apollo"
  - "CVNX"
  - "POTASSIUM"
  - "Cicada"
  - "Purple Typhoon"
affiliation: "China (Ministry of State Security)"
motivation: "Espionage"
status: active
country: "China"
firstSeen: "2006"
lastSeen: "2025"
targetSectors:
  - "Managed Service Providers"
  - "Technology"
  - "Aerospace & Defense"
  - "Government"
  - "Telecommunications"
  - "Healthcare"
  - "Non-Governmental Organizations"
targetGeographies:
  - "Japan"
  - "United States"
  - "United Kingdom"
  - "Global"
tools:
  - "PlugX"
  - "RedLeaves"
  - "ChChes"
  - "QuasarRAT"
  - "Poison Ivy"
  - "ANEL (UPPERCUT)"
  - "SodaMaster"
mitreMappings:
  - techniqueId: "T1199"
    techniqueName: "Trusted Relationship"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE ATT&CK and PwC describe the use of managed service providers' access to reach their clients."
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE ATT&CK records the use of accounts shared between managed service providers and their clients."
  - techniqueId: "T1566.001"
    techniqueName: "Spearphishing Attachment"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "PwC says the group's usual method begins with a spearphishing email, most often with an executable attached."
  - techniqueId: "T1574.001"
    techniqueName: "DLL"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Symantec describes extensive DLL side-loading in the 2019-2020 campaign against Japan-linked companies."
  - techniqueId: "T1560.001"
    techniqueName: "Archive via Utility"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE ATT&CK and Symantec describe stolen files packed with RAR before they were taken out."
  - techniqueId: "T1074.002"
    techniqueName: "Remote Data Staging"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE ATT&CK records data staged on service provider or other victim systems before exfiltration."
attributionConfidence: A1
attributionRationale: "A U.S. indictment announced in December 2018 charged two men alleged to be members of the group and to have acted in association with the Tianjin bureau of China's Ministry of State Security. The UK said the group acted on behalf of the ministry."
reviewStatus: "under_review"
generatedBy: "penfold-bot"
generatedDate: 2026-04-16
tags:
  - "nation-state"
  - "china"
  - "mss"
  - "espionage"
  - "apt10"
  - "supply-chain"
sources:
  - url: "https://www.justice.gov/opa/pr/two-chinese-hackers-associated-ministry-state-security-charged-global-computer-intrusion"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2018-12-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.gov.uk/government/news/uk-and-allies-reveal-global-scale-of-chinese-cyber-campaign"
    publisher: "UK Government"
    publisherType: government
    reliability: R1
    publicationDate: "2018-12-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.consilium.europa.eu/en/policies/sanctions-against-cyber-attacks/timeline-sanctions-cyber-attacks/"
    publisher: "Council of the European Union"
    publisherType: government
    reliability: R1
    publicationDate: "2026-05-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.hugheshubbard.com/news-insights/insights/first-ever-eu-economic-sanctions-adopted-following-cyber-attacks"
    publisher: "Hughes Hubbard & Reed"
    publisherType: research
    reliability: R2
    publicationDate: "2020-09-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://pwc.co.uk/cyber-security/pdf/pwc-uk-operation-cloud-hopper-report-april-2021.pdf"
    publisher: "PwC"
    publisherType: vendor
    reliability: R1
    publicationDate: "2017-04-04"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.baesystems.com/en-uk/insight/apt10-operation-cloud-hopper"
    publisher: "BAE Systems"
    publisherType: vendor
    reliability: R1
    publicationDate: "2017-04-04"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://attack.mitre.org/groups/G0045/"
    publisher: "MITRE ATT&CK"
    publisherType: research
    reliability: R1
    publicationDate: "2026-07-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://attack.mitre.org/groups/G1054/"
    publisher: "MITRE ATT&CK"
    publisherType: research
    reliability: R1
    publicationDate: "2026-07-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://learn.microsoft.com/en-us/unified-secops/microsoft-threat-actor-naming"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.security.com/threat-intelligence/cicada-apt10-japan-espionage"
    publisher: "Symantec"
    publisherType: vendor
    reliability: R1
    publicationDate: "2020-11-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.security.com/threat-intelligence/cicada-apt10-china-ngo-government-attacks"
    publisher: "Symantec"
    publisherType: vendor
    reliability: R1
    publicationDate: "2022-04-05"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.eset.com/blog/en/research/operation-akairyu-mirrorface-invites-europe-expo-2025-revives-anel-backdoor/"
    publisher: "ESET"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-03-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.trendmicro.com/en_id/research/25/d/earth-kasha-updates-ttps.html"
    publisher: "Trend Micro"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-04-30"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

APT10, also known as Stone Panda and menuPass, is a Chinese espionage group. The United States and the United Kingdom tie it to China's Ministry of State Security (MSS). It is best known for [Operation Cloud Hopper](/campaigns/operation-cloud-hopper-msp-espionage-campaign/), in which it broke into companies that run other companies' computer systems and used that access to reach their clients. Microsoft calls the group Purple Typhoon.

In December 2018, the U.S. Justice Department charged two Chinese men with taking part in the group's intrusions. The indictment traces the activity back to about 2006.

The most recent campaign that a source reviewed here pins on APT10 itself dates to 2021 and early 2022. ESET and Trend Micro place a newer group, MirrorFace (also called Earth Kasha), under the APT10 umbrella. It was active against Taiwan and Japan in March 2025. MITRE ATT&CK lists MirrorFace separately and calls it a likely subgroup.

## Notable Campaigns

### 2006-2018 — Technology Theft

The U.S. indictment says that the group stole data from more than 45 technology companies and U.S. government agencies in at least 12 states. The victims included NASA's Goddard Space Flight Center and Jet Propulsion Laboratory. The group also took the personal data of more than 100,000 U.S. Navy personnel.

### 2014-2018 — Operation Cloud Hopper

The group targeted managed service providers, which hold trusted access to their clients' networks. The Justice Department dates this work from about 2014 and says that victim companies were in at least 12 countries. PwC says that the targeting was almost certain from 2016 and may have begun as early as 2014. PwC and BAE Systems published their findings in April 2017.

At the same time, PwC saw a separate campaign aimed directly at Japanese companies and agencies. The attackers posed as Japanese public bodies, including the Foreign Ministry.

### 2019-2020 — Japan-Linked Companies

Symantec, which calls the group Cicada, described a campaign that ran from at least mid-October 2019 to early October 2020. It reached companies with links to Japan, and their subsidiaries, in as many as 17 regions. Targets included the automotive, pharmaceutical, and engineering sectors and managed service providers. Symantec attributed it to Cicada with medium confidence.

### 2021-2022 — Governments and NGOs

Symantec then saw the group widen its targets between mid-2021 and February 2022. Most victims were government-related bodies and non-governmental organizations. They were in the United States, Canada, Hong Kong, Turkey, Israel, India, Montenegro, Italy, and Japan. In several cases, the first sign of activity was on a Microsoft Exchange server.

### 2024-2025 — MirrorFace

ESET described a mid-2024 MirrorFace operation that included a target in Europe, the first it knew of for that group. The attackers used ANEL, a backdoor once tied only to APT10 and thought abandoned since about 2018 or 2019. ESET gave this as one reason when it moved MirrorFace under the APT10 umbrella. In March 2025, Trend Micro detected the same group sending a new version of ANEL to government bodies in Taiwan and Japan.

## Technical Capabilities

**First access.** PwC says that the group usually starts with a spearphishing email, often with an executable file attached. It has also entered through service providers' accounts, and MITRE ATT&CK records the use of flaws in Pulse Secure VPN devices.

**Malware.** The group has changed its tools over time. PwC says that it gave up Poison Ivy after a 2013 FireEye report and relied on PlugX from 2014 to 2016. It then added its own tools, ChChes and RedLeaves, and an altered version of the open-source Quasar. Symantec believes that SodaMaster, a backdoor that runs without leaving a file on disk, is used only by this group.

**Inside the network.** Symantec saw a tool for the ZeroLogon flaw (CVE-2020-1472), extensive DLL side-loading, credential dumping, and files packed with RAR. In the 2021-2022 campaign, the attackers misused VLC Media Player to start their loader.

**Infrastructure.** PwC found that the command servers relied mostly on dynamic DNS domains.

## Attribution

On December 20, 2018, the U.S. Justice Department unsealed charges against Zhu Hua and Zhang Shilong. It says that they were members of APT10, worked for a company called Huaying Haitai Science and Technology Development, and acted in association with the MSS's Tianjin State Security Bureau. The charges are conspiracy to commit computer intrusions, conspiracy to commit wire fraud, and aggravated identity theft. The announcement mentions no arrests. The charges are allegations, and the two men are presumed innocent unless proven guilty.

The same day, the UK said that APT10 had acted on behalf of the MSS. Its National Cyber Security Centre judged that the group was almost certainly behind the campaign against service providers and that its link to the ministry was highly likely.

In July 2020, the European Union placed sanctions on Huaying Haitai and on two men, Gao Qiang and Zhang Shilong, over Operation Cloud Hopper. On May 11, 2026, the Council announced that it had extended its cyber sanctions until May 18, 2027.

## MITRE ATT&CK Profile

**Initial Access**: Service providers' trusted access (T1199), shared accounts (T1078), and spearphishing attachments (T1566.001).

**Execution**: DLL side-loading (T1574.001).

**Collection**: Files packed with RAR (T1560.001) and held on service provider or other victim systems before exfiltration (T1074.002).

On December 24, 2026, the LODEINFO backdoor and a 2019-2024 LODEINFO campaign were removed from this profile, because ESET says that only MirrorFace is known to use it. Technique entries that the reviewed sources did not support were also removed.

## Sources & References

- [U.S. Department of Justice: Two Chinese Hackers Associated With the Ministry of State Security Charged with Global Computer Intrusion Campaigns](https://www.justice.gov/opa/pr/two-chinese-hackers-associated-ministry-state-security-charged-global-computer-intrusion) — U.S. Department of Justice, 2018-12-20
- [UK Government: UK and allies reveal global scale of Chinese cyber campaign](https://www.gov.uk/government/news/uk-and-allies-reveal-global-scale-of-chinese-cyber-campaign) — UK Government, 2018-12-20
- [Council of the European Union: Timeline - Sanctions against cyber-attacks](https://www.consilium.europa.eu/en/policies/sanctions-against-cyber-attacks/timeline-sanctions-cyber-attacks/) — Council of the European Union, 2026-05-11
- [Hughes Hubbard & Reed: First Ever EU Economic Sanctions Adopted Following Cyber Attacks](https://www.hugheshubbard.com/news-insights/insights/first-ever-eu-economic-sanctions-adopted-following-cyber-attacks) — Hughes Hubbard & Reed, 2020-09-08
- [PwC: Operation Cloud Hopper](https://pwc.co.uk/cyber-security/pdf/pwc-uk-operation-cloud-hopper-report-april-2021.pdf) — PwC, 2017-04-04
- [BAE Systems: APT10 - Operation Cloud Hopper](https://www.baesystems.com/en-uk/insight/apt10-operation-cloud-hopper) — BAE Systems, 2017-04-04
- [MITRE ATT&CK: menuPass](https://attack.mitre.org/groups/G0045/) — MITRE ATT&CK, 2026-07-31
- [MITRE ATT&CK: MirrorFace](https://attack.mitre.org/groups/G1054/) — MITRE ATT&CK, 2026-07-31
- [Microsoft: How Microsoft names threat actors](https://learn.microsoft.com/en-us/unified-secops/microsoft-threat-actor-naming) — Microsoft, 2026-11-12
- [Symantec: Japan-Linked Organizations Targeted in Long-Running and Sophisticated Attack Campaign](https://www.security.com/threat-intelligence/cicada-apt10-japan-espionage) — Symantec, 2020-11-17
- [Symantec: Cicada: Chinese APT Group Widens Targeting in Recent Espionage Activity](https://www.security.com/threat-intelligence/cicada-apt10-china-ngo-government-attacks) — Symantec, 2022-04-05
- [ESET: Operation AkaiRyū: MirrorFace invites Europe to Expo 2025 and revives ANEL backdoor](https://www.eset.com/blog/en/research/operation-akairyu-mirrorface-invites-europe-expo-2025-revives-anel-backdoor/) — ESET, 2025-03-18
- [Trend Micro: Earth Kasha Updates TTPs in Latest Campaign Targeting Taiwan and Japan](https://www.trendmicro.com/en_id/research/25/d/earth-kasha-updates-ttps.html) — Trend Micro, 2025-04-30
