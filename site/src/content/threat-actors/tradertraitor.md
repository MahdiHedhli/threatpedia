---
name: "TraderTraitor"
aliases:
  - "Jade Sleet"
  - "UNC4899"
  - "Slow Pisces"
  - "PUKCHONG"
  - "PRESSURE CHOLLIMA"
affiliation: "North Korea (Reconnaissance General Bureau, per Mandiant)"
motivation: "Financial"
status: active
country: "North Korea"
firstSeen: "2020"
lastSeen: "2026"
targetSectors:
  - "Cryptocurrency"
  - "Financial Services"
  - "Technology"
targetGeographies:
  - "Global"
  - "Japan"
  - "United States"
  - "India"
tools:
  - "MANUSCRYPT"
  - "FULLHOUSE.DOORED"
  - "STRATOFEAR"
  - "TIEDYE"
  - "RN Loader"
  - "RN Stealer"
  - "FLATROOF"
  - "ROOFDECK"
mitreMappings:
  - techniqueId: "T1566.003"
    techniqueName: "Spearphishing via Service"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The FBI says a fake recruiter on LinkedIn approached a Ginco employee, and that CITA Lab recruiters messaged DevOps staff on LinkedIn and Maimai."
  - techniqueId: "T1195.002"
    techniqueName: "Compromise Software Supply Chain"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Mandiant says UNC4899 compromised JumpCloud and placed malicious code in its commands framework to reach a downstream customer."
  - techniqueId: "T1078.004"
    techniqueName: "Cloud Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: probable
    evidence: "Google says UNC4899 used a developer's authenticated sessions and available credentials to enter a Google Cloud environment; it links the case to the group with moderate confidence."
  - techniqueId: "T1204.002"
    techniqueName: "Malicious File"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The FBI describes a malicious Python script presented as a pre-employment test and, in 2026, repositories that targets were told to clone and run."
  - techniqueId: "T1550.004"
    techniqueName: "Web Session Cookie"
    tactic: "Lateral Movement"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The FBI says the actors used session cookie information to impersonate a Ginco employee."
  - techniqueId: "T1565.002"
    techniqueName: "Transmitted Data Manipulation"
    tactic: "Impact"
    attack-version: "v19"
    confidence: probable
    evidence: "The FBI says the actors likely altered a legitimate transaction request made by a DMM employee."
  - techniqueId: "T1102"
    techniqueName: "Web Service"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: possible
    evidence: "Zscaler describes backdoors that use Telegram, GitHub, Pastebin and Nostr, in a campaign it only suspects to be TraderTraitor."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The FBI attributes the DMM Bitcoin, Bybit and Binance thefts to TraderTraitor."
attributionConfidence: A1
attributionRationale: "The FBI attributes the DMM Bitcoin (2024), Bybit (2025) and Binance (2026) thefts to North Korea and calls the activity TraderTraitor. Japan's National Police Agency joined the 2024 finding. Mandiant places the matching cluster UNC4899 in the Reconnaissance General Bureau with high confidence. North Korea denies the Binance theft."
reviewStatus: "draft_ai"
generatedBy: "new-threat-intel"
generatedDate: 2026-12-24
tags:
  - "nation-state"
  - "north-korea"
  - "tradertraitor"
  - "cryptocurrency"
  - "financial"
  - "social-engineering"
  - "fake-recruiter"
  - "supply-chain"
  - "cita-lab"
  - "unc4899"
