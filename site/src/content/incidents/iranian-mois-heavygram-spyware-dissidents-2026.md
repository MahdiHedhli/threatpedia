---
eventId: "TP-2026-0441"
title: "Iranian Spyware CHOSEN BRICK / HEAVYGRAM Used Against Dissidents, Activists, and Journalists"
date: 2026-09-15
attackType: "Espionage"
severity: high
sector: "Civil Society & Media"
geography: "United Kingdom, United States, Netherlands, and worldwide"
threatActor: "Iranian Ministry of Intelligence and Security (MOIS)"
attributionConfidence: A1
reviewStatus: draft_ai
confidenceGrade: A
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "handala"
  - "stryker-handala-wiper-2026"
  - "russian-intelligence-signal-whatsapp-account-compromise-2026"
tags:
  - "iran"
  - "mois"
  - "chosen-brick"
  - "heavygram"
  - "handala"
  - "spyware"
  - "telegram"
  - "dissidents"
  - "journalists"
  - "transnational-repression"
  - "windows"
sources:
  - url: "https://www.ic3.gov/CSA/2026/260915-2.pdf"
    publisher: "NCSC, FBI, and AIVD"
    publisherType: government
    reliability: R1
    publicationDate: "2026-09-15"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.ic3.gov/CSA/2026/260915.pdf"
    publisher: "Federal Bureau of Investigation"
    publisherType: government
    reliability: R1
    publicationDate: "2026-09-15"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.ic3.gov/CSA/2026/260320.pdf"
    publisher: "Federal Bureau of Investigation"
    publisherType: government
    reliability: R1
    publicationDate: "2026-03-20"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.ncsc.gov.uk/news/iranian-cyber-targeting-of-dissidents-activists-and-journalists"
    publisher: "UK NCSC"
    publisherType: government
    reliability: R1
    publicationDate: "2026-09-15"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.justice.gov/opa/pr/justice-department-disrupts-iranian-cyber-enabled-psychological-operations"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2026-03-19"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://cert.europa.eu/publications/threat-intelligence/cb26-10/"
    publisher: "CERT-EU"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-02"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.group-ib.com/blog/heavygram-handala-hack-telegram-c2/"
    publisher: "Group-IB"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-09-17"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://thehackernews.com/2026/09/iranian-hackers-use-telegram-controlled.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-15"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.aljazeera.com/news/2026/9/15/western-intelligence-warns-of-iranian-cyber-threats-targeting-dissidents"
    publisher: "Al Jazeera"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-15"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1566.003"
    techniqueName: "Spearphishing via Service"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory says targets are approached on messaging platforms such as WhatsApp and Telegram and persuaded to open a malicious file."
  - techniqueId: "T1204.002"
    techniqueName: "Malicious File"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The advisories say victims run files disguised as applications such as KeePass or Telegram, or as MRI scan results."
  - techniqueId: "T1547.001"
    techniqueName: "Registry Run Keys / Startup Folder"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The advisories document a value in the current user's Run key that starts the malware at logon."
  - techniqueId: "T1685"
    techniqueName: "Disable or Modify Tools"
    tactic: "Defense Impairment"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory says CHOSEN BRICK adds exclusions to Microsoft Defender antivirus."
  - techniqueId: "T1102.002"
    techniqueName: "Bidirectional Communication"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The advisories say the malware uses Telegram bots to receive commands and return data."
  - techniqueId: "T1113"
    techniqueName: "Screen Capture"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Both September 2026 advisories list screen capture among the malware's functions."
  - techniqueId: "T1123"
    techniqueName: "Audio Capture"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Both September 2026 advisories describe recording through the computer's microphone."
  - techniqueId: "T1114.001"
    techniqueName: "Local Email Collection"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Both September 2026 advisories map the theft of email held on the computer to this technique."
  - techniqueId: "T1555.003"
    techniqueName: "Credentials from Web Browsers"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The FBI's analysis describes theft of passwords saved in Chrome."
  - techniqueId: "T1567.002"
    techniqueName: "Exfiltration to Cloud Storage"
    tactic: "Exfiltration"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The advisories say stolen files were sent to cloud object storage as well as through Telegram."
  - techniqueId: "T1485"
    techniqueName: "Data Destruction"
    tactic: "Impact"
    attack-version: "v19"
    confidence: probable
    evidence: "The joint advisory says at least one sample contained data-wiping functionality; it does not describe a case of its use."
---

## Summary

On September 15, 2026, the UK National Cyber Security Centre (NCSC), the FBI, and the Dutch intelligence service AIVD warned that Iranian state cyber actors were using spyware against dissidents, activists, and journalists. Known victims were in the United Kingdom, the United States, the Netherlands, and other countries.

