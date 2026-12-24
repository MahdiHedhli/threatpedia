---
name: "APT38"
aliases:
  - "BlueNoroff"
  - "Stardust Chollima"
  - "Sapphire Sleet"
  - "COPERNICIUM"
  - "BeagleBoyz"
  - "NICKEL GLADSTONE"
  - "UNC1069"
  - "CryptoCore"
  - "Dangerous Password"
  - "TA444"
  - "Alluring Pisces"
affiliation: "North Korea (Reconnaissance General Bureau)"
motivation: "Financial"
status: active
country: "North Korea"
firstSeen: "2014"
lastSeen: "2026"
targetSectors:
  - "Financial Services"
  - "Cryptocurrency"
  - "Banking"
  - "Venture Capital"
  - "Technology"
targetGeographies:
  - "Global"
  - "Asia"
  - "Latin America"
  - "Africa"
  - "United States"
  - "Middle East"
tools:
  - "DYEPACK"
  - "BOOTWRECK"
  - "HERMES"
  - "FASTCash"
  - "DownTroy"
  - "RooTroy"
  - "CosmicDoor"
  - "SilentSiphon"
mitreMappings:
  - techniqueId: "T1566.001"
    techniqueName: "Spearphishing Attachment"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records phishing emails with malicious attachments, including fake Zoom support messages."
  - techniqueId: "T1566.002"
    techniqueName: "Spearphishing Link"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records phishing emails with links to fictitious meetings."
  - techniqueId: "T1189"
    techniqueName: "Drive-by Compromise"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Mandiant says the group relied on hacked websites that its targets visited."
  - techniqueId: "T1195.001"
    techniqueName: "Compromise Software Dependencies and Development Tools"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Microsoft attributes malicious code added to the Axios and Mastra npm packages in 2026 to Sapphire Sleet."
  - techniqueId: "T1204.002"
    techniqueName: "Malicious File"
    tactic: "Execution"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Kaspersky describes victims of fake video meetings being told to install a malicious Zoom update."
  - techniqueId: "T1565.001"
    techniqueName: "Stored Data Manipulation"
    tactic: "Impact"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records DYEPACK creating, deleting, and altering records in databases used for SWIFT transactions."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "The U.S. Justice Department attributes thefts of more than $400 million in cryptocurrency in 18 months to these hackers."
  - techniqueId: "T1561.002"
    techniqueName: "Disk Structure Wipe"
    tactic: "Impact"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records BOOTWRECK, a custom tool that wipes the Master Boot Record."
  - techniqueId: "T1070"
    techniqueName: "Indicator Removal"
    tactic: "Stealth"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Mandiant says the group securely deleted logs to cover its tracks."
attributionConfidence: A1
attributionRationale: "The U.S. Justice Department said in 2021 that hackers in units of North Korea's Reconnaissance General Bureau are known as Lazarus Group and APT38. Treasury sanctioned Bluenoroff in 2019 as controlled by the same bureau. In 2026 the department used APT38, BlueNoroff, Sapphire Sleet, UNC1069, and Stardust Chollima for one set of hackers."
reviewStatus: "under_review"
generatedBy: "penfold-bot"
generatedDate: 2026-04-16
tags:
  - "nation-state"
  - "north-korea"
  - "financial"
  - "apt38"
  - "bluenoroff"
  - "sapphire-sleet"
  - "banking"
  - "cryptocurrency"
sources:
  - url: "https://www.justice.gov/opa/pr/justice-department-announces-actions-disrupt-north-koreas-massive-theft-cryptocurrency"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2026-11-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/opa/pr/three-north-korean-military-hackers-indicted-wide-ranging-scheme-commit-cyberattacks-and"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2021-02-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/archives/opa/pr/north-korean-regime-backed-programmer-charged-conspiracy-conduct-multiple-cyber-attacks-and"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2018-09-06"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://home.treasury.gov/news/press-releases/sm774"
    publisher: "U.S. Department of the Treasury"
    publisherType: government
    reliability: R1
    publicationDate: "2019-09-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://content.govdelivery.com/accounts/USDHSCISA/bulletins/29bf7dc"
    publisher: "CISA"
    publisherType: government
    reliability: R1
    publicationDate: "2020-08-26"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://attack.mitre.org/groups/G0082/"
    publisher: "MITRE ATT&CK"
    publisherType: research
    reliability: R1
    publicationDate: "2026-10-09"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/apt38-details-on-new-north-korean-regime-backed-threat-group"
    publisher: "Mandiant"
    publisherType: vendor
    reliability: R1
    publicationDate: "2018-10-03"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://threatpost.com/banco-de-chile-wiper-attack-just-a-cover-for-10m-swift-heist/132796"
    publisher: "Threatpost"
    publisherType: media
    reliability: R2
    publicationDate: "2018-06-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://securelist.com/bluenoroff-apt-campaigns-ghostcall-and-ghosthire/117842/"
    publisher: "Kaspersky"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-10-28"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.microsoft.com/en-us/security/blog/2026/04/01/mitigating-the-axios-npm-supply-chain-compromise/"
    publisher: "Microsoft Security"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-04-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.microsoft.com/en-us/security/blog/2026/06/17/postinstall-payload-inside-mastra-npm-supply-chain-compromise/"
    publisher: "Microsoft Security"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-06-19"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

