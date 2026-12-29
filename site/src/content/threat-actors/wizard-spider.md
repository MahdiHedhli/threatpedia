---
name: "Wizard Spider"
aliases:
  - "GRIM SPIDER"
  - "TEMP.MixMaster"
  - "GOLD BLACKBURN"
  - "ITG23"
  - "Periwinkle Tempest"
affiliation: "Cybercriminal (Russian)"
motivation: "Financial"
status: inactive
country: "Russia"
firstSeen: "2016"
lastSeen: "2022"
targetSectors:
  - "Healthcare"
  - "Government"
  - "Education"
  - "Financial Services"
  - "Manufacturing"
targetGeographies:
  - "Global"
  - "United States"
  - "Europe"
tools:
  - "TrickBot"
  - "Ryuk"
  - "Conti"
  - "Diavol"
  - "BazarLoader"
  - "Anchor"
  - "Cobalt Strike"
mitreMappings:
  - techniqueId: "T1566.001"
    techniqueName: "Spearphishing Attachment"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE lists malicious attachments among the group's ways in."
  - techniqueId: "T1059.001"
    techniqueName: "PowerShell"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE lists PowerShell among the group's methods."
  - techniqueId: "T1055.001"
    techniqueName: "Dynamic-link Library Injection"
    tactic: "Privilege Escalation"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE lists DLL injection among the group's methods."
  - techniqueId: "T1685"
    techniqueName: "Disable or Modify Tools"
    tactic: "Defense Impairment"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE lists the disabling of security tools."
  - techniqueId: "T1003.003"
    techniqueName: "NTDS"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE lists theft of the Active Directory database."
  - techniqueId: "T1486"
    techniqueName: "Data Encrypted for Impact"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "U.S. prosecutors describe Ryuk and Conti attacks that encrypted victims' networks. Germany's federal police link both to the group."
  - techniqueId: "T1490"
    techniqueName: "Inhibit System Recovery"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE lists the removal of recovery options before encryption."
attributionConfidence: A1
attributionRationale: "The United States, the United Kingdom, and the European Union have sanctioned named members, and U.S. courts have convicted several people who worked on Trickbot, Ryuk, or Conti. Germany's federal police say Trickbot and Wizard Spider are the same group. Charges against the suspected leaders have not been tested in court."
reviewStatus: "under_review"
generatedBy: "penfold-bot"
generatedDate: 2026-04-16
tags:
  - "cybercriminal"
  - "russia"
  - "ransomware"
  - "wizard-spider"
  - "trickbot"
  - "conti"
  - "ryuk"