The NCSC calls the Windows malware CHOSEN BRICK. The FBI calls it HEAVYGRAM and published its own technical analysis the same day. The operators contact people on WhatsApp, Telegram, or Instagram, pose as someone the target knows or as support staff, and persuade them to open a disguised file. The spyware then copies messages, email, and files, takes screenshots, and can record sound.

The FBI attributes the activity to Iran's Ministry of Intelligence and Security (MOIS) and dates it to the fall of 2023. The joint advisory refers more broadly to Iranian state cyber actors and to activity since at least 2025. Personal details of some victims later appeared on pro-Iranian leak sites, which can put them in physical danger.

None of the agencies has said how many people were infected.

## Technical Analysis

**Two names.** The joint advisory uses only CHOSEN BRICK, and the FBI analysis uses only HEAVYGRAM. Neither document mentions the other name. The Hacker News reported that they are the same malware, and the technical details agree: both list the same two example startup entries and the same use of Telegram.

**What it runs on.** In every case the agencies observed, the malware targeted Windows computers.

**Structure.** The FBI analyzed seven samples in three groups. The first stage imitates a familiar program, such as the KeePass password manager, a Telegram authenticator, or an AI video tool. The second stage stays on the computer. Extra modules steal Gmail access tokens or record the screen and microphone.

**Control through Telegram.** The malware takes orders from, and reports to, Telegram bots. The joint advisory says each victim is assigned a different bot. Because Telegram is a legitimate service, this traffic can blend in with normal use. Newer variants also route it through proxies.

**Main functions described by the agencies:**

- list running programs, installed software, and system details
- capture the screen and record from the microphone
- copy Telegram and WhatsApp data
- steal Outlook mail and passwords saved in Chrome
- collect files, including from removable drives
- download more malware
- delete files or wipe the computer, with wiping code found in at least one sample

The FBI also found a keylogging function that was not finished in the samples it studied. The agencies have not seen the malware spread by itself through a network, although it can download tools that might allow it.

**Vendor research.** On September 17 Group-IB published an analysis of 29 more samples, a count that includes loaders and payloads. The earliest was dated September 13, 2023, which fits the FBI's estimate of when the activity began.

## Attack Chain

### Stage 1: Choosing and approaching a target

The operators identify a person of interest and start a conversation on a messaging platform. They pose as a known contact or as technical support for the platform, and take time to build trust.

### Stage 2: Delivery

The target receives a file presented as a useful program or a document, such as the results of an MRI scan. In some cases described by the FBI, victims were instead told to install a legitimate remote access program and share the access code. The first approach often involves a work device. If that fails, the operators try to move the target to a personal one.

### Stage 3: Persistence and evasion

The malware creates a startup entry that needs no administrator rights. It also tells Microsoft Defender to ignore certain locations.

### Stage 4: Collection

Operators send commands through a Telegram bot to gather messages, email, files, screenshots, and audio.

### Stage 5: Data theft

Stolen data leaves through Telegram and through commercial cloud storage services.

### Stage 6: Publication and intimidation

Some stolen material has been published. The FBI said in March that the persona Handala Hack claimed a hack-and-leak operation in July 2025 against critics of the Iranian government. It assessed that some of the data Handala posted had been obtained with this malware.

## Impact Assessment

**Physical safety.** The agencies' main concern is the people affected. The NCSC says stolen data can reveal a person's contacts, location, and routines. The joint advisory adds that Iranian intelligence services have, in some cases, plotted to kidnap or kill people abroad. Contacts and relatives in Iran could also be identified from copied messages, even if their own devices were never touched.

**Sources and communities.** A journalist's messages can expose confidential sources, and an activist's address book can reveal a network. The harm therefore goes beyond the owner of the computer.

**Harassment.** In March 2026 the U.S. Justice Department said that websites controlled by MOIS had been used to publish personal information and call for killings. It said threats were emailed to Iranian dissidents and journalists in the United States and elsewhere.

**Scale.** The number of victims is unknown. The figures of seven samples studied by the FBI and 29 by Group-IB count files, not people.

**Employers.** Newsrooms, universities, and advocacy groups may be exposed through staff who use work computers for messaging, or personal computers for work.

## Attribution

The agencies use different wording:

- **FBI:** Iranian cyber actors working for MOIS use the malware to collect intelligence, leak data, and damage reputations.
- **NCSC, FBI, and AIVD together:** Iran almost certainly uses cyber activity to support the repression of people it sees as a threat. The joint document says Iranian state cyber actors use the malware and does not name the ministry.

The FBI's March 2026 alert assessed that the [Handala](/threat-actors/handala/) persona and the related Homeland Justice persona are run by MOIS. The September documents do not mention Handala. Group-IB links the malware to Handala with moderate confidence, citing a U.S. government affidavit, overlapping methods, and data leaked in July 2025.

