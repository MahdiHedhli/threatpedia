---
name: "DarkHotel"
aliases:
  - "DUBNIUM"
  - "Zigzag Hail"
  - "Tapaoux"
  - "SHADOW CRANE"
  - "Fallout Team"
  - "APT-C-06"
affiliation: "South Korea (suspected)"
motivation: "Espionage"
status: active
country: "South Korea"
firstSeen: "2004"
lastSeen: "2025"
targetSectors:
  - "Government"
  - "Defense"
  - "Trade With North Korea"
  - "Electronics"
  - "Pharmaceuticals"
  - "Automotive"
  - "Finance"
  - "Hospitality"
targetGeographies:
  - "China"
  - "North Korea"
  - "Japan"
  - "South Korea"
  - "Taiwan"
  - "Russia"
tools:
  - "Karba"
  - "Nemim"
  - "Pioneer"
  - "Ramsay"
  - "Retro"
mitreMappings:
  - techniqueId: "T1189"
    techniqueName: "Drive-by Compromise"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records hidden frames on hotel login pages that delivered malware."
  - techniqueId: "T1566.001"
    techniqueName: "Spearphishing Attachment"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Trellix, NSFOCUS, and 360 describe phishing email with malicious attachments."
  - techniqueId: "T1091"
    techniqueName: "Replication Through Removable Media"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "360 describes malware delivered on USB drives in 2025, and MITRE ATT&CK records a file infector that spreads on removable drives."
  - techniqueId: "T1203"
    techniqueName: "Exploitation for Client Execution"
    tactic: "Execution"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Kaspersky describes use of a Flash exploit leaked from Hacking Team in July 2015."
  - techniqueId: "T1204.002"
    techniqueName: "Malicious File"
    tactic: "Execution"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "NSFOCUS describes an installer posing as an electronic certificate."
  - techniqueId: "T1547.001"
    techniqueName: "Registry Run Keys / Startup Folder"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records programs added to the Run registry key."
  - techniqueId: "T1553.002"
    techniqueName: "Code Signing"
    tactic: "Defense Impairment"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Kaspersky describes malware signed with stolen certificates and with forged ones."
  - techniqueId: "T1027"
    techniqueName: "Obfuscated Files or Information"
    tactic: "Stealth"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Kaspersky describes code hidden behind added layers of encryption."
  - techniqueId: "T1056.001"
    techniqueName: "Keylogging"
    tactic: "Collection"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Kaspersky and MITRE ATT&CK describe a keylogger."
attributionConfidence: A3
attributionRationale: "MITRE ATT&CK describes the group as suspected to be South Korean. Microsoft lists it as Zigzag Hail and gives its origin as Korea, and NSFOCUS calls it South Korean. Kaspersky, which named the group in 2014, did not name a country. No government attribution was found, no source used here names the people or agency behind it, and the published evidence for the country is limited."
reviewStatus: "draft_ai"
generatedBy: "dangermouse-bot"
generatedDate: 2026-05-13
tags:
  - "nation-state"
  - "south-korea"
  - "espionage"
  - "apt"
  - "hotel"
  - "zero-day"
  - "spearphishing"
  - "darkhotel"
