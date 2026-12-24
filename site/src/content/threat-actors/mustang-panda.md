---
name: "Mustang Panda"
aliases:
  - "BRONZE PRESIDENT"
  - "Earth Preta"
  - "Stately Taurus"
  - "Twill Typhoon"
  - "TA416"
  - "RedDelta"
  - "HoneyMyte"
  - "PKPLUG"
  - "Camaro Dragon"
  - "Hive0154"
  - "ITG27"
  - "LuminousMoth"
  - "TEMP.Hex"
  - "BASIN CASTLE"
affiliation: "China"
motivation: "Espionage"
status: active
country: "China"
firstSeen: "2012"
lastSeen: "2026"
targetSectors:
  - "Government"
  - "Diplomatic Missions"
  - "Non-Governmental Organizations"
  - "Religious Organizations"
  - "Research Institutes"
  - "Energy & Utilities"
targetGeographies:
  - "Southeast Asia"
  - "Europe"
  - "South Asia"
  - "East Asia"
  - "Middle East"
  - "United States"
tools:
  - "PlugX"
  - "TONEINS"
  - "TONESHELL"
  - "PUBLOAD"
  - "SnakeDisk"
  - "ZOHOMURK"
  - "MINIRECON"
  - "Cobalt Strike"
mitreMappings:
  - techniqueId: "T1566.001"
    techniqueName: "Spearphishing Attachment"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE ATT&CK records spearphishing attachments, and Acronis describes phishing with compressed archives that hold a decoy document and a hidden malicious file."
  - techniqueId: "T1566.002"
    techniqueName: "Spearphishing Link"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Trend Micro and Proofpoint describe emails that link to archives on Google Drive and other cloud services."
  - techniqueId: "T1204.002"
    techniqueName: "Malicious File"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE ATT&CK records infections that depend on a victim opening a malicious file."
  - techniqueId: "T1574.001"
    techniqueName: "DLL"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Cisco Talos, Trend Micro, Proofpoint, and Acronis describe malware loaded through DLL side-loading with legitimate programs."
  - techniqueId: "T1091"
    techniqueName: "Replication Through Removable Media"
    tactic: "Lateral Movement"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE ATT&CK records spread through removable drives, and IBM describes the SnakeDisk USB worm."
  - techniqueId: "T1071.001"
    techniqueName: "Web Protocols"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE ATT&CK records command traffic over web protocols."
atlasMappings: []
attributionConfidence: A1
attributionRationale: "In January 2025, the U.S. Justice Department called the group PRC-sponsored and said that the Chinese government paid it to develop a version of PlugX. Several security companies also place the group in China. No charges against members were found."
reviewStatus: "draft_ai"
generatedBy: "dangermouse-bot"
generatedDate: 2026-05-13
tags:
  - "nation-state"
  - "china"
  - "espionage"
  - "plugx"
  - "diplomatic-targeting"
  - "southeast-asia"
sources:
  - url: "https://www.justice.gov/archives/opa/pr/justice-department-and-fbi-conduct-international-operation-delete-malware-used-china-backed"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2025-01-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://attack.mitre.org/groups/G0129/"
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
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/updated-cyber-threat-actor-naming-system"
    publisher: "Google Threat Intelligence Group"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-07-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://unit42.paloaltonetworks.com/threat-actor-groups-tracked-by-palo-alto-networks-unit-42/"
    publisher: "Palo Alto Networks Unit 42"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-08-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://blog.talosintelligence.com/mustang-panda-targets-europe/"
    publisher: "Cisco Talos"
    publisherType: vendor
    reliability: R1
    publicationDate: "2022-05-05"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.trendaisecurity.com/en-us/resources-insights/trendai-security-blog/earth-preta-spear-phishing-governments-worldwide"
    publisher: "Trend Micro"
    publisherType: vendor
    reliability: R1
    publicationDate: "2022-11-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://ibm.com/think/x-force/hive0154-drops-updated-toneshell-backdoor"
    publisher: "IBM X-Force"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-09-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.proofpoint.com/us/blog/threat-insight/id-come-running-back-eu-again-ta416-resumes-european-government-espionage"
    publisher: "Proofpoint"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-04-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.acronis.com/en/tru/posts/mustang-panda-targets-indias-government-and-energy-sectors/"
    publisher: "Acronis"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-06-28"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.ibm.com/think/x-force/trapping-a-mustang-panda"
    publisher: "IBM X-Force"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-08-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.cyber.gc.ca/en/news-events/mitigating-cyber-threats-with-limited-resources-guidance-civil-society"
    publisher: "Canadian Centre for Cyber Security"
    publisherType: government
    reliability: R1
    publicationDate: "2024-05-14"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

