---
campaignId: "TP-CAMP-2026-0405"
title: "FaceStealer: Sapphire Sleet Fake Video Meeting Campaign"
startDate: 2025-05-01
ongoing: true
attackType: "Social Engineering / Malware Delivery / Cryptocurrency Theft"
severity: critical
sector: "Cryptocurrency, Venture Capital, and Software Development"
geography: "Global"
threatActor: "APT38"
attributionConfidence: A1
reviewStatus: draft_ai
confidenceGrade: A
generatedBy: "new-threat-intel"
generatedDate: 2026-12-24
cves: []
relatedIncidents:
  - "axios-unc1069-compromise"
tags:
  - "north-korea"
  - "facestealer"
  - "sapphire-sleet"
  - "bluenoroff"
  - "unc1069"
  - "apt38"
  - "fake-video-meeting"
  - "social-engineering"
  - "clickfix"
  - "deepfake"
  - "macos"
  - "cryptocurrency"
sources:
  - url: "https://www.ic3.gov/CSA/2026/261112.pdf"
    publisher: "FBI"
    publisherType: government
    reliability: R1
    publicationDate: "2026-11-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/opa/pr/justice-department-announces-actions-disrupt-north-koreas-massive-theft-cryptocurrency"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2026-11-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://securelist.com/bluenoroff-apt-campaigns-ghostcall-and-ghosthire/117842/"
    publisher: "Kaspersky"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-10-28"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/unc1069-targets-cryptocurrency-ai-social-engineering/?e=48754805"
    publisher: "Mandiant"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-02-09"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.microsoft.com/en-us/security/blog/2026/04/01/mitigating-the-axios-npm-supply-chain-compromise/"
    publisher: "Microsoft Security"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-04-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.microsoft.com/en-us/security/blog/2026/04/16/dissecting-sapphire-sleets-macos-intrusion-from-lure-to-compromise/"
    publisher: "Microsoft Security"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-04-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://arcticwolf.com/resources/blog/bluenoroff-uses-clickfix-fileless-powershell-and-ai-generated-zoom-meetings-to-target-web3-sector/"
    publisher: "Arctic Wolf"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-04-27"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.jumpsec.com/guides/inside-a-dprk-bluenoroff-clickfix-kit/"
    publisher: "JUMPSEC"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-07-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://arcticwolf.com/resources/blog/still-in-the-meeting-bluenoroff-six-months-on/"
    publisher: "Arctic Wolf"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/axios-npm-hack-used-fake-teams-error-fix-to-hijack-maintainer-account/amp/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-04"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1586"
    techniqueName: "Compromise Accounts"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The FBI says the hackers take over victims' messaging accounts and use them to invite the next targets."
  - techniqueId: "T1583.001"
    techniqueName: "Domains"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The FBI describes lookalike Zoom, Teams, and Google Meet domains; Arctic Wolf counted more than 80 registered between late 2025 and March 2026."
  - techniqueId: "T1566.003"
    techniqueName: "Spearphishing via Service"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The FBI lists Telegram, LinkedIn, Slack, and Discord as channels for the invitations."
  - techniqueId: "T1204.004"
    techniqueName: "Malicious Copy and Paste"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The FBI says targets are told to paste code into a terminal to fix a false audio problem."
  - techniqueId: "T1204.002"
    techniqueName: "Malicious File"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft describes victims opening a script presented as a Zoom software development kit update."
  - techniqueId: "T1059.002"
    techniqueName: "AppleScript"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft describes a chain of AppleScript payloads fetched and run on macOS."
  - techniqueId: "T1059.001"
    techniqueName: "PowerShell"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Arctic Wolf and JUMPSEC describe PowerShell loaders and implants on Windows."
  - techniqueId: "T1056.002"
    techniqueName: "GUI Input Capture"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft says a fake system prompt asks for the Mac user's password."
  - techniqueId: "T1539"
    techniqueName: "Steal Web Session Cookie"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The FBI lists browser cookie theft among the malware's functions."
  - techniqueId: "T1555.003"
    techniqueName: "Credentials from Web Browsers"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Arctic Wolf and Microsoft describe theft of saved logins from Chromium-based browsers."
  - techniqueId: "T1125"
    techniqueName: "Video Capture"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The FBI seized more than 900 webcam videos that the hackers had recorded of victims."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The FBI and the Justice Department put the cryptocurrency stolen at more than $400 million over about 18 months."
