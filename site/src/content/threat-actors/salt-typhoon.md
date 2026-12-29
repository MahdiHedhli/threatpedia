---
name: "Salt Typhoon"
aliases:
  - "OPERATOR PANDA"
  - "RedMike"
  - "UNC5807"
  - "GhostEmperor"
affiliation: "China (PRC state-sponsored)"
motivation: "Espionage"
status: active
country: "China"
firstSeen: "2019"
lastSeen: "2026"
targetSectors:
  - "Telecommunications"
  - "Internet Service Providers"
  - "Government"
  - "Transportation"
  - "Hospitality"
  - "Defense"
targetGeographies:
  - "United States"
  - "Canada"
  - "United Kingdom"
  - "Australia"
  - "New Zealand"
  - "Norway"
  - "Global"
tools:
  - "JumbledPath"
  - "STOWAWAY"
mitreMappings:
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "The August 2025 joint advisory lists exploited flaws in Ivanti, Palo Alto Networks, and Cisco devices."
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Cisco Talos found that access to Cisco devices came from legitimate victim logins in the incidents it investigated."
  - techniqueId: "T1059.008"
    techniqueName: "Network Device CLI"
    tactic: "Execution"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records commands and Tcl scripts run through device command lines."
  - techniqueId: "T1136.001"
    techniqueName: "Local Account"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "The joint advisory and MITRE ATT&CK describe local accounts created on network devices."
  - techniqueId: "T1098.004"
    techniqueName: "SSH Authorized Keys"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "The joint advisory and Cisco Talos describe SSH keys added to devices."
  - techniqueId: "T1602.002"
    techniqueName: "Network Device Configuration Dump"
    tactic: "Collection"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Cisco Talos describes device configurations taken to harvest credentials and network details."
  - techniqueId: "T1040"
    techniqueName: "Network Sniffing"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "The joint advisory and Cisco Talos describe packet capture on compromised devices."
  - techniqueId: "T1572"
    techniqueName: "Protocol Tunneling"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "The joint advisory describes GRE and IPsec tunnels configured on compromised devices."
attributionConfidence: A1
attributionRationale: "The FBI and CISA attributed the telecommunications intrusions to PRC-affiliated actors in November 2024. The U.S. Treasury sanctioned Sichuan Juxinhe in January 2025 for direct involvement with Salt Typhoon. A multinational advisory of August 2025 tied overlapping activity to three Chinese companies that supply China's intelligence services."
reviewStatus: "under_review"
generatedBy: "penfold-bot"
generatedDate: 2026-04-16
tags:
  - "nation-state"
  - "china"
  - "espionage"
  - "telecommunications"
  - "salt-typhoon"
sources:
  - url: "https://www.ic3.gov/CSA/2025/250827.pdf"
    publisher: "FBI"
    publisherType: government
    reliability: R1
    publicationDate: "2025-08-27"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://content.govdelivery.com/accounts/USDHSCISA/bulletins/3c1b400"
    publisher: "CISA"
    publisherType: government
    reliability: R1
    publicationDate: "2024-11-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://home.treasury.gov/news/press-releases/jy2792"
    publisher: "U.S. Department of the Treasury"
    publisherType: government
    reliability: R1
    publicationDate: "2025-01-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://attack.mitre.org/groups/G1045/"
    publisher: "MITRE ATT&CK"
    publisherType: research
    reliability: R1
    publicationDate: "2026-09-23"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://learn.microsoft.com/unified-secops/microsoft-threat-actor-naming"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://blog.talosintelligence.com/salt-typhoon-analysis/"
    publisher: "Cisco Talos"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-02-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.trendaisecurity.com/en-us/resources-insights/trendai-security-blog/earth-estries"
    publisher: "Trend Micro"
    publisherType: vendor
    reliability: R2
    publicationDate: "2024-11-25"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.eset.com/blog/en/research/you-will-always-remember-this-as-the-day-you-finally-caught-famoussparrow/"
    publisher: "ESET"
    publisherType: vendor
    reliability: R2
    publicationDate: "2025-03-26"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.pbs.org/newshour/world/chinese-hacking-campaign-hit-a-9th-u-s-telecom-firm-white-house-says"
    publisher: "PBS News"
    publisherType: media
    reliability: R2
    publicationDate: "2024-12-27"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://techcrunch.com/2024/12/31/another-us-telco-says-its-network-is-now-clear-of-china-backed-salt-typhoon-hackers"
    publisher: "TechCrunch"
    publisherType: media
    reliability: R2
    publicationDate: "2024-12-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.cybersecuritydive.com/news/att-verizon-salt-typhoon/736680/"
    publisher: "Cybersecurity Dive"
    publisherType: media
    reliability: R2
    publicationDate: "2025-01-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://techcrunch.com/2025/02/13/chinas-salt-typhoon-hackers-continue-to-breach-telecom-firms-despite-us-sanctions"
    publisher: "TechCrunch"
    publisherType: media
    reliability: R2
    publicationDate: "2025-02-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.nbcnews.com/tech/security/china-used-three-private-companies-hack-global-telecoms-us-says-rcna227543"
    publisher: "NBC News"
    publisherType: media
    reliability: R2
    publicationDate: "2025-08-27"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.yahoo.com/news/articles/china-hacked-email-systems-us-004733350.html"
    publisher: "Reuters"
    publisherType: media
    reliability: R2
    publicationDate: "2026-01-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.cpomagazine.com/cyber-security/fbi-surveillance-system-security-breach-declared-a-major-cyber-incident/"
    publisher: "CPO Magazine"
    publisherType: media
    reliability: R3
    publicationDate: "2026-04-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://therecord.media/norawy-intelligence-discloses-salt-typhoon-attacks"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-02-06"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