Mustang Panda is a Chinese espionage group that has been active since at least 2012. It targets governments, diplomats, nongovernmental organizations, and religious groups, mostly in Asia and Europe. It is best known for phishing emails tied to current events and for the PlugX backdoor.

In January 2025, the U.S. Justice Department said that the Chinese government had paid the group to develop a version of PlugX. The FBI and French authorities had by then removed that malware from thousands of computers.

The group was active throughout 2025 and in 2026, with campaigns against European diplomats and against the Indian government and energy sector.

Mustang Panda is a loose label. Security companies draw its boundaries differently, and Proofpoint splits it into two separate groups. The section on attribution explains this.

## Notable Campaigns

### 2022 — Europe During the War in Ukraine

Cisco Talos described phishing emails that posed as European Union reports on the war in Ukraine and as Ukrainian government statements. The group used PlugX, its own downloaders, simple reverse shells, and Meterpreter. Russian organizations were also among the targets.

### 2022 — Governments in the Asia-Pacific Region

Trend Micro followed a campaign that began around March 2022. It hit government, academic, and research bodies, mainly in Myanmar, Australia, the Philippines, Japan, and Taiwan. The emails linked to archives on Google Drive that installed TONEINS, TONESHELL, and PUBLOAD.

### 2024-2025 — PlugX Removed From Infected Computers

A French-led operation removed the group's PlugX malware from infected computers. In the United States, the FBI worked under nine court warrants, the first obtained in August 2024. The last expired on January 3, 2025. The FBI removed the malware from about 4,258 computers and networks in the country.

### 2025 — Thailand

In August 2025, IBM found SnakeDisk, a worm that spreads through USB drives and runs only on computers that appear to be in Thailand. It installs a backdoor called Yokai.

### 2025-2026 — European Diplomats Again

Proofpoint saw the group that it calls TA416 return to European government targets in mid-2025, after about two years of little activity there. The targets included missions to the European Union and NATO. In March 2026, the group also began to target embassies and governments in the Middle East.

### 2026 — India

Acronis tied phishing against Indian government bodies and the hydropower sector in May and June 2026 to Mustang Panda, with high confidence. The malware included MINIRECON and ZOHOMURK, which uses the Zoho WorkDrive file service to receive orders and send out data.

IBM let the attackers break into simulated networks and watched them work. They collected documents and tried to get at passwords saved in Chrome. They worked on weekdays, during business hours in China.

## Technical Capabilities

**First access.** The group relies on phishing emails that carry an archive or link to one. The lures follow the news and often imitate official documents.

**DLL side-loading.** The archive usually holds a legitimate program and a malicious file. When the victim starts the program, it loads the malicious file as well.

**Malware.**

- **PlugX** gives remote control of a computer and steals data. The Justice Department says that the group has used its version since at least 2014.
- **TONESHELL** is a backdoor that can move files, run commands, and help the attackers spread. IBM has counted ten versions.
- **TONEINS** installs TONESHELL.
- **PUBLOAD** downloads the next stage of an attack.

**USB drives.** Some of the group's malware spreads through removable drives.

## Attribution

The Justice Department calls the group hackers sponsored by the People's Republic of China. It uses the names Mustang Panda and Twill Typhoon. Its January 2025 release says that the government paid the group for this version of PlugX and for other intrusion work. The release announces no charges, and none against members of the group were found for this profile. The Canadian Centre for Cyber Security also describes Mustang Panda as affiliated with China.

### Names

Many names are in use, and they do not all cover the same activity:

