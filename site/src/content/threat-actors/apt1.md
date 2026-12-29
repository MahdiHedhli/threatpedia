---
name: "APT1"
aliases:
  - "Comment Crew"
  - "Comment Group"
  - "Comment Panda"
  - "TG-8223"
  - "BrownFox"
  - "Group 3"
  - "GIF89a"
affiliation: "China (PLA Unit 61398)"
motivation: "Espionage"
status: inactive
country: "China"
firstSeen: "2006"
lastSeen: "2014"
targetSectors:
  - "Technology"
  - "Aerospace & Defense"
  - "Telecommunications"
  - "Energy & Utilities"
  - "Financial Services"
  - "Government"
targetGeographies:
  - "United States"
  - "Canada"
  - "United Kingdom"
  - "Global"
tools:
  - "WEBC2"
  - "BISCUIT"
  - "GLOOXMAIL"
  - "CALENDAR"
  - "GETMAIL"
  - "MAPIGET"
  - "BANGAT"
mitreMappings:
  - techniqueId: "T1566.001"
    techniqueName: "Spearphishing Attachment"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK and Mandiant describe spearphishing emails with malicious attachments."
  - techniqueId: "T1566.002"
    techniqueName: "Spearphishing Link"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records spearphishing emails that linked to malicious files."
  - techniqueId: "T1059.003"
    techniqueName: "Windows Command Shell"
    tactic: "Execution"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records use of the Windows command shell and batch scripts."
  - techniqueId: "T1053.002"
    techniqueName: "At"
    tactic: "Execution"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Mandiant says the group ran commands on other systems with the Windows Task Scheduler tool at.exe."
  - techniqueId: "T1003.001"
    techniqueName: "LSASS Memory"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records credential dumping with Mimikatz."
  - techniqueId: "T1550.002"
    techniqueName: "Pass the Hash"
    tactic: "Lateral Movement"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK and Mandiant describe pass-the-hash."
  - techniqueId: "T1021.001"
    techniqueName: "Remote Desktop Protocol"
    tactic: "Lateral Movement"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK and Mandiant describe Remote Desktop use."
  - techniqueId: "T1114.002"
    techniqueName: "Remote Email Collection"
    tactic: "Collection"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Mandiant and MITRE ATT&CK say the MAPIGET tool took mail from Exchange servers."
  - techniqueId: "T1560.001"
    techniqueName: "Archive via Utility"
    tactic: "Collection"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Mandiant and MITRE ATT&CK describe stolen files packed into RAR archives."
attributionConfidence: A1
attributionRationale: "Mandiant attributed the group to PLA Unit 61398 in February 2013. A U.S. indictment announced in May 2014 charged five officers of the same unit."
reviewStatus: "under_review"
generatedBy: "penfold-bot"
generatedDate: 2026-04-16
tags:
  - "nation-state"
  - "china"
  - "pla"
  - "espionage"
  - "apt1"
  - "comment-crew"
sources:
  - url: "https://cs.brown.edu/courses/cs180/sources/2013_Mandiant_APT1_Report.pdf"
    publisher: "Mandiant"
    publisherType: vendor
    reliability: R1
    publicationDate: "2013-02-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/mandiant-exposes-apt1-chinas-cyber-espionage-units/"
    publisher: "Mandiant"
    publisherType: vendor
    reliability: R1
    publicationDate: "2013-02-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/archives/opa/pr/us-charges-five-chinese-military-hackers-cyber-espionage-against-us-corporations-and-labor"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2014-05-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://attack.mitre.org/groups/G0006/"
    publisher: "MITRE ATT&CK"
    publisherType: research
    reliability: R1
    publicationDate: "2026-07-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://malpedia.caad.fkie.fraunhofer.de/actor/apt1"
    publisher: "Malpedia"
    publisherType: research
    reliability: R2
    publicationDate: "2026-12-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.cfr.org/cyber-operations/pla-unit-61398"
    publisher: "Council on Foreign Relations"
    publisherType: research
    reliability: R2
    publicationDate: "2026-12-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://krebsonsecurity.com/2012/09/chinese-hackers-blamed-for-intrusion-at-energy-industry-giant-telvent"
    publisher: "Krebs on Security"
    publisherType: media
    reliability: R2
    publicationDate: "2012-09-26"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.foxbusiness.com/features/report-chinese-army-unit-behind-many-cyber-attacks-on-u-s"
    publisher: "Fox Business"
    publisherType: media
    reliability: R2
    publicationDate: "2013-02-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.pcworld.com/article/451956/chinese-hackers-resume-attacks-on-u-s-targets.html"
    publisher: "PCWorld"
    publisherType: media
    reliability: R2
    publicationDate: "2013-05-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://thehackernews.com/2014/04/apt-groups-return-chinese-hackers.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R3
    publicationDate: "2014-04-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.mcafee.com/blogs/other-blogs/mcafee-labs/operation-oceansalt-delivers-wave-after-wave/"
    publisher: "McAfee"
    publisherType: vendor
    reliability: R1
    publicationDate: "2018-10-17"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

