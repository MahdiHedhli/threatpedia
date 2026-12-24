---
campaignId: "TP-CAMP-2026-0403"
title: "Contagious Interview: WaterPlum Fake-Job Malware Campaign"
startDate: 2022-12-01
ongoing: true
attackType: "Social Engineering / Malware Delivery / Cryptocurrency Theft"
severity: high
sector: "Software Development, Cryptocurrency, and Technology"
geography: "Global"
threatActor: "WaterPlum"
attributionConfidence: A1
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-24
cves: []
relatedIncidents: []
tags:
  - "north-korea"
  - "contagious-interview"
  - "waterplum"
  - "famous-chollima"
  - "fake-recruiter"
  - "social-engineering"
  - "npm"
  - "visual-studio-code"
  - "beavertail"
  - "invisibleferret"
  - "ottercookie"
  - "stoatwaffle"
  - "clickfix"
  - "cryptocurrency"
sources:
  - url: "https://www.ic3.gov/CSA/2026/260918.pdf"
    publisher: "FBI"
    publisherType: government
    reliability: R1
    publicationDate: "2026-09-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.ic3.gov/PSA/2026/PSA261217"
    publisher: "FBI Internet Crime Complaint Center"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.microsoft.com/en-us/security/blog/2026/03/11/contagious-interview-malware-delivered-through-fake-developer-job-interviews/"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-03-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://jp.security.ntt/insights_resources/tech_blog/stoatwaffle_malware_en/"
    publisher: "NTT Security Japan"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-03-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://unit42.paloaltonetworks.com/two-campaigns-by-north-korea-bad-actors-target-job-hunters/"
    publisher: "Palo Alto Networks Unit 42"
    publisherType: vendor
    reliability: R1
    publicationDate: "2023-11-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://socket.dev/blog/north-korea-contagious-interview-npm-attacks"
    publisher: "Socket"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-11-26"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://blog.talosintelligence.com/python-version-of-golangghost-rat/"
    publisher: "Cisco Talos"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-06-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.sophos.com/fr-fr/blog/nickel-alley-strategy-fake-it-til-you-make-it"
    publisher: "Sophos"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-03-23"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.crowdstrike.com/en-us/adversaries/famous-chollima/"
    publisher: "CrowdStrike"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-09"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.crowdstrike.com/en-us/blog/labyrinth-chollima-evolves-into-three-adversaries/"
    publisher: "CrowdStrike"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-01-29"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://thehackernews.com/2026/09/contagious-interview-campaign.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://thehackernews.com/2025/04/lazarus-group-targets-job-seekers-with.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2025-04-03"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://thehackernews.com/2025/04/north-korean-hackers-spread-malware-via.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2025-04-25"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.tomshardware.com/tech-industry/cyber-security/north-korean-fake-job-interview-hackers-leave-keylogger-database-open-security-researchers-discover-github-containing-source-code-revealing-how-operation-worked"
    publisher: "Tom's Hardware"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-10"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1585.001"
    techniqueName: "Social Media Accounts"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Sophos describes fake LinkedIn company pages, websites, and GitHub accounts built to support the job lures."
  - techniqueId: "T1566.003"
    techniqueName: "Spearphishing via Service"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory says targets are approached through social media, job platforms, gig work platforms, and freelance marketplaces."
  - techniqueId: "T1204.002"
    techniqueName: "Malicious File"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory and Microsoft say victims are told to download and run code from repositories as part of an interview or coding task."
  - techniqueId: "T1204.004"
    techniqueName: "Malicious Copy and Paste"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Cisco Talos and Sophos describe fake skill-test sites that tell victims to copy, paste, and run a command to fix a camera problem."
  - techniqueId: "T1059.007"
    techniqueName: "JavaScript"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "BeaverTail and OtterCookie are JavaScript malware, and StoatWaffle runs on Node.js, according to the joint advisory."
  - techniqueId: "T1059.006"
    techniqueName: "Python"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory describes InvisibleFerret as a Python backdoor, and Cisco Talos describes PylangGhost as a Python remote access trojan."
  - techniqueId: "T1027"
    techniqueName: "Obfuscated Files or Information"
    tactic: "Stealth"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft says the OtterCookie variant tracked since October 2025 uses heavier obfuscation."
  - techniqueId: "T1555.003"
    techniqueName: "Credentials from Web Browsers"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory lists browser-stored authentication data among stolen items, and NTT Security describes a StoatWaffle module that collects it."
  - techniqueId: "T1056.001"
    techniqueName: "Keylogging"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory, Microsoft, and Socket all report capture of keystrokes."
  - techniqueId: "T1115"
    techniqueName: "Clipboard Data"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory lists clipboard contents among stolen data, and Microsoft describes a clipboard watcher in OtterCookie."
  - techniqueId: "T1113"
    techniqueName: "Screen Capture"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory lists screenshots among stolen data, and Socket reports multi-monitor screenshots by OtterCookie."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory says the group transferred 1.7 billion yen ($10.71 million) in cryptocurrency to North Korea."
