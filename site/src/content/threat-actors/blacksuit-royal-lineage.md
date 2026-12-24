---
name: "BlackSuit"
aliases:
  - "Royal"
  - "Zeon"
  - "Ignoble Scorpius"
  - "Chaos"
affiliation: "Suspected former Conti ransomware members"
motivation: "Financial"
status: "unknown"
country: "Unknown"
firstSeen: "2022"
lastSeen: "2026"
targetSectors:
  - "Commercial Facilities"
  - "Healthcare"
  - "Government"
  - "Critical Manufacturing"
  - "Education"
  - "Construction"
  - "Energy"
  - "Emergency Services"
targetGeographies:
  - "United States"
  - "Germany"
  - "Global"
tools:
  - "Chisel"
  - "Cloudflared"
  - "Cobalt Strike"
  - "Mimikatz"
  - "Nirsoft Credential Tools"
  - "SharpShares"
  - "SoftPerfect NetWorx"
  - "Ursnif/Gozi"
  - "SystemBC"
  - "GootLoader"
  - "Rclone"
  - "PsExec"
  - "OpenSSH"
  - "MobaXterm"
  - "esxcli"
  - "GoodSync"
mitreMappings:
  - techniqueId: "T1566.001"
    techniqueName: "Spearphishing Attachment"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The FBI and CISA describe phishing emails with malicious PDF attachments as a common route in for Royal and BlackSuit."
  - techniqueId: "T1566.002"
    techniqueName: "Spearphishing Link"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory maps malvertising links to this technique."
  - techniqueId: "T1566.004"
    techniqueName: "Spearphishing Voice"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: probable
    evidence: "In Chaos intrusions, Cisco Talos describes floods of spam followed by phone contact with a caller posing as IT security staff. Talos links Chaos to BlackSuit with moderate confidence; German police state the link directly."
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The FBI observed BlackSuit actors exploiting vulnerable public-facing applications."
  - techniqueId: "T1650"
    techniqueName: "Acquire Access"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: probable
    evidence: "The joint advisory says the actors may use initial access brokers, including some that take VPN credentials from stealer logs."
  - techniqueId: "T1685"
    techniqueName: "Disable or Modify Tools"
    tactic: "Defense Impairment"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory reports that the actors disable antivirus software after entering a network."
  - techniqueId: "T1003"
    techniqueName: "OS Credential Dumping"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Mimikatz and Nirsoft password-harvesting tools were found on victim systems, and Unit 42 also lists NanoDump."
  - techniqueId: "T1135"
    techniqueName: "Network Share Discovery"
    tactic: "Discovery"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory reports SharpShares and SoftPerfect NetWorx being used to enumerate victim networks."
  - techniqueId: "T1021.001"
    techniqueName: "Remote Desktop Protocol"
    tactic: "Lateral Movement"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory describes RDP and PsExec being used to move through networks."
  - techniqueId: "T1572"
    techniqueName: "Protocol Tunneling"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The joint advisory lists Chisel, SSH clients, and Cloudflared as tunneling tools for command and control."
  - techniqueId: "T1219.002"
    techniqueName: "Remote Desktop Software"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: probable
    evidence: "In Chaos intrusions, Talos observed Quick Assist, AnyDesk, ScreenConnect, OptiTune, Syncro RMM, and Splashtop."
  - techniqueId: "T1567.002"
    techniqueName: "Exfiltration to Cloud Storage"
    tactic: "Exfiltration"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Unit 42 maps BlackSuit data theft to this technique and lists Rclone and Bublup among the tools used."
  - techniqueId: "T1486"
    techniqueName: "Data Encrypted for Impact"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Royal and BlackSuit encrypt a chosen percentage of each file. Trend Micro found that BlackSuit uses OpenSSL's AES and adds a .blacksuit extension."
  - techniqueId: "T1489"
    techniqueName: "Service Stop"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Trend Micro found that an argument in the ESXi version of BlackSuit stops virtual machine processes through esxcli before encryption."
