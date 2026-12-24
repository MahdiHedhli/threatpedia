---
name: "Lazarus Group"
aliases:
  - "HIDDEN COBRA"
  - "Zinc"
  - "Diamond Sleet"
  - "Labyrinth Chollima"
  - "NICKEL ACADEMY"
  - "Guardians of Peace"
affiliation: "North Korea (Reconnaissance General Bureau)"
motivation: "Financial / Espionage"
status: active
country: "North Korea"
firstSeen: "2009"
lastSeen: "2026"
targetSectors:
  - "Financial Services"
  - "Cryptocurrency"
  - "Government"
  - "Defense"
  - "Aerospace"
  - "Technology"
  - "Entertainment"
  - "Healthcare"
  - "Manufacturing"
targetGeographies:
  - "Global"
  - "United States"
  - "South Korea"
  - "Japan"
  - "Europe"
  - "India"
  - "Brazil"
tools:
  - "Manuscrypt"
  - "FALLCHILL"
  - "HOPLIGHT"
  - "AppleJeus"
  - "BLINDINGCAN"
  - "Dtrack"
  - "Dacls"
  - "FudModule"
  - "MISTPEN"
  - "ForestTiger (ScoringMathTea)"
  - "LPEClient"
  - "Comebacker"
  - "Troy"
  - "RelayShell"
mitreMappings:
  - techniqueId: "T1566.001"
    techniqueName: "Spearphishing Attachment"
    tactic: "Initial Access"
    notes: "Uses tailored spearphishing with job recruitment themes targeting defense and tech sectors."
  - techniqueId: "T1195.002"
    techniqueName: "Compromise Software Supply Chain"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: probable
    evidence: "CrowdStrike lists supply chain compromises among the methods shared by the three groups into which it split LABYRINTH CHOLLIMA."
  - techniqueId: "T1204.002"
    techniqueName: "Malicious File"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE ATT&CK says AppleJeus, hidden in trojanized cryptocurrency applications, requires the victim to run a malicious installer."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    notes: "Conducts large-scale cryptocurrency heists and SWIFT banking system manipulation."
  - techniqueId: "T1485"
    techniqueName: "Data Destruction"
    tactic: "Impact"
    notes: "Deployed disk-wiping malware in attacks including the Sony Pictures breach."
  - techniqueId: "T1566.003"
    techniqueName: "Spearphishing via Service"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE ATT&CK records spearphishing messages sent through LinkedIn and Twitter."
  - techniqueId: "T1068"
    techniqueName: "Exploitation for Privilege Escalation"
    tactic: "Privilege Escalation"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Check Point says the group exploited the Windows zero-day CVE-2026-68820 to gain SYSTEM privileges."
  - techniqueId: "T1014"
    techniqueName: "Rootkit"
    tactic: "Stealth"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Check Point says the group deployed a new version of the FudModule kernel-mode rootkit in 2026."
  - techniqueId: "T1486"
    techniqueName: "Data Encrypted for Impact"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Symantec attributes attacks with Medusa ransomware to Lazarus; the 2018 U.S. complaint covers WannaCry 2.0."
attributionConfidence: A1
attributionRationale: "Attributed to North Korea's RGB by multiple U.S. government agencies (FBI, CISA, Treasury), a 2018 DOJ criminal complaint, a 2021 DOJ indictment, and extensive private-sector research."
reviewStatus: "under_review"
generatedBy: "penfold-bot"
generatedDate: 2026-04-16
tags:
  - "nation-state"
  - "north-korea"
  - "lazarus"
  - "financial"
  - "espionage"
  - "cryptocurrency"
  - "operation-dream-job"
  - "fudmodule"
  - "cve-2026-68820"