---

## Executive Summary

North Korean hackers have stolen more than $400 million in cryptocurrency by luring people into fake video meetings, the FBI and the U.S. Justice Department said on November 12, 2026. The figure covers roughly the previous 18 months. The agencies call the scheme FaceStealer and list the names used for the hackers behind it, including Sapphire Sleet, BlueNoroff, UNC1069, and [APT38](/threat-actors/apt38/).

The invitation comes from someone the target knows, because the hackers have already taken over that person's account. In the call, the target sees recorded video of real people. A false audio problem then leads the target to install a "fix," which is malware. While the call runs, the target's own webcam is recorded for use against others.

The main targets are people who work in cryptocurrency and Web3, and people who maintain open-source software. The Justice Department announced that it had disrupted cloud infrastructure used in the scheme, and the FBI seized more than 900 webcam videos of victims. No source reviewed says the activity has stopped.

## Technical Analysis

### How the lure works

The scheme feeds itself. Each infected computer gives the hackers a new account, contact list, chat history, and video. They use the old chats to write a believable message, such as a proposal to catch up or to discuss an investment. The FBI says they also use new or stolen accounts on Telegram, LinkedIn, Slack, and Discord.

A scheduling service such as Calendly makes the meeting look routine. The link to a false Zoom, Microsoft Teams, or Google Meet page often arrives shortly before the call.

JUMPSEC obtained the source code of one kit in 2026 and described it as run by an operator rather than a static page. The operator receives the target's camera feed, plays a prepared video with no sound, which JUMPSEC describes as a deepfake, and shows a series of prompts. The kit also checks which cryptocurrency wallets the target has before the meeting starts.

### Real video and deepfakes

The FBI says the scheme still relies mostly on genuine video stolen from earlier victims. Arctic Wolf also found real webcam footage of victims on the hackers' server in April 2026, alongside AI-made portraits and composite videos. Kaspersky reported in October 2025 that many people believed they had seen deepfakes, when the videos were real recordings.

AI-made material is growing. The FBI says the hackers also turn public photos and videos of well-known people into deepfakes. In November 2026, Arctic Wolf flagged 349 videos in the hackers' media library as likely modified. Mandiant could not confirm a deepfake that one victim reported.

### Malware

The FBI describes the functions without naming malware families: stealing browser cookies, recording keystrokes, capturing the screen, and keeping a backdoor open. Company reports give more detail:

- **macOS:** Microsoft describes a false Zoom update that runs a chain of scripts, shows a fake password prompt, and collects browser data, the login keychain, wallet files, SSH keys, Apple Notes, and Telegram sessions. In that case the first contact was a fake recruiter, not a hijacked friend's account. Mandiant found seven malware families on one Mac, including WAVESHAPER, DEEPBREATH, and CHROMEPUSH.
- **Windows:** Arctic Wolf and JUMPSEC describe PowerShell malware started by a pasted command.

### Attribution

The FBI and the Justice Department attribute FaceStealer to North Korean state-sponsored hackers. The names they list are Sapphire Sleet, UNC1069, Dangerous Password, CryptoCore, APT38, BlueNoroff, and Stardust Chollima. Arctic Wolf and JUMPSEC attribute the activity they studied to BlueNoroff with high confidence and call it a subgroup of [Lazarus Group](/threat-actors/lazarus-group/). The lists in the two U.S. notices do not include the Lazarus name.

In the same announcement, the Justice Department attributed the October 2026 [Binance theft](/incidents/binance-hot-wallet-theft-2026/) to North Korean military hackers whom the FBI calls [TraderTraitor](/threat-actors/tradertraitor/), and treated it as a separate matter.

