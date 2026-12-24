---
name: "LockBit"
aliases:
  - "ABCD ransomware"
  - "Bitwise Spider"
affiliation: "Cybercriminal (ransomware-as-a-service)"
motivation: "Financial"
status: active
country: "Russia"
firstSeen: "2019"
lastSeen: "2026"
targetSectors:
  - "Healthcare"
  - "Government"
  - "Education"
  - "Critical Infrastructure"
  - "Industrial"
targetGeographies:
  - "Global"
  - "United States"
  - "Europe"
  - "Latin America"
tools:
  - "LockBit 2.0"
  - "LockBit 3.0 (LockBit Black)"
  - "LockBit Green"
  - "LockBit 5.0"
  - "StealBit"
mitreMappings:
  - techniqueId: "T1486"
    techniqueName: "Data Encrypted for Impact"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE ATT&CK records file encryption by LockBit 2.0 and 3.0, and Trend Micro by LockBit 5.0 on Windows, Linux and ESXi."
  - techniqueId: "T1490"
    techniqueName: "Inhibit System Recovery"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE ATT&CK records deletion of volume shadow copies by LockBit 2.0 and 3.0."
  - techniqueId: "T1489"
    techniqueName: "Service Stop"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE ATT&CK records LockBit 3.0 stopping security, backup and database services; Trend Micro found LockBit 5.0 stopping services from a hashed list."
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "A November 2023 CISA and FBI advisory, reported by TechTarget, said LockBit 3.0 affiliates exploited CVE-2023-4966 to enter Boeing Distribution Inc."
attributionConfidence: A1
attributionRationale: "In May 2024 the U.S. Justice Department charged Russian national Dmitry Khoroshev as LockBit's alleged creator, developer and administrator, and the UK, U.S. and Australia sanctioned him. Two affiliates have pleaded guilty in New Jersey. Khoroshev has not been tried."
reviewStatus: "under_review"
generatedBy: "penfold-bot"
generatedDate: 2026-04-16
tags:
  - "ransomware"
  - "raas"
  - "lockbit"
  - "double-extortion"
  - "operation-cronos"
sources:
  - url: "https://www.justice.gov/opa/pr/us-and-uk-disrupt-lockbit-ransomware-variant"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2024-02-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.nationalcrimeagency.gov.uk/news/nca-leads-international-investigation-targeting-worlds-most-harmful-ransomware-group"
    publisher: "UK National Crime Agency"
    publisherType: government
    reliability: R1
    publicationDate: "2024-02-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/usao-nj/pr/us-charges-russian-national-developing-and-operating-lockbit-ransomware"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2024-05-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.nationalcrimeagency.gov.uk/news/lockbit-leader-unmasked-and-sanctioned"
    publisher: "UK National Crime Agency"
    publisherType: government
    reliability: R1
    publicationDate: "2024-05-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/usao-nj/pr/two-foreign-nationals-plead-guilty-participation-lockbit-ransomware-group"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2024-07-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/usao-nj/lockbit"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2024-07-22"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/usao-nj/pr/dual-russian-and-israeli-national-extradited-united-states-his-role-lockbit-ransomware"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2025-03-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://techcrunch.com/2024/12/02/russian-government-confirms-rare-criminal-charges-against-ransomware-hacker/"
    publisher: "TechCrunch"
    publisherType: media
    reliability: R2
    publicationDate: "2024-12-02"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/usao-nj/pr/us-charges-dual-russian-and-israeli-national-developer-lockbit-ransomware-group"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2024-12-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://therecord.media/lockbit-administrator-mikhail-vasiliev-sentenced-canada"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2024-03-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.helpnetsecurity.com/2025/05/09/lockbit-hacked-data-leaked/"
    publisher: "Help Net Security"
    publisherType: media
    reliability: R2
    publicationDate: "2025-05-09"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.trendaisecurity.com/en-us/resources-insights/trendai-security-blog/lockbit-5-targets-windows-linux-esxi"
    publisher: "Trend Micro"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-09-25"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://research.checkpoint.com/2026/the-state-of-ransomware-q1-2026/"
    publisher: "Check Point Research"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-05-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.dragos.com/blog/dragos-industrial-ransomware-analysis-q3-2026"
    publisher: "Dragos"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://attack.mitre.org/software/S1199/"
    publisher: "MITRE ATT&CK"
    publisherType: research
    reliability: R1
    publicationDate: "2025-10-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://attack.mitre.org/software/S1202/"
    publisher: "MITRE ATT&CK"
    publisherType: research
    reliability: R1
    publicationDate: "2025-10-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://attack.mitre.org/software/S1200/"
    publisher: "MITRE ATT&CK"
    publisherType: research
    reliability: R1
    publicationDate: "2025-01-29"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bitdefender.com/en-au/blog/hotforsecurity/lockbit-ransomware-gang-switches-to-conti-based-encryptor"
    publisher: "Bitdefender"
    publisherType: vendor
    reliability: R2
    publicationDate: "2023-02-03"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.computerweekly.com/news/366559013/Ransomware-attack-on-major-Chinese-lender-disrupts-financial-markets"
    publisher: "Computer Weekly"
    publisherType: media
    reliability: R2
    publicationDate: "2023-11-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.computerweekly.com/news/366559952/Royal-Mail-spent-10m-on-cyber-measures-after-LockBit-attack"
    publisher: "Computer Weekly"
    publisherType: media
    reliability: R2
    publicationDate: "2023-11-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.techtarget.com/cybersecurity/news/366560575/CISA-FBI-warn-of-LockBit-attacks-on-Citrix-Bleed"
    publisher: "TechTarget"
    publisherType: media
    reliability: R2
    publicationDate: "2023-11-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://malpedia.caad.fkie.fraunhofer.de/details/win.lockbit"
    publisher: "Malpedia"
    publisherType: research
    reliability: R2
    publicationDate: "2026-12-07"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

