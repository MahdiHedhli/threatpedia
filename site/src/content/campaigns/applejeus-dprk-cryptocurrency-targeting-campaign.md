---
campaignId: "TP-CAMP-2018-0001"
title: "AppleJeus DPRK Cryptocurrency Targeting Campaign"
startDate: 2018-03-01
ongoing: true
attackType: "Trojanized Cryptocurrency Application / Financial Theft"
severity: high
sector: "Cryptocurrency / Financial Services / Energy / Government / Technology / Telecommunications"
geography: "Global"
threatActor: "Lazarus Group"
attributionConfidence: A1
reviewStatus: "draft_ai"
confidenceGrade: C
generatedBy: "kernel-k"
generatedDate: 2026-05-05
cves: []
relatedIncidents:
  - "drift-protocol-dprk-exploit-2026"
tags:
  - "applejeus"
  - "lazarus-group"
  - "citrine-sleet"
  - "dprk"
  - "cryptocurrency"
  - "trojanized-applications"
  - "financial-theft"
  - "macos"
  - "windows"
sources:
  - url: "https://www.justice.gov/usao-cdca/pr/3-north-korean-military-hackers-indicted-wide-ranging-scheme-commit-cyber-attacks-and"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2021-02-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://securelist.com/operation-applejeus/87553/"
    publisher: "Kaspersky"
    publisherType: vendor
    reliability: R1
    publicationDate: "2018-08-23"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://securelist.com/operation-applejeus-sequel/95596/"
    publisher: "Kaspersky"
    publisherType: vendor
    reliability: R1
    publicationDate: "2020-01-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.kaspersky.com/about/press-releases/lazarus-enhances-capabilities-in-applejeus-cryptocurrency-attack"
    publisher: "Kaspersky"
    publisherType: vendor
    reliability: R2
    publicationDate: "2020-01-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.malwarebytes.com/blog/news/2022/12/lazarus-group-uses-fake-cryptocurrency-apps-to-plant-applejeus-malware"
    publisher: "Malwarebytes"
    publisherType: vendor
    reliability: R2
    publicationDate: "2022-12-05"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://microsoft.com/en-us/security/blog/2024/08/30/north-korean-threat-actor-citrine-sleet-exploiting-chromium-zero-day"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2024-08-30"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://attack.mitre.org/software/S0584/"
    publisher: "MITRE ATT&CK"
    publisherType: research
    reliability: R1
    publicationDate: "2025-04-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://attack.mitre.org/groups/G1049"
    publisher: "MITRE ATT&CK"
    publisherType: research
    reliability: R1
    publicationDate: "2026-07-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://therecord.media/drift-crypto-theft-post-mortem-north-korea"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-10"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1566.002"
    techniqueName: "Spearphishing Link"
    tactic: "Initial Access"
    attackVersion: "v19"
    confidence: confirmed
    evidence: "MITRE ATT&CK lists spearphishing links as a way AppleJeus is distributed. In the 2018 case, Kaspersky says the app was recommended to the company by email."
  - techniqueId: "T1204.002"
    techniqueName: "Malicious File"
    tactic: "Execution"
    attackVersion: "v19"
    confidence: confirmed
    evidence: "Kaspersky says an employee downloaded the tampered trading app from a website that looked genuine."
  - techniqueId: "T1053.005"
    techniqueName: "Scheduled Task"
    tactic: "Persistence"
    attackVersion: "v19"
    confidence: confirmed
    evidence: "Malwarebytes says the BloxHolder installer created a task that ran when the user logged on."
  - techniqueId: "T1543.004"
    techniqueName: "Launch Daemon"
    tactic: "Persistence"
    attackVersion: "v19"
    confidence: confirmed
    evidence: "MITRE ATT&CK says macOS versions place a property list file in the LaunchDaemons folder."
  - techniqueId: "T1553.002"
    techniqueName: "Code Signing"
    tactic: "Defense Impairment"
    attackVersion: "v19"
    confidence: confirmed
    evidence: "Kaspersky found that the 2018 updater carried a valid digital signature."
  - techniqueId: "T1082"
    techniqueName: "System Information Discovery"
    tactic: "Discovery"
    attackVersion: "v19"
    confidence: confirmed
    evidence: "Kaspersky says the 2018 updater gathered the process list and operating system version."
  - techniqueId: "T1071.001"
    techniqueName: "Web Protocols"
    tactic: "Command and Control"
    attackVersion: "v19"
    confidence: confirmed
    evidence: "MITRE ATT&CK says AppleJeus sends data to its server in web POST requests."
  - techniqueId: "T1041"
    techniqueName: "Exfiltration Over C2 Channel"
    tactic: "Exfiltration"
    attackVersion: "v19"
    confidence: confirmed
    evidence: "Kaspersky says the 2018 updater encrypted the collected computer details and uploaded them disguised as an image."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attackVersion: "v19"
    confidence: confirmed
    evidence: "U.S. prosecutors say the CryptoNeuro Trader app gave hackers a way into a New York financial services company, from which $11.8 million was stolen in August 2020."