sources:
  - url: "https://www.ic3.gov/PSA/2026/PSA261217"
    publisher: "FBI Internet Crime Complaint Center"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.fbi.gov/investigate/cyber/alerts/2026/north-korea-responsible-for-6-billion-binance-attack"
    publisher: "FBI"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.ic3.gov/PSA/2025/PSA250226"
    publisher: "FBI Internet Crime Complaint Center"
    publisherType: government
    reliability: R1
    publicationDate: "2025-02-26"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.fbi.gov/news/press-releases/fbi-dc3-and-npa-identification-of-north-korean-cyber-actors-tracked-as-tradertraitor-responsible-for-theft-of-308-million-from-bitcoindmmcom"
    publisher: "FBI"
    publisherType: government
    reliability: R1
    publicationDate: "2024-12-23"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.npa.go.jp/bureau/cyber/pdf/20250204_tt.pdf"
    publisher: "National Police Agency of Japan"
    publisherType: government
    reliability: R1
    publicationDate: "2025-02-04"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.fbi.gov/news/press-releases/fbi-identifies-cryptocurrency-funds-stolen-by-dprk"
    publisher: "FBI"
    publisherType: government
    reliability: R1
    publicationDate: "2023-08-22"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://ic3.gov/CSA/2022/220418.pdf"
    publisher: "FBI, CISA and U.S. Treasury"
    publisherType: government
    reliability: R1
    publicationDate: "2022-04-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/north-korea-supply-chain"
    publisher: "Mandiant"
    publisherType: vendor
    reliability: R1
    publicationDate: "2023-07-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://github.blog/security/vulnerability-research/security-alert-social-engineering-campaign-targets-technology-industry-employees/"
    publisher: "GitHub"
    publisherType: vendor
    reliability: R1
    publicationDate: "2023-07-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://unit42.paloaltonetworks.com/slow-pisces-new-custom-malware/"
    publisher: "Palo Alto Networks Unit 42"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-04-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.crowdstrike.com/en-us/blog/labyrinth-chollima-evolves-into-three-adversaries/"
    publisher: "CrowdStrike"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-01-29"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.crowdstrike.com/en-us/adversaries/pressure-chollima/"
    publisher: "CrowdStrike"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cloud.google.com/security/report/resources/cloud-threat-horizons-report-h1-2026"
    publisher: "Google Cloud"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-03-09"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://layerzero.network/blog/layerzero-labs-kelpdao-incident-report"
    publisher: "LayerZero Labs"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-05-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.sentinelone.com/labs/dont-call-us-well-call-your-apis-tradertraitor-backdoors-resurface-on-victim-with-no-crypto-ties/"
    publisher: "SentinelOne"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-09-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.zscaler.com/blogs/security-research/suspected-tradertraitor-group-uses-trojanized-terraform-provider-deliver"
    publisher: "Zscaler ThreatLabz"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.trmlabs.com/resources/blog/north-korea-stole-76-of-all-crypto-hack-value-in-2026-with-just-two-attacks"
    publisher: "TRM Labs"
    publisherType: research
    reliability: R1
    publicationDate: "2026-04-30"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.trmlabs.com/resources/blog/north-korea-has-stolen-usd-128-billion-in-crypto-usd-74-billion-of-it-in-2026"
    publisher: "TRM Labs"
    publisherType: research
    reliability: R1
    publicationDate: "2026-10-30"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.binance.com/en/blog/community/3229153443759566763"
    publisher: "Binance"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-03"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://thehackernews.com/2025/03/safewallet-confirms-north-korean.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2025-03-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.theblock.co/news/regulation/2026-12-18-fbi-tradertraitor-fake-company-north-korean-thefts-456080"
    publisher: "The Block"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.thestar.com.my/aseanplus/aseanplus-news/2026/12/19/the-mystery-firm-behind-a-record-us63bil-heist-at-binance"
    publisher: "The Star (Bloomberg)"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-19"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

TraderTraitor is the US government's name for North Korean hackers who steal cryptocurrency. The FBI has used it for three major thefts: about $308 million from DMM Bitcoin in 2024, about $1.5 billion from Bybit in 2025, and more than $6 billion from Binance in October 2026.

The group's usual way in is a person, not a server. Its members pose as recruiters, project partners or fellow developers, and persuade engineers to run code that is presented as a job test or shared project. From the engineer's computer they collect credentials and session data, then move toward the systems that approve or sign transactions. Several of the thefts began at a supplier of the company that lost the money.

On December 17, 2026, the FBI described the latest version of this method: a fictitious company called CITA Lab that recruited DevOps staff at blockchain firms from at least late July 2026 until its infrastructure went offline in October.