framework-mappings: []
---

## Executive Summary

Contagious Interview is a long-running North Korean campaign that infects software developers through fake job interviews. The hackers pose as recruiters, set a coding test or a video interview, and persuade the candidate to run malicious code. They then steal passwords, cryptocurrency wallets, and work credentials. A September 2026 government advisory calls the group behind it WaterPlum.

On September 18, 2026, agencies from Japan, the United States, Australia, and Germany published figures on its scale. From about December 2025 through July 2026, WaterPlum infected at least 30,000 devices in more than 100 countries. It took funds or login data from over 7,000 cryptocurrency wallets and transferred at least 1.7 billion yen ($10.71 million) in cryptocurrency to North Korea.

The campaign dates back to at least December 2022. In December 2026, Tom's Hardware reported that researchers at Apiiro had found the group's server code on a public GitHub account, and that the operators rebuilt their systems within days.

Developers are the first victims, but an employer can be the second. The advisory warns that stolen credentials can open the way into a developer's company, for spying as well as theft.

## Technical Analysis

### Lures

The recruiters often claim to represent artificial intelligence, cryptocurrency, or NFT companies. They make contact through social media, job boards, and freelance marketplaces. Their main targets are web designers, engineers, and specialists in cryptocurrency, blockchain, and Web3. Microsoft has also seen the campaign aimed at developers at enterprise solution providers and at media and communications firms.

Some lures come with a full corporate front. In April 2025, The Hacker News reported on three supposed cryptocurrency consultancies tied to the campaign: BlockNovas, Angeloper Agency, and SoftGlide. The FBI had seized the BlockNovas domain by April 23. Sophos describes fake LinkedIn company pages, websites, and GitHub accounts.

### Three ways to run the code

- **Coding test:** The candidate clones a project from GitHub, GitLab, or Bitbucket and installs it. Malicious npm packages in the project load the malware.
- **Project that starts itself:** Since about December 2025, one WaterPlum team has sent blockchain-themed Visual Studio Code projects with a task file that runs when the folder is opened, provided the user marks it as trusted. NTT Security calls the resulting malware StoatWaffle.
- **Fake error:** A site posing as an interview or skills test reports a camera or video problem and tells the candidate to paste a command that will fix it. The command installs malware. This technique is known as ClickFix.

### Malware

| Family | Description |
|---|---|
| BeaverTail | JavaScript stealer and loader hidden in npm packages |
| InvisibleFerret | Python backdoor for remote control and theft |
| OtterCookie | JavaScript remote access trojan and stealer, first seen in September 2024 according to Microsoft |
| OtterCandy | Combines features of OtterCookie and another tool, RATatouille |
| StoatWaffle | Modular Node.js malware with a loader, a stealer, and a remote access component |
| GolangGhost, PylangGhost | Remote access trojans in Go and Python, delivered through the fake-error lure |
| FlexibleFerret | Modular backdoor in Go and Python versions, seen less often by Microsoft |

The families overlap in function. Most collect browser passwords, wallet data including private keys and recovery phrases, keystrokes, screenshots, and clipboard contents. Microsoft also lists environment files, cloud credentials, signing keys, password manager files, and source code. PylangGhost goes after more than 80 browser extensions, says Cisco Talos.

### Delivery infrastructure

The campaign leans on services that developers use every day. Socket counted at least 197 new malicious npm packages between October 10 and late November 2025, with over 31,000 downloads. Downloads are not infections. One GitHub account held the development code, while a site hosted on Vercel served the payload. NTT Security and Microsoft also saw payloads hosted on Vercel.

The Apiiro discovery showed the operators' side. A public repository held server and dashboard code, malware variants, and a file that led to an unprotected database. It contained keystroke logs from 89 systems. Operators could choose for each target whether to send the full payload, a variant, or an empty file.

### Attribution

Japan's National Police Agency and the FBI assess that WaterPlum's members work under the 313 General Bureau of the Munitions Industry Department, which reports to the Central Committee of the ruling Workers' Party. CrowdStrike says FAMOUS CHOLLIMA, a broader group that it links to Contagious Interview, probably works for the same department.

**Overlap with IT workers.** The advisory says some WaterPlum members also work as North Korean IT workers, who take remote jobs under false identities. WaterPlum members and IT workers used the same IP addresses to reach laptop farms, where company computers are kept so that remote workers appear to be local. The schemes themselves differ: one infects job seekers, and the other places North Koreans in jobs. Unit 42 named them Contagious Interview and Wagemole in 2023.

