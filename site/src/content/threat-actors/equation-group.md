---
name: "Equation Group"
aliases:
  - "EQUATION"
affiliation: "United States National Security Agency (reported, not confirmed)"
motivation: "Espionage"
status: unknown
country: "United States"
firstSeen: "2001"
lastSeen: "2015"
targetSectors:
  - "Government"
  - "Diplomatic"
  - "Telecommunications"
  - "Aerospace"
  - "Energy"
  - "Nuclear Research"
  - "Oil and Gas"
  - "Military"
  - "Financial Services"
  - "Media"
  - "Transportation"
targetGeographies:
  - "Middle East"
  - "Asia"
  - "Africa"
  - "Europe"
  - "Russia"
tools:
  - "EQUATIONLASER"
  - "EquationDrug"
  - "DoubleFantasy"
  - "TripleFantasy"
  - "Fanny"
  - "GrayFish"
mitreMappings:
  - techniqueId: "T1189"
    techniqueName: "Drive-by Compromise"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Kaspersky describes exploits delivered through hacked forums and malicious ads."
  - techniqueId: "T1091"
    techniqueName: "Replication Through Removable Media"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Kaspersky says the Fanny worm spread through USB drives."
  - techniqueId: "T1203"
    techniqueName: "Exploitation for Client Execution"
    tactic: "Execution"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Kaspersky describes Java and other browser exploits used to install the first tool."
  - techniqueId: "T1480.001"
    techniqueName: "Environmental Keying"
    tactic: "Stealth"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records payloads that unlock only in the right environment."
  - techniqueId: "T1542.002"
    techniqueName: "Component Firmware"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Kaspersky recovered modules that rewrite hard drive firmware, and MITRE ATT&CK records the same ability."
  - techniqueId: "T1542.003"
    techniqueName: "Bootkit"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Kaspersky says GrayFish uses a bootkit to take over as Windows starts."
  - techniqueId: "T1564.005"
    techniqueName: "Hidden File System"
    tactic: "Stealth"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Kaspersky says GrayFish keeps its modules and stolen data in an encrypted file system inside the Windows registry."
  - techniqueId: "T1092"
    techniqueName: "Communication Through Removable Media"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Kaspersky says Fanny passed commands and results through a hidden area on USB drives."
attributionConfidence: A3
attributionRationale: "Kaspersky named the group in 2015 but no government. In August 2016 it linked tools leaked by the Shadow Brokers to the group with high confidence, and The Intercept matched one of those tools to a classified National Security Agency manual provided by Edward Snowden. The NSA did not comment, and no U.S. confirmation was found."
reviewStatus: "draft_ai"
generatedBy: "dangermouse-bot"
generatedDate: 2026-05-13
tags:
  - "nation-state"
  - "united-states"
  - "espionage"
  - "apt"
  - "equation-group"
  - "firmware"
  - "air-gap"
  - "shadow-brokers"
sources:
  - url: "https://securelist.com/equation-the-death-star-of-malware-galaxy/68750/"
    publisher: "Kaspersky"
    publisherType: vendor
    reliability: R1
    publicationDate: "2015-02-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://assets.aclu.org/live/uploads/document/foia/Equation_Group-Questions_and_Answers.pdf"
    publisher: "Kaspersky"
    publisherType: vendor
    reliability: R1
    publicationDate: "2015-02-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://securelist.com/the-equation-giveaway/75812/"
    publisher: "Kaspersky"
    publisherType: vendor
    reliability: R1
    publicationDate: "2016-08-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://attack.mitre.org/groups/G0020/"
    publisher: "MITRE ATT&CK"
    publisherType: research
    reliability: R1
    publicationDate: "2026-07-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://theintercept.com/2016/08/19/the-nsa-was-hacked-snowden-documents-confirm/"
    publisher: "The Intercept"
    publisherType: media
    reliability: R2
    publicationDate: "2016-08-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://thehackernews.com/2022/02/chinese-experts-uncover-details-of.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2022-02-23"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/china-accuses-us-of-cyberattack-on-national-time-center/amp/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2025-10-19"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

Equation Group is the name Kaspersky gave in February 2015 to a highly skilled espionage group. Kaspersky dated its work to at least 2001, and possibly 1996. It found victims in more than 30 countries, including Iran, Russia, Pakistan, Afghanistan, Syria, and Mali.

The group is widely reported to be part of the U.S. National Security Agency (NSA). Kaspersky did not say so in its 2015 reports. The strongest public link came in August 2016, when leaked tools were tied both to the group's malware and to a classified NSA document. No confirmation by the U.S. government was found.

What is known comes mostly from research published in 2015 and from the leaks of 2016 and 2017. The sources reviewed describe no newer operations under this name, so its present status is unknown.