sources:
  - url: "https://attack.mitre.org/groups/G0032/"
    publisher: "MITRE ATT&CK"
    publisherType: research
    reliability: R1
    publicationDate: "2026-07-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://ic3.gov/CSA/2022/220418.pdf"
    publisher: "FBI, CISA and U.S. Treasury"
    publisherType: government
    reliability: R1
    publicationDate: "2022-04-18"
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
  - url: "https://home.treasury.gov/news/press-releases/jy0768"
    publisher: "U.S. Department of the Treasury"
    publisherType: government
    reliability: R1
    publicationDate: "2022-05-06"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://securelist.com/lazarus-threatneedle/100803/"
    publisher: "Kaspersky"
    publisherType: vendor
    reliability: R1
    publicationDate: "2021-02-25"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.eset.com/blog/en/research/gotta-fly-lazarus-targets-uav-sector/"
    publisher: "ESET"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-10-23"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.crowdstrike.com/en-us/blog/labyrinth-chollima-evolves-into-three-adversaries/"
    publisher: "CrowdStrike"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-01-29"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.security.com/threat-intelligence/lazarus-medusa-ransomware"
    publisher: "Symantec"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-02-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://research.checkpoint.com/2026/shattering-the-dream-when-a-job-offer-becomes-a-zero-day-attack/"
    publisher: "Check Point Research"
    publisherType: research
    reliability: R1
    publicationDate: "2026-08-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.kaspersky.com/about/press-releases/kaspersky-identifies-new-lazarus-apt-campaign-utilizing-ai-and-post-quantum-encryption"
    publisher: "Kaspersky"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.fbi.gov/investigate/cyber/alerts/2026/north-korea-responsible-for-6-billion-binance-attack"
    publisher: "FBI"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-31"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

The Lazarus Group is a North Korean state-sponsored threat actor attributed to the **Reconnaissance General Bureau (RGB)**, a military intelligence agency. MITRE ATT&CK describes it as active since at least 2009; the U.S. Treasury says the North Korean government created it as early as 2007. It carries out espionage, destructive attacks, and theft. HIDDEN COBRA is the U.S. government's term for North Korean malicious cyber activity in general.

Some reports use Lazarus for one group, others as an umbrella term for several North Korean teams that share tools and infrastructure. Operations credited to [APT38](/threat-actors/apt38/), Bluenoroff, or Andariel are therefore often filed under Lazarus, but they should not be treated as the work of a single unit.

U.S. authorities hold Lazarus responsible for the 2014 attack on Sony Pictures and the 2017 WannaCry outbreak. In 2026, security companies tied it to fake-job attacks on defense firms that used a Windows zero-day, to Medusa ransomware, and to intrusions in South Korea.

## Notable Campaigns

### 2014 -- Sony Pictures Entertainment Breach

Attackers sent malware to Sony Pictures employees, stole confidential data, and damaged thousands of computers. The U.S. Justice Department calls it retaliation for the film "The Interview." See [Sony Pictures destructive attack](/incidents/sony-pictures-destructive-attack-2014/).

### 2016 -- Bangladesh Bank SWIFT Heist

Fraudulent SWIFT messages were used to steal $81 million from Bangladesh Bank, by the Justice Department's figure. Treasury says Lazarus carried it out with Bluenoroff, which it describes as a Lazarus sub-group, and puts the attempted total at $851 million. Other accounts give a higher figure. See [Bangladesh Bank SWIFT heist](/incidents/bangladesh-bank-swift-heist-2016/).

### 2017 -- WannaCry Ransomware

WannaCry 2.0 reached at least 150 countries and shut down about 300,000 computers, according to Treasury. In the UK it hit about a third of secondary care hospitals and led to more than 19,000 canceled appointments. The malware spread through [EternalBlue (CVE-2017-0144)](/zero-days/eternalblue-ms17-010-cve-2017-0144/).

### 2022 -- Ronin Network Bridge Theft

On March 23, 2022, attackers stole virtual currency worth almost $620 million from a blockchain project linked to the online game Axie Infinity. Treasury attributed the theft to Lazarus Group and later sanctioned Blender.io, a mixer that processed part of the proceeds. See [Ronin bridge heist](/campaigns/lazarus-group-ronin-bridge-heist-2022/).

### 2025 -- European Drone Manufacturers

ESET reported a wave of Operation Dream Job, the group's long-running fake-recruitment campaign, that began in late March 2025. It hit three defense companies in Central and Southeastern Europe, some of which make drones or drone parts. The main payload was a remote access trojan that ESET calls ScoringMathTea and others call ForestTiger. ESET attributed it to Lazarus with high confidence and saw theft of design and manufacturing knowledge as the likely aim.

### 2025 to 2026 -- Operation FlashHole

Kaspersky said in October 2026 that Lazarus had compromised at least three South Korean organizations since at least July 2025, in construction, software, and communication equipment manufacturing. Emails led to fake portfolio and résumé websites, and the attackers may have exploited a flaw in CrossWeb EX, a South Korean security program. Kaspersky named two new tools, TouchHub and ClientHub.

### 2026 -- Medusa Ransomware

