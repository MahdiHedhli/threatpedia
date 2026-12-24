---
name: "APT31"
aliases:
  - "Zirconium"
  - "Judgment Panda"
  - "Violet Typhoon"
  - "Bronze Vinewood"
  - "TA412"
  - "JungleBamboo"
  - "TIDE CASTLE"
  - "Red Keres"
affiliation: "China (Ministry of State Security)"
motivation: "Espionage"
status: active
country: "China"
firstSeen: "2010"
lastSeen: "2026"
targetSectors:
  - "Government"
  - "Diplomatic"
  - "Technology"
  - "Defense"
  - "Energy"
  - "Mining and Commodities"
  - "Non-Governmental Organizations"
targetGeographies:
  - "United States"
  - "Europe"
  - "Finland"
  - "France"
  - "Czech Republic"
  - "United Kingdom"
  - "Russia"
  - "Global"
tools:
  - "BlueMoon"
  - "GemStone (LONGTALE)"
  - "SUPERSTOMP"
  - "RAWDOOR"
  - "Trochilus"
  - "DropboxAES RAT"
  - "EvilOSX"
  - "HanaLoader"
  - "Pakdoor"
  - "Cobalt Strike"
mitreMappings:
  - techniqueId: "T1598.003"
    techniqueName: "Spearphishing Link"
    tactic: "Reconnaissance"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The Justice Department and Microsoft describe emails with hidden tracking links or web beacons that showed whether and where a message was opened."
  - techniqueId: "T1584.008"
    techniqueName: "Network Devices"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: confirmed
    evidence: "ANSSI documents a mesh of compromised routers; MITRE lists compromised SOHO routers and IoT devices."
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "ANSSI reports use of ProxyLogon, a FortiOS VPN flaw, and SQL injection; Microsoft reports attempts against SharePoint in July 2025."
  - techniqueId: "T1566.002"
    techniqueName: "Spearphishing Link"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Proofpoint and Volexity describe 2026 emails whose links led to the BlueMoon exploit chain."
  - techniqueId: "T1203"
    techniqueName: "Exploitation for Client Execution"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Proofpoint and Volexity report exploitation of CVE-2026-85046 and CVE-2026-87491 in Chrome."
  - techniqueId: "T1176.001"
    techniqueName: "Browser Extensions"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Proofpoint and Volexity report a malicious extension posing as a Google Gemini product."
  - techniqueId: "T1053.005"
    techniqueName: "Scheduled Task"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "ANSSI and Positive Technologies report scheduled tasks with names resembling legitimate software."
  - techniqueId: "T1505.003"
    techniqueName: "Web Shell"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "ANSSI reports web shells placed after the first machine was compromised."
  - techniqueId: "T1068"
    techniqueName: "Exploitation for Privilege Escalation"
    tactic: "Privilege Escalation"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Proofpoint and Volexity report use of CVE-2026-85880; MITRE lists CVE-2017-0005."
  - techniqueId: "T1574.001"
    techniqueName: "DLL"
    tactic: "Stealth"
    attack-version: "v19"
    confidence: confirmed
    evidence: "HarfangLab says the malware families in the 2024 indictment were run through DLL side-loading; Positive Technologies reports side-loading of CloudyLoader."
  - techniqueId: "T1110.003"
    techniqueName: "Password Spraying"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "ANSSI reports password spraying, including against Exchange Autodiscover."
  - techniqueId: "T1056.001"
    techniqueName: "Keylogging"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Proofpoint and Volexity report that the 2026 browser extension records keystrokes."
  - techniqueId: "T1539"
    techniqueName: "Steal Web Session Cookie"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Proofpoint and Volexity report that the 2026 browser extension captures cookies."
  - techniqueId: "T1113"
    techniqueName: "Screen Capture"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Proofpoint and Volexity report keyword-triggered screenshots by the 2026 browser extension."
  - techniqueId: "T1102.002"
    techniqueName: "Bidirectional Communication"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE lists command and control through Dropbox; Positive Technologies reports use of OneDrive, Dropbox, and Yandex cloud services."
  - techniqueId: "T1090.003"
    techniqueName: "Multi-hop Proxy"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE and ANSSI describe networks of compromised devices used to relay traffic."
  - techniqueId: "T1567.002"
    techniqueName: "Exfiltration to Cloud Storage"
    tactic: "Exfiltration"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE lists exfiltration to Dropbox; Positive Technologies reports exfiltration to Yandex Disk."