attributionConfidence: "A1"
attributionRationale: "German police and prosecutors state that one group ran Royal, BlackSuit, and Chaos, and the FBI and CISA document the Royal-to-BlackSuit change. The grade covers that lineage. Ukrainian police say some members of the ring they broke up in November 2026 came from Conti; the four suspects are unnamed and the case is unproven."
reviewStatus: "draft_ai"
generatedBy: "dangermouse-bot"
generatedDate: "2026-05-09"
tags:
  - "financially-motivated"
  - "cybercrime"
  - "ransomware"
  - "double-extortion"
  - "conti-lineage"
  - "chaos-ransomware"
  - "law-enforcement-action"
sources:
  - url: "https://www.presseportal.de/blaulicht/pm/105578/6405831"
    publisher: "Landeskriminalamt Niedersachsen"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://npu.gov.ua/news/dzvinok-vid-it-pidtrymky-i-kompaniia-v-zaruchnykakh-holova-natspolitsii-rozpoviv-pro-vykryttia-khakeriv-iaki-otrymaly-ponad-40-mln"
    publisher: "National Police of Ukraine"
    publisherType: government
    reliability: R1
    publicationDate: "2026-11-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://justice.gov/opa/pr/justice-department-announces-coordinated-disruption-actions-against-blacksuit-royal"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2025-08-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.ice.gov/news/releases/ice-washington-dc-leads-international-takedown-blacksuit-ransomware-infrastructure"
    publisher: "U.S. Immigration and Customs Enforcement"
    publisherType: government
    reliability: R1
    publicationDate: "2025-08-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/opa/pr/member-prolific-russian-ransomware-group-sentenced-prison"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2026-05-04"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.ic3.gov/CSA/2024/240807.pdf"
    publisher: "FBI and CISA"
    publisherType: government
    reliability: R1
    publicationDate: "2024-08-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.ic3.gov/CSA/2023/231113.pdf"
    publisher: "FBI and CISA"
    publisherType: government
    reliability: R1
    publicationDate: "2023-11-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-061a"
    publisher: "CISA"
    publisherType: government
    reliability: R1
    publicationDate: "2024-08-07"
    accessDate: "2026-05-08"
    archived: false
  - url: "https://www.cisa.gov/news-events/alerts/2024/08/07/royal-ransomware-actors-rebrand-blacksuit-fbi-and-cisa-release-update-advisory"
    publisher: "CISA"
    publisherType: government
    reliability: R1
    publicationDate: "2024-08-07"
    accessDate: "2026-05-08"
    archived: false
  - url: "https://blog.talosintelligence.com/new-chaos-ransomware/"
    publisher: "Cisco Talos"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-07-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://unit42.paloaltonetworks.com/threat-assessment-blacksuit-ransomware-ignoble-scorpius"
    publisher: "Palo Alto Networks Unit 42"
    publisherType: vendor
    reliability: R1
    publicationDate: "2024-11-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.trendaisecurity.com/en-us/resources-insights/trendai-security-blog/investigating-blacksuit-ransomwares-similarities-to-royal"
    publisher: "Trend Micro"
    publisherType: vendor
    reliability: R1
    publicationDate: "2023-05-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.helpnetsecurity.com/2026/11/19/ukraine-ransomware-gang-arrests-fake-it-support-calls/"
    publisher: "Help Net Security"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://therecord.media/germany-ransomware-blacksuit-chaos"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/police-seize-chaos-ransomware-sites-confirm-link-to-blacksuit/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-11"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

BlackSuit is one name in a line of financially motivated ransomware brands. The operation worked as Royal from about September 2022, changed to BlackSuit in mid-2023, and, according to German investigators, continued as Chaos from early 2025. It steals data before encrypting systems and threatens to publish what it took if the victim does not pay.

Police have acted against it more than once. On July 24, 2025, agencies from several countries took down four BlackSuit servers and nine domains. In 2026 German authorities seized the leak and extortion sites of Chaos, and in November 2026 Ukrainian cyber police arrested four suspects. The State Criminal Police Office of Lower Saxony (LKA Niedersachsen) announced the result on December 8, 2026, and said that at least three more suspects had been identified but not caught.

As of that announcement, the LKA attributed more than 670 victims worldwide to the group, 40 of them in Germany. None of the sources reviewed says whether the remaining members have resumed work under another name.

