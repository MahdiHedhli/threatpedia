---
name: "APT27"
aliases:
  - "Emissary Panda"
  - "TG-3390"
  - "Threat Group-3390"
  - "Bronze Union"
  - "Lucky Mouse"
  - "Iron Tiger"
  - "Linen Typhoon"
  - "SHORE CASTLE"
affiliation: "China"
motivation: "Espionage"
status: active
country: "China"
firstSeen: "2010"
lastSeen: "2025"
targetSectors:
  - "Government"
  - "Defense"
  - "Technology"
  - "Aerospace & Defense"
  - "Energy & Utilities"
  - "Manufacturing"
  - "Gambling"
targetGeographies:
  - "United States"
  - "Middle East"
  - "Germany"
  - "Turkey"
  - "Philippines"
tools:
  - "HyperBro"
  - "SysUpdate"
  - "PlugX"
  - "China Chopper"
  - "OwaAuth"
  - "ZxShell"
  - "Gh0st RAT"
mitreMappings:
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Unit 42, ESET, Germany's domestic intelligence service, and Microsoft describe attacks on internet-facing SharePoint, Exchange, and Zoho servers."
  - techniqueId: "T1189"
    techniqueName: "Drive-by Compromise"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Secureworks and Microsoft describe the group's use of websites that its targets visit."
  - techniqueId: "T1505.003"
    techniqueName: "Web Shell"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Unit 42 and Secureworks describe web shells, including China Chopper, on compromised servers."
  - techniqueId: "T1574.001"
    techniqueName: "DLL"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Unit 42 describes HyperBro loaded through DLL side-loading."
  - techniqueId: "T1003.001"
    techniqueName: "LSASS Memory"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE ATT&CK records credential theft from LSASS memory."
attributionConfidence: A1
attributionRationale: "U.S. indictments announced in March 2025 charged Yin Kecheng and Zhou Shuai, whom the Justice Department calls APT27 actors with ties to the Chinese government. Microsoft and other companies also tie the group to China. The agencies and vendors do not agree on which activity the name covers."
reviewStatus: "under_review"
generatedBy: "penfold-bot"
generatedDate: 2026-04-16
tags:
  - "nation-state"
  - "china"
  - "espionage"
  - "apt27"
  - "emissary-panda"
sources:
  - url: "https://www.justice.gov/opa/pr/justice-department-charges-12-chinese-contract-hackers-and-law-enforcement-officers-global"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2025-03-05"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/usao-dc/pr/chinese-nationals-ties-prc-government-and-apt27-charged-computer-hacking-campaign-profit"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2025-03-05"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://attack.mitre.org/groups/G0027/"
    publisher: "MITRE ATT&CK"
    publisherType: research
    reliability: R1
    publicationDate: "2026-07-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/updated-cyber-threat-actor-naming-system"
    publisher: "Google Threat Intelligence Group"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-07-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://learn.microsoft.com/en-us/unified-secops/microsoft-threat-actor-naming"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.microsoft.com/en-us/security/blog/2025/07/22/disrupting-active-exploitation-of-on-premises-sharepoint-vulnerabilities/"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-07-22"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.secureworks.com/research/bronze-union"
    publisher: "Secureworks"
    publisherType: vendor
    reliability: R1
    publicationDate: "2017-06-27"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://unit42.paloaltonetworks.com/emissary-panda-attacks-middle-east-government-sharepoint-servers/"
    publisher: "Palo Alto Networks Unit 42"
    publisherType: vendor
    reliability: R1
    publicationDate: "2019-05-28"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://eset.com/blog/en/research/exchange-servers-under-siege-10-apt-groups/"
    publisher: "ESET"
    publisherType: vendor
    reliability: R1
    publicationDate: "2021-03-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://therecord.media/german-government-warns-of-apt27-activity-targeting-local-companies/"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2022-01-26"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.trendaisecurity.com/en-us/resources-insights/trendai-security-blog/iron-tiger-sysupdate-adds-linux-targeting"
    publisher: "Trend Micro"
    publisherType: vendor
    reliability: R1
    publicationDate: "2023-03-01"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

APT27, also known as Emissary Panda and Lucky Mouse, is a Chinese espionage group. MITRE ATT&CK dates it to at least 2010. It targets governments, defense and aerospace companies, technology firms, energy, manufacturing, and gambling businesses.

The group breaks in through unpatched servers and through websites that its targets visit. It has often struck soon after a flaw became known, and ESET says that it used one Microsoft Exchange flaw the day before the fix came out.

In March 2025, the United States charged two men, Yin Kecheng and Zhou Shuai, whom the Justice Department calls APT27 actors. In July 2025, Microsoft said that Linen Typhoon, its main name for the group, had tried to exploit flaws in SharePoint servers.

Sources disagree on what the name APT27 covers. The section on attribution sets out the differences.

## Notable Campaigns

### 2015-2016 — Defense and Aerospace

Secureworks, which calls the group Bronze Union, described intrusions at U.S. defense manufacturers. The attackers looked for information on aerospace technology, combat processes, and naval defense systems. In a separate operation, they used compromised websites to reach Turkish government, banking, and academic networks.

### 2019 — SharePoint Servers in the Middle East

Unit 42 found web shells that the group had placed on the SharePoint servers of government organizations in two Middle Eastern countries. The attackers probably got in through CVE-2019-0604, which Microsoft had already patched.

### 2021 — Microsoft Exchange

ESET saw the group break into the email server of a government body in the Middle East on March 1, 2021. Microsoft released its fix for the Exchange flaws the next day. The attackers installed a web shell and tried to install SysUpdate.