attributionConfidence: A1
attributionRationale: "A US indictment unsealed in March 2024 charges seven Chinese nationals and ties APT31 to the Hubei State Security Department, part of China's Ministry of State Security. US Treasury and UK sanctions followed the same day. The charges are unproven. The 2026 activity rests on Proofpoint and Volexity."
reviewStatus: "under_review"
generatedBy: "penfold-bot"
generatedDate: 2026-04-16
tags:
  - "nation-state"
  - "china"
  - "mss"
  - "espionage"
  - "apt31"
  - "zirconium"
  - "violet-typhoon"
  - "ta412"
  - "junglebamboo"
  - "bluemoon"
sources:
  - url: "https://www.justice.gov/opa/pr/seven-hackers-associated-chinese-government-charged-computer-intrusions-targeting-perceived"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2024-03-25"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://home.treasury.gov/news/press-releases/jy2205"
    publisher: "U.S. Department of the Treasury"
    publisherType: government
    reliability: R1
    publicationDate: "2024-03-25"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.ncsc.gov.uk/news/china-state-affiliated-actors-target-uk-democratic-institutions-parliamentarians"
    publisher: "UK NCSC"
    publisherType: government
    reliability: R1
    publicationDate: "2024-03-25"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://nukib.gov.cz/en/infoservis-en/news/2263-the-czech-government-has-publicly-attributed-cyberattacks-to-china-actor-apt31-linked-to-the-chinese-ministry-of-state-security-has-targeted-the-infrastructure-of-the-czech-ministry-of-foreign-affairs"
    publisher: "NÚKIB"
    publisherType: government
    reliability: R1
    publicationDate: "2025-05-28"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cert.cyber.gouv.fr/uploads/CERTFR-2021-CTI-013.pdf"
    publisher: "ANSSI / CERT-FR"
    publisherType: government
    reliability: R1
    publicationDate: "2021-12-15"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://attack.mitre.org/groups/G0128/"
    publisher: "MITRE ATT&CK"
    publisherType: research
    reliability: R1
    publicationDate: "2026-07-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.proofpoint.com/us/blog/threat-insight/once-bluemoon-multiple-state-aligned-threat-actors-rapidly-adopt-novel-exploit"
    publisher: "Proofpoint"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-09-09"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.volexity.com/blog/2026/09/09/mind-the-patch-gap-multiple-chinese-threat-actors-chain-0-day-exploits-in-chrome-windows/"
    publisher: "Volexity"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-09-09"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.microsoft.com/en-us/security/blog/2025/07/22/disrupting-active-exploitation-of-on-premises-sharepoint-vulnerabilities/"
    publisher: "Microsoft Security Blog"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-07-22"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://blogs.microsoft.com/on-the-issues/2020/09/10/cyberattacks-us-elections-trump-biden/"
    publisher: "Microsoft On the Issues"
    publisherType: vendor
    reliability: R1
    publicationDate: "2020-09-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.sophos.com/en-us/threat-profiles/bronze-vinewood"
    publisher: "Sophos"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://harfanglab.io/insidethelab/apt31-indictment-analysis/"
    publisher: "HarfangLab"
    publisherType: vendor
    reliability: R1
    publicationDate: "2024-04-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://global.ptsecurity.com/en/research/pt-esc-threat-intelligence/striking-panda-attacks-apt31-today"
    publisher: "Positive Technologies"
    publisherType: vendor
    reliability: R2
    publicationDate: "2025-11-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://therecord.media/russia-report-apt31-china-linked-hacks"
    publisher: "The Record"
    publisherType: media
    reliability: R1
    publicationDate: "2025-11-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://thehackernews.com/2024/03/finland-blames-chinese-hacking-group.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2024-03-28"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