## Notable Campaigns

### 2022 to 2023: Royal

The FBI and CISA date Royal activity from about September 2022 to June 2023. They assessed that it grew out of earlier versions that used a loader called Zeon. By November 2023 they counted more than 350 known victims worldwide.

### 2023 to 2025: BlackSuit

Unit 42 places the change of name in May 2023 and recorded at least 93 BlackSuit victims by November 2024, most of them in the United States, with activity rising from March 2024. It saw education, construction, and manufacturing organizations hit most often. In August 2024 the FBI and CISA put the total demanded under the two names at more than $500 million, with typical demands between about $1 million and $10 million and one of $60 million.

U.S. Immigration and Customs Enforcement (ICE) said in August 2025 that Royal and BlackSuit had compromised more than 450 known victims in the United States since 2022 and received more than $370 million in ransom, valued at cryptocurrency prices of that time.

### July 2025: Operation Checkmate

The U.S. Department of Justice said the July 24, 2025 action removed four servers and nine domains and involved agencies from the United States, the United Kingdom, Germany, Ireland, France, Canada, Ukraine, and Lithuania. It also unsealed a warrant for virtual currency worth $1,091,453 when seized. An exchange had frozen those funds in January 2024. The LKA separately reports that it and its partners froze and seized nearly $900,000.

### 2025 to 2026: Chaos

The LKA says the Chaos name first appeared in February or March 2025, months before the BlackSuit servers were taken down. Cisco Talos described the brand on July 24, 2025 as a ransomware-as-a-service operation whose victims were mostly in the United States, with a few in the United Kingdom, New Zealand, and India. In one case the attackers asked for $300,000. Talos considers it unrelated to older malware made with a public builder that is also called Chaos.

### 2026: Seizures and Arrests

The LKA says the Chaos leak and extortion sites were seized in an operation it initiated in April 2026, and it also describes taking over domains in a second international operation in November. The Record describes site seizures in both months, while BleepingComputer dates the takedown to November. Visitors to the sites now see a police notice.

During the November operation, Ukrainian cyber police carried out 70 searches and arrested four suspects aged 24 to 34, according to the LKA. The release gives no names. Germany's Federal Criminal Police Office, Europol, Homeland Security Investigations, the FBI, and authorities in Poland and France also took part. The LKA estimates total damage at $370 million and ransom demands at more than $500 million, and its investigation continues.

Ukraine's National Police had announced four arrests on November 18, 2026 without naming a ransomware brand. BleepingComputer reports that the German statement ties those arrests to Chaos. The Ukrainian release counts 66 simultaneous searches in Kyiv and 11 regions, not 70. It alleges that at least 28 companies paid the ring more than $40.5 million, and that the ring had a core of at least 27 people from countries including Ukraine, Kazakhstan, and Russia. The four are held on suspicion of taking part in a criminal organization and interfering with information systems. These are allegations that no court has tested.

## Technical Capabilities

**Getting in.** Citing third-party reporting, the FBI and CISA name phishing as the most common route for Royal and BlackSuit, with malicious PDF attachments and malvertising among the methods. Remote Desktop Protocol came second, at about 13.3 percent of incidents. The actors also exploited public-facing applications and may have bought access from brokers. Unit 42 adds search-result poisoning that delivers GootLoader, stolen VPN credentials, and a software supply chain attack.

Chaos relied more on conversation. Talos describes victims being flooded with spam and steered into a phone call with someone posing as IT security staff, who had them open Microsoft Quick Assist. Help Net Security's account of the Ukrainian case describes a similar method: callers posed as IT support to obtain credentials or have remote access software installed, and the ring built its own platform for voice messages generated with AI.

**Moving through the network.** The joint advisory lists Mimikatz and Nirsoft tools for passwords, SharpShares and SoftPerfect NetWorx for mapping networks, and RDP, PsExec, and SMB for moving between systems. Royal actors kept remote connections with Chisel, OpenSSH, and MobaXterm, and SystemBC and GootLoader helped load further tools. In Chaos cases, Talos found legitimate remote management products, among them AnyDesk, ScreenConnect, OptiTune, Syncro RMM, and Splashtop.

