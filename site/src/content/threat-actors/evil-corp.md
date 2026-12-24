---
name: "Evil Corp"
aliases:
  - "Indrik Spider"
  - "UNC2165"
  - "Manatee Tempest"
  - "DEV-0243"
affiliation: "Cybercriminal (Russian)"
motivation: "Financial"
status: active
country: "Russia"
firstSeen: "2014"
lastSeen: "2026"
targetSectors:
  - "Financial Services"
  - "Government"
  - "Healthcare"
  - "Critical Infrastructure"
targetGeographies:
  - "Global"
  - "United States"
  - "Europe"
tools:
  - "Dridex"
  - "BitPaymer"
  - "WastedLocker"
  - "Hades"
  - "PhoenixLocker"
  - "PayloadBIN"
  - "Macaw Locker"
  - "LockBit (affiliate)"
  - "SocGholish (FakeUpdates)"
  - "Cobalt Strike"
mitreMappings:
  - techniqueId: "T1486"
    techniqueName: "Data Encrypted for Impact"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "A U.S. indictment alleges BitPaymer attacks from at least June 2017, and MITRE ATT&CK records file encryption with BitPaymer."
  - techniqueId: "T1189"
    techniqueName: "Drive-by Compromise"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Mandiant says UNC2165 gained access primarily through FakeUpdates, which shows fake browser updates on compromised websites."
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE ATT&CK records valid accounts used for initial access and lateral movement."
  - techniqueId: "T1558.003"
    techniqueName: "Kerberoasting"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Mandiant and MITRE ATT&CK record Kerberoasting to obtain credentials."
  - techniqueId: "T1021.001"
    techniqueName: "Remote Desktop Protocol"
    tactic: "Lateral Movement"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Mandiant and MITRE ATT&CK record movement between systems over Remote Desktop Protocol."
  - techniqueId: "T1685"
    techniqueName: "Disable or Modify Tools"
    tactic: "Defense Impairment"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE ATT&CK records the group disabling Windows Defender and removing security products."
  - techniqueId: "T1567.002"
    techniqueName: "Exfiltration to Cloud Storage"
    tactic: "Exfiltration"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Mandiant and MITRE ATT&CK record Rclone and MEGASync used to copy data out before encryption."
attributionConfidence: A1
attributionRationale: "U.S. prosecutors charged Maksim Yakubets and Igor Turashev in 2019 and Aleksandr Ryzhenkov in 2024. The U.S. and UK have sanctioned members, and both say Yakubets or the group had ties to Russian intelligence services. None of the three is reported arrested, and the charges have not been tried."
reviewStatus: "under_review"
generatedBy: "penfold-bot"
generatedDate: 2026-04-16
tags:
  - "cybercriminal"
  - "russia"
  - "ransomware"
  - "evil-corp"
  - "banking-trojan"
  - "dridex"
sources:
  - url: "https://www.justice.gov/opa/pr/russian-national-charged-decade-long-series-hacking-and-bank-fraud-offenses-resulting-tens"
    publisher: "U.S. Department of Justice"
    publisherType: "government"
    reliability: "R1"
    publicationDate: "2019-12-05"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://home.treasury.gov/news/press-releases/sm845"
    publisher: "U.S. Department of the Treasury"
    publisherType: "government"
    reliability: "R1"
    publicationDate: "2019-12-05"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/opa/pr/russian-national-indicted-series-ransomware-attacks"
    publisher: "U.S. Department of Justice"
    publisherType: "government"
    reliability: "R1"
    publicationDate: "2024-10-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://nca-newsroom.prgloo.com/news/further-members-of-evil-corp-cyber-crime-group-exposed-one-unmasked-as-lockbit-affiliate"
    publisher: "UK National Crime Agency"
    publisherType: "government"
    reliability: "R1"
    publicationDate: "2024-10-02"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.politie.nl/en/news/2026/june/18/international-law-enforcement-initiate-hunt-on-malware-group-socgholish.html"
    publisher: "Dutch National Police"
    publisherType: "government"
    reliability: "R1"
    publicationDate: "2026-06-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cyberscoop.com/socgholish-malware-botnet-takedown-evilcorp/"
    publisher: "CyberScoop"
    publisherType: "media"
    reliability: "R2"
    publicationDate: "2026-06-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/unc2165-shifts-to-evade-sanctions"
    publisher: "Mandiant"
    publisherType: "vendor"
    reliability: "R1"
    publicationDate: "2022-06-02"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://attack.mitre.org/groups/G0119/"
    publisher: "MITRE ATT&CK"
    publisherType: "research"
    reliability: "R1"
    publicationDate: "2026-07-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/garmin-outage-caused-by-confirmed-wastedlocker-ransomware-attack/"
    publisher: "BleepingComputer"
    publisherType: "media"
    reliability: "R2"
    publicationDate: "2020-07-24"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

