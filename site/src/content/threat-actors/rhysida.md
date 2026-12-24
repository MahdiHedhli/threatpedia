---
name: "Rhysida"
aliases: []
affiliation: "Cybercriminal (Ransomware)"
motivation: "Financial"
status: active
country: "Unknown"
firstSeen: "2023"
lastSeen: "2026-11"
targetSectors:
  - "Healthcare"
  - "Education"
  - "Manufacturing"
  - "Information Technology"
  - "Government"
targetGeographies:
  - "Global"
  - "United States"
  - "Europe"
tools:
  - "Rhysida ransomware"
  - "Oyster"
  - "Gootloader"
  - "PortStarter"
  - "AnyDesk"
  - "PsExec"
  - "PuTTY"
  - "ntdsutil"
  - "secretsdump"
  - "AzCopy"
  - "Azure Storage Explorer"
mitreMappings:
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory says attackers commonly signed in to VPN access points with stolen credentials."
  - techniqueId: "T1583.008"
    techniqueName: "Malvertising"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft says Vanilla Tempest bought advertisements that led people searching for Microsoft Teams to fake installers."
  - techniqueId: "T1553.002"
    techniqueName: "Code Signing"
    tactic: "Defense Impairment"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft says the fake Teams installers were signed through the Fox Tempest service."
  - techniqueId: "T1021.001"
    techniqueName: "Remote Desktop Protocol"
    tactic: "Lateral Movement"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory lists Remote Desktop connections between computers."
  - techniqueId: "T1021.004"
    techniqueName: "SSH"
    tactic: "Lateral Movement"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory lists PuTTY for SSH connections."
  - techniqueId: "T1003.003"
    techniqueName: "NTDS"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory describes ntdsutil being used to copy the Active Directory database."
  - techniqueId: "T1219"
    techniqueName: "Remote Access Tools"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory lists AnyDesk."
  - techniqueId: "T1685.001"
    techniqueName: "Disable or Modify Windows Event Log"
    tactic: "Defense Impairment"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory says attackers cleared Windows event logs with wevtutil."
  - techniqueId: "T1486"
    techniqueName: "Data Encrypted for Impact"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory describes encryption with a 4096-bit RSA key and ChaCha20."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Victims are pressed to pay in Bitcoin under threat of publication, and stolen data is offered for sale."
attributionConfidence: A2
attributionRationale: "The FBI, CISA, and MS-ISAC document Rhysida as ransomware used by affiliates and note similarities with Vice Society. Microsoft links Rhysida attacks to Vanilla Tempest, its name for the group also known as Vice Society. No operator or home country has been established in the sources reviewed."
reviewStatus: "draft_ai"
generatedBy: "dangermouse-bot"
generatedDate: 2026-05-09
tags:
  - "ransomware"
  - "cybercriminal"
  - "double-extortion"
  - "healthcare"
  - "government"
  - "rhysida"
sources:
  - url: "https://www.cisa.gov/sites/default/files/2025-04/aa23-319a-stopransomware-rhysida-ransomware_2.pdf"
    publisher: "FBI, CISA, and MS-ISAC"
    publisherType: "government"
    reliability: "R1"
    publicationDate: "2025-04-30"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.datenschutz-berlin.de/datenschutz/hinweise-zum-hackerangriff-auf-berlin/"
    publisher: "Berliner Beauftragte für Datenschutz und Informationsfreiheit"
    publisherType: "government"
    reliability: "R1"
    publicationDate: "2026-09-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://research.hisolutions.com/2026/09/cyberangriff-auf-das-berliner-landesnetz/"
    publisher: "HiSolutions"
    publisherType: "vendor"
    reliability: "R1"
    publicationDate: "2026-09-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/berlin-confirms-data-theft-after-rhysida-ransomware-attack-claims/"
    publisher: "BleepingComputer"
    publisherType: "media"
    reliability: "R2"
    publicationDate: "2026-08-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.microsoft.com/en-us/security/blog/2026/05/19/exposing-fox-tempest-a-malware-signing-service-operation/"
    publisher: "Microsoft"
    publisherType: "vendor"
    reliability: "R1"
    publicationDate: "2026-05-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/microsoft-revokes-over-200-certificates-to-disrupt-ransomware-campaign/"
    publisher: "SecurityWeek"
    publisherType: "media"
    reliability: "R2"
    publicationDate: "2025-10-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/port-of-seattle-says-ransomware-breach-impacts-90-000-people/"
    publisher: "BleepingComputer"
    publisherType: "media"
    reliability: "R2"
    publicationDate: "2025-04-04"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bl.uk/stories/blogs/posts/learning-lessons-from-the-cyber-attack"
    publisher: "British Library"
    publisherType: "government"
    reliability: "R1"
    publicationDate: "2024-03-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://comparitech.com/news/ransomware-roundup-november-2026"
    publisher: "Comparitech"
    publisherType: "media"
    reliability: "R2"
    publicationDate: "2026-12-02"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.berlin.de/aktuelles/10700588-958090-nach-hackerangriff-akute-gefaehrdung-fue.html"
    publisher: "Berlin.de"
    publisherType: "media"
    reliability: "R2"
    publicationDate: "2026-10-16"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