sources:
  - url: "https://attack.mitre.org/groups/G0012/"
    publisher: "MITRE ATT&CK"
    publisherType: research
    reliability: R1
    publicationDate: "2026-07-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://learn.microsoft.com/defender-xdr/microsoft-threat-actor-naming"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://securelist.com/the-darkhotel-apt/66779/"
    publisher: "Kaspersky"
    publisherType: vendor
    reliability: R1
    publicationDate: "2014-11-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://media.kasperskycontenthub.com/wp-content/uploads/sites/43/2018/03/08070903/darkhotel_kl_07.11.pdf"
    publisher: "Kaspersky"
    publisherType: vendor
    reliability: R1
    publicationDate: "2014-11-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://securelist.com/darkhotels-attacks-in-2015/71713/"
    publisher: "Kaspersky"
    publisherType: vendor
    reliability: R1
    publicationDate: "2015-08-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/south-korea-linked-hackers-targeted-chinese-government-vpn-zero-day/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2020-04-06"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://eset.com/blog/en/research/ramsay-cyberespionage-toolkit-airgapped-networks/"
    publisher: "ESET"
    publisherType: vendor
    reliability: R1
    publicationDate: "2020-05-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://digital.nhs.uk/cyber-alerts/2020/cc-3452"
    publisher: "NHS England Digital"
    publisherType: government
    reliability: R2
    publicationDate: "2020-05-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://trellix.com/blogs/research/suspected-darkhotel-apt-activity-update"
    publisher: "Trellix"
    publisherType: vendor
    reliability: R1
    publicationDate: "2022-03-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://eset.com/blog/en/research/analysis-of-two-arbitrary-code-execution-vulnerabilities-affecting-wps-office/"
    publisher: "ESET"
    publisherType: vendor
    reliability: R1
    publicationDate: "2024-08-28"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://securityboulevard.com/2025/08/nsfocus-monthly-apt-insights-june-2025/"
    publisher: "NSFOCUS"
    publisherType: vendor
    reliability: R2
    publicationDate: "2025-08-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://pub1-bjyt.s3.360.cn/bcms/2025%E5%B9%B4%E5%BA%A6%E5%85%A8%E7%90%83APT%E5%A8%81%E8%83%81%E7%A0%94%E7%A9%B6%E6%8A%A5%E5%91%8A.pdf"
    publisher: "360"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-01-29"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

DarkHotel is an espionage group that became known for attacking business travelers through hotel internet connections. Kaspersky named it in November 2014. Microsoft calls it Zigzag Hail and formerly called it DUBNIUM. Several security companies and MITRE ATT&CK consider it South Korean, but no government has confirmed this in the sources reviewed.

The hotel attacks date mainly from 2010 to 2013. Since then the group has relied more on phishing, unknown software flaws, and infected installers. MITRE ATT&CK dates its activity to at least 2004.

The latest activity in the sources reviewed is from 2025, when two Chinese companies reported attacks on people who work on trade with North Korea.

## Notable Campaigns

### 2010-2013: Hotel Networks

Hotel guests who connected to the internet were offered updates for familiar programs such as Adobe Flash, Google Toolbar, or Windows Messenger. The updates carried malware. Only a few guests were chosen, and the attackers knew names and arrival and departure times. Kaspersky said this points to misuse of check-in data. Afterward, the attackers removed their tools from the hotel network. About 90 percent of the infections that Kaspersky saw were in Japan, Taiwan, China, Russia, and South Korea.

### 2015: Leaked Flash Exploit

In early July 2015, the group began using a Flash exploit that had leaked from the Italian company Hacking Team. Kaspersky also described phishing against targets in North Korea, Russia, South Korea, Japan, Bangladesh, Thailand, India, Mozambique, and Germany.

### 2020: VPN Updates in China

The Chinese company Qihoo 360 said the group used an unknown flaw in Sangfor's VPN software to replace real updates with a backdoor. About 200 VPN servers had been taken over. The targets were Chinese government bodies at home and abroad. Qihoo placed the attackers on the Korean Peninsula but did not name a country.

### 2021-2022: Hotels in Macao

Trellix described phishing sent to 17 hotels in Macao from December 2021 to January 2022, posing as the local tourism office. Trellix linked it to DarkHotel with moderate confidence and explained its doubts, including a control server that was also used for unrelated activity.

### 2025: Trade With North Korea

NSFOCUS found phishing from February 2025 against people involved in North Korean foreign trade. The attachment was an installer that posed as an electronic certificate. In its report on 2025, 360 describes the same kind of targets, along with Chinese government agencies. It also says that infected installers were passed on by chat apps and USB drives, with a second wave later in the year.

## Technical Capabilities

- **Careful choice of targets.** Decoy computers that Kaspersky placed in affected hotels were never attacked.
- **Signed malware.** The group used stolen certificates and copied others that had weak 512-bit keys.
- **Data theft.** Kaspersky described a keylogger, a program that collects saved information, and Karba, which gathers system details.
- **Spreading by file.** One tool infects program files on USB and shared drives.
- **Isolated networks.** ESET found that Ramsay, a tool for collecting files on computers with no internet connection, shares code traits with Retro, a backdoor tied to DarkHotel. NHS England Digital says Ramsay is believed to have been made by or for the group.