APT31 is a Chinese state-sponsored espionage group. The US government says it works for the Hubei State Security Department, a provincial arm of China's **Ministry of State Security (MSS)** in Wuhan. Microsoft calls it Violet Typhoon (formerly Zirconium), Proofpoint TA412, and Volexity JungleBamboo. US prosecutors date its operations to at least 2010.

The group is still active. In late August and early September 2026 it used the [BlueMoon exploit kit](/campaigns/bluemoon-exploit-kit-chrome-windows-zero-day-campaign-2026/), which chained two Chrome zero-days with one in Windows. Its targets then included US non-governmental organizations (NGOs), mining companies, and commodity traders.

In March 2024 the US charged seven Chinese nationals over about 14 years of intrusions against critics of China, politicians, officials, and companies. All are presumed innocent unless proven guilty.

## Notable Campaigns

### 2026 -- BlueMoon Chrome and Windows Zero-Days

Proofpoint saw TA412 use the kit from August 28, 2026, before any of the other clusters it tracks. The emails went to small numbers of US NGOs, mining companies, and physical commodity trading firms. Some posed as students looking for internships; others referred to an Asian studies conference. In some cases the sender built a rapport with the target before sending a link. Volexity saw the same group send phishing emails to two of its customers on September 1 and 2.

The links exploited CVE-2026-85046 and CVE-2026-87491 in Chrome, then CVE-2026-85880 in Windows. The attack ended with the installation of a browser extension that steals data. Other groups used the same kit within days, so its presence alone does not identify APT31.

### 2025 -- SharePoint Exploitation Attempts

Microsoft named Violet Typhoon as one of three China-based actors behind attacks on on-premises SharePoint servers. It said attempts to exploit CVE-2025-49706 and CVE-2025-49704 may have begun as early as July 7, 2025. Microsoft gave no victim count for this group.

### 2022-2025 -- Russian Technology Companies

Positive Technologies reported APT31 attacks in 2024 and 2025 on Russian IT companies, mainly contractors and integrators serving government agencies. In one case the intruders had been inside since late 2022. The firm is based in Moscow and has been under US sanctions since 2021. The Record notes that public reports of Chinese operations against Russia are rare.

### 2022-2025 -- Czech Ministry of Foreign Affairs

On May 28, 2025, the Czech government blamed China for a long campaign against one of the ministry's unclassified networks, dating from at least 2022. Four Czech agencies took part in the assessment. They considered APT31 the most likely actor.

### 2021 -- French Organizations and Compromised Routers

France's cybersecurity agency, ANSSI, described a broad campaign it learned of in January 2021. The group sent its traffic through a mesh of hacked routers. ANSSI identified about 1,000 IP addresses in that network and found no clear pattern in the choice of victims.

### 2021 -- UK Parliamentarians and IPAC Members

The UK National Cyber Security Centre (NCSC) says APT31 almost certainly carried out reconnaissance against UK parliamentarians' email accounts in 2021. Parliament's security team blocked it before any account was compromised. US prosecutors say the group also targeted members of the Inter-Parliamentary Alliance on China (IPAC) that year, along with 43 UK parliamentary accounts, most of them held by IPAC members or outspoken critics of the Chinese government.

### 2020-2021 -- Finnish Parliament Email Compromise

Finland's parliament disclosed the breach in December 2020. In March 2024, Finnish police said their investigation had confirmed a link to APT31 and that they had identified one suspect. They date the offenses to between fall 2020 and early 2021.

### 2020 -- U.S. Presidential Election Targeting

Microsoft counted thousands of Zirconium attacks between March and September 2020, with nearly 150 compromises. The group tried without success to reach the Biden campaign through the personal accounts of people connected to it. It also targeted at least one prominent person formerly associated with the Trump administration, along with academics and staff at international affairs organizations.