## Notable Campaigns

### 2020 to 2022: Trojanized trading applications

The FBI, CISA and the Treasury Department first described TraderTraitor publicly in April 2022. They used the name for a set of malicious applications built with JavaScript and the Electron framework, which posed as tools for trading cryptocurrency or predicting prices. The advisory names DAFOM, TokenAIS, CryptAIS, AlticGO, Esilet and CreAI Deck. Recruitment-style messages carried them to employees of cryptocurrency companies, often system administrators and DevOps staff. Some led to MANUSCRYPT, a remote access trojan for Windows and macOS.

### 2023: JumpCloud, GitHub lures and exchange thefts

In June 2023, attackers who had compromised the directory service JumpCloud used it to run a malicious script at a US software company. Mandiant attributed the intrusion to UNC4899, which it said likely corresponds to TraderTraitor. JumpCloud said fewer than five customers and fewer than 10 devices were affected.

In July 2023, GitHub warned of invitations to collaborate on repositories that contained malicious npm packages. It linked them to the group that Microsoft calls Jade Sleet. In August, the FBI blamed TraderTraitor-affiliated actors for thefts of $100 million from Atomic Wallet, $60 million from Alphapo and $37 million from CoinsPaid, all in June 2023.

### 2024: DMM Bitcoin

In late March 2024, a fake recruiter on LinkedIn sent a "pre-employment test" to an employee of Ginco, a Japanese wallet software company. The employee copied the malicious Python script to a personal GitHub page and was compromised. After mid-May the attackers used session cookie data to impersonate the employee and enter Ginco's unencrypted communications system. Late that month they probably altered a genuine transaction request from DMM. The loss was 4,502.9 BTC, worth about $308 million at the time, according to the FBI, the US Defense Department's Cyber Crime Center and Japan's National Police Agency.

### 2025: Bybit

The FBI dates this theft of about $1.5 billion to on or about February 21, 2025. The attack ran through Safe{Wallet}, a separate wallet service. By Safe{Wallet}'s account, reported by The Hacker News, a developer's Mac was compromised on February 4, probably through a malicious Docker project. The attackers then hijacked Amazon Web Services session tokens to get past multi-factor authentication and placed malicious JavaScript on the Safe{Wallet} website between February 19 and 21.

Google describes another case from 2025, which it links to UNC4899 with moderate confidence. A developer received a file under the pretext of an open-source collaboration and moved it by AirDrop from a personal device to a work computer. The intruders went on to the company's cloud environment, changed account passwords and multi-factor settings in a production database, and withdrew several million dollars in cryptocurrency.

### 2026: KelpDAO

On April 18, 2026, attackers took 116,500 rsETH, worth about $292 million, from KelpDAO's bridge. LayerZero Labs, whose technology the bridge used, says the intrusion into its own systems began on March 6 with social engineering against one of its developers. The attackers tampered with two internal servers that supplied blockchain data and flooded an external provider with traffic, so that a forged message was accepted as genuine. LayerZero says Mandiant, CrowdStrike and independent researchers all attribute the attack to TraderTraitor. The government statements cited here do not cover it.

### 2026: Binance

On October 29, 2026, about $6.3 billion left hot wallets at Binance. The FBI attributed the theft to North Korea two days later and called the activity TraderTraitor. Binance's initial report says an engineer ran a malicious repository during a staged job interview in September. The attackers later used an internal AI tool to reach other engineers and gained unauthorized access to an internal wallet signing service. The theft, the frozen funds and the laundering are covered separately under [Binance hot wallet theft](/incidents/binance-hot-wallet-theft-2026/).

### 2026: The CITA Lab front company

The FBI says CITA Lab posed as a provider of blockchain infrastructure, with its own website and job listings on LinkedIn, X, Facebook, Medium and several job boards. Fake recruiters also contacted DevOps staff directly on LinkedIn and the Chinese networking platform Maimai. Candidates were told to clone a repository and run it on their own machine as a skills test or code review. That gave the attackers access to the device, from which they could steal credentials, raise their privileges and take the employer's cryptocurrency.