In February 2026, Symantec attributed attacks with Medusa, a ransomware service run by another group, to Lazarus. It described an attack in the Middle East and a failed one on a U.S. healthcare organization. The methods resembled those of Andariel, which Symantec calls Stonefly, but it could not identify the sub-group.

### 2026 -- Operation Dream Job and a Windows Zero-Day

Check Point Research describes a new wave of Operation Dream Job since early 2026, aimed at defense companies, especially in aerospace and aviation, with a focus on Europe and India. It says targeting succeeded in France and Germany and that activity reached Brazil.

One infection chain exploited [CVE-2026-68820](/zero-days/microsoft-windows-cve-2026-68820/), a then-unknown flaw in the Windows driver `AFD.sys`, to gain full system privileges with a new version of the FudModule rootkit. Check Point dates that use to at least early July 2026; Microsoft released a fix on August 11, 2026. A second chain used a trojanized PDF viewer and a new backdoor called Troy.

### Cryptocurrency thefts and TraderTraitor

The FBI attributed the October 29, 2026 theft of more than $6 billion from Binance to North Korea and called the activity TraderTraitor. Its announcement mentions neither Lazarus nor APT38. A 2022 U.S. advisory, by contrast, said the industry commonly tracked the group behind the TraderTraitor applications as Lazarus Group and APT38, among other names. See [TraderTraitor](/threat-actors/tradertraitor/) and [Binance hot wallet theft](/incidents/binance-hot-wallet-theft-2026/).

## Technical Capabilities

**Zero-day exploits and rootkit.** FudModule is a kernel-mode rootkit that Check Point says Lazarus has used since about 2021. It removes the kernel callbacks that security products use to watch Windows, and was reported to use two `AFD.sys` zero-days: CVE-2024-38193 and CVE-2026-68820.

**Cloud services and compromised servers.** MISTPEN, a downloader used in the 2026 Dream Job wave, fetches modules through the Microsoft Graph API and OneDrive. Check Point says ForestTiger's control servers were mainly compromised WordPress and SharePoint sites and have shifted toward Roundcube mail servers. RelayShell, a web shell, turns those mail servers into relays.

**Post-quantum encryption.** Check Point and Kaspersky each found Lazarus malware that uses ML-KEM, a post-quantum key exchange. Kaspersky saw it in LPEClient, a tool that profiles infected computers and delivers more malware.

**Other malware.** AppleJeus is a family of downloaders hidden in trojanized cryptocurrency applications such as Celas Trade Pro and Union Crypto Trader. MITRE ATT&CK also links FALLCHILL, HOPLIGHT, BLINDINGCAN, Dtrack, and Dacls to Lazarus, and lists HOPLIGHT for APT38 as well. Kaspersky attributes ThreatNeedle, an advanced form of Manuscrypt, to the group. Symantec found Comebacker and BLINDINGCAN in the Medusa attacks.

### Defensive priorities

- Install the August 2026 or later Windows security updates, and investigate computers that were exposed before patching.
- Warn defense and aerospace staff about unsolicited job offers, and give them a simple way to report one.
- Block or inspect encrypted archives and programs that arrive with recruitment material.
- Update Roundcube and other internet-facing servers, and reset mail credentials that have appeared in leaks.
- Alert when a device's security telemetry stops unexpectedly.

## Attribution

U.S. government actions attribute Lazarus activity to North Korea:

- **September 2018:** The Justice Department announced charges against Park Jin Hyok over the Sony, Bangladesh Bank, and WannaCry attacks. It alleged that he worked for a government front company, Chosun Expo.
- **September 2019:** Treasury sanctioned Lazarus Group, Bluenoroff, and Andariel. It called the last two sub-groups of Lazarus, and placed Lazarus under the RGB's 110th Research Center, 3rd Bureau.
- **February 2021:** The Justice Department announced an indictment of Jon Chang Hyok, Kim Il, and Park Jin Hyok, alleged members of RGB units known as Lazarus Group and APT38. The alleged scheme sought to steal or extort more than $1.3 billion.

The defendants are presumed innocent unless proven guilty.

**Vendor names do not match exactly.** MITRE ATT&CK lists Labyrinth Chollima, Diamond Sleet, ZINC, NICKEL ACADEMY, HIDDEN COBRA, and Guardians of Peace as associated names. CrowdStrike now uses LABYRINTH CHOLLIMA more narrowly, for espionage against industrial, logistics, and defense companies. In January 2026 it separated out GOLDEN CHOLLIMA and PRESSURE CHOLLIMA, which pursue cryptocurrency, and assessed with high confidence that the three are distinct units that share tools and infrastructure.