LockBit is a ransomware-as-a-service operation: a core team builds and runs the malware and its infrastructure, and affiliates carry out the attacks. U.S. prosecutors date it to about September 2019 and say it hit more than 2,500 victims in at least 120 countries, about 1,800 of them in the United States, and took at least $500 million in ransom payments.

An international police action led by the UK National Crime Agency (NCA), Operation Cronos, seized much of its infrastructure in February 2024. LockBit shrank but did not stop. Version 5.0 appeared in September 2025, and Check Point Research counted 163 victims posted by the group in the first quarter of 2026, the fourth-highest total of any ransomware operation. Dragos was still recording new industrial victims in the third quarter. Those counts rest on the group's own leak-site claims.

*Corrected 2026-12-24: LockBit was previously listed here as inactive since 2024. It is active.*

## Notable Campaigns

### January 2023: Royal Mail

LockBit ransomware hit systems at Royal Mail's Heathrow Worldwide Distribution Centre, which handles almost all mail entering and leaving the UK. The disruption became public on January 11, 2023, and the last international services resumed on February 21. LockBit first denied involvement, then claimed the attack on February 7. Computer Weekly reported a £66 million demand, which was not paid, and about £10 million spent by Royal Mail's parent company on remediation and resilience.

### Late 2023: Citrix Bleed and Boeing Distribution

A joint advisory from CISA, the FBI and Australian authorities in November 2023 said LockBit 3.0 affiliates were exploiting CVE-2023-4966, known as Citrix Bleed, to hijack authenticated NetScaler sessions. It credited Boeing with observing that access at Boeing Distribution Inc., its parts and distribution business.

### November 2023: ICBC Financial Services

The U.S. brokerage arm of the Industrial and Commercial Bank of China said ransomware disrupted some of its systems on November 8, 2023, which affected U.S. Treasury trading. The company did not name an attacker. The link to LockBit came from unnamed sources quoted by the Financial Times.

### 2022 to 2024: Healthcare

The NCA said more than 100 hospitals and healthcare companies were targeted in attacks built with LockBit's tools between June 2022 and February 2024.

### After Operation Cronos

- **May 2025:** LockBit's affiliate panel was defaced and a database dump published. It held nearly 60,000 Bitcoin addresses, almost 4,500 negotiation messages and records for 76 panel users. The operator confirmed the breach and said decryptors, stolen company data and source code were not taken. Who did it is not known.
- **September 2025:** LockBit 5.0 launched on a criminal forum, with affiliates asked for a deposit of roughly $500 in Bitcoin, according to Check Point Research.
- **First quarter of 2026:** Posted victims rose from 79 to 163 in a quarter. The U.S. share fell to about a fifth, with Italy, Brazil and Turkey next.
- **Third quarter of 2026:** Dragos counted 24 claimed industrial victims, down from 62 in the second quarter. Half were in Europe.

## Technical Capabilities