APT1, also known as Comment Crew, is a Chinese espionage group. In February 2013, the security company Mandiant identified it as Unit 61398 of the People's Liberation Army (PLA). In May 2014, the United States charged five officers of that unit with hacking American companies and a labor union.

Mandiant counted 141 victim organizations in 20 industries, going back to 2006. About 87 percent were based in English-speaking countries, and 115 of them were in the United States. The group mainly took business secrets, such as designs, manufacturing processes, business plans, pricing documents, and senior staff's email.

Mandiant saw the group resume work in the year after its report. In 2018, McAfee said it had seen no activity from the group since its exposure. China has denied the accusations.

## Notable Campaigns

### 2006-2013 — Long-Running Corporate Espionage

Mandiant found that APT1 kept access to a victim's network for 356 days on average. The longest intrusion lasted 1,764 days, or almost five years. The group took 6.5 terabytes of compressed data from one organization over ten months. Mandiant estimated the total theft at hundreds of terabytes.

### 2009 — Coca-Cola

Fox Business, citing The New York Times, reported that the group searched Coca-Cola's computers in 2009 for the company's negotiation strategy. Coca-Cola was then trying to buy China Huiyuan Juice Group for $2.4 billion. The bid failed.

### 2012 — Telvent

Telvent, which supplies control software to the energy industry, found on September 10, 2012, that intruders had breached its internal network. They stole project files for its OASyS SCADA product. Joe Stewart of Dell SecureWorks linked the malware and websites to the Comment Group, and Mandiant later attributed the breach to APT1.

### 2006-2014 — Victims in the U.S. Indictment

The U.S. indictment names Westinghouse Electric, U.S. subsidiaries of SolarWorld, U.S. Steel, Allegheny Technologies, Alcoa, and the United Steelworkers union. At Westinghouse, one officer is alleged to have stolen technical specifications and executives' email in 2010 and 2011.

## Technical Capabilities

**First access.** APT1 relied on spearphishing. The emails often came from webmail accounts set up in the names of the target's colleagues or executives, with malicious attachments or links.

**Malware.** Mandiant described about 42 backdoor families that it believed were not publicly available. **WEBC2** backdoors gave the group a first foothold. **BISCUIT** and **BANGAT** were among those used afterward. **CALENDAR** and **GLOOXMAIL** disguised their traffic as Google Calendar and Jabber chat. The group also made occasional use of public backdoors such as Poison Ivy and Gh0st RAT.

**Movement and persistence.** The group used public password-dumping tools, pass-the-hash, and Remote Desktop to move between computers. It ran commands on other systems with PsExec or the Windows Task Scheduler (`at.exe`), and connected to their shared folders. It stayed inside networks by installing several backdoors and by using stolen logins for VPNs and web portals such as Outlook Web Access.

**Theft.** GETMAIL pulled messages from Outlook archive files, and MAPIGET took them from Exchange servers. Files were packed into password-protected RAR archives, split into parts, and sent out by FTP or through a backdoor.

**Infrastructure.** Over two years, Mandiant confirmed 937 command servers on 849 IP addresses, most of them in China. It estimated the real total at more than 1,000.

## Attribution

Mandiant tied the group to the PLA General Staff Department's 3rd Department, 2nd Bureau, known by the cover number 61398. It pointed to matching missions, to connections that mostly came from addresses registered in Shanghai, and to the unit's 12-story building in the city's Pudong district. Mandiant also described three online personas behind the operations: UglyGorilla, DOTA, and SuperHard.