The FBI lists four domains: citalab[.]com, git.citalab[.]com, citalab[.]net and git.citalab[.]net. It says it notified affected companies, but names none of them and does not mention Binance. The link to that theft comes from elsewhere: Bloomberg reported on December 19 that Binance had confirmed CITA Lab was the company used to target its employee.

## Technical Capabilities

**Social engineering.** The FBI says the group often approaches several employees of one company at the same time. Unit 42 describes a typical sequence on LinkedIn: a harmless job description, then a question sheet, then a coding project hosted on GitHub that is adapted from real open-source software.

**Malware.** Public reports connect several families to the group or its vendor-tracked equivalents:

| Malware | Reported by | Purpose |
|---|---|---|
| MANUSCRYPT | FBI, CISA, Treasury (2022) | Remote access trojan |
| FULLHOUSE.DOORED, STRATOFEAR, TIEDYE | Mandiant (2023) | Backdoors found in the JumpCloud case |
| RN Loader, RN Stealer | Unit 42 (2025) | Python loader and stealer that takes credentials, SSH keys and cloud configuration files |
| FLATROOF, ROOFDECK | SentinelOne, Zscaler (2026) | Rust backdoors for remote control and data theft |

**Developer and cloud tools.** SentinelOne found FLATROOF and ROOFDECK on the MacBook of a DevOps engineer at an Indian IT services company with no ties to cryptocurrency. The malware was present by March 18, 2026, and was last seen contacting its control server on June 1. The researchers could not prove how it arrived. They also found job-interview repositories that made Terraform, a widely used infrastructure tool, fetch malicious add-ons.

Zscaler described a fake AWS add-on for Terraform that delivers the same two backdoors. It noted a large overlap with TraderTraitor's methods and targets but no unique code or infrastructure link, and so did not attribute the campaign with high confidence. SentinelOne does attribute its case to TraderTraitor.

**Laundering.** After Bybit, the FBI saw stolen assets converted to bitcoin and other virtual assets. After Binance, it saw conversion mainly into Ether and expected decentralized finance and instant swap services to come next.

### Defensive priorities

The FBI's December 2026 notice advises companies to:

- Prohibit staff from downloading or running code for outside hiring processes on company devices.
- Check a recruiter's company through several independent channels, including business registries and domain age.
- Run endpoint detection and response on every device that reaches the company network.
- Ask staff to report suspicious recruitment approaches to the security team at once.

General good practice that fits the cases above:

- Shorten the life of cloud and application sessions.
- Restrict infrastructure tools to approved add-on sources.
- Verify the destination and amount of large transfers on a separate system from the one that prepared them.
- Include wallet and bridge suppliers in access reviews and incident plans.

## Attribution

The FBI states that North Korea is responsible for the Bybit and Binance thefts. Its 2024 statement on DMM Bitcoin was issued with the Defense Department's Cyber Crime Center and Japan's National Police Agency. Mandiant assesses with high confidence that UNC4899 is a cryptocurrency-focused element of the Reconnaissance General Bureau, a North Korean intelligence agency. North Korea has denied the Binance theft.

**One name, several meanings.** In 2022, TraderTraitor referred to malicious applications. The FBI now uses it for the hackers and their activity. The FBI's 2024 statement lists Jade Sleet, UNC4899 and Slow Pisces as names for the same actor. Unit 42 adds PUKCHONG. CrowdStrike's profile of PRESSURE CHOLLIMA lists TraderTraitor, Jade Sleet, Slow Pisces and UNC4899 as other names for that adversary, although its January 2026 report applies TraderTraitor to a malware family, SparkDownloader.

**Relationship to Lazarus Group and APT38.** Sources differ here:

- The 2022 US advisory says the industry commonly tracks the actors as Lazarus Group, APT38, BlueNoroff and Stardust Chollima. The FBI's August 2023 release also gives Lazarus Group and APT38 as other names.
- Japan's police consider TraderTraitor part of [Lazarus Group](/threat-actors/lazarus-group/), and SentinelOne calls it a Lazarus subgroup. The Block reports that TRM Labs also places it in the wider Lazarus network.
- CrowdStrike treats PRESSURE CHOLLIMA as a separate adversary that probably split from LABYRINTH CHOLLIMA in February 2019.

The FBI's 2024 to 2026 statements cited here do not use the name [APT38](/threat-actors/apt38/). Older thefts credited to Lazarus or APT38 should therefore not be assumed to be TraderTraitor's work.

**Other 2026 thefts.** North Korean attribution alone does not mean TraderTraitor. TRM Labs said on October 30 that it had not definitively attributed the [Bitget theft](/incidents/bitget-hot-wallet-theft-2026/), although some laundering wallets overlap with earlier thefts that point to the group. In a post of April 30, it attributed the theft from [Drift Protocol](/incidents/drift-protocol-dprk-exploit-2026/) to a North Korean group that it assesses as distinct from TraderTraitor.

## MITRE ATT&CK Profile

These mappings are drawn from the text of the cited reports.

### Initial Access

T1566.003 - Phishing: Spearphishing via Service: Fake recruiters contact engineers on LinkedIn, Maimai and similar platforms.

T1195.002 - Supply Chain Compromise: Compromise Software Supply Chain: JumpCloud's service was used to reach selected customers.

T1078.004 - Valid Accounts: Cloud Accounts: Sessions and credentials on a developer's computer opened the way to a cloud environment.

### Execution

T1204.002 - User Execution: Malicious File: Targets run code presented as a job test or shared project.

### Lateral Movement

T1550.004 - Use Alternate Authentication Material: Web Session Cookie: Session cookie data was used to impersonate a Ginco employee.

### Command and Control

T1102 - Web Service: Backdoors in a suspected TraderTraitor campaign use Telegram, GitHub, Pastebin and Nostr.

### Impact

T1565.002 - Data Manipulation: Transmitted Data Manipulation: A genuine DMM transaction request was probably altered.

T1657 - Financial Theft: Cryptocurrency theft is the group's main purpose.

## Sources & References