APT38, also known as BlueNoroff or Sapphire Sleet, is a North Korean hacking group that steals money for the state. The United States says it is part of the Reconnaissance General Bureau (RGB), the country's military intelligence agency. It has been active since at least 2014.

The group first became known for robbing banks. Mandiant said in 2018 that it had tried to steal more than $1.1 billion in publicly reported heists alone, and had taken over $100 million by a conservative estimate.

It now concentrates on cryptocurrency. In November 2026, the U.S. Justice Department said these hackers had stolen more than $400 million in 18 months by tricking people in fake video calls. Microsoft also blames the group for adding malicious code to the Axios and Mastra software packages in 2026.

## Notable Campaigns

### 2016 — Bangladesh Bank

Hackers used [Bangladesh Bank's](/incidents/bangladesh-bank-swift-heist-2016/) connection to the SWIFT payment network to send forged orders to the Federal Reserve Bank of New York. They stole $81 million. Estimates of what they tried to take differ. Treasury counts more than 36 requests worth $851 million, and the Justice Department says the wider run of bank attacks tried to take at least $1 billion. Treasury says Bluenoroff worked with [Lazarus Group](/threat-actors/lazarus-group/) on the theft.

### 2015-2019 — Other Banks and ATMs

A U.S. indictment says the hackers tried to steal more than $1.2 billion from banks in Vietnam, Bangladesh, Taiwan, Mexico, Malta, and Africa. It also describes FASTCash thefts, in which malware makes ATMs pay out cash. One took $6.1 million from BankIslami in Pakistan in October 2018.

### 2018 — Banco de Chile

Thieves took $10 million from Banco de Chile in May 2018 while a disk-wiping program disabled a reported 9,000 workstations and 500 servers. Reports at the time did not agree on who was responsible. MITRE ATT&CK lists the attack under APT38. A U.S. advisory says North Korean hackers used a wiper against a bank in Chile in 2018, without naming the bank.

### 2023-2026 — Fake Video Meetings

Kaspersky says a campaign it calls GhostCall has targeted executives in technology and venture capital since at least mid-2023, mostly on Macs. The hackers pose as investors on Telegram and invite the victim to a fake Zoom or Teams call. The page plays recorded video, then asks the target to install an "update" that is malware. A related campaign, GhostHire, sends fake coding tests to blockchain developers.

The Justice Department calls the video-call scheme FaceStealer. On November 12, 2026, it announced that it had seized cloud infrastructure used in the scheme. The FBI also seized more than 900 webcam videos of victims. Some thefts came months or more than a year after the first infection.

### 2026 — Axios and Mastra

On March 31, 2026, attackers published malicious versions of [Axios](/incidents/axios-unc1069-compromise/), a widely used JavaScript library. On June 17, they did the same to more than 140 packages of [Mastra](/incidents/from-package-to-postinstall-payload-inside-the-mastra-npm-supply-chain-c-2026/), a framework for AI applications. Microsoft attributes both to Sapphire Sleet, the second with high confidence. It says the group mainly wants access to cryptocurrency wallets.

## Technical Capabilities

**Patience.** Mandiant found that the group stayed in a victim's network for an average of about 155 days, and once for almost two years. It used the time to learn how the bank made payments.

**Bank tools.** DYEPACK changes records in the databases used for SWIFT transactions, which hides forged payments. FASTCash intercepts ATM requests and returns false approvals.

**Destruction.** Mandiant says the group regularly wipes disks and deletes logs after a theft. MITRE ATT&CK lists the BOOTWRECK wiper and Hermes ransomware.

**Social engineering.** In the FaceStealer scheme, invitations come from accounts stolen from earlier victims, and the calls show recorded video of people the target knows. The FBI says the group increasingly targets people who maintain open-source software.

**Defense.** These steps answer the methods described above:

- Never install an update or run a command offered during a video call. Confirm the meeting through a second channel.
- Use hardware wallets and require more than one person to approve large transfers.
- Pin package versions, and delay the use of new npm releases.
- Banks should compare SWIFT and ATM payments with their own records on a separate system.

## Attribution

In September 2018, the Justice Department announced charges against Park Jin Hyok, a North Korean programmer. In February 2021, it announced an indictment of Park, Jon Chang Hyok, and Kim Il, and said they belonged to RGB units known as Lazarus Group and APT38. The charges are allegations, and the defendants are presumed innocent unless proven guilty. Treasury sanctioned Bluenoroff in September 2019.

The names do not match exactly. Treasury called Bluenoroff a sub-group of Lazarus. A 2020 U.S. advisory said its BeagleBoyz overlap "to varying degrees" with APT38, Bluenoroff, Lazarus, and Stardust Chollima. In November 2026, the Justice Department listed Sapphire Sleet, UNC1069, Dangerous Password, CryptoCore, APT38, BlueNoroff, and Stardust Chollima as names for the hackers behind FaceStealer. It used a different name, [TraderTraitor](/threat-actors/tradertraitor/), for those behind the October 2026 [Binance theft](/incidents/binance-hot-wallet-theft-2026/).

## MITRE ATT&CK Profile

**Initial Access**: Phishing attachments (T1566.001) and links (T1566.002), hacked websites (T1189), and tampered software packages (T1195.001).

**Execution**: Malicious files that victims are talked into opening (T1204.002).

**Stealth**: Deleted logs (T1070).

**Impact**: Altered payment records (T1565.001), theft of money and cryptocurrency (T1657), and wiped disks (T1561.002).

## Sources & References

- [U.S. Department of Justice: Justice Department Announces Actions to Disrupt North Korea's Massive Theft of Cryptocurrency](https://www.justice.gov/opa/pr/justice-department-announces-actions-disrupt-north-koreas-massive-theft-cryptocurrency) — U.S. Department of Justice, 2026-11-12
- [U.S. Department of Justice: Three North Korean Military Hackers Indicted in Wide-Ranging Scheme to Commit Cyberattacks and Financial Crimes Across the Globe](https://www.justice.gov/opa/pr/three-north-korean-military-hackers-indicted-wide-ranging-scheme-commit-cyberattacks-and) — U.S. Department of Justice, 2021-02-17
- [U.S. Department of Justice: North Korean Regime-Backed Programmer Charged With Conspiracy to Conduct Multiple Cyber Attacks and Intrusions](https://www.justice.gov/archives/opa/pr/north-korean-regime-backed-programmer-charged-conspiracy-conduct-multiple-cyber-attacks-and) — U.S. Department of Justice, 2018-09-06
- [U.S. Department of the Treasury: Treasury Sanctions North Korean State-Sponsored Malicious Cyber Groups](https://home.treasury.gov/news/press-releases/sm774) — U.S. Department of the Treasury, 2019-09-13
- [CISA: AA20-239A: FASTCash 2.0: North Korea's BeagleBoyz Robbing Banks](https://content.govdelivery.com/accounts/USDHSCISA/bulletins/29bf7dc) — CISA, 2020-08-26
- [MITRE ATT&CK: APT38 (G0082)](https://attack.mitre.org/groups/G0082/) — MITRE ATT&CK, 2026-10-09
- [Mandiant: APT38: Details on New North Korean Regime-Backed Threat Group](https://cloud.google.com/blog/topics/threat-intelligence/apt38-details-on-new-north-korean-regime-backed-threat-group) — Mandiant, 2018-10-03
- [Threatpost: Banco de Chile Wiper Attack Just a Cover for $10M SWIFT Heist](https://threatpost.com/banco-de-chile-wiper-attack-just-a-cover-for-10m-swift-heist/132796) — Threatpost, 2018-06-13
- [Kaspersky: BlueNoroff's latest campaigns: GhostCall and GhostHire](https://securelist.com/bluenoroff-apt-campaigns-ghostcall-and-ghosthire/117842/) — Kaspersky, 2025-10-28
- [Microsoft Security: Mitigating the Axios npm supply chain compromise](https://www.microsoft.com/en-us/security/blog/2026/04/01/mitigating-the-axios-npm-supply-chain-compromise/) — Microsoft Security, 2026-04-01
- [Microsoft Security: From package to postinstall payload: Inside the Mastra npm supply chain compromise by Sapphire Sleet](https://www.microsoft.com/en-us/security/blog/2026/06/17/postinstall-payload-inside-mastra-npm-supply-chain-compromise/) — Microsoft Security, 2026-06-19