## Notable Campaigns

### 2001-2015: Long-Running Espionage

Kaspersky counted more than 500 known victims and thought the real number could be in the tens of thousands, because the malware could delete itself. Targets included governments, embassies, telecom companies, aerospace and energy companies, nuclear researchers, militaries, banks, media, and Islamic activists and scholars.

### Fanny and Stuxnet

Fanny is a worm that Kaspersky dates to 2008. It spread mainly in the Middle East and Asia through USB drives. It could carry commands to computers with no internet connection and bring information back. It used two previously unknown flaws that later appeared in [Stuxnet](/incidents/stuxnet-iran-nuclear-sabotage-2010/). Kaspersky said this suggests that the two groups are the same or work closely together, but it did not prove either.

### A Conference CD

A researcher who had attended a scientific conference in Houston later received a CD of conference material by mail. It secretly installed the group's DoubleFantasy malware. How the disc was tampered with is not known.

### 2016-2017: The Shadow Brokers Leak

Hacking tools said to come from the group were published by an unknown party called the Shadow Brokers. This was a leak of the group's tools, not one of its own operations. See [the Shadow Brokers leak](/incidents/shadow-brokers-equation-group-tool-leak-2016/).

## Technical Capabilities

- **EQUATIONLASER** was an early tool, used from about 2001 to 2004.
- **EquationDrug** was the main platform from 2003 to 2013. It loads modules as needed.
- **GrayFish** replaced it. Version 2.0 dates from 2012. It takes over as Windows starts and keeps everything in an encrypted store inside the registry, with no malicious program files on disk.
- **DoubleFantasy** checks whether an infected computer is a real target before anything more advanced is installed. **TripleFantasy** is a backdoor that may be its successor.
- **Hard drive firmware.** Kaspersky recovered modules that rewrite the software inside hard drives from makers such as Seagate, Western Digital, Toshiba, and Samsung. This can survive reformatting. The module was very rare, and Kaspersky found only a few victims.

In February 2022, the Chinese company Pangu Lab described a Linux backdoor called Bvp47. It tied the backdoor to the group through an encryption key found in the Shadow Brokers files. It said the tool had been used against more than 287 targets in 45 countries.

## Attribution

Kaspersky described the group's skill and its closeness to the makers of Stuxnet but named no country.

On August 16, 2016, Kaspersky compared the first Shadow Brokers files with its samples and concluded with high confidence that they were related. Three days later, The Intercept published part of a classified NSA manual from Edward Snowden. The manual told operators to use a 16-character string with a tool called SECONDDATE. The same string was in 14 of the leaked files. The NSA did not answer The Intercept's questions.

This makes the link to the NSA strong but unofficial. China's government has accused the NSA of hacking, most recently in the sources used here in October 2025, over the country's national time center. The report on that accusation does not tie the attack to Equation Group, so it is not counted here as the group's work.

## MITRE ATT&CK Profile

- **Getting in:** hacked websites and malicious ads (T1189), USB drives (T1091), and browser exploits (T1203).
- **Staying in:** hard drive firmware (T1542.002) and a bootkit (T1542.003).
- **Hiding:** payloads that run only on the intended computer (T1480.001) and a hidden file system (T1564.005).
- **Control without the internet:** commands carried on USB drives (T1092).

## Sources & References

- [Kaspersky: Equation: The Death Star of Malware Galaxy](https://securelist.com/equation-the-death-star-of-malware-galaxy/68750/) — Kaspersky, 2015-02-16
- [Kaspersky: Equation Group: Questions and Answers (Version 1.5)](https://assets.aclu.org/live/uploads/document/foia/Equation_Group-Questions_and_Answers.pdf) — Kaspersky, 2015-02-16
- [Kaspersky: The Equation Giveaway](https://securelist.com/the-equation-giveaway/75812/) — Kaspersky, 2016-08-16
- [MITRE ATT&CK: Equation (G0020)](https://attack.mitre.org/groups/G0020/) — MITRE ATT&CK, 2026-07-31
- [The Intercept: The NSA Leak Is Real, Snowden Documents Confirm](https://theintercept.com/2016/08/19/the-nsa-was-hacked-snowden-documents-confirm/) — The Intercept, 2016-08-19
- [The Hacker News: Chinese Experts Uncover Details of Equation Group's Bvp47 Covert Hacking Tool](https://thehackernews.com/2022/02/chinese-experts-uncover-details-of.html) — The Hacker News, 2022-02-23
- [SecurityWeek: China Accuses US of Cyberattack on National Time Center](https://www.securityweek.com/china-accuses-us-of-cyberattack-on-national-time-center/amp/) — SecurityWeek, 2025-10-19