Salt Typhoon is Microsoft's name for a Chinese state-backed espionage group that breaks into telephone and internet companies. The U.S. Treasury and MITRE ATT&CK say it has been active since at least 2019.

In November 2024, the FBI and CISA said PRC-affiliated actors had stolen customer call records from several telecommunications companies. The actors had also reached the private communications of a small number of people, mostly in government or politics, and copied some information about court-ordered law enforcement requests. By late December 2024 the White House counted nine U.S. telecommunications victims.

The activity is much wider than the United States. In August 2025, the FBI told NBC News that the group had hacked more than 200 companies in 80 countries. Norway's security service reported compromised network devices there in February 2026.

## Notable Campaigns

### 2024 — U.S. Telecommunications Companies

AT&T and Verizon confirmed that they were affected, and both said a small number of high-profile customers had their communications accessed. In January 2025, AT&T said it no longer detected nation-state activity in its networks, and Verizon said it had contained the incident. Lumen said an outside forensic review confirmed that the intruders were gone and that it had no evidence of access to customer data. T-Mobile said it removed attackers resembling Salt Typhoon before they did major harm.

### December 2024-January 2025 — Unpatched Cisco Devices

Recorded Future, which calls the group RedMike, saw five more telecommunications firms breached through unpatched Cisco IOS XE devices. The victims included a U.S. internet provider, a U.S. affiliate of a British telecommunications company, and firms in Italy, South Africa, and Thailand. The group tried to compromise more than 1,000 Cisco devices worldwide.

### 2025 — U.S. House Committee Staff

The Financial Times reported in January 2026 that Salt Typhoon had compromised email systems used by staff of the House China committee and of the foreign affairs, intelligence, and armed services panels. The intrusions were detected in December 2025. Reuters could not verify the report, and China's embassy called it unfounded speculation.

### 2026 — Norway

Norway's Police Security Service (PST) said in February 2026 that the group had exploited vulnerable network devices at Norwegian organizations.

## Technical Capabilities

**First access.** The August 2025 joint advisory lists these known flaws and says no zero-day exploitation had been observed at that time:

- CVE-2024-21887 in Ivanti Connect Secure and Policy Secure, often chained with CVE-2023-46805
- CVE-2024-3400 in Palo Alto Networks PAN-OS GlobalProtect
- CVE-2023-20198 and CVE-2023-20273 in the Cisco IOS XE web interface
- CVE-2018-0171 in Cisco Smart Install

Cisco Talos, which studied the U.S. telecommunications intrusions, found that access to Cisco devices came from legitimate victim logins. It saw likely abuse of a Cisco flaw, CVE-2018-0171, in only one case.

**Staying in.** The group changes access control lists, creates local accounts, adds SSH keys, opens SSH on unusual ports, and runs tools in the Guest Shell container on Cisco devices. In one case that Talos examined, the access lasted more than three years.

**Collection and theft.** The group captures packets on routers, including TACACS+ and RADIUS login traffic, and copies device configurations to harvest credentials. Data leaves through GRE or IPsec tunnels. **JumbledPath**, a custom Go program found by Talos, captures packets on a remote Cisco device through a chain of jump hosts and tries to clear logs along the way.

**Defense.** The joint advisory and Talos recommend the following:

- Patch edge devices, starting with the flaws listed above, and retire equipment that can't be patched.
- Turn off Cisco Smart Install, and Guest Shell where it isn't needed.
- Keep device management on a separate network, and use only SNMPv3, SSHv2, and HTTPS.
- Compare configurations, access lists, routes, and local accounts with an approved copy stored off the device.
- Send logs to a central server, and alert on packet capture or mirroring that no one approved.

## Attribution

On January 17, 2025, the U.S. Treasury sanctioned Sichuan Juxinhe Network Technology for direct involvement with Salt Typhoon. It said China's Ministry of State Security has strong ties to several hacking companies, including this one.

The August 2025 advisory, issued by U.S. agencies and foreign partners, named Sichuan Juxinhe, Beijing Huanyu Tianqiong Information Technology, and Sichuan Zhixin Ruijie Network Technology. China has denied involvement in overseas hacking.