Rhysida is a ransomware group that has been active since May 2023. It steals data, encrypts systems, and threatens to publish or sell what it took. Its victims include governments, hospitals, schools, manufacturers, and technology companies.

The group was still active in the second half of 2026. In September it published data stolen from the city government of Berlin, which had refused to pay. In November Comparitech recorded new claims by the group that had not been confirmed.

Rhysida is closely tied to Vice Society, an older group known for attacks on schools and hospitals. Microsoft calls that group Vanilla Tempest and says that it now deploys Rhysida.

## Notable Campaigns

### 2026 -- Berlin City Government

Attackers copied data from Berlin's government network between August 7 and 12, 2026. Two departments were affected: the one for urban development, building, and housing, and the one for mobility, transport, climate protection, and the environment. They were cut off from the network on August 14.

Rhysida claimed the attack on August 28. It said it had 5.79 TB of data and about 1.44 million files, and asked for at least 30 Bitcoin. The mayor said the city would not pay. The group published a first set of files on September 4 and more on September 6.

Berlin's data protection authority says the files may include names, addresses, dates of birth, bank details, and copies of documents of staff, residents, and companies. As of September 11, the authority described the full extent as unclear. On October 16 the Senate Chancellery said that the acute danger was over and that no further attacks had been seen since August 13. Work on the stolen data continued.

### 2025-2026 -- Fake Microsoft Teams Installers

From June 2025 Vanilla Tempest used advertisements to lead people looking for Microsoft Teams to fake download pages. The installer there carried Oyster, a backdoor, and in some cases Rhysida followed. The files looked genuine because they had been signed through a criminal service that Microsoft calls Fox Tempest. Microsoft revoked more than 200 certificates in October 2025 and [disrupted the signing service](/incidents/fox-tempest-malware-signing-service-disruption-2026/) in May 2026.

### 2024 -- Port of Seattle

The Port of Seattle, which runs the city's airport, was attacked in August 2024 and later named Rhysida as the attacker. It refused to pay. In April 2025 it sent about 90,000 letters to people whose data was affected.

### 2023 -- British Library

The British Library was attacked in October 2023 and named Rhysida as the group responsible. Some personal data was lost. The library published a paper on what it learned.

## Technical Capabilities

**Getting in.** The joint FBI, CISA, and MS-ISAC advisory says attackers commonly used stolen credentials to sign in to VPNs. They sometimes used the Gootloader malware. For the Berlin attack, HiSolutions says that Germany's cybersecurity agency named a campaign with fake captcha pages, which trick people into running commands, as the suspected way in. That has not been confirmed as the full story.

**Inside the network.** Attackers mostly use ordinary administration tools. They move between computers with Remote Desktop, PuTTY, and PsExec, and copy the Active Directory database with `ntdsutil` to obtain passwords. AnyDesk gives them remote access. They clear Windows event logs with `wevtutil`. The advisory also lists AzCopy and Azure Storage Explorer, two tools for moving data to and from Microsoft's cloud storage.

**Encryption and extortion.** The ransomware uses a 4096-bit RSA key with the ChaCha20 algorithm and adds the `.rhysida` extension to files. It leaves a PDF ransom note named `CriticalBreachDetected`. Payment is asked for in Bitcoin.

### Defensive priorities

The first four steps come from the joint advisory. The last two are general advice based on the attacks above.