### 2021-2022 — German Companies

In January 2022, Germany's domestic intelligence service warned that APT27 had been attacking German companies since at least March 2021. The attackers used flaws in Microsoft Exchange and Zoho software to install HyperBro. The agency said that they might also try to reach the victims' customers and service providers.

### 2022-2023 — SysUpdate for Linux

Trend Micro, which calls the group Iron Tiger, found a version of SysUpdate built for Linux. The oldest sample it saw dates from October 2022. One victim was a gambling company in the Philippines.

### 2025 — SharePoint Again

Microsoft said that Linen Typhoon was among the groups trying to exploit flaws in on-premises SharePoint servers from as early as July 7, 2025. The updates that fully addressed the problem came later that month.

## Technical Capabilities

**HyperBro** is a backdoor that Unit 42 saw loaded through DLL side-loading, in which a legitimate program is tricked into running a malicious file.

**SysUpdate** exists for Windows and Linux. The Linux version can hide its traffic in DNS requests.

**Web shells** keep access to a hacked server. The group has used China Chopper, and Secureworks described OwaAuth, a tool that is installed on Exchange servers.

MITRE ATT&CK also records PlugX, ZxShell, and Gh0st RAT, which other groups use too.

## Attribution

On March 5, 2025, the U.S. Justice Department unsealed two indictments. Yin Kecheng is charged in both, and Zhou Shuai, also known as Coldface, in one. The charges include wire fraud, computer fraud, and aggravated identity theft. Prosecutors allege that the men hacked American companies, local governments, and other organizations for profit between 2013 and 2024, and that Zhou used the company i-Soon to sell data that Yin had stolen.

The U.S. Attorney's Office says that both men have ties to the Chinese government. At the time of the announcement, both were at large, and the State Department offered up to $2 million for information on each. The charges are allegations, and the men are presumed innocent unless proven guilty. The U.S. Treasury has sanctioned both.

### One Name, Different Groups

The Justice Department uses APT27 broadly. Its list of other names for the group includes Silk Typhoon, UNC5221, and UTA0178. Microsoft does not do this. It lists APT27 under Linen Typhoon and also under a second name, Circle Typhoon, and it tracks Silk Typhoon as a separate group also known as [HAFNIUM](/threat-actors/hafnium/). In July 2026, Google renamed APT27 SHORE CASTLE. Activity reported under one of these names should not be assumed to belong to the others.

## MITRE ATT&CK Profile

**Initial Access**: Flaws in internet-facing servers (T1190) and compromised websites (T1189).

**Execution**: DLL side-loading (T1574.001).

**Persistence**: Web shells (T1505.003).

**Credential Access**: Passwords taken from LSASS memory (T1003.001).

On December 24, 2026, a statement that no indictment had been issued was corrected, and references to MySQL attacks and to CISA advisory AA21-200B were removed because no source reviewed ties them to APT27.

## Sources & References

- [U.S. Department of Justice: Justice Department Charges 12 Chinese Contract Hackers and Law Enforcement Officers in Global Computer Intrusion Campaigns](https://www.justice.gov/opa/pr/justice-department-charges-12-chinese-contract-hackers-and-law-enforcement-officers-global) — U.S. Department of Justice, 2025-03-05
- [U.S. Department of Justice: Chinese Nationals with Ties to the PRC Government and "APT27" Charged in a Computer Hacking Campaign for Profit](https://www.justice.gov/usao-dc/pr/chinese-nationals-ties-prc-government-and-apt27-charged-computer-hacking-campaign-profit) — U.S. Department of Justice, 2025-03-05
- [MITRE ATT&CK: Threat Group-3390](https://attack.mitre.org/groups/G0027/) — MITRE ATT&CK, 2026-07-31
- [Google Threat Intelligence Group: Updated Cyber Threat Actor Naming System](https://cloud.google.com/blog/topics/threat-intelligence/updated-cyber-threat-actor-naming-system) — Google Threat Intelligence Group, 2026-07-24
- [Microsoft: How Microsoft names threat actors](https://learn.microsoft.com/en-us/unified-secops/microsoft-threat-actor-naming) — Microsoft, 2026-11-12
- [Microsoft: Disrupting active exploitation of on-premises SharePoint vulnerabilities](https://www.microsoft.com/en-us/security/blog/2025/07/22/disrupting-active-exploitation-of-on-premises-sharepoint-vulnerabilities/) — Microsoft, 2025-07-22
- [Secureworks: BRONZE UNION Cyberespionage Persists Despite Disclosures](https://www.secureworks.com/research/bronze-union) — Secureworks, 2017-06-27
- [Palo Alto Networks Unit 42: Emissary Panda Attacks Middle East Government SharePoint Servers](https://unit42.paloaltonetworks.com/emissary-panda-attacks-middle-east-government-sharepoint-servers/) — Palo Alto Networks Unit 42, 2019-05-28
- [ESET: Exchange servers under siege from at least 10 APT groups](https://eset.com/blog/en/research/exchange-servers-under-siege-10-apt-groups/) — ESET, 2021-03-10
- [The Record: German government warns of APT27 activity targeting local companies](https://therecord.media/german-government-warns-of-apt27-activity-targeting-local-companies/) — The Record, 2022-01-26
- [Trend Micro: Iron Tiger's SysUpdate Reappears, Adds Linux Targeting](https://www.trendaisecurity.com/en-us/resources-insights/trendai-security-blog/iron-tiger-sysupdate-adds-linux-targeting) — Trend Micro, 2023-03-01