### 2010-2024 -- Activity in the US Indictment

The Justice Department says the group sent more than 10,000 malicious emails that affected thousands of victims. Targets included White House staff, members of Congress, campaign staff, dissidents, and defense contractors. Many messages looked like news articles and carried hidden tracking links.

## Technical Capabilities

**Reconnaissance by email.** Tracking links and web beacons tell the group whether an account is in use, and where and how a message was opened. Prosecutors say this information was then used to compromise recipients' home routers and other devices.

**Browser-based theft.** The extension used in 2026 posed as a Google Gemini assistant. Proofpoint calls it GemStone, and Volexity calls it LONGTALE. It logs keystrokes, copies cookies and session data, and takes screenshots when chosen keywords appear. It can also send web requests from the victim's browser. Its installer, SUPERSTOMP, alters Chrome's protected settings file so that the browser accepts the extension. Volexity found no command for running other code on the computer.

**Relay networks.** MITRE and ANSSI describe networks of compromised routers and other devices that hide the origin of attacks. ANSSI named the router backdoor Pakdoor. Most of the devices it could identify were made by Pakedge, Cyberoam, or Cisco.

**Use of public cloud services.** MITRE lists Dropbox for command and control and for data theft. Positive Technologies adds OneDrive, Yandex cloud services, and comments on a VirusTotal file.

**Exploits and stolen logins.** ANSSI saw ProxyLogon, a FortiOS VPN flaw, SQL injection, password spraying, and valid accounts used for entry.

**Malware.** HarfangLab's reading of the US indictment lists RAWDOOR, Trochilus, EvilOSX, and DropDoor/DropCat, followed by cracked copies of Cobalt Strike. It considers DropDoor/DropCat likely to be the malware also called DropboxAES. Sophos adds HanaLoader. Positive Technologies describes further custom tools, including CloudyLoader, OneDriveDoor, and VtChatter.

## Attribution

The US indictment links the seven defendants to the Hubei State Security Department. The Treasury Department says that department set up Wuhan Xiaoruizhi Science and Technology Company (Wuhan XRZ) in 2010 as a front for hacking operations. On March 25, 2024, it sanctioned the company and two of the defendants, Zhao Guangzong and Ni Gaobin. The UK imposed matching sanctions.

The compromise of the UK Electoral Commission in 2021 and 2022 is sometimes credited to APT31. The NCSC did not do so: it blamed an unnamed China state-affiliated actor and named APT31 only for the activity against parliamentarians.

Government attributions differ in strength. The US states the link as fact, the UK calls APT31 almost certainly responsible for the activity against parliamentarians, and the Czech statement names it as most likely. The 2026 activity is attributed by two security companies, Proofpoint and Volexity, whose indicators for the group overlap. No government statement on it was found.

Sources also differ on the group's age. US prosecutors say at least 2010, Microsoft says 2015, and MITRE says at least 2017.

## MITRE ATT&CK Profile

**Reconnaissance and Resource Development**: Tracking links in emails (T1598.003) and compromised routers and other network devices (T1584.008).

**Initial Access**: Exploitation of public-facing applications (T1190) and spearphishing links (T1566.002).

**Execution and Privilege Escalation**: Browser exploits (T1203) and local privilege-escalation exploits (T1068), both used in the 2026 BlueMoon activity.

**Persistence and Stealth**: Malicious browser extensions (T1176.001), scheduled tasks (T1053.005), web shells (T1505.003), and DLL side-loading (T1574.001).

**Credential Access and Collection**: Password spraying (T1110.003), keylogging (T1056.001), cookie theft (T1539), and screen capture (T1113).

**Command and Control**: Public cloud services (T1102.002) and relay networks of hacked devices (T1090.003).

**Exfiltration**: Transfer to cloud storage such as Dropbox and Yandex Disk (T1567.002).

## Sources & References

