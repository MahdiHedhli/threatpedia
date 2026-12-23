---
eventId: "TP-2026-0382"
title: "Photo ZIP TonRAT Intrusions at Hospitality Organizations, 2026"
date: 2026-06-25
attackType: "Phishing and Malware"
severity: high
sector: "Hospitality"
geography: "Europe and Asia"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: kernel-k
generatedDate: 2026-07-09
generation:
  provider: "openai"
  model: "gpt-5"
  tool: "codex"
  agent: kernel-k
  lane: "kernel-k-gpt-draft"
  surface: "codex-desktop"
  promptProfile: "pipeline-task-incident"
cves: []
relatedSlugs: []
tags:
  - "photo-zip"
  - "hospitality"
  - "phishing"
  - "tonrat"
  - "tonresolver"
  - "node-js"
  - "powershell"
  - "registry-persistence"
  - "calendly"
  - "the-open-network"
sources:
  - url: "https://www.microsoft.com/en-us/security/blog/2026/06/25/photo-zip-campaign-targeting-hospitality-industry-delivers-node-js-implant-persistent-access"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-06-25"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://blog.itochuci.co.jp/entry/2026/06/11/110000"
    publisher: "ITOCHU Cyber & Intelligence"
    publisherType: research
    reliability: R1
    publicationDate: "2026-06-11"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://blog.itochuci.co.jp/entry/2026/06/11/111500"
    publisher: "ITOCHU Cyber & Intelligence"
    publisherType: research
    reliability: R1
    publicationDate: "2026-06-11"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://socprime.com/active-threats/technical-analysis-of-suspicious-emails-targeting-the-hotel-industry/"
    publisher: "SOC Prime"
    publisherType: research
    reliability: R2
    publicationDate: "2026-06-12"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.trendaisecurity.com/en-us/resources-insights/trendai-security-blog/tonresolver"
    publisher: "TrendAI Research"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-06-29"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.darkreading.com/cyberattacks-data-breaches/phishers-persistence-eu-asia-hospitality-orgs"
    publisher: "Dark Reading"
    publisherType: media
    reliability: R2
    publicationDate: "2026-06-30"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://cofense.com/blog/from-guest-complaints-to-malware-blockchain-abuse-targets-hotels"
    publisher: "Cofense"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-07"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.enki.co.kr/en/media-center/blog/analysis-of-tonrat-malware-distributed-to-travel-agencies"
    publisher: "ENKI WhiteHat"
    publisherType: research
    reliability: R1
    publicationDate: "2026-10-30"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://github.com/PaloAltoNetworks/Unit42-timely-threat-intel/blob/main/2026-12-11-TonRAT-campaign.txt"
    publisher: "Palo Alto Networks Unit 42"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-11"
    accessDate: "2026-12-23"
    archived: false
