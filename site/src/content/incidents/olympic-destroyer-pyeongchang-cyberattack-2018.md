---
eventId: TP-2018-0002
title: Olympic Destroyer PyeongChang Cyberattack
date: 2018-02-09
attackType: Sabotage / Wiper
severity: high
sector: Sports / Event Infrastructure
geography: South Korea
threatActor: Sandworm
attributionConfidence: A1
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: dangermouse-bot
generatedDate: 2026-05-18
cves: []
relatedSlugs:
  - sandworm
tags:
  - olympic-destroyer
  - wiper
  - sandworm
  - russia
  - gru
  - pyeongchang
  - false-flag
  - sports
sources:
  - url: https://www.justice.gov/opa/pr/six-russian-gru-officers-charged-connection-worldwide-deployment-destructive-malware-and
    publisher: U.S. Department of Justice
    publisherType: government
    reliability: R1
    publicationDate: "2020-10-19"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.gov.uk/government/publications/profile-gru-cyber-and-hybrid-threat-operations/profile-gru-cyber-and-hybrid-threat-operations
    publisher: UK Government
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-13"
    accessDate: "2026-12-24"
    archived: false
  - url: https://attack.mitre.org/software/S0365/
    publisher: MITRE ATT&CK
    publisherType: research
    reliability: R1
    publicationDate: "2025-04-25"
    accessDate: "2026-12-24"
    archived: false
  - url: https://blog.talosintelligence.com/olympic-destroyer/
    publisher: Cisco Talos
    publisherType: vendor
    reliability: R1
    publicationDate: "2018-02-12"
    accessDate: "2026-12-24"
    archived: false
  - url: https://securelist.com/olympicdestroyer-is-here-to-trick-the-industry/84295
    publisher: Kaspersky
    publisherType: vendor
    reliability: R1
    publicationDate: "2018-03-08"
    accessDate: "2026-12-24"
    archived: false
  - url: https://securelist.com/olympic-destroyer-is-still-alive/86169/
    publisher: Kaspersky
    publisherType: vendor
    reliability: R1
    publicationDate: "2018-06-19"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.csoonline.com/article/564577/winter-olympics-hit-with-cyber-attack-during-opening-ceremony.html
    publisher: CSO Online
    publisherType: media
    reliability: R2
    publicationDate: "2018-02-12"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.timesofisrael.com/olympics-hit-by-cyber-attack-source-not-revealed/amp/
    publisher: AFP
    publisherType: media
    reliability: R2
    publicationDate: "2018-02-11"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: T1566.001
    techniqueName: Spearphishing Attachment
    tactic: Initial Access
    attack-version: "v19"
    confidence: probable
    evidence: "Kaspersky describes malicious Office documents sent to Olympic partners from December 2017 that installed a PowerShell backdoor."
  - techniqueId: T1485
    techniqueName: Data Destruction
    tactic: Impact
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE ATT&CK says Olympic Destroyer overwrites files locally and on remote shares."
  - techniqueId: T1490
    techniqueName: Inhibit System Recovery
    tactic: Impact
    attack-version: "v19"
    confidence: confirmed
    evidence: "Cisco Talos shows the malware using vssadmin, wbadmin, and bcdedit to remove backups and disable recovery."
  - techniqueId: T1489
    techniqueName: Service Stop
    tactic: Impact
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE ATT&CK says the malware disables all services on the affected system."
  - techniqueId: T1555.003
    techniqueName: Credentials from Web Browsers
    tactic: Credential Access
    attack-version: "v19"
    confidence: confirmed
    evidence: "Cisco Talos describes a module that takes passwords from Internet Explorer, Firefox, and Chrome."
  - techniqueId: T1003.001
    techniqueName: LSASS Memory
    tactic: Credential Access
    attack-version: "v19"
    confidence: confirmed
    evidence: "Cisco Talos describes a module that takes passwords from LSASS memory in a way similar to Mimikatz."
  - techniqueId: T1021.002
    techniqueName: SMB/Windows Admin Shares
    tactic: Lateral Movement
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE ATT&CK says the malware uses PsExec and the ADMIN$ share to run on other systems."
  - techniqueId: T1047
    techniqueName: Windows Management Instrumentation
    tactic: Execution
    attack-version: "v19"
    confidence: confirmed
    evidence: "Cisco Talos describes the malware spreading through WMI as well as PsExec."
---

## Summary

On February 9, 2018, malware called Olympic Destroyer hit computers supporting the PyeongChang Winter Olympics in South Korea just before the opening ceremony. The Games' website went offline, visitors could not print tickets, Wi-Fi went down in the stadium, and internet TV failed at the main press center. The ceremony went ahead. Systems were fully restored after about 12 hours.

The malware stole passwords, spread by itself, and wiped files. It also carried false clues that pointed to North Korea's Lazarus Group. In October 2020, the United States charged six officers of Unit 74455 of Russia's military intelligence agency, the GRU, over this and other attacks. The unit is widely known as [Sandworm](/threat-actors/sandworm/).

## Technical Analysis

Olympic Destroyer combined a worm with a wiper. Cisco Talos described these steps:

- **Stealing passwords:** One module took passwords saved in Internet Explorer, Firefox, and Chrome. Another read them from Windows memory, much as the Mimikatz tool does.
- **Spreading:** The malware copied itself to other computers with PsExec, a legitimate administration tool, and Windows Management Instrumentation (WMI). It added each stolen password to its own code for the next copy to use. Talos found 44 accounts in one sample.
- **Destroying:** It overwrote files on shared drives, deleted shadow copies and backup catalogs, and turned off Windows recovery. It cleared the System and Security logs, disabled every Windows service, and shut the computer down.

The false clue was in the Rich header, a hidden record that compilers leave in Windows programs. It matched earlier Lazarus malware. Kaspersky showed in March 2018 that it had been copied to mislead investigators.

## Attack Chain

### Stage 1: Phishing

The Justice Department says the campaign of phishing emails and malicious mobile apps ran from December 2017 through February 2018. It targeted South Korean citizens and officials, athletes, partners, visitors, and Olympic committee officials. Kaspersky found malicious Office documents that ran PowerShell to install a backdoor. How the attackers reached the organizers' own network has not been fully explained in the sources reviewed.

### Stage 2: Entry Into Partner Networks

Kaspersky studied a ski resort hotel network that the attackers entered on February 6. It said the networks of a ski resort automation supplier and the technology company Atos also seemed to have been breached.

### Stage 3: Spread and Wiping

The malware was released shortly before the ceremony. At the ski resort, it disabled ski gates and lifts.

## Impact Assessment

The Justice Department says the malware disrupted thousands of computers used to support the Games. Organizers shut down servers to limit the damage, which took the website offline too. They described the affected systems as non-critical.

The same attackers stayed active. In May and June 2018, Kaspersky found new phishing documents aimed at financial organizations in Russia and at laboratories in Europe and Ukraine that work on biological and chemical threats.

## Attribution

Organizers confirmed a cyberattack on February 11 but would not name the source. Russia denied involvement. Kaspersky said in March 2018 that the evidence did not give a clear answer. In June it noted a resemblance to Sofacy, another Russian group, with low to moderate confidence.

On October 19, 2020, the U.S. Justice Department announced its charges. It alleges that Yuriy Andrienko and Petr Pliskin developed parts of Olympic Destroyer and that three other officers worked on the phishing campaign. The charges are allegations, and the defendants are presumed innocent unless proven guilty.

The UK government also attributes the attack to Unit 74455. It says the attackers posed as North Korean and Chinese hackers.

## Timeline

### 2017-12 — Phishing Begins

Malicious emails and mobile apps target people and organizations connected to the Games.

### 2018-02-09 — Opening Ceremony Attack

The malware disrupts the website, tickets, Wi-Fi, and internet TV.

### 2018-02-11 — Organizers Confirm the Attack

They decline to say who was responsible.

### 2018-02-12 — Malware Analysis Published

Cisco Talos publishes its analysis of the malware.

### 2018-03-08 — False Flag Exposed

Kaspersky reports that the Lazarus fingerprint was forged.

### 2018-06-19 — New Activity Reported

Kaspersky describes phishing by the same group in Europe, Ukraine, and Russia.

### 2020-10-19 — Charges Announced

The U.S. Justice Department announces charges against six GRU officers.

## Remediation & Mitigation

These steps address the methods described above:

- Restrict administrative shares, PsExec, and WMI between ordinary computers.
- Use separate administrator accounts, and stop staff from saving administrator passwords in browsers.
- Protect Windows credential memory, for example with Credential Guard.
- Alert on commands that delete shadow copies or backup catalogs, change boot recovery settings, or clear event logs.
- Keep backups offline, and rehearse a full rebuild before a major event.
- Include suppliers and partner networks in event security planning.

File hashes are published in the Cisco Talos and Kaspersky reports listed below.

On December 24, 2026, this page corrected the date of Kaspersky's second report and the account of who first explained the false clues.

## Sources & References

- [U.S. Department of Justice: Six Russian GRU Officers Charged in Connection with Worldwide Deployment of Destructive Malware](https://www.justice.gov/opa/pr/six-russian-gru-officers-charged-connection-worldwide-deployment-destructive-malware-and) — U.S. Department of Justice, 2020-10-19
- [UK Government: Profile: GRU cyber and hybrid threat operations](https://www.gov.uk/government/publications/profile-gru-cyber-and-hybrid-threat-operations/profile-gru-cyber-and-hybrid-threat-operations) — UK Government, 2026-07-13
- [MITRE ATT&CK: Olympic Destroyer (S0365)](https://attack.mitre.org/software/S0365/) — MITRE ATT&CK, 2025-04-25
- [Cisco Talos: Olympic Destroyer Takes Aim At Winter Olympics](https://blog.talosintelligence.com/olympic-destroyer/) — Cisco Talos, 2018-02-12
- [Kaspersky: OlympicDestroyer is here to trick the industry](https://securelist.com/olympicdestroyer-is-here-to-trick-the-industry/84295) — Kaspersky, 2018-03-08
- [Kaspersky: Olympic Destroyer is still alive](https://securelist.com/olympic-destroyer-is-still-alive/86169/) — Kaspersky, 2018-06-19
- [CSO Online: Winter Olympics hit with cyber attack during opening ceremony](https://www.csoonline.com/article/564577/winter-olympics-hit-with-cyber-attack-during-opening-ceremony.html) — CSO Online, 2018-02-12
- [AFP: Olympics hit by cyber-attack, source not revealed](https://www.timesofisrael.com/olympics-hit-by-cyber-attack-source-not-revealed/amp/) — AFP, 2018-02-11