This campaign is separate from the [wiper attack on Stryker](/incidents/stryker-handala-wiper-2026/), which Handala also claimed. The two had different targets and purposes.

Al Jazeera's report on the September advisories carried no response from Iran.

## Timeline

### 2023-09-13 — Earliest known sample

Group-IB dates the oldest sample it found to this day. The FBI places the start of the activity in the fall of 2023.

### 2025-07 — Hack-and-leak claim

Handala claims to have stolen data from critics of the Iranian government, according to the FBI.

### 2026-03-19 — Domains seized

The Justice Department announces the seizure of four domains used by MOIS.

### 2026-03-20 — First FBI alert

The FBI describes the use of Telegram to control malware aimed at dissidents and journalists.

### 2026-09-15 — Joint advisory and FBI update

The NCSC, FBI, and AIVD publish guidance on CHOSEN BRICK. The FBI releases its analysis of seven HEAVYGRAM samples.

### 2026-09-17 — Group-IB report

The company publishes research on 29 additional samples, including loaders and payloads.

## Remediation & Mitigation

**For people who may be targeted:**

- Be suspicious of any unexpected file, link, or offer of technical help in a messaging app, even when it seems to come from someone you know. Check through another channel, such as a phone call.
- Download programs only from the maker's website or an official app store.
- Do not install remote access software or share its codes at the request of someone who contacted you.
- Keep Windows and other software updated, leave antivirus protection on, and do not dismiss SmartScreen warnings.
- Turn on multifactor authentication for email and messaging accounts.

**If you think a computer is infected**, stop using it for sensitive conversations and get help from a trusted specialist. As a general precaution, use a different, clean device to change passwords and to end active Telegram, WhatsApp, and email sessions. Consider warning contacts whose safety may be affected. The advisory directs reports to the NCSC in the United Kingdom, the FBI's Internet Crime Complaint Center in the United States, and the AIVD or local police in the Netherlands. Contact emergency services about any immediate threat.

**For organizations:**

- Tell staff who may be of interest to Iran about these methods, and include their personal devices in the advice.
- Require phishing-resistant multifactor authentication and allow only approved applications.
- Look for unfamiliar programs in the current user's Run key. The advisories give `SMQDService` and `winappx` as examples, and say names can change.
- Look for a folder named `C:\Windows \SysWOW64` with a space after "Windows," and for unexpected Microsoft Defender exclusions.
- Review connections to `api.telegram.org` from computers with no business reason to use Telegram, along with unusual uploads to cloud storage. These services are legitimate, so a connection alone does not prove infection.

The FBI analysis contains file hashes and further indicators for defenders.

## Sources & References

- [NCSC, FBI, and AIVD: Iranian Cyber Targeting of Dissidents, Activists and Journalists (joint advisory, PDF)](https://www.ic3.gov/CSA/2026/260915-2.pdf) — NCSC, FBI, and AIVD, 2026-09-15
- [Federal Bureau of Investigation: Update on Government of Iran Cyber Actors' Deployment of Telegram C2 to Push Malware to Identified Targets (PDF)](https://www.ic3.gov/CSA/2026/260915.pdf) — Federal Bureau of Investigation, 2026-09-15
- [Federal Bureau of Investigation: Government of Iran Cyber Actors Deploy Telegram C2 to Push Malware to Identified Targets (PDF)](https://www.ic3.gov/CSA/2026/260320.pdf) — Federal Bureau of Investigation, 2026-03-20
- [UK NCSC: Iranian cyber targeting of dissidents, activists and journalists](https://www.ncsc.gov.uk/news/iranian-cyber-targeting-of-dissidents-activists-and-journalists) — UK NCSC, 2026-09-15
- [U.S. Department of Justice: Justice Department Disrupts Iranian Cyber Enabled Psychological Operations](https://www.justice.gov/opa/pr/justice-department-disrupts-iranian-cyber-enabled-psychological-operations) — U.S. Department of Justice, 2026-03-19
- [CERT-EU: Cyber Brief 26-10 (September 2026)](https://cert.europa.eu/publications/threat-intelligence/cb26-10/) — CERT-EU, 2026-10-02
- [Group-IB: HEAVYGRAM: A Telegram-based Surveillance Backdoor Linked to Handala Hack](https://www.group-ib.com/blog/heavygram-handala-hack-telegram-c2/) — Group-IB, 2026-09-17
- [The Hacker News: Iranian Hackers Use Telegram-Controlled Malware to Spy on Dissidents and Journalists](https://thehackernews.com/2026/09/iranian-hackers-use-telegram-controlled.html) — The Hacker News, 2026-09-15
- [Al Jazeera: UK, US, Netherlands warn of Iranian spyware targeting dissidents](https://www.aljazeera.com/news/2026/9/15/western-intelligence-warns-of-iranian-cyber-threats-targeting-dissidents) — Al Jazeera, 2026-09-15