Evil Corp is a Russia-based cybercrime group, active since at least 2014, that U.S. authorities say is led by Maksim Yakubets. It built the Dridex banking malware, which the U.S. Treasury links to more than $100 million in theft from customers of about 300 financial institutions in over 40 countries. By 2017 it had moved into ransomware. The UK National Crime Agency (NCA) says it has extorted at least $300 million from victims worldwide.

After U.S. sanctions in December 2019 the group kept changing the names of its ransomware and later used ransomware run by other gangs. The NCA said in October 2024 that the harm attributed to the group had fallen sharply, but that it was still following former members' activity. In June 2026 police took down servers behind SocGholish, a malware network they link to Evil Corp. No arrest of a charged leader was found as of December 24, 2026.

## Notable Campaigns

### From 2014: Dridex

Dridex, also called Bugat and Cridex, stole online banking credentials from infected computers. Yakubets is separately charged in Nebraska over the earlier Zeus malware. U.S. prosecutors put Zeus losses at about $70 million.

### From 2017: BitPaymer

A U.S. indictment alleges that from at least June 2017 Aleksandr Ryzhenkov and others broke into networks in Texas and across the United States, encrypted files with BitPaymer and demanded ransoms.

### July 2020: Garmin

BleepingComputer confirmed that WastedLocker caused the Garmin outage through a company employee, a source close to the response and a matching malware sample. One source said the demand was $10 million, a figure the outlet could not verify. It later reported, also from sources, that Garmin paid. The company did not confirm that on the pages reviewed.

### 2021 to 2022: New names, then LockBit

SentinelOne, cited by Mandiant, assessed with high confidence that WastedLocker, Hades, PhoenixLocker, PayloadBIN and Macaw came from the same developers. In June 2022 Mandiant reported that UNC2165, a group with many overlaps with Evil Corp, had moved to [LockBit](/threat-actors/lockbit/), probably to make attribution harder and avoid sanctions. The NCA later named Ryzhenkov as a LockBit affiliate.

### June 2026: SocGholish disruption

On June 18, 2026, police in the Netherlands, the United States, Canada and Germany, supported by Europol, announced action against SocGholish, also known as FakeUpdates. They took down 106 servers and domains and cleaned 14,971 websites. No arrests were announced.

## Technical Capabilities

Mandiant found that UNC2165 got in primarily through FakeUpdates, which shows visitors to a hacked website a false browser update. Stolen credentials were used less often. The next stage was usually Cobalt Strike, which the attackers also used to move around and stay in the network.

They gathered credentials with Mimikatz and Kerberoasting, and took secrets from KeePass and Thycotic Secret Server. Advanced Port Scanner, Lansweeper and VMware vCenter helped them map the environment. Rclone and MEGASync copied data out. Scripts then stopped Windows Defender, cleared event logs and launched the ransomware through PsExec or Windows Management Instrumentation.

## Attribution

Charges are allegations. Status is as of the latest official statement found on December 24, 2026.