sources:
  - url: "https://attack.mitre.org/groups/G0102/"
    publisher: "MITRE ATT&CK"
    publisherType: "research"
    reliability: "R1"
    publicationDate: "2026-07-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://home.treasury.gov/news/press-releases/jy1256"
    publisher: "U.S. Department of the Treasury"
    publisherType: "government"
    reliability: "R1"
    publicationDate: "2023-02-09"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://home.treasury.gov/news/press-releases/jy1714"
    publisher: "U.S. Department of the Treasury"
    publisherType: "government"
    reliability: "R1"
    publicationDate: "2023-09-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/opa/pr/multiple-foreign-nationals-charged-connection-trickbot-malware-and-conti-ransomware"
    publisher: "U.S. Department of Justice"
    publisherType: "government"
    reliability: "R1"
    publicationDate: "2023-09-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/archives/opa/pr/russian-national-sentenced-involvement-development-and-deployment-trickbot-malware"
    publisher: "U.S. Department of Justice"
    publisherType: "government"
    reliability: "R1"
    publicationDate: "2024-01-25"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/opa/pr/ukrainian-national-pleads-guilty-wire-fraud-conspiracy-connection-conti-ransomware"
    publisher: "U.S. Department of Justice"
    publisherType: "government"
    reliability: "R1"
    publicationDate: "2026-06-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/usao-or/pr/armenian-national-extradited-united-states-sentenced-federal-prison-ransomware-extortion"
    publisher: "U.S. Department of Justice"
    publisherType: "government"
    reliability: "R1"
    publicationDate: "2026-09-22"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/opa/pr/ukrainian-national-sentenced-four-years-prison-wire-fraud-conspiracy-connection-conti"
    publisher: "U.S. Department of Justice"
    publisherType: "government"
    reliability: "R1"
    publicationDate: "2026-09-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/usao-mdtn/conti-ransomware-2"
    publisher: "U.S. Department of Justice"
    publisherType: "government"
    reliability: "R1"
    publicationDate: "2026-11-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/opa/pr/us-and-foreign-partners-disrupt-one-worlds-largest-ransomware-networks"
    publisher: "U.S. Department of Justice"
    publisherType: "government"
    reliability: "R1"
    publicationDate: "2026-12-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.boe.es/doue/2026/1713/L00001-00013.pdf"
    publisher: "Council of the European Union"
    publisherType: "government"
    reliability: "R1"
    publicationDate: "2026-07-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/germany-doxxes-conti-ransomware-and-trickbot-ring-leader/"
    publisher: "BleepingComputer"
    publisherType: "media"
    reliability: "R2"
    publicationDate: "2025-05-30"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/conti-ransomware-shuts-down-operation-rebrands-into-smaller-units/"
    publisher: "BleepingComputer"
    publisherType: "media"
    reliability: "R2"
    publicationDate: "2022-05-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/costa-rica-declares-national-emergency-after-conti-ransomware-attacks/"
    publisher: "BleepingComputer"
    publisherType: "media"
    reliability: "R2"
    publicationDate: "2022-05-09"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://learn.microsoft.com/unified-secops/microsoft-threat-actor-naming"
    publisher: "Microsoft"
    publisherType: "vendor"
    reliability: "R1"
    publicationDate: "2026-11-12"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

Wizard Spider is a name for the Russia-based criminal group behind the TrickBot malware and the Ryuk and [Conti](/threat-actors/conti/) ransomware. It was active from at least 2016. Germany's federal police say that the group, which they call Trickbot, had more than 100 members at times and was organized like a business.

The group no longer operates under these names. Internal chats leaked in 2022, and Conti closed in May of that year. Many members moved to other ransomware groups, so their activity did not end with the brand.

Legal action has continued. The suspected leader, known as "Stern," was named by German police in 2025 and sanctioned by the European Union in July 2026. Two people were sentenced in the United States in September 2026, one over Conti and one over Ryuk.

## Notable Campaigns

### 2020-2022 -- Conti

Conti replaced Ryuk in 2020. The FBI estimated that by January 2022 its victims had paid at least $150 million. The U.S. Justice Department has put the number of victims at more than 900 in one release and more than 1,000 in a later one.

One of the attacks hit the California hospital operator Scripps Health on May 1, 2021. In the spring of 2022 Conti attacked the government of Costa Rica and asked the finance ministry for $10 million, a demand it later raised in public to $20 million. The government refused to pay, and President Rodrigo Chaves declared a national emergency on May 8. The security company Advanced Intel later said that Conti, which was about to close, had wanted publicity more than money.

### 2018-2020 -- Ryuk

The group used Ryuk against companies, hospitals, and public bodies. In 2020, during the COVID-19 pandemic, it attacked hospitals across the United States. In one case ransomware disrupted three medical facilities in Minnesota, and ambulances had to be sent elsewhere.

### 2016-2022 -- TrickBot

Researchers identified TrickBot in 2016. It grew out of the Dyre banking trojan and became a set of modules that criminals used to steal credentials, explore networks, and deliver ransomware. German police say that the group infected several hundred thousand computers worldwide. The Justice Department says TrickBot was taken down in 2022.

## Technical Capabilities

**Access.** Attacks usually began with phishing emails that delivered TrickBot or BazarLoader. These gave the group a foothold and information about the network.

**Inside the network.** MITRE lists Cobalt Strike, PowerShell, AdFind, BloodHound, and Mimikatz among its tools. The group stole the Active Directory database, used Remote Desktop and Windows file shares to move around, and turned off security products.

**Ransomware.** Ryuk and later Conti were deployed across the network after recovery options had been removed. The group is also linked to the Diavol ransomware. Conti attacks usually included data theft and threats to publish.