## Attribution

The link to South Korea is an assessment by security companies. MITRE ATT&CK calls the group a suspected South Korean one. Microsoft gives its origin as Korea, and NSFOCUS calls it South Korean. Kaspersky found Korean text in the tools and noted that one program stops itself on Korean-language systems, but it named no country.

The boundary with another group is disputed. Microsoft lists APT-C-60 as one more name for Zigzag Hail. ESET, which calls APT-C-60 aligned with South Korea, does not link it to DarkHotel, and 360 tracks the two separately. APT-C-60 is therefore not listed as an alias, and its campaigns are not included here.

## MITRE ATT&CK Profile

- **Getting in:** hotel login pages (T1189), phishing attachments (T1566.001), and USB drives (T1091).
- **Running code:** software exploits (T1203) and installers that the victim opens (T1204.002).
- **Staying in and hiding:** Run registry keys (T1547.001), misused signing certificates (T1553.002), and encrypted code (T1027).
- **Collection:** keylogging (T1056.001).

*Corrected 2026-12-24: BBSRAT was listed here as one of the group's tools. None of the sources supports that, so detections of BBSRAT should not be read as DarkHotel activity.*

## Sources & References

- [MITRE ATT&CK: Darkhotel (G0012)](https://attack.mitre.org/groups/G0012/) — MITRE ATT&CK, 2026-07-31
- [Microsoft: How Microsoft Names Threat Actors](https://learn.microsoft.com/defender-xdr/microsoft-threat-actor-naming) — Microsoft, 2026-11-12
- [Kaspersky: The Darkhotel APT](https://securelist.com/the-darkhotel-apt/66779/) — Kaspersky, 2014-11-10
- [Kaspersky: The Darkhotel APT: A Story of Unusual Hospitality](https://media.kasperskycontenthub.com/wp-content/uploads/sites/43/2018/03/08070903/darkhotel_kl_07.11.pdf) — Kaspersky, 2014-11-10
- [Kaspersky: Darkhotel's Attacks in 2015](https://securelist.com/darkhotels-attacks-in-2015/71713/) — Kaspersky, 2015-08-10
- [SecurityWeek: South Korea-Linked Hackers Targeted Chinese Government via VPN Zero-Day](https://www.securityweek.com/south-korea-linked-hackers-targeted-chinese-government-vpn-zero-day/) — SecurityWeek, 2020-04-06
- [ESET: Ramsay: A Cyber-Espionage Toolkit Tailored for Air-Gapped Networks](https://eset.com/blog/en/research/ramsay-cyberespionage-toolkit-airgapped-networks/) — ESET, 2020-05-13
- [NHS England Digital: Ramsay Trojan](https://digital.nhs.uk/cyber-alerts/2020/cc-3452) — NHS England Digital, 2020-05-14
- [Trellix: Suspected DarkHotel APT Activity Update](https://trellix.com/blogs/research/suspected-darkhotel-apt-activity-update) — Trellix, 2022-03-17
- [ESET: Analysis of Two Arbitrary Code Execution Vulnerabilities Affecting WPS Office](https://eset.com/blog/en/research/analysis-of-two-arbitrary-code-execution-vulnerabilities-affecting-wps-office/) — ESET, 2024-08-28
- [NSFOCUS: NSFOCUS Monthly APT Insights - June 2025](https://securityboulevard.com/2025/08/nsfocus-monthly-apt-insights-june-2025/) — NSFOCUS, 2025-08-08
- [360: Global Advanced Persistent Threat Research Report 2025 (in Chinese)](https://pub1-bjyt.s3.360.cn/bcms/2025%E5%B9%B4%E5%BA%A6%E5%85%A8%E7%90%83APT%E5%A8%81%E8%83%81%E7%A0%94%E7%A9%B6%E6%8A%A5%E5%91%8A.pdf) — 360, 2026-01-29