**LockBit 2.0**, in use since at least June 2021, could spread across Windows domains by changing Group Policy, and exited on systems set to certain Eastern European languages. **LockBit 3.0**, also called LockBit Black, followed by June 2022 and shares similarities with BlackMatter and BlackCat. It can require a passphrase to run. **LockBit Green**, seen in early 2023, was built from leaked Conti source code.

**LockBit 5.0** has Windows, Linux and VMware ESXi builds. Trend Micro found that it reuses code from version 4.0 and judged it a continuation of the same family. The Windows build loads its payload in memory, disables Event Tracing for Windows, stops listed services and clears event logs after encryption. It exits when the system language or location is Russian. All builds add a random 16-character extension to encrypted files.

**StealBit** is the operators' own data-theft tool, supplied to affiliates for double extortion. Prosecutors say the developer normally kept 20 percent of each ransom and the affiliate 80 percent.

## Attribution

In February 2024 the NCA and its partners took over LockBit's administration environment, seized 28 affiliate servers, froze more than 200 cryptocurrency accounts and obtained over 1,000 decryption keys. The NCA later put the number of keys at more than 2,500. It identified 194 affiliates using LockBit up to that point and 69 active afterward.

The status of the people charged in the United States is given below as of the latest official statement found on 2026-12-24. Charges are allegations unless a guilty plea is noted.

| Person | Alleged or admitted role | Status |
|---|---|---|
| Dmitry Khoroshev ("LockBitSupp") | Alleged creator, developer and administrator | Russian national. Charged in a 26-count indictment unsealed May 7, 2024; sanctioned by the UK, U.S. and Australia. Listed as a fugitive by the District of New Jersey in July 2024. Reward of up to $10 million. |
| Rostislav Panev | Alleged developer from about 2019 to at least February 2024 | Dual Russian and Israeli national. Arrested in Israel in August 2024, charged in a superseding complaint unsealed on December 20, 2024, extradited, and ordered detained pending trial in March 2025. No later official statement was found. |
| Mikhail Vasiliev | Affiliate; pleaded guilty | Dual Canadian and Russian national. Sentenced in Canada in March 2024 to almost four years in prison for attacks on three Canadian companies, then extradited. Pleaded guilty to four U.S. counts on July 18, 2024. In custody awaiting sentencing as of March 2025. |
| Ruslan Astamirov | Affiliate; pleaded guilty | Russian national. Pleaded guilty to two counts on July 18, 2024. In custody awaiting sentencing as of March 2025. |
| Artur Sungatov | Alleged affiliate | Russian national. Indictment unsealed February 2024. At large as of March 2025. |
| Ivan Kondratyev ("Bassterlord") | Alleged affiliate | Russian national. Indictment unsealed February 2024. At large as of March 2025. |
| Mikhail Matveev | Alleged user of several ransomware families, including LockBit | Charged May 2023. At large as of March 2025, according to U.S. prosecutors. Reward of up to $10 million. |

Sentencing for Vasiliev and Astamirov had been set for January 8, 2025, but the Justice Department described both as still awaiting sentencing on March 13, 2025. No official record of a U.S. sentence was found.

In late 2024, prosecutors in Kaliningrad, Russia, confirmed charges against an unnamed 32-year-old accused of creating ransomware. The Russian media outlet RIA identified the person as Matveev.

## MITRE ATT&CK Profile

- **T1190, Exploit Public-Facing Application:** LockBit 3.0 affiliates exploited CVE-2023-4966 for initial access in 2023.
- **T1489, Service Stop:** LockBit 3.0 and 5.0 stop services that could interfere with encryption.
- **T1490, Inhibit System Recovery:** LockBit 2.0 and 3.0 delete volume shadow copies.
- **T1486, Data Encrypted for Impact:** All versions encrypt victim files; recent ones also target VMware ESXi.

Affiliates choose their own way into a network, so initial access differs from one attack to the next.

## Sources & References