mitreMappings:
  - techniqueId: "T1566.002"
    techniqueName: "Spearphishing Link"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft observed hospitality-themed phishing messages that routed recipients through Calendly and Google redirects to attacker-controlled photo-themed download sites."
  - techniqueId: "T1204.002"
    techniqueName: "Malicious File"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The infection chain required a recipient to open a fake image shortcut from a browser-downloaded ZIP archive."
  - techniqueId: "T1036.007"
    techniqueName: "Double File Extension"
    tactic: "Stealth"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The shortcuts used names such as IMG-<digits>.png.lnk and PHOTO-<digits>.png.lnk to pass as image files."
  - techniqueId: "T1059.001"
    techniqueName: "PowerShell"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft and ITOCHU documented obfuscated PowerShell that decoded a URL, retrieved a second script, and staged the Node.js implant."
  - techniqueId: "T1059.007"
    techniqueName: "JavaScript"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft and ITOCHU documented node.exe running the decrypted TonRAT JavaScript from the user profile."
  - techniqueId: "T1027.004"
    techniqueName: "Compile After Delivery"
    tactic: "Stealth"
    attack-version: "v19"
    confidence: confirmed
    evidence: "In Wave 2, Microsoft observed the downloaded script trigger csc.exe and cvtres.exe to build a small .NET DLL on the device."
  - techniqueId: "T1685"
    techniqueName: "Disable or Modify Tools"
    tactic: "Defense Impairment"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft and ITOCHU documented Add-MpPreference commands that excluded newly dropped temporary executables from Microsoft Defender scanning."
  - techniqueId: "T1547.001"
    techniqueName: "Registry Run Keys / Startup Folder"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft observed HKCU Run and RunOnce entries for the Node.js component and a ProgramData executable, with the RunOnce value refreshed after execution."
  - techniqueId: "T1102.001"
    techniqueName: "Dead Drop Resolver"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "ITOCHU, TrendAI and ENKI documented the implant reading its current command-and-control domain from a TON smart contract through tonapi.io."
  - techniqueId: "T1571"
    techniqueName: "Non-Standard Port"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft observed command-and-control traffic on ports 8443, 8445, 8453, 5555, and 56001 through 56003."
  - techniqueId: "T1529"
    techniqueName: "System Shutdown/Reboot"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft observed forced shutdown commands on multiple compromised devices."
---

## Summary

Microsoft disclosed an active multi-stage intrusion campaign on June 25, 2026, after observing activity against hospitality and hotel organizations in Europe and Asia since April. Phishing links led to photo-themed ZIP archives containing shortcut files disguised as images. Opening one started obfuscated PowerShell and then a persistent Node.js implant, TonRAT.

From late May, the operator also abused Calendly notification infrastructure and Google redirects to make messages look trustworthy and hide their destination. Microsoft saw lures in Japanese, Danish, and Dutch about guest complaints, bedbug infestations, room conditions, and stay reviews. ITOCHU separately described messages posing as Booking.com that reached hotel operators in May and June, and TrendAI described late-May emails to Booking.com partner companies in Japan.

TonRAT activity continued after the first June reports. ENKI recorded further command-and-control (C2) domain changes on June 21 and September 5, and Unit 42 described a hospitality-themed TonRAT campaign running from November 8 to December 7, 2026, with a reworked, largely in-memory delivery chain. Neither report ties its findings to the campaign Microsoft tracked. No cited source names a known threat actor.

## Technical Analysis

### Delivery and execution

Archives followed the pattern `photo-<digits>.zip`. Microsoft divided the activity into two waves. Wave 1 (April to May) used shortcuts named `IMG-<digits>.png.lnk` and a PowerShell-to-Node.js chain. Wave 2 (late May to June) used `PHOTO-<digits>.png.lnk`, Cloudflare-fronted `.cfd` landing pages, and an added step in which the script compiled a small .NET DLL through `csc.exe` and `cvtres.exe`. Microsoft did not see that DLL loaded, so its purpose is unclear. ITOCHU also found a dummy `.mp4` file in the archives whose size and contents changed with each download.