- [U.S. Department of Justice: Seven Hackers Associated with Chinese Government Charged with Computer Intrusions Targeting Perceived Critics of China and U.S. Businesses and Politicians](https://www.justice.gov/opa/pr/seven-hackers-associated-chinese-government-charged-computer-intrusions-targeting-perceived) — U.S. Department of Justice, 2024-03-25
- [U.S. Department of the Treasury: Treasury Sanctions China-Linked Hackers for Targeting U.S. Critical Infrastructure](https://home.treasury.gov/news/press-releases/jy2205) — U.S. Department of the Treasury, 2024-03-25
- [UK NCSC: UK calls out China state-affiliated actors for malicious cyber targeting of UK democratic institutions and parliamentarians](https://www.ncsc.gov.uk/news/china-state-affiliated-actors-target-uk-democratic-institutions-parliamentarians) — UK NCSC, 2024-03-25
- [NÚKIB: The Czech Government Has Publicly Attributed Cyberattacks to China](https://nukib.gov.cz/en/infoservis-en/news/2263-the-czech-government-has-publicly-attributed-cyberattacks-to-china-actor-apt31-linked-to-the-chinese-ministry-of-state-security-has-targeted-the-infrastructure-of-the-czech-ministry-of-foreign-affairs) — NÚKIB, 2025-05-28
- [ANSSI / CERT-FR: APT31 intrusion set campaign: Description and countermeasures](https://cert.cyber.gouv.fr/uploads/CERTFR-2021-CTI-013.pdf) — ANSSI / CERT-FR, 2021-12-15
- [MITRE ATT&CK: ZIRCONIUM, APT31, Violet Typhoon, Group G0128](https://attack.mitre.org/groups/G0128/) — MITRE ATT&CK, 2026-07-31
- [Proofpoint: Once in a BlueMoon: Multiple State-Aligned Threat Actors Rapidly Adopt Novel Exploit Chain Using Chrome and Windows Zero-Days](https://www.proofpoint.com/us/blog/threat-insight/once-bluemoon-multiple-state-aligned-threat-actors-rapidly-adopt-novel-exploit) — Proofpoint, 2026-09-09
- [Volexity: Mind the (Patch) Gap: Multiple Chinese Threat Actors Chain 0-day Exploits in Chrome & Windows](https://www.volexity.com/blog/2026/09/09/mind-the-patch-gap-multiple-chinese-threat-actors-chain-0-day-exploits-in-chrome-windows/) — Volexity, 2026-09-09
- [Microsoft Security Blog: Disrupting active exploitation of on-premises SharePoint vulnerabilities](https://www.microsoft.com/en-us/security/blog/2025/07/22/disrupting-active-exploitation-of-on-premises-sharepoint-vulnerabilities/) — Microsoft Security Blog, 2025-07-22
- [Microsoft On the Issues: New cyberattacks targeting U.S. elections](https://blogs.microsoft.com/on-the-issues/2020/09/10/cyberattacks-us-elections-trump-biden/) — Microsoft On the Issues, 2020-09-10
- [Sophos: BRONZE VINEWOOD threat profile](https://www.sophos.com/en-us/threat-profiles/bronze-vinewood) — Sophos, 2026-12-24
- [HarfangLab: Analysis of the APT31 indictment](https://harfanglab.io/insidethelab/apt31-indictment-analysis/) — HarfangLab, 2024-04-16
- [Positive Technologies: Judgment Panda attacks: APT31 today](https://global.ptsecurity.com/en/research/pt-esc-threat-intelligence/striking-panda-attacks-apt31-today) — Positive Technologies, 2025-11-20
- [The Record: China's APT31 linked to hacks on Russian tech firms](https://therecord.media/russia-report-apt31-china-linked-hacks) — The Record, 2025-11-21
- [The Hacker News: Finland Blames Chinese Hacking Group APT31 for Parliament Cyber Attack](https://thehackernews.com/2024/03/finland-blames-chinese-hacking-group.html) — The Hacker News, 2024-03-28