- Require phishing-resistant multifactor authentication, especially for webmail, VPN, and accounts that reach critical systems.
- Limit command-line and scripting tools to people who need them, and restrict PowerShell.
- Limit Remote Desktop to known accounts.
- Log command lines and process activity.
- Give staff one trusted place to download software, and block installers from search advertisements.
- Teach staff that no captcha page should ask them to run a command.

## Attribution

The joint advisory describes Rhysida as a service: the malware is leased to affiliates, and the ransom is shared. It also notes similarities between Vice Society and the attackers seen deploying Rhysida.

Microsoft goes further. It describes Vanilla Tempest as a group that has used several kinds of ransomware, including BlackCat, Quantum Locker, and Zeppelin, and that recently has mainly used Rhysida. Vice Society and Vanilla Tempest are therefore names for one group that uses Rhysida. They are not listed here as aliases, because other affiliates may use the same ransomware.

No operator has been named or charged in the sources reviewed, and the home country is not established.

## MITRE ATT&CK Profile

### Resource Development

T1583.008 - Acquire Infrastructure: Malvertising: Advertisements led to fake installers.

### Initial Access

T1078 - Valid Accounts: Stolen credentials were used to enter through VPNs.

### Defense Impairment

T1553.002 - Subvert Trust Controls: Code Signing: Fake installers carried fraudulent signatures.

T1685.001 - Disable or Modify Tools: Disable or Modify Windows Event Log: Event logs were cleared.

### Credential Access

T1003.003 - OS Credential Dumping: NTDS: The Active Directory database was copied.

### Lateral Movement

T1021.001 - Remote Services: Remote Desktop Protocol: Remote Desktop was used between computers.

T1021.004 - Remote Services: SSH: PuTTY was used for SSH connections.

### Command and Control

T1219 - Remote Access Tools: AnyDesk provided remote access.

### Impact

T1486 - Data Encrypted for Impact: Files were encrypted.

T1657 - Financial Theft: Victims were threatened with publication, and data was offered for sale.

## Sources & References

- [FBI, CISA, and MS-ISAC: #StopRansomware: Rhysida Ransomware](https://www.cisa.gov/sites/default/files/2025-04/aa23-319a-stopransomware-rhysida-ransomware_2.pdf) — FBI, CISA, and MS-ISAC, 2025-04-30
- [Berliner Beauftragte für Datenschutz und Informationsfreiheit: Cyberangriff auf das Landesnetz Berlin](https://www.datenschutz-berlin.de/datenschutz/hinweise-zum-hackerangriff-auf-berlin/) — Berliner Beauftragte für Datenschutz und Informationsfreiheit, 2026-09-11
- [HiSolutions: Cyberangriff auf das Berliner Landesnetz](https://research.hisolutions.com/2026/09/cyberangriff-auf-das-berliner-landesnetz/) — HiSolutions, 2026-09-10
- [BleepingComputer: Berlin confirms data theft after Rhysida ransomware attack claims](https://www.bleepingcomputer.com/news/security/berlin-confirms-data-theft-after-rhysida-ransomware-attack-claims/) — BleepingComputer, 2026-08-31
- [Microsoft: Exposing Fox Tempest: A malware-signing service operation](https://www.microsoft.com/en-us/security/blog/2026/05/19/exposing-fox-tempest-a-malware-signing-service-operation/) — Microsoft, 2026-05-19
- [SecurityWeek: Microsoft Revokes Over 200 Certificates to Disrupt Ransomware Campaign](https://www.securityweek.com/microsoft-revokes-over-200-certificates-to-disrupt-ransomware-campaign/) — SecurityWeek, 2025-10-16
- [BleepingComputer: Port of Seattle says ransomware breach impacts 90,000 people](https://www.bleepingcomputer.com/news/security/port-of-seattle-says-ransomware-breach-impacts-90-000-people/) — BleepingComputer, 2025-04-04
- [British Library: Learning lessons from the cyber-attack](https://www.bl.uk/stories/blogs/posts/learning-lessons-from-the-cyber-attack) — British Library, 2024-03-08
- [Comparitech: Ransomware roundup: November 2026](https://comparitech.com/news/ransomware-roundup-november-2026) — Comparitech, 2026-12-02
- [Berlin.de: Nach Hackerangriff: Akute Gefährdung für Verwaltung gebannt](https://www.berlin.de/aktuelles/10700588-958090-nach-hackerangriff-akute-gefaehrdung-fue.html) — Berlin.de, 2026-10-16