---

## Executive Summary

AppleJeus is malware hidden in fake cryptocurrency trading and wallet apps. North Korean hackers have used it since 2018 to break into exchanges and other companies and steal cryptocurrency. It runs on Windows and macOS.

In February 2021, U.S. prosecutors charged three members of North Korea's military intelligence agency with crimes that included making nine such apps between March 2018 and at least September 2020. One of them was used in a theft of $11.8 million from a New York company.

The method did not stop there. A new fake app, BloxHolder, appeared in 2022. In August 2024, Microsoft said AppleJeus was still the malware that the group it calls Citrine Sleet used most often. No public report of a newer AppleJeus version was found in searches on December 24, 2026.

The campaign is listed as ongoing because the group behind it is still active. In April 2026, The Record reported that a trading company involved in the [Drift Protocol theft](/incidents/drift-protocol-dprk-exploit-2026/) was linked to that group. The company had urged one contributor to install an app that may have been malicious. The report does not say that the app was AppleJeus.

The name now has two meanings. MITRE ATT&CK uses it for the malware, which it links to Lazarus Group, and also for the group that Microsoft calls Citrine Sleet and Mandiant calls UNC4736. MITRE and Mandiant connect that group to the [3CX supply chain attack](/campaigns/lazarus-3cx-supply-chain-compromise-2023/).

## Technical Analysis

**The app works.** The attackers create a company name and website, then offer a trading app. BloxHolder was built on the open-source program QTBitcoinTrader, and its website copied that of HaasOnline, a real trading software company.

**The updater is the trap.** In the 2018 case, the installer started an updater that collected the list of running programs and the system version. It encrypted this data and sent it to the attackers disguised as an image. Chosen computers then received Fallchill, a tool that gives remote control. The updater had a valid digital signature, but Kaspersky could not find a real business at the address in the certificate.

**It changed over time.** Kaspersky described the 2018 version as probably the group's first malware for macOS. Later versions included the fake apps JMTTrading and UnionCryptoTrader. The macOS version gained an authentication step, and the Windows infection was split into more stages. Kaspersky assessed with high confidence that one installer was delivered through Telegram.

**2022 methods.** The BloxHolder installer set a scheduled task that started a genuine Windows program at logon. That program then loaded the attackers' file, placed in the same folder. From October 2022, the attackers also used Microsoft Office documents with macros.

## Attack Chain

### Stage 1: A Fake Company

The attackers set up a website for a trading or wallet app.

### Stage 2: Contact

They reach staff or traders by email, through Telegram, or with fake job offers.

### Stage 3: Installation

The victim installs the app, which hides the malware.

### Stage 4: Selection

The malware reports details of the computer. In the cases Kaspersky described, only some computers received the next stage.

### Stage 5: Theft

The attackers use their access to steal cryptocurrency.

## MITRE ATT&CK Mapping

### Initial Access

T1566.002 - Spearphishing Link: MITRE ATT&CK lists spearphishing links as a way AppleJeus is distributed. In the 2018 case, Kaspersky says the app was recommended to the company by email.

### Execution

T1204.002 - Malicious File: Kaspersky says an employee downloaded the tampered trading app from a website that looked genuine.

### Persistence

T1053.005 - Scheduled Task: Malwarebytes says the BloxHolder installer created a task that ran when the user logged on.

T1543.004 - Launch Daemon: MITRE ATT&CK says macOS versions place a property list file in the LaunchDaemons folder.

### Defense Impairment

T1553.002 - Code Signing: Kaspersky found that the 2018 updater carried a valid digital signature.

### Discovery

T1082 - System Information Discovery: Kaspersky says the 2018 updater gathered the process list and operating system version.

### Command and Control

T1071.001 - Web Protocols: MITRE ATT&CK says AppleJeus sends data to its server in web POST requests.

### Exfiltration

T1041 - Exfiltration Over C2 Channel: Kaspersky says the 2018 updater encrypted the collected computer details and uploaded them disguised as an image.

### Impact