The links between Lazarus and the 2025 and 2026 operations above come from the security companies named, not from governments. The zero-day link rests on Check Point alone.

## MITRE ATT&CK Profile

**Initial Access**: Spearphishing by attachment (T1566.001) and through social media services (T1566.003); supply chain compromise (T1195.002); and compromised legitimate websites (T1189).

**Execution**: Trojanized cryptocurrency applications that victims install (T1204.002).

**Persistence**: Registry Run keys and startup folders (T1547.001), scheduled tasks (T1053.005), and malware installed as Windows services (T1543.003).

**Privilege Escalation**: Exploitation of Windows kernel driver flaws, including CVE-2026-68820 (T1068).

**Stealth**: The FudModule kernel-mode rootkit (T1014).

**Command and Control**: HTTP and HTTPS traffic (T1071.001).

**Impact**: Financial theft (T1657), data destruction (T1485), ransomware (T1486), and disk wiping (T1561).

## Sources & References

- [MITRE ATT&CK: Lazarus Group](https://attack.mitre.org/groups/G0032/) — MITRE ATT&CK, 2026-07-31
- [FBI, CISA and U.S. Treasury: TraderTraitor: North Korean State-Sponsored APT Targets Blockchain Companies](https://ic3.gov/CSA/2022/220418.pdf) — FBI, CISA and U.S. Treasury, 2022-04-18
- [U.S. Department of Justice: Three North Korean Military Hackers Indicted in Wide-Ranging Scheme to Commit Cyberattacks and Financial Crimes Across the Globe](https://www.justice.gov/opa/pr/three-north-korean-military-hackers-indicted-wide-ranging-scheme-commit-cyberattacks-and) — U.S. Department of Justice, 2021-02-17
- [U.S. Department of Justice: North Korean Regime-Backed Programmer Charged With Conspiracy to Conduct Multiple Cyber Attacks and Intrusions](https://www.justice.gov/archives/opa/pr/north-korean-regime-backed-programmer-charged-conspiracy-conduct-multiple-cyber-attacks-and) — U.S. Department of Justice, 2018-09-06
- [U.S. Department of the Treasury: Treasury Sanctions North Korean State-Sponsored Malicious Cyber Groups](https://home.treasury.gov/news/press-releases/sm774) — U.S. Department of the Treasury, 2019-09-13
- [U.S. Department of the Treasury: U.S. Treasury Issues First-Ever Sanctions on a Virtual Currency Mixer, Targets DPRK Cyber Threats](https://home.treasury.gov/news/press-releases/jy0768) — U.S. Department of the Treasury, 2022-05-06
- [Kaspersky: Lazarus targets defense industry with ThreatNeedle](https://securelist.com/lazarus-threatneedle/100803/) — Kaspersky, 2021-02-25
- [ESET: Gotta fly: Lazarus targets the UAV sector](https://www.eset.com/blog/en/research/gotta-fly-lazarus-targets-uav-sector/) — ESET, 2025-10-23
- [CrowdStrike: LABYRINTH CHOLLIMA Evolves into Three Adversaries](https://www.crowdstrike.com/en-us/blog/labyrinth-chollima-evolves-into-three-adversaries/) — CrowdStrike, 2026-01-29
- [Symantec: North Korean Lazarus Group Now Working With Medusa Ransomware](https://www.security.com/threat-intelligence/lazarus-medusa-ransomware) — Symantec, 2026-02-24
- [Check Point Research: Shattering the Dream – When a Job Offer Becomes a Zero-Day Attack](https://research.checkpoint.com/2026/shattering-the-dream-when-a-job-offer-becomes-a-zero-day-attack/) — Check Point Research, 2026-08-11
- [Kaspersky: Kaspersky identifies new Lazarus APT campaign utilizing AI and post-quantum encryption](https://www.kaspersky.com/about/press-releases/kaspersky-identifies-new-lazarus-apt-campaign-utilizing-ai-and-post-quantum-encryption) — Kaspersky, 2026-10-21
- [FBI: North Korea Responsible for $6 Billion+ Binance Attack](https://www.fbi.gov/investigate/cyber/alerts/2026/north-korea-responsible-for-6-billion-binance-attack) — FBI, 2026-10-31