| Person | Alleged role | Status |
|---|---|---|
| Maksim Yakubets | Leader | Russian national. Charged in Pittsburgh and Nebraska, December 2019; sanctioned. Reward of up to $5 million. No arrest found. |
| Igor Turashev | Administrator for Yakubets with control over Dridex | Russian national. Charged in Pittsburgh, December 2019; sanctioned. No arrest found. |
| Aleksandr Ryzhenkov | Described by the NCA as Yakubets' right-hand man; alleged BitPaymer attacker and LockBit affiliate | Russian national. Indictment announced October 1, 2024; sanctioned. Believed to be in Russia. |

The Treasury says Yakubets was working for Russia's Federal Security Service (FSB) as of 2017. The NCA says Russian intelligence services tasked Evil Corp with cyberattacks and espionage against NATO allies before 2019. It names Eduard Benderskiy, a former senior FSB official and Yakubets' father-in-law, as a main link to those services. The NCA says he used his influence to protect the group after the 2019 sanctions. In October 2024 the UK sanctioned 16 people linked to Evil Corp, nine of whom the United States had already sanctioned in 2019.

## MITRE ATT&CK Profile

- **T1189, Drive-by Compromise:** Fake browser updates on compromised websites.
- **T1078, Valid Accounts:** Used for entry and for movement inside networks.
- **T1558.003, Kerberoasting:** Used to obtain credentials.
- **T1021.001, Remote Desktop Protocol:** Used for lateral movement.
- **T1685, Disable or Modify Tools:** Windows Defender and other security products disabled.
- **T1567.002, Exfiltration to Cloud Storage:** Rclone and MEGASync.
- **T1486, Data Encrypted for Impact:** BitPaymer, WastedLocker, Hades and LockBit.

## Sources & References

- [U.S. Department of Justice: Russian National Charged with Decade-Long Series of Hacking and Bank Fraud Offenses Resulting in Tens of Millions in Losses](https://www.justice.gov/opa/pr/russian-national-charged-decade-long-series-hacking-and-bank-fraud-offenses-resulting-tens) — U.S. Department of Justice, 2019-12-05
- [U.S. Department of the Treasury: Treasury Sanctions Evil Corp, the Russia-Based Cybercriminal Group Behind Dridex Malware](https://home.treasury.gov/news/press-releases/sm845) — U.S. Department of the Treasury, 2019-12-05
- [U.S. Department of Justice: Russian National Indicted for Series of Ransomware Attacks](https://www.justice.gov/opa/pr/russian-national-indicted-series-ransomware-attacks) — U.S. Department of Justice, 2024-10-01
- [UK National Crime Agency: Further members of Evil Corp cyber crime group exposed, one unmasked as LockBit affiliate](https://nca-newsroom.prgloo.com/news/further-members-of-evil-corp-cyber-crime-group-exposed-one-unmasked-as-lockbit-affiliate) — UK National Crime Agency, 2024-10-02
- [Dutch National Police: International law enforcement initiate hunt on malware group SocGholish](https://www.politie.nl/en/news/2026/june/18/international-law-enforcement-initiate-hunt-on-malware-group-socgholish.html) — Dutch National Police, 2026-06-18
- [CyberScoop: Authorities disrupt Evil Corp’s SocGholish botnet](https://cyberscoop.com/socgholish-malware-botnet-takedown-evilcorp/) — CyberScoop, 2026-06-18
- [Mandiant: To HADES and Back: UNC2165 Shifts to LOCKBIT to Evade Sanctions](https://cloud.google.com/blog/topics/threat-intelligence/unc2165-shifts-to-evade-sanctions) — Mandiant, 2022-06-02
- [MITRE ATT&CK: Indrik Spider, Group G0119](https://attack.mitre.org/groups/G0119/) — MITRE ATT&CK, 2026-07-31
- [BleepingComputer: Garmin outage caused by confirmed WastedLocker ransomware attack](https://www.bleepingcomputer.com/news/security/garmin-outage-caused-by-confirmed-wastedlocker-ransomware-attack/) — BleepingComputer, 2020-07-24