### Link to open-source software

The FBI says that earlier in 2026 the hackers drew a maintainer of a widely used JavaScript library into a fake Teams call and tried to add malicious code. It does not name the library. The description matches the [Axios compromise](/incidents/axios-unc1069-compromise/) of March 2026, which Microsoft attributes to Sapphire Sleet and Google attributes to UNC1069. In that case, BleepingComputer reported, the maintainer was brought into a false company workspace on Slack and then into a Teams meeting that asked for an update to be installed. The FBI adds that maintainers of npm packages and Rust crates have also been approached.

## Attack Chain

### Stage 1: Account takeover

The hackers use a previous victim's messaging account, or a false one, to contact the target.

### Stage 2: Invitation

A meeting is booked. The link leads to a lookalike domain instead of the real service.

### Stage 3: Staged call

The target sees recorded video of a familiar person and sometimes several other participants. The page records the target's camera.

### Stage 4: The "fix"

A message reports an audio fault. The target is told to click an update, run a script, or paste a command into a terminal. In a case that began on January 23, 2026, Arctic Wolf measured less than five minutes from the first click to full compromise.

### Stage 5: Collection

Malware copies passwords, cookies, chat sessions, and wallet data. Arctic Wolf found that the attacker in the January case kept access for 66 days.

### Stage 6: Theft and reuse

The hackers may wait before they take the money. The FBI says some thefts came months or more than a year after infection, because the hackers copy wallet recovery phrases and watch for a large balance. The victim's account and video are then used on the next target.

## MITRE ATT&CK Mapping

### Resource Development

- **T1586 - Compromise Accounts:** Stolen messaging accounts send the invitations.
- **T1583.001 - Domains:** Lookalike domains imitate meeting services.

### Initial Access

- **T1566.003 - Spearphishing via Service:** Contact comes through messaging and social media platforms.

### Execution

- **T1204.004 - Malicious Copy and Paste:** Targets paste a command to repair a false fault.
- **T1204.002 - Malicious File:** Targets open a script presented as an update.
- **T1059.002 - AppleScript:** Scripts run in stages on macOS.
- **T1059.001 - PowerShell:** Loaders and implants run on Windows.

### Credential Access

- **T1056.002 - GUI Input Capture:** A false prompt collects the Mac password.
- **T1539 - Steal Web Session Cookie:** Malware takes browser cookies.
- **T1555.003 - Credentials from Web Browsers:** Malware takes saved logins.

### Collection

- **T1125 - Video Capture:** The meeting page records the target's webcam.

### Impact

- **T1657 - Financial Theft:** Cryptocurrency is taken from victims' wallets.

## Timeline

### 2025-05-01 — Start of the period counted by the FBI

The agencies counted back about 18 months from November 2026, which gives roughly May 2025; no exact day was published. Kaspersky says a BlueNoroff campaign that replayed victims' recordings, which it calls GhostCall, was active from at least mid-2023.

### 2025-10-28 — Kaspersky describes GhostCall

It reports that the hackers had begun to imitate Teams as well as Zoom in September.

### 2026-02-09 — Mandiant publishes on UNC1069

The case involved a hijacked Telegram account, a false Zoom meeting, and seven malware families.

### 2026-03-31 — Axios compromise

Malicious versions of the JavaScript library are published through its maintainer's account.

### 2026-04-27 — First Arctic Wolf report

Researchers describe a media server with more than 950 files, including footage of earlier victims.

### 2026-07-24 — JUMPSEC analyzes the meeting kit

The company finds infrastructure still active on the day it publishes.

### 2026-11-12 — U.S. action

The FBI and the Justice Department name FaceStealer and announce the disruption. On the same day, Arctic Wolf reports that its count of targets had grown from about 400 to 677 people in 58 countries. It says these are people the hackers prepared material for, not confirmed victims. It also says the group has largely moved from fake meetings to other pretexts, such as PDF viewer updates and identity checks. The FBI's notice still describes fake meetings as the method.