The shortcut ran PowerShell that recovered a URL through BigInt arithmetic and used `Invoke-WebRequest` to fetch a second script. Microsoft tracked seven phases of this obfuscation. The second script decrypted an AES-encrypted JavaScript payload, downloaded the legitimate Node.js v24.13.0 runtime from `nodejs.org` to `%LOCALAPPDATA%\Nodejs\`, and ran the payload with `node.exe`.

### TonRAT

TonRAT collects system information, runs commands, and downloads and executes additional files. ENKI reported that version 1.2.1 added in-memory loading of portable executable (PE) files and self-update, and that version 1.3.0 added a check for whether its files had been removed.

The samples studied by ITOCHU, TrendAI, and ENKI read their current C2 domain from a smart contract on The Open Network (TON) blockchain through `tonapi.io`, then opened an encrypted WebSocket session. The operator can therefore move to a new domain without updating the implant. TrendAI and Cofense call the malware TONResolver, while Unit 42 uses both names. ENKI's TonRAT analysis and the TONResolver analyses from TrendAI and Cofense cite the same TON contract address.

Microsoft also published implant command lines that passed a C2 domain as an argument, and recorded beaconing to fixed IP addresses on ports 8443, 8445, 8453, 5555, and 56001 through 56003.

### Persistence

An HKCU `Run` value launched the Node.js implant, and an HKCU `RunOnce` value launched an executable copied to a random folder under `C:\ProgramData\`. The payload rewrote its `RunOnce` value after each execution. On one compromised device, Microsoft Defender blocked a PE payload but the Node.js entry survived, and the implant resumed C2 activity about two days later.

### Late-2026 delivery changes

Unit 42 found that the November-December activity replaced on-disk PowerShell scripts with obfuscated `cmd.exe` commands that piped `curl` output into a command shell. The chain installed portable Node.js, read JavaScript from the description field of a TON non-fungible token (NFT), and ran it in memory. It persisted through a Run value named `OneDrive ` with a trailing space, then connected to `polabghyu56[.]shop` over HTTPS.

A parallel track shared the shortcut builder and archive naming but delivered OXLoader by side-loading a malicious `opengl32sw.dll` through a renamed signed text editor. Unit 42 judged that the separate hosting and payloads pointed to parallel tracks rather than one operator.

### Published indicators

- Microsoft, fixed C2 addresses: `178.16.54[.]27` (both waves), `95.217.97[.]121`, `193.202.84[.]32`, `178.16.55[.]179`
- Microsoft, Wave 2 landing pages: `photo-26254[.]cfd`, `photo-26654[.]cfd`, `photo-132454[.]cfd`, `photo-8632454[.]cfd`
- TrendAI and ENKI, domains set in the TON contract: `amanohuguta[.]cfd`, `hsaertyuoang34[.]sbs`, `zloapobikahy23[.]bond`, `tonajukbhuakpo2[.]shop`, `njzlopghznkamkl[.]cfd`, `nuypoiaklber[.]lol`
- TrendAI, ENKI, and Cofense, TON contract: `0:c66119f0e5635c4380441d7a79baf0c02a0ab7ea6cd78de06507fc5dc2c1a5d9`
- Unit 42, late-2026 TonRAT download domains: `customer-service-id11226[.]com`, `account-customer-serviceid14988[.]com`, `account-customer-serviceid17259[.]com`
- Microsoft, PE payload seen in both waves (SHA-256): `04ec44f2618460f5c77c5e56014a512cc03a123c9c5b6b6b1273e2a1681ac2e1`
- ITOCHU, ZIP archive (SHA-256): `73e12fac74093fa3fdc0aae09dfc61728a6f0ac69a3619a11aae3dd745827650`
- ITOCHU, shortcut (SHA-256): `f1adf26743807d05d986d0f12bd1e759fb3c473c5946fd1a2fc5c7b5caf3e26d`
- ITOCHU, TonRAT JavaScript (SHA-256): `9a75e798a71c2541f17102128f7c546288bbd3eb30b6b2b4948b17e73873a510`

## Attack Chain

### Stage 1: Hospitality-themed phishing

Hotel staff received guest-complaint, bedbug, and booking lures. From late May, some were relayed through an attacker-controlled Calendly account. Microsoft found that messages linking directly from Calendly to the landing page passed SPF, DKIM, and DMARC checks, while the variant using a `share.google` hop failed authentication. TrendAI also saw conversational attacks in which the sender exchanged ordinary messages before supplying a malicious link.

### Stage 2: Photo archive and shortcut execution

The recipient downloaded a photo-themed ZIP, in Wave 2 after passing a Cloudflare challenge page, and opened a fake PNG shortcut that ran PowerShell.

### Stage 3: Script decoding and staging

PowerShell decoded a URL and fetched a second script. In Wave 2, that script also compiled a small DLL before the Node.js stage.

### Stage 4: TonRAT execution

The script placed a legitimate Node.js runtime in the user profile and used it to run the decrypted TonRAT JavaScript.

### Stage 5: Defense evasion and persistence

The chain added Microsoft Defender process exclusions for temporary executables, copied follow-on PE files to random ProgramData paths, and created Run and self-refreshing RunOnce entries.

### Stage 6: Command and control and follow-on activity

TonRAT connected to domains resolved through TON or to other attacker infrastructure. Microsoft observed headless browser automation, an external IP address lookup, additional payloads, and forced shutdowns on some devices. TrendAI's managed detection team saw a follow-on executable attempt credential theft, touching `lsass.exe` and Chrome and Edge user data folders.

## Impact Assessment

Microsoft observed affected organizations in Europe and Asia, including devices used for reception, front office, and reservations. The cited sources do not name victims, give a confirmed victim count, or quantify losses.

Confirmed effects on devices included persistent remote access, C2 beaconing, additional PE payloads, Defender exclusions, and forced shutdowns. Because the two persistence entries are independent, removing only the ProgramData executable leaves an implant that can download another payload.

Microsoft said the ultimate objective was unclear. TrendAI's finding of attempted credential theft shows one follow-on use, although TrendAI described exfiltration as suspected rather than confirmed. The cited sources do not tie the activity to ransomware.

## Attribution

Attribution remains Unknown. Microsoft said it had not linked the campaign to a known threat actor. It assessed both waves as one continuous campaign by the same actor, based on a shared PE hash, C2 address, domain, ports, and Node.js version.

ITOCHU noted that the same TON account and the domain `zloapobikahy23[.]bond` had been reported in a Booking.com-themed ClickFix campaign. That domain also appears in the indicators from Microsoft, TrendAI, ENKI, and Cofense. Dark Reading wrote on June 30 that neither Microsoft nor Trend Micro had confirmed whether the activity in their separate publications was connected.

Shared tooling does not establish a single operator. In October, Cofense assessed with moderate confidence that hotel phishing delivering TONResolver and EtherRAT continued earlier Booking.com-themed activity, but could not fully rule out a malware and email kit used by several actors. Unit 42 described separate tracks sharing a shortcut builder. The Cofense, ENKI, and Unit 42 publications share malware or infrastructure with the earlier reports, but none of them links its findings to Microsoft's campaign.

## Timeline

### 2026-02-07 - TON contract deployed

ENKI and TrendAI trace the smart contract used for C2 resolution to this date. Its domain was changed on February 9 and again on February 20.

### 2026-04 - Microsoft begins observing Wave 1

Microsoft dates the hospitality intrusions it tracked to April 2026.

### 2026-05 - Calendly abuse and Wave 2 begin

In late May, the operator began relaying lures through Calendly and moved to PHOTO-named shortcuts and `.cfd` domains.

### 2026-06-02 - C2 domain rotated

The TON contract switched from `zloapobikahy23[.]bond` to `tonajukbhuakpo2[.]shop`.

### 2026-06-11 - ITOCHU publishes two-part analysis

ITOCHU documented the Booking.com-themed email, the infection chain, TonRAT, and its C2 protocol. SOC Prime published a summary with detection content the next day.

### 2026-06-25 - Microsoft discloses the campaign

Microsoft described activity across organizations since April, the two waves, dual registry persistence, and post-compromise behavior. TrendAI published its TONResolver analysis on June 29.

### 2026-09-05 - Latest contract change recorded by ENKI

After a change on June 21, the contract was pointed to `nuypoiaklber[.]lol`.

### 2026-10-07 - Cofense reports hotel phishing with TONResolver

Cofense reported guest-complaint emails delivering EtherRAT or TONResolver. ENKI published its TonRAT analysis on October 30.

### 2026-12-11 - Unit 42 reports a later TonRAT campaign

Unit 42 described activity from November 8 to December 7 that used hijacked vendor email threads and TON NFT staging.

## Remediation & Mitigation

1. Investigate downloaded archives matching `photo-<digits>.zip` and shortcuts matching `IMG-<digits>.png.lnk` or `PHOTO-<digits>.png.lnk`. Unit 42's later samples used names such as `images_<date>_<digits>.zip` and `IMG_<date>_<digits>.png.lnk`.
2. Hunt for PowerShell that combines BigInt decoding with `Invoke-WebRequest`, `csc.exe` started by scripts in `%TEMP%`, and `cmd.exe /v /c` commands that pipe `curl` output into another shell.
3. Investigate `node.exe` running from `%LOCALAPPDATA%\Nodejs\`, especially on front desk and reservation systems. The Node.js runtime is legitimate, so its hash alone is not evidence of compromise.
4. Review both HKCU `Run` and `RunOnce`, including a `OneDrive ` value with a trailing space. Microsoft advises removing both persistence entries, the Node.js runtime, and the associated JavaScript files.
5. Audit Defender exclusions for executables in temporary folders, and review installer-like processes started with `/SL5` or `/VERYSILENT`.
6. Block confirmed malicious infrastructure and review outbound traffic on the ports listed above. Where there is no business use for TON services, monitor or block `tonapi.io`; the service itself is legitimate. Domain blocking alone is weak because the operator can rotate C2 domains through the contract.
7. Isolate compromised devices and preserve evidence before cleanup. Reset credentials used or saved in browsers on those devices, including booking-platform accounts, and revoke active sessions.

## Sources & References

- [Microsoft: Photo ZIP campaign targeting hospitality industry delivers Node.js implant for persistent access](https://www.microsoft.com/en-us/security/blog/2026/06/25/photo-zip-campaign-targeting-hospitality-industry-delivers-node-js-implant-persistent-access) — Microsoft, 2026-06-25
- [ITOCHU Cyber & Intelligence: Analysis of suspicious emails targeting the hotel industry, part 1](https://blog.itochuci.co.jp/entry/2026/06/11/110000) — ITOCHU Cyber & Intelligence, 2026-06-11
- [ITOCHU Cyber & Intelligence: Analysis of suspicious emails targeting the hotel industry, part 2](https://blog.itochuci.co.jp/entry/2026/06/11/111500) — ITOCHU Cyber & Intelligence, 2026-06-11
- [SOC Prime: Technical analysis of suspicious emails targeting the hotel industry](https://socprime.com/active-threats/technical-analysis-of-suspicious-emails-targeting-the-hotel-industry/) — SOC Prime, 2026-06-12
- [TrendAI Research: TONResolver RAT abuses TON blockchain to target Japan's hotel industry](https://www.trendaisecurity.com/en-us/resources-insights/trendai-security-blog/tonresolver) — TrendAI Research, 2026-06-29
- [Dark Reading: Phishers gain persistence in EU, Asia hospitality orgs](https://www.darkreading.com/cyberattacks-data-breaches/phishers-persistence-eu-asia-hospitality-orgs) — Dark Reading, 2026-06-30
- [Cofense: From guest complaints to malware, blockchain abuse targets hotels](https://cofense.com/blog/from-guest-complaints-to-malware-blockchain-abuse-targets-hotels) — Cofense, 2026-10-07
- [ENKI WhiteHat: Analysis of TonRAT malware distributed to travel agencies](https://www.enki.co.kr/en/media-center/blog/analysis-of-tonrat-malware-distributed-to-travel-agencies) — ENKI WhiteHat, 2026-10-30
- [Palo Alto Networks Unit 42: Hospitality-themed LNK campaign delivers TonRAT via TON NFT staging](https://github.com/PaloAltoNetworks/Unit42-timely-threat-intel/blob/main/2026-12-11-TonRAT-campaign.txt) — Palo Alto Networks Unit 42, 2026-12-11