- [U.S. Department of Justice: U.S. and U.K. Disrupt LockBit Ransomware Variant](https://www.justice.gov/opa/pr/us-and-uk-disrupt-lockbit-ransomware-variant) — U.S. Department of Justice, 2024-02-20
- [UK National Crime Agency: International investigation disrupts the world's most harmful cyber crime group](https://www.nationalcrimeagency.gov.uk/news/nca-leads-international-investigation-targeting-worlds-most-harmful-ransomware-group) — UK National Crime Agency, 2024-02-20
- [U.S. Department of Justice: U.S. Charges Russian National with Developing and Operating LockBit Ransomware](https://www.justice.gov/usao-nj/pr/us-charges-russian-national-developing-and-operating-lockbit-ransomware) — U.S. Department of Justice, 2024-05-07
- [UK National Crime Agency: LockBit leader unmasked and sanctioned](https://www.nationalcrimeagency.gov.uk/news/lockbit-leader-unmasked-and-sanctioned) — UK National Crime Agency, 2024-05-07
- [U.S. Department of Justice: Two Foreign Nationals Plead Guilty to Participation in LockBit Ransomware Group](https://www.justice.gov/usao-nj/pr/two-foreign-nationals-plead-guilty-participation-lockbit-ransomware-group) — U.S. Department of Justice, 2024-07-18
- [U.S. Department of Justice: LockBit](https://www.justice.gov/usao-nj/lockbit) — U.S. Department of Justice, 2024-07-22
- [U.S. Department of Justice: Dual Russian and Israeli National Extradited to the United States for His Role in the LockBit Ransomware Conspiracy](https://www.justice.gov/usao-nj/pr/dual-russian-and-israeli-national-extradited-united-states-his-role-lockbit-ransomware) — U.S. Department of Justice, 2025-03-13
- [TechCrunch: Russian government confirms rare criminal charges against ransomware hacker](https://techcrunch.com/2024/12/02/russian-government-confirms-rare-criminal-charges-against-ransomware-hacker/) — TechCrunch, 2024-12-02
- [U.S. Department of Justice: U.S. Charges Dual Russian and Israeli National as Developer of LockBit Ransomware Group](https://www.justice.gov/usao-nj/pr/us-charges-dual-russian-and-israeli-national-developer-lockbit-ransomware-group) — U.S. Department of Justice, 2024-12-20
- [The Record: LockBit administrator sentenced to almost four years in prison after guilty plea](https://therecord.media/lockbit-administrator-mikhail-vasiliev-sentenced-canada) — The Record, 2024-03-13
- [Help Net Security: LockBit hacked: What does the leaked data show?](https://www.helpnetsecurity.com/2025/05/09/lockbit-hacked-data-leaked/) — Help Net Security, 2025-05-09
- [Trend Micro: New LockBit 5.0 Targets Windows, Linux, ESXi](https://www.trendaisecurity.com/en-us/resources-insights/trendai-security-blog/lockbit-5-targets-windows-linux-esxi) — Trend Micro, 2025-09-25
- [Check Point Research: The State of Ransomware - Q1 2026](https://research.checkpoint.com/2026/the-state-of-ransomware-q1-2026/) — Check Point Research, 2026-05-11
- [Dragos: Industrial Ransomware Analysis for Q3 2026](https://www.dragos.com/blog/dragos-industrial-ransomware-analysis-q3-2026) — Dragos, 2026-11-16
- [MITRE ATT&CK: LockBit 2.0, Software S1199](https://attack.mitre.org/software/S1199/) — MITRE ATT&CK, 2025-10-21
- [MITRE ATT&CK: LockBit 3.0, Software S1202](https://attack.mitre.org/software/S1202/) — MITRE ATT&CK, 2025-10-21
- [MITRE ATT&CK: StealBit, Software S1200](https://attack.mitre.org/software/S1200/) — MITRE ATT&CK, 2025-01-29
- [Bitdefender: LockBit Ransomware Gang Switches to Conti-based Encryptor](https://www.bitdefender.com/en-au/blog/hotforsecurity/lockbit-ransomware-gang-switches-to-conti-based-encryptor) — Bitdefender, 2023-02-03
- [Computer Weekly: Ransomware attack on major Chinese lender disrupts financial markets](https://www.computerweekly.com/news/366559013/Ransomware-attack-on-major-Chinese-lender-disrupts-financial-markets) — Computer Weekly, 2023-11-10
- [Computer Weekly: Royal Mail spent £10m on cyber measures after LockBit attack](https://www.computerweekly.com/news/366559952/Royal-Mail-spent-10m-on-cyber-measures-after-LockBit-attack) — Computer Weekly, 2023-11-16
- [TechTarget: CISA, FBI warn of LockBit attacks on Citrix Bleed](https://www.techtarget.com/cybersecurity/news/366560575/CISA-FBI-warn-of-LockBit-attacks-on-Citrix-Bleed) — TechTarget, 2023-11-21
- [Malpedia: LockBit (Malware Family)](https://malpedia.caad.fkie.fraunhofer.de/details/win.lockbit) — Malpedia, 2026-12-07