**Organization.** Sanctions notices describe managers, coders, testers, and staff for hiring, finance, and infrastructure.

### Defensive priorities

These are general steps that apply to the groups that former members joined.

- Treat a loader or banking trojan on one computer as an early stage of ransomware.
- Protect domain controllers, and alert on copies of the Active Directory database.
- Require multifactor authentication for remote and administrator access.
- Keep offline backups and test restoring them.

## Attribution

**Names.** MITRE lists several other names, among them GRIM SPIDER and GOLD BLACKBURN. Microsoft uses Periwinkle Tempest for the group. MITRE also includes [FIN12](/threat-actors/fin12/), UNC1878, and Pistachio Tempest. Microsoft lists Pistachio Tempest separately, and France's cybersecurity agency treats all three as one separate group that used Ryuk and Conti. They are therefore covered on the FIN12 page and not given here as aliases.

**Links to the Russian state.** The U.S. Treasury said in 2023 that members were associated with Russian intelligence services and that some of the group's work in 2020 matched Russian state goals. This does not show that the state directed its ransomware attacks.

**Where members went.** BleepingComputer reports that former members joined or formed groups including Royal, Black Basta, Karakurt, and Silent Ransom. In December 2026 the U.S. Justice Department announced an operation against [Akira](/threat-actors/akira-ransomware/), which it said court documents describe as led by former Conti leaders in Russia. It did not name them.

**Legal cases.** The status below is as of December 24, 2026. People who have been charged but not convicted are presumed innocent.

| Person or group | Status |
|---|---|
| Vitaly Kovalev, Russian | Sanctioned by the United States and United Kingdom in February 2023. A U.S. indictment charges Kovalev with bank fraud conspiracy over intrusions in 2009 and 2010, before TrickBot existed. German police named Kovalev in May 2025 as "Stern" and as the suspected founder. An Interpol notice was issued. The European Union added its own sanctions on July 13, 2026, and called Kovalev a senior figure in Trickbot and Conti. Believed to be in Russia. |
| 17 other people | Six were sanctioned with Kovalev in February 2023 and 11 more in September 2023 by the United States and United Kingdom. |
| Nine Russian nationals | Charged in Ohio over TrickBot in indictments unsealed in September 2023. Four of them, Maksim Galochkin, Maksim Rudenskiy, Mikhail Tsarev, and Andrey Zhuykov, are also charged in Tennessee over Conti. Galochkin is also charged in California over the Scripps Health attack. The Justice Department's page on the Tennessee case, updated in November 2026, shows no arrest or trial of the four. |
| Oleksii Lytvynenko, Ukrainian | Extradited from Ireland. Pleaded guilty over Conti in June 2026 and was sentenced on September 10, 2026, to four years. A restitution order followed on November 9. |
| Karen Vardanyan, Armenian | Extradited from Ukraine and pleaded guilty over Ryuk attacks from 2019 to 2020. Sentenced in September 2026 to 24 months and ordered to repay about $1.2 million. |
| Vladimir Dunaev, Russian | Extradited from South Korea. Sentenced in January 2024 to five years and four months for work on TrickBot. |
| Alla Witte, Latvian | Sentenced to two years and eight months for work on TrickBot. |

The U.S. releases on Lytvynenko and Vardanyan do not use the name Wizard Spider. They are listed because their cases concern the group's ransomware.

On December 24, 2026, this page removed a range of Ryuk ransom demands and an estimate of one million infected computers, because no source checked supports them.

## MITRE ATT&CK Profile

### Initial Access

T1566.001 - Phishing: Spearphishing Attachment: Emails carried malicious attachments.

### Execution

T1059.001 - Command and Scripting Interpreter: PowerShell: PowerShell was used to run tools on victims' computers.

### Privilege Escalation

T1055.001 - Process Injection: Dynamic-link Library Injection: Malicious code was run inside other processes.

### Defense Impairment

T1685 - Disable or Modify Tools: Security products were turned off.

### Credential Access

T1003.003 - OS Credential Dumping: NTDS: The Active Directory database was stolen.

### Impact