**Names.** Vendors do not draw the line in the same place. CL-STA-0240 (Unit 42), DeceptiveDevelopment, DEV#POPPER, Void Dokkaebi, UNC5342, and NICKEL ALLEY (Sophos) refer to this activity. FAMOUS CHOLLIMA is broader: CrowdStrike's list of matching names also includes Wagemole.

**Not the same as TraderTraitor.** [TraderTraitor](/threat-actors/tradertraitor/) also uses fake job interviews. The FBI attributes to TraderTraitor the fictitious company CITA Lab, which aimed at DevOps staff of blockchain firms in 2026. That notice does not mention WaterPlum, and the September advisory does not mention TraderTraitor. CrowdStrike ties the malware publicly tracked as TraderTraitor to PRESSURE CHOLLIMA, a different group from FAMOUS CHOLLIMA.

**The Lazarus label.** The September advisory does not use the name [Lazarus Group](/threat-actors/lazarus-group/). Sekoia does: The Hacker News reports that the firm attributed a 2025 wave, which it called ClickFake Interview, to Lazarus and described it as a continuation of Contagious Interview.

## Attack Chain

### Stage 1: Contact

A supposed recruiter offers a job or freelance work, sometimes on behalf of a company that exists only as a website and social media pages.

### Stage 2: Interview or test

The candidate is invited to a video interview, an online skills test, or a take-home coding task.

### Stage 3: Execution by the victim

The candidate runs a project, opens it as trusted in the code editor, or pastes a command to fix a staged error.

### Stage 4: Theft

A loader fetches further modules. These collect browser data, wallets, files, and keystrokes, and send them to servers the attackers control.

### Stage 5: Remote control and further access

A remote access trojan keeps the connection open. The attackers can empty wallets, move to other systems, or use work credentials to enter the employer's network.

## MITRE ATT&CK Mapping

The September 2026 advisory contains no ATT&CK table. These mappings are drawn from the text of the cited sources.

### Resource Development

- **T1585.001 - Social Media Accounts:** Fake company pages on LinkedIn support the recruiter story.

### Initial Access

- **T1566.003 - Spearphishing via Service:** Contact starts on social media, job boards, and freelance platforms.

### Execution

- **T1204.002 - Malicious File:** Victims run projects that contain malware.
- **T1204.004 - Malicious Copy and Paste:** Fake error pages supply a command to paste and run.
- **T1059.007 - JavaScript:** BeaverTail, OtterCookie, and StoatWaffle run as JavaScript or Node.js code.
- **T1059.006 - Python:** InvisibleFerret and PylangGhost are written in Python.

### Stealth

- **T1027 - Obfuscated Files or Information:** Recent OtterCookie versions are heavily obfuscated.

### Credential Access

- **T1555.003 - Credentials from Web Browsers:** Stealers copy saved logins.
- **T1056.001 - Keylogging:** Several families record keystrokes.

### Collection

- **T1115 - Clipboard Data:** Malware watches the clipboard.
- **T1113 - Screen Capture:** Malware takes screenshots.

### Impact

- **T1657 - Financial Theft:** Cryptocurrency is taken from victims' wallets.

## Timeline

### 2022-12-01 — Earliest known infrastructure

Unit 42 and Microsoft date the campaign to at least December 2022. The sources give the month, not the day.

### 2023-11-21 — First public description

Unit 42 names the campaign and describes BeaverTail and InvisibleFerret. It attributes the activity to a North Korean state-sponsored actor with moderate confidence.

### 2025-04-03 — Fake-error lure reported

The Hacker News covers Sekoia's findings on GolangGhost, delivered to applicants for jobs at centralized cryptocurrency firms. Most of the jobs were not technical.

### 2025-04-23 — Front company's domain seized

By this date the FBI has seized the BlockNovas domain, The Hacker News reports.

### 2025-06-18 — Python variant described

Cisco Talos reports PylangGhost, a Windows counterpart to GolangGhost. The known victims are mostly in India.

### 2025-12-01 — Start of the period counted by governments

The advisory's figures run from around December 2025; no exact day is given. NTT Security dates the first use of StoatWaffle to about the same time.

### 2026-03-11 — Microsoft details current methods

Microsoft describes Visual Studio Code task files and newer versions of OtterCookie. NTT Security publishes its StoatWaffle analysis on March 17.

### 2026-09-18 — Four-country advisory

Agencies from Japan, the United States, Australia, and Germany publish the figures for infected devices and stolen funds. Japan also says it dismantled a laptop farm that supported North Korean IT workers.

### 2026-12-10 — Operators' code found in public

Tom's Hardware reports Apiiro's discovery of WaterPlum server code and an open database of keystrokes.

## Remediation & Mitigation

**For developers and job seekers**