T1657 - Financial Theft: U.S. prosecutors say the CryptoNeuro Trader app gave hackers a way into a New York financial services company, from which $11.8 million was stolen in August 2020.

## Timeline

### 2018-03 — Earliest Date in the U.S. Charges

Prosecutors say the development of the malicious apps began in March 2018.

### 2018-08-23 — Kaspersky Names the Operation

Kaspersky described an attack on a cryptocurrency exchange that used the app Celas Trade Pro.

### 2020-01-08 — New Versions Described

Kaspersky reported JMTTrading, UnionCryptoTrader, and victims in the United Kingdom, Poland, Russia, and China.

### 2020-08 — New York Theft

Hackers stole $11.8 million from a financial services company, using CryptoNeuro Trader.

### 2021-02-17 — U.S. Charges and Advisory

The Justice Department announced charges against Jon Chang Hyok, Kim Il, and Park Jin Hyok. The charges are allegations. U.S. agencies published a joint advisory on AppleJeus at the same time.

### 2022-12 — BloxHolder Reported

Malwarebytes summarized research by Volexity on the BloxHolder app and the later Office documents.

### 2024-08-30 — Microsoft Describes Continued Use

Microsoft tied a Chromium browser attack to Citrine Sleet with medium confidence and named AppleJeus as the group's usual malware.

### 2026-04-10 — Group Linked to the Drift Theft

The Record reported the link between the group and the $280 million theft from Drift on April 1.

## Remediation & Mitigation

The apps named in the U.S. charges are Celas Trade Pro, WorldBit-Bot, iCryptoFx, Union Crypto Trader, Kupay Wallet, CoinGo Trade, Dorusio, CryptoNeuro Trader, and Ants2Whale. JMTTrading and BloxHolder were reported separately. If any of them was ever installed, treat the computer as compromised, move funds to new wallets from a clean computer, and change any passwords and keys used on it.

A valid signature or a professional website does not prove that an app is safe. To lower the risk:

- Install trading and wallet software only after checking that the company exists and that the site is its own.
- Allow only approved software on computers that handle funds, and keep those computers separate from everyday work.
- Be suspicious of apps recommended by email, on Telegram, or in a job offer.
- Block macros in Office files from the internet.
- Look for new scheduled tasks and macOS launch daemons created by trading apps.

Correction, 2026-12-24: until this date the page said that the campaign ended on April 15, 2021. That was the date on which a government advisory was revised. Later reports show that the malware stayed in use.

## Sources & References

- [U.S. Department of Justice: 3 North Korean Military Hackers Indicted in Wide-Ranging Scheme to Commit Cyber-attacks and Financial Crimes Across the Globe](https://www.justice.gov/usao-cdca/pr/3-north-korean-military-hackers-indicted-wide-ranging-scheme-commit-cyber-attacks-and) — U.S. Department of Justice, 2021-02-17
- [Kaspersky: Operation AppleJeus: Lazarus hits cryptocurrency exchange with fake installer and macOS malware](https://securelist.com/operation-applejeus/87553/) — Kaspersky, 2018-08-23
- [Kaspersky: Operation AppleJeus Sequel](https://securelist.com/operation-applejeus-sequel/95596/) — Kaspersky, 2020-01-08
- [Kaspersky: Lazarus enhances capabilities in AppleJeus cryptocurrency attack](https://www.kaspersky.com/about/press-releases/lazarus-enhances-capabilities-in-applejeus-cryptocurrency-attack) — Kaspersky, 2020-01-08
- [Malwarebytes: Lazarus group uses fake cryptocurrency apps to plant AppleJeus malware](https://www.malwarebytes.com/blog/news/2022/12/lazarus-group-uses-fake-cryptocurrency-apps-to-plant-applejeus-malware) — Malwarebytes, 2022-12-05
- [Microsoft: North Korean threat actor Citrine Sleet exploiting Chromium zero-day](https://microsoft.com/en-us/security/blog/2024/08/30/north-korean-threat-actor-citrine-sleet-exploiting-chromium-zero-day) — Microsoft, 2024-08-30
- [MITRE ATT&CK: AppleJeus (S0584)](https://attack.mitre.org/software/S0584/) — MITRE ATT&CK, 2025-04-16
- [MITRE ATT&CK: AppleJeus (G1049)](https://attack.mitre.org/groups/G1049) — MITRE ATT&CK, 2026-07-31
- [The Record: 'It reads like a spy novel': $280 million theft from Drift involved North Korean fake companies, cutouts](https://therecord.media/drift-crypto-theft-post-mortem-north-korea) — The Record, 2026-04-10