T1486 - Data Encrypted for Impact: Ryuk and Conti encrypted victims' networks.

T1490 - Inhibit System Recovery: Recovery options were removed before encryption.

## Sources & References

- [MITRE ATT&CK: Wizard Spider](https://attack.mitre.org/groups/G0102/) — MITRE ATT&CK, 2026-07-31
- [U.S. Department of the Treasury: United States and United Kingdom Sanction Members of Russia-Based Trickbot Cybercrime Gang](https://home.treasury.gov/news/press-releases/jy1256) — U.S. Department of the Treasury, 2023-02-09
- [U.S. Department of the Treasury: United States and United Kingdom Sanction Additional Members of the Russia-Based Trickbot Cybercrime Gang](https://home.treasury.gov/news/press-releases/jy1714) — U.S. Department of the Treasury, 2023-09-07
- [U.S. Department of Justice: Multiple Foreign Nationals Charged in Connection with Trickbot Malware and Conti Ransomware Conspiracies](https://www.justice.gov/opa/pr/multiple-foreign-nationals-charged-connection-trickbot-malware-and-conti-ransomware) — U.S. Department of Justice, 2023-09-07
- [U.S. Department of Justice: Russian National Sentenced for Involvement in Development and Deployment of Trickbot Malware](https://www.justice.gov/archives/opa/pr/russian-national-sentenced-involvement-development-and-deployment-trickbot-malware) — U.S. Department of Justice, 2024-01-25
- [U.S. Department of Justice: Ukrainian National Pleads Guilty to Wire Fraud Conspiracy in Connection with Conti Ransomware](https://www.justice.gov/opa/pr/ukrainian-national-pleads-guilty-wire-fraud-conspiracy-connection-conti-ransomware) — U.S. Department of Justice, 2026-06-12
- [U.S. Department of Justice: Armenian National Extradited to the United States Sentenced to Federal Prison for Ransomware Extortion Scheme](https://www.justice.gov/usao-or/pr/armenian-national-extradited-united-states-sentenced-federal-prison-ransomware-extortion) — U.S. Department of Justice, 2026-09-22
- [U.S. Department of Justice: Ukrainian National Sentenced to Four Years in Prison for Wire Fraud Conspiracy in Connection with Conti Ransomware](https://www.justice.gov/opa/pr/ukrainian-national-sentenced-four-years-prison-wire-fraud-conspiracy-connection-conti) — U.S. Department of Justice, 2026-09-10
- [U.S. Department of Justice: Conti Ransomware (case page, Middle District of Tennessee)](https://www.justice.gov/usao-mdtn/conti-ransomware-2) — U.S. Department of Justice, 2026-11-16
- [U.S. Department of Justice: U.S. and Foreign Partners Disrupt One of the World's Largest Ransomware Networks](https://www.justice.gov/opa/pr/us-and-foreign-partners-disrupt-one-worlds-largest-ransomware-networks) — U.S. Department of Justice, 2026-12-14
- [Council of the European Union: Decision (CFSP) 2026/1713 amending the cyber sanctions list (Spanish text)](https://www.boe.es/doue/2026/1713/L00001-00013.pdf) — Council of the European Union, 2026-07-13
- [BleepingComputer: Germany doxxes Conti ransomware and TrickBot ring leader](https://www.bleepingcomputer.com/news/security/germany-doxxes-conti-ransomware-and-trickbot-ring-leader/) — BleepingComputer, 2025-05-30
- [BleepingComputer: Conti ransomware shuts down operation, rebrands into smaller units](https://www.bleepingcomputer.com/news/security/conti-ransomware-shuts-down-operation-rebrands-into-smaller-units/) — BleepingComputer, 2022-05-19
- [BleepingComputer: Costa Rica declares national emergency after Conti ransomware attacks](https://www.bleepingcomputer.com/news/security/costa-rica-declares-national-emergency-after-conti-ransomware-attacks/) — BleepingComputer, 2022-05-09
- [Microsoft: How Microsoft names threat actors](https://learn.microsoft.com/unified-secops/microsoft-threat-actor-naming) — Microsoft, 2026-11-12