- Do not run code from an unknown recruiter on your main or work computer. Use an isolated virtual machine that holds no credentials or wallets.
- Open unfamiliar projects in Visual Studio Code only in Restricted Mode, and read any `.vscode/tasks.json` file before trusting the folder.
- Never paste a command to fix a problem on an interview site. The advisory singles out commands that contain `curl`, `base64`, or `-enc`.
- Verify the company through channels the recruiter did not supply.

**For employers**

- Tell staff that a private job application can put company systems at risk, and make it easy to report one.
- Run endpoint detection on developer machines. Alert when a code editor starts a shell that downloads files, or when Node.js or Python reads many files, the clipboard, or the screen.
- Use short-lived credentials and a vault instead of long-lived tokens in environment files.
- Require multi-factor authentication for source control, build systems, and cloud consoles.

**After an infection**

- Disconnect the device from the internet.
- Assume that wallet data is stolen. Move assets to a new wallet created on a different device, and keep the new recovery phrase offline.
- Change passwords and revoke sessions, tokens, and keys that were on the device. Review recent repository and build activity.
- Back up essential data and reinstall the operating system.

The advisory lists no technical indicators. NTT Security and Socket publish server addresses with their reports.

## Sources & References

- [FBI: North Korean "WaterPlum," commonly referred to as "Contagious Interview," Cyber Actor Group Targeting IT Professionals; Activities of North Korean IT Workers in Japan, the United States and Europe](https://www.ic3.gov/CSA/2026/260918.pdf) — FBI, 2026-09-18
- [FBI Internet Crime Complaint Center: North Korean TraderTraitor Operated Fictitious Company "CITA Lab" to Target Blockchain and Cryptocurrency Company DevOps Employees](https://www.ic3.gov/PSA/2026/PSA261217) — FBI Internet Crime Complaint Center, 2026-12-17
- [Microsoft: Contagious Interview: Malware delivered through fake developer job interviews](https://www.microsoft.com/en-us/security/blog/2026/03/11/contagious-interview-malware-delivered-through-fake-developer-job-interviews/) — Microsoft, 2026-03-11
- [NTT Security Japan: StoatWaffle, malware used by WaterPlum](https://jp.security.ntt/insights_resources/tech_blog/stoatwaffle_malware_en/) — NTT Security Japan, 2026-03-17
- [Palo Alto Networks Unit 42: Hacking Employers and Seeking Employment: Two Job-Related Campaigns Bear Hallmarks of North Korean Threat Actors](https://unit42.paloaltonetworks.com/two-campaigns-by-north-korea-bad-actors-target-job-hunters/) — Palo Alto Networks Unit 42, 2023-11-21
- [Socket: Inside the GitHub Infrastructure Powering North Korea's Contagious Interview npm Attacks](https://socket.dev/blog/north-korea-contagious-interview-npm-attacks) — Socket, 2025-11-26
- [Cisco Talos: Famous Chollima deploying Python version of GolangGhost RAT](https://blog.talosintelligence.com/python-version-of-golangghost-rat/) — Cisco Talos, 2025-06-18
- [Sophos: NICKEL ALLEY strategy: Fake it 'til you make it](https://www.sophos.com/fr-fr/blog/nickel-alley-strategy-fake-it-til-you-make-it) — Sophos, 2026-03-23
- [CrowdStrike: Famous Chollima Adversary Profile](https://www.crowdstrike.com/en-us/adversaries/famous-chollima/) — CrowdStrike, 2026-10-09
- [CrowdStrike: LABYRINTH CHOLLIMA Evolves into Three Adversaries](https://www.crowdstrike.com/en-us/blog/labyrinth-chollima-evolves-into-three-adversaries/) — CrowdStrike, 2026-01-29
- [The Hacker News: Contagious Interview Campaign Compromises 30,000 Devices, Steals $10.71M in Crypto](https://thehackernews.com/2026/09/contagious-interview-campaign.html) — The Hacker News, 2026-09-21
- [The Hacker News: Lazarus Group Targets Job Seekers With ClickFix Tactic to Deploy GolangGhost Malware](https://thehackernews.com/2025/04/lazarus-group-targets-job-seekers-with.html) — The Hacker News, 2025-04-03
- [The Hacker News: North Korean Hackers Spread Malware via Fake Crypto Firms and Job Interview Lures](https://thehackernews.com/2025/04/north-korean-hackers-spread-malware-via.html) — The Hacker News, 2025-04-25
- [Tom's Hardware: North Korean fake job interview hackers leave keylogger database open — security researchers discover GitHub containing source code revealing how operation worked](https://www.tomshardware.com/tech-industry/cyber-security/north-korean-fake-job-interview-hackers-leave-keylogger-database-open-security-researchers-discover-github-containing-source-code-revealing-how-operation-worked) — Tom's Hardware, 2026-12-10