- Microsoft lists Twill Typhoon, BRONZE PRESIDENT, and LuminousMoth as the same group.
- Trend Micro uses Earth Preta, and IBM uses ITG27, formerly Hive0154. IBM says that its label only partly overlaps with the others.
- Unit 42 uses Stately Taurus and lists HoneyMyte, PKPLUG, RedDelta, and TEMP.Hex as other names for it. MITRE ATT&CK adds Camaro Dragon.
- Google renamed TEMP.Hex BASIN CASTLE in July 2026.
- Proofpoint tracks two groups under the Mustang Panda label. TA416 uses PlugX and overlaps with RedDelta. UNK_SteadySplit uses TONESHELL and PUBLOAD against South and Southeast Asia. Proofpoint considers them separate in their operations.

## MITRE ATT&CK Profile

**Initial Access**: Spearphishing attachments (T1566.001) and links (T1566.002).

**Execution**: Victims open a malicious file (T1204.002), which leads to DLL side-loading (T1574.001).

**Lateral Movement**: Malware that spreads on removable drives (T1091).

**Command and Control**: Web protocols (T1071.001).

On December 24, 2026, this profile was corrected. It had said that no government had attributed the group's activity, had credited Cisco Talos with findings on TONESHELL that Trend Micro published, and had listed Playful Dragon, a name for a different group, as an alias.

## Sources & References

- [U.S. Department of Justice: Justice Department and FBI Conduct International Operation to Delete Malware Used by China-Backed Hackers](https://www.justice.gov/archives/opa/pr/justice-department-and-fbi-conduct-international-operation-delete-malware-used-china-backed) — U.S. Department of Justice, 2025-01-14
- [MITRE ATT&CK: Mustang Panda](https://attack.mitre.org/groups/G0129/) — MITRE ATT&CK, 2026-07-31
- [Microsoft: How Microsoft names threat actors](https://learn.microsoft.com/en-us/unified-secops/microsoft-threat-actor-naming) — Microsoft, 2026-11-12
- [Google Threat Intelligence Group: Updated Cyber Threat Actor Naming System](https://cloud.google.com/blog/topics/threat-intelligence/updated-cyber-threat-actor-naming-system) — Google Threat Intelligence Group, 2026-07-24
- [Palo Alto Networks Unit 42: Threat Actor Groups Tracked by Palo Alto Networks Unit 42 (Updated Aug. 1, 2025)](https://unit42.paloaltonetworks.com/threat-actor-groups-tracked-by-palo-alto-networks-unit-42/) — Palo Alto Networks Unit 42, 2025-08-01
- [Cisco Talos: Mustang Panda deploys a new wave of malware targeting Europe](https://blog.talosintelligence.com/mustang-panda-targets-europe/) — Cisco Talos, 2022-05-05
- [Trend Micro: Earth Preta Spear-Phishing Governments Worldwide](https://www.trendaisecurity.com/en-us/resources-insights/trendai-security-blog/earth-preta-spear-phishing-governments-worldwide) — Trend Micro, 2022-11-18
- [IBM X-Force: Hive0154, aka Mustang Panda, drops updated Toneshell backdoor and novel SnakeDisk USB worm](https://ibm.com/think/x-force/hive0154-drops-updated-toneshell-backdoor) — IBM X-Force, 2025-09-11
- [Proofpoint: I'd come running back to EU again: TA416 resumes European government espionage campaigns](https://www.proofpoint.com/us/blog/threat-insight/id-come-running-back-eu-again-ta416-resumes-european-government-espionage) — Proofpoint, 2026-04-01
- [Acronis: Mustang Panda targets India's government and energy sectors with ZOHOMURK and MINIRECON](https://www.acronis.com/en/tru/posts/mustang-panda-targets-indias-government-and-energy-sectors/) — Acronis, 2026-06-28
- [IBM X-Force: Trapping a Mustang Panda](https://www.ibm.com/think/x-force/trapping-a-mustang-panda) — IBM X-Force, 2026-08-20
- [Canadian Centre for Cyber Security: Mitigating cyber threats with limited resources: Guidance for civil society](https://www.cyber.gc.ca/en/news-events/mitigating-cyber-threats-with-limited-resources-guidance-civil-society) — Canadian Centre for Cyber Security, 2024-05-14