## Remediation & Mitigation

The FBI's advice includes:

- **Before a call:** confirm the meeting with the person through a different channel. Join from the official app with a meeting code, not from a link.
- **During a call:** keep the camera off until you can see, hear, and verify the other person. Never run a script or paste a command to repair a meeting.
- **Accounts:** turn on multifactor authentication, login alerts, and expiring messages in messaging apps.
- **Cryptocurrency:** keep only small amounts in browser wallets, and larger ones in hardware wallets or with an exchange. Never store recovery phrases on a computer or phone.

If you may have been infected, the FBI says to use a clean device to move funds to a new wallet with a new recovery phrase, change passwords, and end all active sessions. It also asks people to warn their contacts and employer, and to report the case at ic3.gov with the word "FaceStealer." These steps matter even if nothing has been stolen yet, because theft can come much later.

Organizations can add these controls:

- Restrict downloaded AppleScript files on Macs, and limit or audit commands that pipe a download straight into a script interpreter, as Microsoft recommends.
- Alert on terminal or PowerShell commands started soon after a browser-based meeting.
- Require a second approver for large transfers and for publishing software packages.

## Sources & References

- [FBI: North Korean Hackers Use Secretly Recorded Webcam Library of 900+ Tech Workers in $400M "FaceStealer" Crypto Theft Scheme](https://www.ic3.gov/CSA/2026/261112.pdf) — FBI, 2026-11-12
- [U.S. Department of Justice: Justice Department Announces Actions to Disrupt North Korea's Massive Theft of Cryptocurrency](https://www.justice.gov/opa/pr/justice-department-announces-actions-disrupt-north-koreas-massive-theft-cryptocurrency) — U.S. Department of Justice, 2026-11-12
- [Kaspersky: BlueNoroff's latest campaigns: GhostCall and GhostHire](https://securelist.com/bluenoroff-apt-campaigns-ghostcall-and-ghosthire/117842/) — Kaspersky, 2025-10-28
- [Mandiant: UNC1069 Targets Cryptocurrency Sector with New Tooling and AI-Enabled Social Engineering](https://cloud.google.com/blog/topics/threat-intelligence/unc1069-targets-cryptocurrency-ai-social-engineering/?e=48754805) — Mandiant, 2026-02-09
- [Microsoft Security: Mitigating the Axios npm supply chain compromise](https://www.microsoft.com/en-us/security/blog/2026/04/01/mitigating-the-axios-npm-supply-chain-compromise/) — Microsoft Security, 2026-04-01
- [Microsoft Security: Dissecting Sapphire Sleet's macOS intrusion from lure to compromise](https://www.microsoft.com/en-us/security/blog/2026/04/16/dissecting-sapphire-sleets-macos-intrusion-from-lure-to-compromise/) — Microsoft Security, 2026-04-16
- [Arctic Wolf: BlueNoroff Uses ClickFix, Fileless PowerShell, and AI-Generated Fake Zoom Meetings to Target Web3 Sector](https://arcticwolf.com/resources/blog/bluenoroff-uses-clickfix-fileless-powershell-and-ai-generated-zoom-meetings-to-target-web3-sector/) — Arctic Wolf, 2026-04-27
- [JUMPSEC: Inside a DPRK BlueNoroff ClickFix Kit](https://www.jumpsec.com/guides/inside-a-dprk-bluenoroff-clickfix-kit/) — JUMPSEC, 2026-07-24
- [Arctic Wolf: Still in the Meeting: BlueNoroff Six Months On](https://arcticwolf.com/resources/blog/still-in-the-meeting-bluenoroff-six-months-on/) — Arctic Wolf, 2026-11-12
- [BleepingComputer: Axios npm hack used fake Teams error fix to hijack maintainer account](https://www.bleepingcomputer.com/news/security/axios-npm-hack-used-fake-teams-error-fix-to-hijack-maintainer-account/amp/) — BleepingComputer, 2026-04-04