- [FBI Internet Crime Complaint Center: North Korean TraderTraitor Operated Fictitious Company "CITA Lab" to Target Blockchain and Cryptocurrency Company DevOps Employees](https://www.ic3.gov/PSA/2026/PSA261217) — FBI Internet Crime Complaint Center, 2026-12-17
- [FBI: North Korea Responsible for $6 Billion+ Binance Attack](https://www.fbi.gov/investigate/cyber/alerts/2026/north-korea-responsible-for-6-billion-binance-attack) — FBI, 2026-10-31
- [FBI Internet Crime Complaint Center: North Korea Responsible for $1.5 Billion Bybit Hack](https://www.ic3.gov/PSA/2025/PSA250226) — FBI Internet Crime Complaint Center, 2025-02-26
- [FBI: FBI, DC3, and NPA Identification of North Korean Cyber Actors, Tracked as TraderTraitor, Responsible for Theft of $308 Million from Bitcoin.DMM.com](https://www.fbi.gov/news/press-releases/fbi-dc3-and-npa-identification-of-north-korean-cyber-actors-tracked-as-tradertraitor-responsible-for-theft-of-308-million-from-bitcoindmmcom) — FBI, 2024-12-23
- [National Police Agency of Japan: Alert: Cyberattack by North Korean Cyber Actors, TraderTraitor](https://www.npa.go.jp/bureau/cyber/pdf/20250204_tt.pdf) — National Police Agency of Japan, 2025-02-04
- [FBI: FBI Identifies Cryptocurrency Funds Stolen by DPRK](https://www.fbi.gov/news/press-releases/fbi-identifies-cryptocurrency-funds-stolen-by-dprk) — FBI, 2023-08-22
- [FBI, CISA and U.S. Treasury: TraderTraitor: North Korean State-Sponsored APT Targets Blockchain Companies](https://ic3.gov/CSA/2022/220418.pdf) — FBI, CISA and U.S. Treasury, 2022-04-18
- [Mandiant: North Korea Leverages SaaS Provider in a Targeted Supply Chain Attack](https://cloud.google.com/blog/topics/threat-intelligence/north-korea-supply-chain) — Mandiant, 2023-07-24
- [GitHub: Security alert: social engineering campaign targets technology industry employees](https://github.blog/security/vulnerability-research/security-alert-social-engineering-campaign-targets-technology-industry-employees/) — GitHub, 2023-07-18
- [Palo Alto Networks Unit 42: Slow Pisces Targets Developers With Coding Challenges and Introduces New Customized Python Malware](https://unit42.paloaltonetworks.com/slow-pisces-new-custom-malware/) — Palo Alto Networks Unit 42, 2025-04-14
- [CrowdStrike: LABYRINTH CHOLLIMA Evolves into Three Adversaries](https://www.crowdstrike.com/en-us/blog/labyrinth-chollima-evolves-into-three-adversaries/) — CrowdStrike, 2026-01-29
- [CrowdStrike: Pressure Chollima Adversary Profile](https://www.crowdstrike.com/en-us/adversaries/pressure-chollima/) — CrowdStrike, 2026-12-11
- [Google Cloud: Cloud Threat Horizons Report H1 2026](https://cloud.google.com/security/report/resources/cloud-threat-horizons-report-h1-2026) — Google Cloud, 2026-03-09
- [LayerZero Labs: LayerZero Labs KelpDAO Incident Report](https://layerzero.network/blog/layerzero-labs-kelpdao-incident-report) — LayerZero Labs, 2026-05-20
- [SentinelOne: Don't Call Us, We'll Call Your APIs | TraderTraitor Backdoors Resurface on Victim With No Crypto Ties](https://www.sentinelone.com/labs/dont-call-us-well-call-your-apis-tradertraitor-backdoors-resurface-on-victim-with-no-crypto-ties/) — SentinelOne, 2026-09-18
- [Zscaler ThreatLabz: Suspected TraderTraitor Group Uses Trojanized Terraform Provider to Deliver Cross-Platform Malware](https://www.zscaler.com/blogs/security-research/suspected-tradertraitor-group-uses-trojanized-terraform-provider-deliver) — Zscaler ThreatLabz, 2026-10-08
- [TRM Labs: North Korea Stole 76% of All Crypto Hack Value in 2026 — With Just Two Attacks](https://www.trmlabs.com/resources/blog/north-korea-stole-76-of-all-crypto-hack-value-in-2026-with-just-two-attacks) — TRM Labs, 2026-04-30
- [TRM Labs: North Korea Has Stolen USD 12.8 Billion in Crypto, USD 7.4 Billion of It in 2026](https://www.trmlabs.com/resources/blog/north-korea-has-stolen-usd-128-billion-in-crypto-usd-74-billion-of-it-in-2026) — TRM Labs, 2026-10-30
- [Binance: 29 October 2026 Binance Security Incident: Initial Findings and Response Update](https://www.binance.com/en/blog/community/3229153443759566763) — Binance, 2026-11-03
- [The Hacker News: Safe{Wallet} Confirms North Korean TraderTraitor Hackers Stole $1.5 Billion in Bybit Heist](https://thehackernews.com/2025/03/safewallet-confirms-north-korean.html) — The Hacker News, 2025-03-07
- [The Block: FBI says TraderTraitor used fake company to target crypto firms as North Korean thefts near $8 billion](https://www.theblock.co/news/regulation/2026-12-18-fbi-tradertraitor-fake-company-north-korean-thefts-456080) — The Block, 2026-12-18
- [The Star (Bloomberg): The mystery firm behind a record US$6.3bil heist at Binance](https://www.thestar.com.my/aseanplus/aseanplus-news/2026/12/19/the-mystery-firm-behind-a-record-us63bil-heist-at-binance) — The Star (Bloomberg), 2026-12-19