**Names.** The advisory says the activity partly overlaps with what companies call Salt Typhoon, OPERATOR PANDA, RedMike, UNC5807, and GhostEmperor, and warns that the names may not match one to one. Microsoft's own list gives OPERATOR PANDA, GhostEmperor, and FamousSparrow as other names for Salt Typhoon. Trend Micro treats its Earth Estries group as the same as Salt Typhoon, FamousSparrow, GhostEmperor, and UNC2286, but said in November 2024 that it lacked enough evidence to tie Earth Estries to the Salt Typhoon attack then in the news. ESET tracks FamousSparrow and GhostEmperor as two separate groups.

**FBI network breach in 2026.** The FBI declared a breach of one of its unclassified networks a major incident in 2026. The Wall Street Journal reported that investigators suspected hackers tied to the Chinese government, and some coverage compared the methods with Salt Typhoon's. No official attribution to the group was found as of December 24, 2026.

## MITRE ATT&CK Profile

**Initial Access**: Known flaws in network edge devices (T1190) and stolen logins (T1078).

**Execution**: Commands and scripts on device command lines (T1059.008).

**Persistence**: New local accounts (T1136.001) and SSH keys (T1098.004).

**Credential Access and Collection**: Packet capture (T1040) and copied device configurations (T1602.002).

**Command and Control**: GRE and IPsec tunnels (T1572).

On December 24, 2026, the entries for the Demodex rootkit, adversary-in-the-middle interception, firmware implants, and zero-day exploitation were removed. The sources checked don't tie them to the telecommunications intrusions, and the joint advisory says no zero-day use had been observed.

## Sources & References

- [FBI: Countering Chinese State-Sponsored Actors Compromise of Networks Worldwide to Feed Global Espionage System](https://www.ic3.gov/CSA/2025/250827.pdf) — FBI, 2025-08-27
- [CISA: Joint Statement from FBI and CISA on the People's Republic of China (PRC) Targeting of Commercial Telecommunications Infrastructure](https://content.govdelivery.com/accounts/USDHSCISA/bulletins/3c1b400) — CISA, 2024-11-13
- [U.S. Department of the Treasury: Treasury Sanctions Company Associated with Salt Typhoon and Hacker Associated with Treasury Compromise](https://home.treasury.gov/news/press-releases/jy2792) — U.S. Department of the Treasury, 2025-01-17
- [MITRE ATT&CK: Salt Typhoon](https://attack.mitre.org/groups/G1045/) — MITRE ATT&CK, 2026-09-23
- [Microsoft: How Microsoft names threat actors](https://learn.microsoft.com/unified-secops/microsoft-threat-actor-naming) — Microsoft, 2026-11-12
- [Cisco Talos: Weathering the storm: In the midst of a Typhoon](https://blog.talosintelligence.com/salt-typhoon-analysis/) — Cisco Talos, 2025-02-20
- [Trend Micro: Game of Emperor: Unveiling Long Term Earth Estries Cyber Intrusions](https://www.trendaisecurity.com/en-us/resources-insights/trendai-security-blog/earth-estries) — Trend Micro, 2024-11-25
- [ESET: You will always remember this as the day you finally caught FamousSparrow](https://www.eset.com/blog/en/research/you-will-always-remember-this-as-the-day-you-finally-caught-famoussparrow/) — ESET, 2025-03-26
- [PBS News: Chinese hacking campaign hit a 9th U.S. telecom firm, White House says](https://www.pbs.org/newshour/world/chinese-hacking-campaign-hit-a-9th-u-s-telecom-firm-white-house-says) — PBS News, 2024-12-27
- [TechCrunch: US telco Lumen says its network is now clear of China's Salt Typhoon hackers](https://techcrunch.com/2024/12/31/another-us-telco-says-its-network-is-now-clear-of-china-backed-salt-typhoon-hackers) — TechCrunch, 2024-12-31
- [Cybersecurity Dive: AT&T, Verizon say they evicted Salt Typhoon from their networks](https://www.cybersecuritydive.com/news/att-verizon-salt-typhoon/736680/) — Cybersecurity Dive, 2025-01-07
- [TechCrunch: China's Salt Typhoon hackers continue to breach telecom firms despite US sanctions](https://techcrunch.com/2025/02/13/chinas-salt-typhoon-hackers-continue-to-breach-telecom-firms-despite-us-sanctions) — TechCrunch, 2025-02-13
- [NBC News: China used three private companies to hack global telecoms, U.S. says](https://www.nbcnews.com/tech/security/china-used-three-private-companies-hack-global-telecoms-us-says-rcna227543) — NBC News, 2025-08-27
- [Reuters: China hacked email systems of US congressional committee staffers, FT reports](https://www.yahoo.com/news/articles/china-hacked-email-systems-us-004733350.html) — Reuters, 2026-01-07
- [CPO Magazine: FBI Surveillance System Security Breach Declared a Major Cyber Incident](https://www.cpomagazine.com/cyber-security/fbi-surveillance-system-security-breach-declared-a-major-cyber-incident/) — CPO Magazine, 2026-04-10
- [The Record: Norwegian intelligence discloses country hit by Salt Typhoon campaign](https://therecord.media/norawy-intelligence-discloses-salt-typhoon-attacks) — The Record, 2026-02-06