**Stealing data.** For Royal and BlackSuit, the advisory names Cobalt Strike, Ursnif/Gozi derivatives, Rclone, and Brute Ratel. Chaos actors used GoodSync, a commercial file synchronization product.

**Encrypting.** Royal and BlackSuit let the operator choose how much of each file to encrypt. A low percentage on large files is faster and harder to detect. Trend Micro compared the two families in May 2023 and found 98 percent similarity between functions in the ESXi versions and 93.2 percent in the 32-bit Windows versions. The ESXi version of BlackSuit can stop virtual machines through esxcli before it encrypts, and locked files get a `.blacksuit` extension. Chaos also encrypts selected parts of files, runs on Windows, ESXi, Linux, and NAS systems, and adds a `.chaos` extension.

## Attribution

The link between the names is well supported. The FBI and CISA document that Royal became BlackSuit. For Chaos, Talos assessed with moderate confidence in July 2025 that it was either a new name for BlackSuit or run in part by former members, based on encryption methods, ransom note structure, and tools. In December 2026 the LKA and the cybercrime unit of the general prosecutor's office in Oldenburg went further and said the same group is behind Royal, BlackSuit, and Chaos. BleepingComputer adds Quantum as an earlier brand.

The tie to Conti rests on several accounts. Unit 42 considers it likely that members came from Conti and Royal, and Ukrainian police say some people in the ring they broke up had worked with Conti.

The picture is complicated by a separate U.S. case. When Deniss Zolotarjovs, a Latvian national who negotiated with ransomware victims, was sentenced on May 4, 2026, the Justice Department listed Royal among the brands used by an organization led by former Conti leaders, along with Conti, Karakurt, TommyLeaks, SchoolBoys Ransomware, and Akira. Royal therefore appears in official accounts of both the BlackSuit line and the group behind [Akira](/threat-actors/akira-ransomware/). The sources do not explain how the two relate, and none says that BlackSuit and Akira are one operation. Zolotarjovs is not described as a BlackSuit member.

No source reviewed describes state direction. The public statements do not establish a single base country: Ukrainian police describe a network spread over eight jurisdictions.

## MITRE ATT&CK Profile

T1566.001 - Spearphishing Attachment: The FBI and CISA describe phishing emails with malicious PDF attachments as a common route in for Royal and BlackSuit.

T1566.002 - Spearphishing Link: The joint advisory maps malvertising links to this technique.

T1566.004 - Spearphishing Voice: In Chaos intrusions, Cisco Talos describes floods of spam followed by phone contact with a caller posing as IT security staff. Talos links Chaos to BlackSuit with moderate confidence; German police state the link directly.

T1190 - Exploit Public-Facing Application: The FBI observed BlackSuit actors exploiting vulnerable public-facing applications.

T1650 - Acquire Access: The joint advisory says the actors may use initial access brokers, including some that take VPN credentials from stealer logs.

T1685 - Disable or Modify Tools: The joint advisory reports that the actors disable antivirus software after entering a network.

T1003 - OS Credential Dumping: Mimikatz and Nirsoft password-harvesting tools were found on victim systems, and Unit 42 also lists NanoDump.

T1135 - Network Share Discovery: The joint advisory reports SharpShares and SoftPerfect NetWorx being used to enumerate victim networks.

T1021.001 - Remote Desktop Protocol: The joint advisory describes RDP and PsExec being used to move through networks.

T1572 - Protocol Tunneling: The joint advisory lists Chisel, SSH clients, and Cloudflared as tunneling tools for command and control.

T1219.002 - Remote Desktop Software: In Chaos intrusions, Talos observed Quick Assist, AnyDesk, ScreenConnect, OptiTune, Syncro RMM, and Splashtop.

T1567.002 - Exfiltration to Cloud Storage: Unit 42 maps BlackSuit data theft to this technique and lists Rclone and Bublup among the tools used.

T1486 - Data Encrypted for Impact: Royal and BlackSuit encrypt a chosen percentage of each file. Trend Micro found that BlackSuit uses OpenSSL's AES and adds a .blacksuit extension.