On May 19, 2014, the U.S. Department of Justice announced 31 counts against Wang Dong, Sun Kailiang, Wen Xinyu, Huang Zhenyu, and Gu Chunhui. The counts include computer fraud, economic espionage, and theft of trade secrets. Attorney General Eric Holder called them the first charges against a state actor for this type of hacking. The charges are allegations, and the defendants are presumed innocent unless proven guilty.

A Chinese Foreign Ministry spokesman questioned Mandiant's report in February 2013 and said the origin of cyberattacks is hard to trace.

### After Exposure

APT1 slowed down after the 2013 report but did not stop at once. In May 2013, Mandiant put its activity at 60 to 70 percent of the earlier level, with attacks coming from different servers. In 2014, Mandiant said the group had returned to consistent intrusion activity about 160 days after it was exposed.

In 2018, McAfee found code from the Comment Crew implant Seasalt in a campaign it called Operation Oceansalt, aimed mainly at South Korea. McAfee did not conclude that APT1 was back. It said another group might have obtained the code or might be planting a false trail.

## MITRE ATT&CK Profile

**Initial Access**: Spearphishing with attachments (T1566.001) and links (T1566.002).

**Execution**: Windows command shell and batch scripts (T1059.003), and remote commands through the Task Scheduler (T1053.002).

**Credential Access**: Credentials dumped from memory with Mimikatz (T1003.001).

**Lateral Movement**: Remote Desktop (T1021.001) and pass-the-hash (T1550.002).

**Collection**: Email taken from Exchange servers (T1114.002) and from local Outlook files (T1114.001), and files packed with RAR (T1560.001).

On December 24, 2026, technique entries for PowerShell, Windows services, and registry run keys were removed because the sources checked for this update did not support them.

## Sources & References

- [Mandiant: APT1: Exposing One of China's Cyber Espionage Units (report copy hosted by Brown University)](https://cs.brown.edu/courses/cs180/sources/2013_Mandiant_APT1_Report.pdf) — Mandiant, 2013-02-19
- [Mandiant: Mandiant Exposes APT1 – One of China's Cyber Espionage Units – and Releases 3,000 Indicators](https://cloud.google.com/blog/topics/threat-intelligence/mandiant-exposes-apt1-chinas-cyber-espionage-units/) — Mandiant, 2013-02-19
- [U.S. Department of Justice: U.S. Charges Five Chinese Military Hackers for Cyber Espionage Against U.S. Corporations and a Labor Organization for Commercial Advantage](https://www.justice.gov/archives/opa/pr/us-charges-five-chinese-military-hackers-cyber-espionage-against-us-corporations-and-labor) — U.S. Department of Justice, 2014-05-19
- [MITRE ATT&CK: APT1](https://attack.mitre.org/groups/G0006/) — MITRE ATT&CK, 2026-07-31
- [Malpedia: APT1](https://malpedia.caad.fkie.fraunhofer.de/actor/apt1) — Malpedia, 2026-12-24
- [Council on Foreign Relations: PLA Unit 61398](https://www.cfr.org/cyber-operations/pla-unit-61398) — Council on Foreign Relations, 2026-12-24
- [Krebs on Security: Chinese Hackers Blamed for Intrusion at Energy Industry Giant Telvent](https://krebsonsecurity.com/2012/09/chinese-hackers-blamed-for-intrusion-at-energy-industry-giant-telvent) — Krebs on Security, 2012-09-26
- [Fox Business: Report: Chinese Army Unit Behind Many Cyber Attacks on U.S.](https://www.foxbusiness.com/features/report-chinese-army-unit-behind-many-cyber-attacks-on-u-s) — Fox Business, 2013-02-19
- [PCWorld: Chinese hackers resume attacks on U.S. targets](https://www.pcworld.com/article/451956/chinese-hackers-resume-attacks-on-u-s-targets.html) — PCWorld, 2013-05-20
- [The Hacker News: APT Groups Return - Chinese Hackers Resume Cyber Espionage Operations](https://thehackernews.com/2014/04/apt-groups-return-chinese-hackers.html) — The Hacker News, 2014-04-11
- [McAfee: 'Operation Oceansalt' Delivers Wave After Wave](https://www.mcafee.com/blogs/other-blogs/mcafee-labs/operation-oceansalt-delivers-wave-after-wave/) — McAfee, 2018-10-17