T1489 - Service Stop: Trend Micro found that an argument in the ESXi version of BlackSuit stops virtual machine processes through esxcli before encryption.

## Sources & References

- [Landeskriminalamt Niedersachsen: Operation Checkmate schaltet nach BlackSuit auch Chaos ab](https://www.presseportal.de/blaulicht/pm/105578/6405831) — Landeskriminalamt Niedersachsen, 2026-12-08
- [National Police of Ukraine: Дзвінок від «ІТ-підтримки» — і компанія в заручниках: керівник Нацполіції розповів про викриття хакерів, які отримали понад $40 млн](https://npu.gov.ua/news/dzvinok-vid-it-pidtrymky-i-kompaniia-v-zaruchnykakh-holova-natspolitsii-rozpoviv-pro-vykryttia-khakeriv-iaki-otrymaly-ponad-40-mln) — National Police of Ukraine, 2026-11-18
- [U.S. Department of Justice: Justice Department Announces Coordinated Disruption Actions Against BlackSuit (Royal) Ransomware Operations](https://justice.gov/opa/pr/justice-department-announces-coordinated-disruption-actions-against-blacksuit-royal) — U.S. Department of Justice, 2025-08-11
- [U.S. Immigration and Customs Enforcement: ICE Washington, D.C. leads international takedown of BlackSuit ransomware infrastructure](https://www.ice.gov/news/releases/ice-washington-dc-leads-international-takedown-blacksuit-ransomware-infrastructure) — U.S. Immigration and Customs Enforcement, 2025-08-07
- [U.S. Department of Justice: Member of Prolific Russian Ransomware Group Sentenced to Prison](https://www.justice.gov/opa/pr/member-prolific-russian-ransomware-group-sentenced-prison) — U.S. Department of Justice, 2026-05-04
- [FBI and CISA: #StopRansomware: BlackSuit (Royal) Ransomware](https://www.ic3.gov/CSA/2024/240807.pdf) — FBI and CISA, 2024-08-07
- [FBI and CISA: #StopRansomware: Royal Ransomware Update](https://www.ic3.gov/CSA/2023/231113.pdf) — FBI and CISA, 2023-11-13
- [CISA: #StopRansomware: BlackSuit (Royal) Ransomware (AA23-061A)](https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-061a) — CISA, 2024-08-07
- [CISA: Royal Ransomware Actors Rebrand as BlackSuit, FBI and CISA Release Update to Advisory](https://www.cisa.gov/news-events/alerts/2024/08/07/royal-ransomware-actors-rebrand-blacksuit-fbi-and-cisa-release-update-advisory) — CISA, 2024-08-07
- [Cisco Talos: Unmasking the new Chaos RaaS group attacks](https://blog.talosintelligence.com/new-chaos-ransomware/) — Cisco Talos, 2025-07-24
- [Palo Alto Networks Unit 42: Threat Assessment: Ignoble Scorpius, Distributors of BlackSuit Ransomware](https://unit42.paloaltonetworks.com/threat-assessment-blacksuit-ransomware-ignoble-scorpius) — Palo Alto Networks Unit 42, 2024-11-20
- [Trend Micro: Investigating BlackSuit Ransomware's Similarities to Royal](https://www.trendaisecurity.com/en-us/resources-insights/trendai-security-blog/investigating-blacksuit-ransomwares-similarities-to-royal) — Trend Micro, 2023-05-31
- [Help Net Security: Ukraine arrests key members of ransomware gang that extorted $40.5 million posing as IT support](https://www.helpnetsecurity.com/2026/11/19/ukraine-ransomware-gang-arrests-fake-it-support-calls/) — Help Net Security, 2026-11-19
- [The Record: German police dismantle Chaos ransomware network, four arrested in Ukraine](https://therecord.media/germany-ransomware-blacksuit-chaos) — The Record, 2026-12-10
- [BleepingComputer: Police seize Chaos ransomware sites, confirm link to BlackSuit](https://www.bleepingcomputer.com/news/security/police-seize-chaos-ransomware-sites-confirm-link-to-blacksuit/) — BleepingComputer, 2026-12-11
